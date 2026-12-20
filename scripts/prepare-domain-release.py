#!/usr/bin/env python3
"""Create isolated release and old-host compatibility artifacts from validated builds."""
import argparse
import html
import importlib.util
import json
from pathlib import Path
import shutil

spec = importlib.util.spec_from_file_location('migration', Path(__file__).with_name('prepare-custom-domain.py'))
migration = importlib.util.module_from_spec(spec)
spec.loader.exec_module(migration)
ORIGIN = migration.ORIGIN

def check_output(source, output):
    if output.exists() or source == output or source in output.parents or output in source.parents:
        raise ValueError('Output must be a new independent directory')

def check_preview(preview):
    for relative in ('index.html', 'ru/index.html', 'kk/index.html', 'en/index.html',
                     '404.html', 'admin/index.html', '_headers', '_redirects', 'robots.txt'):
        if not (preview / relative).is_file():
            raise ValueError('Missing preview input: ' + relative)
    if 'X-Robots-Tag: noindex, nofollow' not in (preview / '_headers').read_text() or not any(
        line.strip() == 'Disallow: /' for line in (preview / 'robots.txt').read_text().splitlines()
    ):
        raise ValueError('Expected validated non-indexable preview')

def production(preview, output, indexable=False):
    preview, output = preview.resolve(), output.resolve()
    check_output(preview, output)
    check_preview(preview)
    shutil.copytree(preview, output)
    if indexable:
        (output / '_headers').write_text(
            '/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: no-referrer\n'
            '/admin\n  X-Robots-Tag: noindex, nofollow\n'
            '/admin/*\n  X-Robots-Tag: noindex, nofollow\n', encoding='utf-8')
        (output / 'robots.txt').write_text(
            f'User-agent: *\nAllow: /\n\nSitemap: {ORIGIN}/sitemap-index.xml\n', encoding='utf-8')
    return {'indexable': indexable, 'files': sum(p.is_file() for p in output.rglob('*'))}

COPY = {
    'ru': ('Страница переехала', 'Перейти на новую страницу'),
    'kk': ('Бет жаңа мекенжайға көшті', 'Жаңа бетке өту'),
    'en': ('This page has moved', 'Open the new page'),
}

def redirect_html(url, lang):
    safe = html.escape(url, quote=True)
    literal = json.dumps(url).replace('<', '\\u003c')
    title, label = COPY[lang]
    # The fixed route target cannot be supplied by a visitor. Query and hash are preserved
    # by the script when present. Instant meta refresh and a link remain without JavaScript.
    return (
        f'<!doctype html>\n<html lang="{lang}">\n<head>\n'
        '<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n'
        '<meta name="referrer" content="no-referrer">\n'
        f'<title>{title} - Autism Hub Kazakhstan</title>\n'
        f'<link rel="canonical" href="{safe}">\n'
        f'<script>if(location.search||location.hash)location.replace({literal}+location.search+location.hash)</script>\n'
        f'<meta http-equiv="refresh" content="0;url={safe}">\n'
        f'</head>\n<body><main><h1>{title}</h1><p><a href="{safe}">{label}</a></p></main></body>\n</html>\n'
    )

def legacy(source, preview, output):
    source, preview, output = source.resolve(), preview.resolve(), output.resolve()
    check_output(source, output)
    check_output(preview, output)
    check_preview(preview)
    mappings = []
    for file in sorted(source.rglob('*.html')):
        relative = file.relative_to(source)
        if relative == Path('404.html') or relative.parts[0] == 'admin':
            continue
        mapped = migration.target(relative)
        if relative == Path('index.html'):
            lang = 'ru'
        elif mapped != relative and mapped.parts[0] in migration.LANGS:
            lang = mapped.parts[0]
        else:
            raise ValueError('Unmapped legacy HTML: ' + str(relative))
        if not (preview / mapped).is_file():
            raise ValueError('Missing redirect target: ' + str(mapped))
        mappings.append((relative, ORIGIN + migration.page_url(mapped), lang))
    required = {Path('index.html'), *(Path('kz') / lang / 'index.html' for lang in migration.LANGS)}
    if not required.issubset({entry[0] for entry in mappings}):
        raise ValueError('Incomplete legacy source')
    # Preserve downloadable files, assets, admin, robots, sitemap and the genuine 404.
    shutil.copytree(source, output)
    for relative, url, lang in mappings:
        (output / relative).write_text(redirect_html(url, lang), encoding='utf-8')
    return {'redirect_pages': len(mappings)}

if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('mode', choices=('production', 'legacy'))
    parser.add_argument('--source', type=Path, default=Path('dist'))
    parser.add_argument('--preview', type=Path, default=Path('dist-custom-domain'))
    parser.add_argument('--output', type=Path, required=True)
    parser.add_argument('--indexable', action='store_true')
    args = parser.parse_args()
    if args.mode == 'legacy' and args.indexable:
        parser.error('--indexable is only for production')
    result = production(args.preview, args.output, args.indexable) if args.mode == 'production' else legacy(args.source, args.preview, args.output)
    print(json.dumps(result, indent=2))
