#!/usr/bin/env python3
"""Clean build-generated sitemaps and enforce rendered canonical/hreflang integrity.

No network calls. Preview-wide HTTP noindex is intentionally not considered:
the shared artifact is validated for production eligibility before deployment.
"""
import argparse
from html.parser import HTMLParser
from pathlib import Path
import re
import sys
import xml.etree.ElementTree as ET

LEGACY_BASE = 'https://ruslan-kurmashev.github.io/central-asia-autism-hub/'
NS = 'http://www.sitemaps.org/schemas/sitemap/0.9'
LANGS = ('ru', 'kk', 'en')
ET.register_namespace('', NS)


def tag(name):
    return f'{{{NS}}}{name}'


class Head(HTMLParser):
    def __init__(self, path):
        super().__init__(convert_charrefs=True)
        self.lang = ''
        self.in_head = False
        self.canonicals = []
        self.alternates = []
        self.noindex = False
        self.feed(path.read_text(encoding='utf-8'))

    def handle_starttag(self, name, raw):
        attrs = dict(raw)
        if name == 'html':
            self.lang = attrs.get('lang', '')
        if name == 'head':
            self.in_head = True
        if not self.in_head:
            return
        if name == 'meta' and attrs.get('name', '').lower() in ('robots', 'googlebot'):
            directives = re.split(r'[\s,]+', attrs.get('content', '').lower())
            self.noindex |= 'noindex' in directives or 'none' in directives
        if name == 'link':
            rel = attrs.get('rel', '').lower().split()
            if 'canonical' in rel:
                self.canonicals.append(attrs.get('href'))
            if 'alternate' in rel and 'hreflang' in attrs:
                self.alternates.append((attrs['hreflang'], attrs.get('href')))

    def handle_endtag(self, name):
        if name == 'head':
            self.in_head = False


def page_url(base, path):
    if path.name == 'index.html':
        return base if path.parent == Path('.') else base + path.parent.as_posix() + '/'
    return base + path.as_posix()


def check(root, base, clean=False):
    base = base.rstrip('/') + '/'
    home_prefix = base + ('kz/' if base == LEGACY_BASE else '')
    home = {lang + '-KZ': home_prefix + lang + '/' for lang in LANGS}
    home_group = {**home, 'x-default': base}
    home_urls = {base, *home.values()}
    pages = {page_url(base, f.relative_to(root)): Head(f) for f in root.rglob('*.html')}
    errors = []

    def fail(message):
        errors.append(message)

    if base not in pages or pages[base].canonicals != [home['ru-KZ']] or pages[base].noindex:
        fail('Root must remain indexable with the Russian homepage canonical')
    eligible = set()
    for url, page in pages.items():
        if page.noindex:
            if page.alternates:
                fail(f'Noindex page advertises hreflang: {url}')
            continue
        if url == base:
            continue
        if page.canonicals != [url]:
            fail(f'Indexable page must have exactly one self-canonical: {url}: {page.canonicals}')
            continue
        eligible.add(url)

    for url in sorted(eligible | ({base} if base in pages else set())):
        page = pages[url]
        alternates = dict(page.alternates)
        if len(alternates) != len(page.alternates):
            fail(f'Duplicate hreflang: {url}')
        if url in home_urls:
            if alternates != home_group:
                fail(f'Incorrect homepage alternate group: {url}')
        elif 'x-default' in alternates:
            fail(f'Non-homepage x-default: {url}')
        expected_lang = page.lang.split('-')[0].lower() + '-KZ'
        self_target = home['ru-KZ'] if url == base else url
        if expected_lang not in home or alternates.get(expected_lang) != self_target:
            fail(f'Missing self-referencing hreflang: {url}')
        for language, target in alternates.items():
            if language == 'x-default':
                continue
            if language not in home or target not in eligible:
                fail(f'Non-indexable or unknown alternate: {url}: {language} {target}')
                continue
            alternate = pages[target]
            if alternate.lang.split('-')[0].lower() != language.split('-')[0]:
                fail(f'Alternate language mismatch: {url}: {language} {target}')
            if dict(alternate.alternates) != alternates:
                fail(f'Non-reciprocal alternate group: {url}: {target}')

    index = ET.parse(root / 'sitemap-index.xml').getroot()
    if index.tag != tag('sitemapindex'):
        fail('Unexpected sitemap index format')
    children = [loc.text for loc in index.findall(f'{tag("sitemap")}/{tag("loc")}')]
    expected_children = {base + f.name for f in root.glob('sitemap-*.xml') if f.name != 'sitemap-index.xml'}
    if not children or len(children) != len(set(children)) or set(children) != expected_children:
        fail('Sitemap index does not match local sitemap files')

    seen = set()
    removed = []
    pending = []
    for loc in children:
        if not loc or not loc.startswith(base) or loc not in expected_children:
            fail(f'Unexpected child sitemap URL: {loc}')
            continue
        file = root / loc.removeprefix(base)
        tree = ET.parse(file)
        if tree.getroot().tag != tag('urlset'):
            fail(f'Invalid sitemap root: {file.name}')
            continue
        for entry in list(tree.getroot()):
            node = entry.find(tag('loc'))
            url = node.text if node is not None else None
            if url not in pages:
                fail(f'Sitemap URL has no rendered page: {url}')
            elif url in seen:
                fail(f'Duplicate sitemap URL: {url}')
            else:
                seen.add(url)
                if url not in eligible:
                    if clean and (url == base or pages[url].noindex):
                        tree.getroot().remove(entry)
                        removed.append(url)
                    else:
                        fail(f'Noncanonical/nonindexable URL in sitemap: {url}')
        pending.append((file, tree))
    final_urls = seen - set(removed)
    if not eligible or final_urls != eligible:
        fail(f'Sitemap coverage mismatch: missing={sorted(eligible - final_urls)[:10]}, extra={sorted(final_urls - eligible)[:10]}')
    if errors:
        raise ValueError(f'{len(errors)} SEO validation failures:\n' + '\n'.join(errors[:30]))
    if clean and removed:
        for file, tree in pending:
            tree.write(file, encoding='utf-8', xml_declaration=True)
    print(f'SEO OK: {len(pages)} HTML pages, {len(eligible)} canonical/indexable URLs, {len(removed)} sitemap exclusions, reciprocal hreflang verified')
    return len(eligible)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--root', type=Path, default=Path('dist'))
    parser.add_argument('--base', default=LEGACY_BASE)
    parser.add_argument('--clean', action='store_true', help='Remove known excluded routes from generated sitemap')
    args = parser.parse_args()
    try:
        check(args.root, args.base, args.clean)
    except (ValueError, OSError, ET.ParseError) as error:
        print(str(error), file=sys.stderr)
        sys.exit(1)


if __name__ == '__main__':
    main()
