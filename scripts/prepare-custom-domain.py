#!/usr/bin/env python3
"""Prepare and validate a non-indexable autismkz.com preview from a validated dist.

The GitHub Pages build remains untouched. Only public URL prefixes and the output
route directories change, plus preview-only deployment metadata. No CMS source
folders or article metadata are rewritten. Only hyperlink targets in copies of
downloadable documents may change.
"""
import argparse
from html.parser import HTMLParser
import json
from io import BytesIO
import zipfile
from pathlib import Path
import re
import shutil
import tempfile
from urllib.parse import unquote, urljoin, urlsplit
import xml.etree.ElementTree as ET

OLD_ORIGIN = 'https://ruslan-kurmashev.github.io'
OLD_BASE = '/central-asia-autism-hub'
ORIGIN = 'https://autismkz.com'
LANGS = ('ru', 'kk', 'en')
TEXT = {'.html', '.css', '.js', '.mjs', '.json', '.xml', '.txt', '.yml', '.yaml', '.svg', '.webmanifest'}
BOUNDARY = r'(?=$|[/\s"\'\x60?#<>)\],;])'
ABSOLUTE = re.compile(re.escape(OLD_ORIGIN + OLD_BASE) + BOUNDARY)
ROOT = re.compile(r'(?<![\w./:@-])' + re.escape(OLD_BASE) + BOUNDARY)
COUNTRY = re.compile(r'(?<![\w./:@-])/kz/(?=(?:ru|kk|en)(?:/|[?#"\'\x60]|$))')
ABS_COUNTRY = re.compile(re.escape(ORIGIN) + r'/kz/(?=(?:ru|kk|en)(?:/|[?#"\'\x60]|$))')


def rewrite(text):
    text = ABSOLUTE.sub(lambda m: ORIGIN if text[m.end():m.end()+1] == '/' else ORIGIN + '/', text)
    text = ROOT.sub(lambda m: '' if text[m.end():m.end()+1] == '/' else '/', text)
    text = COUNTRY.sub('/', text)
    return ABS_COUNTRY.sub(ORIGIN + '/', text)


def rewrite_cms_config(text):
    # Decap preview paths are relative to site_url, not absolute site paths.
    return re.sub(r'(^\s*preview_path:\s*["\x27])kz/(?=(?:ru|kk|en)/)', r'\1', rewrite(text), flags=re.MULTILINE)


def migrate_document(data, suffix, links):
    """Change link targets only in copies of downloadable documents and archives."""
    if suffix == '.pdf':
        from pypdf import PdfReader, PdfWriter
        from pypdf.generic import NameObject, TextStringObject
        reader = PdfReader(BytesIO(data))
        changes = []
        for page_number, page in enumerate(reader.pages):
            for index, ref in enumerate(page.get('/Annots', [])):
                action = ref.get_object().get('/A', {})
                if action and action.get('/URI'):
                    old = str(action['/URI'])
                    new = rewrite(old)
                    if old != new:
                        changes.append((page_number, index, new))
        if not changes:
            return data
        writer = PdfWriter(clone_from=reader)
        for page_number, index, new in changes:
            action = writer.pages[page_number]['/Annots'][index].get_object()['/A']
            action[NameObject('/URI')] = TextStringObject(new)
            links.append(new)
        stream = BytesIO()
        writer.write(stream)
        result = stream.getvalue()
        check = PdfReader(BytesIO(result))
        if len(reader.pages) != len(check.pages) or any(
            any(abs(float(x) - float(y)) > 0.0001 for x, y in zip(a.mediabox, b.mediabox))
            or a.extract_text() != b.extract_text()
            or a.get_contents().get_data() != b.get_contents().get_data()
            for a, b in zip(reader.pages, check.pages)
        ):
            raise ValueError('PDF text/layout dimensions or content streams changed during link migration')
        for page_number, index, new in changes:
            if str(check.pages[page_number]['/Annots'][index].get_object()['/A']['/URI']) != new:
                raise ValueError('PDF link target not retained')
        return result
    if suffix in ('.docx', '.xlsx', '.zip'):
        stream = BytesIO()
        changed = False
        with zipfile.ZipFile(BytesIO(data)) as original, zipfile.ZipFile(stream, 'w') as new_archive:
            new_archive.comment = original.comment
            for info in original.infolist():
                old = original.read(info)
                new = old
                inner = Path(info.filename).suffix.lower()
                if inner == '.rels':
                    text = old.decode('utf-8')
                    def replace_target(match):
                        value = match[2]
                        updated = rewrite(value)
                        if updated != value:
                            links.append(updated)
                        return match[1] + updated + match[3]
                    text = re.sub(r'(Target=["\'])([^"\']+)(["\'])', replace_target, text)
                    new = text.encode('utf-8')
                elif suffix == '.zip' and inner in ('.pdf', '.docx', '.xlsx', '.zip'):
                    new = migrate_document(old, inner, links)
                changed |= old != new
                new_archive.writestr(info, new)
        return stream.getvalue() if changed else data
    return data


def target(relative):
    parts = relative.parts
    if len(parts) >= 3 and parts[0] == 'kz' and parts[1] in LANGS:
        return Path(*parts[1:])
    return relative


class Page(HTMLParser):
    def __init__(self, text):
        super().__init__(convert_charrefs=True)
        self.links = []
        self.anchors = set()
        self.canonicals = []
        self.alternates = []
        self.feed(text)

    def handle_starttag(self, tag, raw):
        attrs = dict(raw)
        for name in ('id', 'name'):
            if attrs.get(name):
                self.anchors.add(attrs[name])
        for name in ('href', 'src', 'poster', 'action', 'data-search-index'):
            if attrs.get(name):
                self.links.append(attrs[name])
        if attrs.get('srcset') and not attrs['srcset'].startswith('data:'):
            self.links.extend(part.strip().split()[0] for part in attrs['srcset'].split(',') if part.strip())
        if tag == 'link' and attrs.get('rel') == 'canonical':
            self.canonicals.append(attrs.get('href'))
        if tag == 'link' and attrs.get('rel') == 'alternate' and attrs.get('hreflang'):
            self.alternates.append((attrs['hreflang'], attrs.get('href')))


def page_url(relative):
    if relative.name == 'index.html':
        return '/' if relative.parent == Path('.') else '/' + relative.parent.as_posix() + '/'
    return '/' + relative.as_posix()


def verify(source, out, document_links):
    pages = {relative: Page((out / relative).read_text(encoding='utf-8')) for file in out.rglob('*.html') if (relative := file.relative_to(out))}
    errors = []
    checked = 0

    def check_url(value, source_path, fragment=True):
        nonlocal checked
        if not value:
            return
        raw = urlsplit(value)
        if raw.netloc == 'ruslan-kurmashev.github.io' and (raw.path == OLD_BASE or raw.path.startswith(OLD_BASE + '/')):
            errors.append(f'Old absolute site URL: {source_path}: {value}')
            return
        if raw.scheme and raw.scheme not in ('http', 'https') or raw.netloc and raw.netloc != 'autismkz.com':
            return
        if value.startswith('//') and raw.netloc != 'autismkz.com':
            return
        if raw.path.startswith(OLD_BASE + '/') or re.match(r'^/kz/(ru|kk|en)(/|$)', raw.path):
            errors.append(f'Old local URL: {source_path}: {value}')
            return
        u = urlsplit(urljoin(ORIGIN + page_url(source_path), value))
        if u.netloc != 'autismkz.com':
            return
        relative = Path(unquote(u.path).lstrip('/'))
        candidates = [relative / 'index.html'] if u.path.endswith('/') else [relative, relative / 'index.html', relative.with_suffix('.html') if relative.name else Path('index.html')]
        found = next((p for p in candidates if (out / p).is_file()), None)
        checked += 1
        if found is None:
            errors.append(f'Missing target: {source_path}: {value}')
        elif fragment and u.fragment and found in pages and unquote(u.fragment) not in pages[found].anchors:
            errors.append(f'Missing anchor: {source_path}: {value}')

    for relative, page in pages.items():
        for value in page.links:
            check_url(value, relative)
        original = relative if relative.parts[0] not in LANGS else Path('kz') / relative
        old = Page((source / original).read_text(encoding='utf-8'))
        if page.canonicals != [rewrite(v) for v in old.canonicals] or page.alternates != [(k, rewrite(v)) for k, v in old.alternates]:
            errors.append(f'Metadata changed unexpectedly: {relative}')
        if any(not v.startswith(ORIGIN + '/') for v in page.canonicals + [v for k, v in page.alternates]):
            errors.append(f'Canonical/alternate origin invalid: {relative}')
    root = pages[Path('index.html')]
    if root.canonicals != [ORIGIN + '/ru/'] or ('x-default', ORIGIN + '/') not in root.alternates:
        errors.append('Root canonical/x-default mismatch')
    for value in document_links:
        check_url(value, Path('index.html'))
    old_search = json.loads((source / 'search-index.json').read_text(encoding='utf-8'))
    search = json.loads((out / 'search-index.json').read_text(encoding='utf-8'))
    if search != json.loads(rewrite(json.dumps(old_search, ensure_ascii=False))):
        errors.append('Search index mismatch')
    for entry in search['entries']:
        check_url(entry['href'], Path('index.html'))
    ns = {'s': 'http://www.sitemaps.org/schemas/sitemap/0.9'}
    urls = []
    for file in sorted(out.glob('sitemap-*.xml')):
        locs = [x.text for x in ET.parse(file).findall('.//s:loc', ns)]
        previous = [x.text for x in ET.parse(source / file.name).findall('.//s:loc', ns)]
        if locs != [rewrite(x) for x in previous]:
            errors.append(f'Sitemap mapping mismatch: {file.name}')
        for loc in locs:
            if not loc.startswith(ORIGIN + '/'):
                errors.append(f'Sitemap origin invalid: {loc}')
            check_url(loc, Path('index.html'))
        if file.name != 'sitemap-index.xml':
            urls.extend(locs)
    if not urls or len(urls) != len(set(urls)):
        errors.append('Sitemap empty or duplicate URLs')
    if errors:
        raise ValueError(f'{len(errors)} validation failures:\n' + '\n'.join(errors[:35]))
    return {'html_files': len(pages), 'sitemap_urls': len(urls), 'search_entries': len(search['entries']), 'internal_references_checked': checked}


def prepare(source, output):
    source, output = source.resolve(), output.resolve()
    if output.exists() or output == source or source in output.parents or output in source.parents:
        raise ValueError('Output must be a new directory independent of input')
    if not all((source / f'kz/{lang}/index.html').is_file() for lang in LANGS):
        raise ValueError('Input is not a complete legacy Astro build')
    with tempfile.TemporaryDirectory(prefix='.autismkz-preview-', dir=output.parent) as temp:
        tmp = Path(temp) / 'site'
        tmp.mkdir()
        seen = set()
        redirects = []
        document_links = []
        changed_documents = 0
        for file in sorted(source.rglob('*')):
            if file.is_symlink():
                raise ValueError(f'Symlink not supported: {file}')
            if not file.is_file():
                continue
            relative = file.relative_to(source)
            destination = target(relative)
            if destination in seen:
                raise ValueError(f'Route collision: {destination}')
            seen.add(destination)
            new = tmp / destination
            new.parent.mkdir(parents=True, exist_ok=True)
            if file.suffix.lower() in TEXT:
                text = file.read_text(encoding='utf-8')
                updated = rewrite_cms_config(text) if relative == Path('admin/config.yml') else rewrite(text)
                new.write_text(updated, encoding='utf-8')
            elif relative.parts[0] == 'downloads' and file.suffix.lower() in ('.pdf', '.docx', '.xlsx', '.zip'):
                old_bytes = file.read_bytes()
                new_bytes = migrate_document(old_bytes, file.suffix.lower(), document_links)
                changed_documents += old_bytes != new_bytes
                new.write_bytes(new_bytes)
            else:
                shutil.copyfile(file, new)
            if relative != destination and relative.suffix == '.html':
                redirects.append((page_url(relative), page_url(destination)))
        # Redirect rules apply only on the new host. github.io compatibility is separate.
        rules = [f'{old} {new} 301' for old, new in redirects]
        rules.extend(f'{OLD_BASE}{old} {new} 301' for old, new in redirects)
        if len(rules) > 2000:
            raise ValueError('Cloudflare static redirect limit exceeded')
        (tmp / '_redirects').write_text('\n'.join(rules) + '\n')
        (tmp / 'robots.txt').write_text(f'User-agent: *\nDisallow: /\n\nSitemap: {ORIGIN}/sitemap-index.xml\n')
        (tmp / '_headers').write_text('/*\n  X-Robots-Tag: noindex, nofollow\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: no-referrer\n')
        metrics = verify(source, tmp, document_links)
        metrics.update(download_files_with_updated_links=changed_documents, document_links_updated=len(document_links))
        files = [p for p in tmp.rglob('*') if p.is_file()]
        if len(files) > 20000 or max(p.stat().st_size for p in files) > 25 * 1024 * 1024:
            raise ValueError('Static hosting asset limits exceeded')
        metrics.update(files=len(files), redirects=len(rules), largest_file_bytes=max(p.stat().st_size for p in files))
        tmp.rename(output)
    return metrics


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--source', type=Path, default=Path('dist'))
    parser.add_argument('--output', type=Path, default=Path('dist-custom-domain'))
    args = parser.parse_args()
    print(json.dumps(prepare(args.source, args.output), indent=2))
