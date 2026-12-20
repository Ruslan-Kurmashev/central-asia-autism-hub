"""Focused migration URL regression tests."""
import importlib.util
from pathlib import Path
import unittest

spec = importlib.util.spec_from_file_location('prepare', Path(__file__).with_name('prepare-custom-domain.py'))
prepare = importlib.util.module_from_spec(spec)
spec.loader.exec_module(prepare)


class MigrationTests(unittest.TestCase):
    def test_routes(self):
        cases = {
            'https://ruslan-kurmashev.github.io/central-asia-autism-hub/kz/ru/a/?q=x#heading': 'https://autismkz.com/ru/a/?q=x#heading',
            '/central-asia-autism-hub/kz/kk/parents/': '/kk/parents/',
            '/kz/en/a?x=3#id': '/en/a?x=3#id',
            '/central-asia-autism-hub/images/a.jpg': '/images/a.jpg',
            '/central-asia-autism-hub/downloads/x.pdf': '/downloads/x.pdf',
            '/central-asia-autism-hub/': '/',
            'https://ruslan-kurmashev.github.io/central-asia-autism-hub': 'https://autismkz.com/',
        }
        for old, new in cases.items():
            with self.subTest(old=old):
                self.assertEqual(prepare.rewrite(old), new)
                self.assertEqual(prepare.rewrite(new), new)

    def test_non_site_urls_and_metadata_unchanged(self):
        for value in (
            'https://github.com/Ruslan-Kurmashev/central-asia-autism-hub',
            'https://hits.sh/ruslan-kurmashev.github.io/central-asia-autism-hub.svg',
            'https://external.example/kz/ru/a/',
            'https://external.example/central-asia-autism-hub/downloads/x.pdf',
            'src/content/pages/kz/ru',
            'https://www.youtube-nocookie.com/embed/example',
            '#anchor',
        ):
            with self.subTest(value=value):
                self.assertEqual(prepare.rewrite(value), value)

    def test_cms_relative_preview_paths(self):
        old = '    preview_path: "kz/kk/{{fields.section}}/{{fields.slug}}/"\nfolder: "src/content/pages/kz/kk"\n'
        new = '    preview_path: "kk/{{fields.section}}/{{fields.slug}}/"\nfolder: "src/content/pages/kz/kk"\n'
        self.assertEqual(prepare.rewrite_cms_config(old), new)

    def test_output_path(self):
        self.assertEqual(prepare.target(Path('kz/ru/parents/index.html')), Path('ru/parents/index.html'))
        self.assertEqual(prepare.target(Path('downloads/kz/ru/a.pdf')), Path('downloads/kz/ru/a.pdf'))
        self.assertEqual(prepare.target(Path('index.html')), Path('index.html'))


if __name__ == '__main__':
    unittest.main()
