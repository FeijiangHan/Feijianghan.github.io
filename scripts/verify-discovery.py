"""Validate rendered discovery files and metadata using only Python's stdlib."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit
from urllib.robotparser import RobotFileParser
from xml.etree import ElementTree as ET
import json
import re
import sys


class Metadata(HTMLParser):
    def __init__(self):
        super().__init__()
        self.title_count = 0
        self.descriptions = []
        self.canonicals = []
        self.links = []
        self.data = []
        self.in_json = False
        self.json_text = ''

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == 'title':
            self.title_count += 1
        if tag == 'meta' and attrs.get('name') == 'description':
            self.descriptions.append(attrs.get('content', ''))
        if tag == 'link' and attrs.get('rel') == 'canonical':
            self.canonicals.append(attrs['href'])
        if tag == 'a' and attrs.get('href'):
            self.links.append(attrs['href'])
        if tag == 'script' and attrs.get('type') == 'application/ld+json':
            self.in_json = True
            self.json_text = ''

    def handle_data(self, data):
        if self.in_json:
            self.json_text += data

    def handle_endtag(self, tag):
        if tag == 'script' and self.in_json:
            self.data.append(json.loads(self.json_text))
            self.in_json = False


site = Path(sys.argv[1] if len(sys.argv) > 1 else '_site')
paths = ['', 'notes/', 'reports/agentic-rl/', 'reports/embodied-ai-reading-plan.html',
         'reports/diffusion_tutorial.html', 'reports/ai-reviewer.html',
         'reports/llm_cs_rankings.html']
for path in paths:
    file = site / path
    if file.is_dir():
        file /= 'index.html'
    source = file.read_text()
    parsed = Metadata()
    parsed.feed(source)
    assert parsed.title_count == 1, (path, 'title count', parsed.title_count)
    assert len(parsed.descriptions) == 1 and parsed.descriptions[0], (path, 'description')
    assert parsed.canonicals == ['https://feijianghan.com/' + path], (path, parsed.canonicals)
    assert parsed.data, (path, 'missing structured data')
    assert '{% include' not in source, (path, 'unrendered include')
    assert '{{ entry.' not in source, (path, 'unrendered metadata')

home = (site / 'index.html').read_text()
for post in ('2115463997537255835', '6a300c2e00000000060363b6', '6983f11e000000000d009446'):
    assert post in home, ('missing community post', post)
assert '<h2 class="section-heading">Resources</h2>' in home
assert home.count('<h1') == 1 and 'href="/writing/"' not in home and 'href="/notes/"' in home
assert 'Community discussions</' not in home
assert 'href="/#resources"' in home
assert 'class="chinese-notes-scroll"' in home
assert 'class="resources-scroll"' in home
assert 'Browse all writing, tutorials, and reading guides' not in home
assert '以下 9 篇笔记均为中文' not in home
assert 'NLPer @ UMD' in home and 'NLPer @ UPenn' not in home
assert '>Misc<' not in home
assert 'October 2026' in home and 'Released <strong>ICA Lens</strong>' in home
data_dir = Path(__file__).resolve().parent.parent / '_data'
notes_yml = (data_dir / 'xiaohongshu.yml').read_text(encoding='utf-8')
note_ids = re.findall(r'^- id: (\S+)', notes_yml, re.M)
note_posts = re.findall(r'xiaohongshu\.com/discovery/item/([0-9a-f]{24})', notes_yml)
note_categories = set(re.findall(r'^- name: (.+)$', (data_dir / 'xiaohongshu-categories.yml').read_text(encoding='utf-8'), re.M))
used_categories = set(re.findall(r'^  category: (.+)$', notes_yml, re.M))
total = len(note_ids)
assert total and len(set(note_ids)) == total, 'duplicate Rednote note id'
assert len(note_posts) == total and len(set(note_posts)) == total, 'each note needs one unique discovery/item link'
assert used_categories <= note_categories, ('category missing from xiaohongshu-categories.yml', used_categories - note_categories)
described = len(re.findall(r'^  description: ', notes_yml, re.M))
assert home.count('data-note-id=') == total
notes = (site / 'notes/index.html').read_text()
assert notes.count('data-note-id=') == total
for rendered in (home, notes):
    assert 'Rednote blogs' in rendered
    assert rendered.count('class="note-english"') == total
    assert 'class="language-label">中文</span>' not in rendered
    assert '中文 Chinese' in rendered
    metadata = Metadata()
    metadata.feed(rendered)
    catalog = next(node for data in metadata.data for node in data.get('@graph', []) if node.get('@id') == 'https://feijianghan.com/notes/#catalog')
    assert len(catalog['itemListElement']) == total
    assert all(row['item']['alternateName'] for row in catalog['itemListElement'])
assert notes.count('class="note-description"') == described
for post in note_posts:
    assert post in home and post in notes, ('missing Chinese note', post)

class ResourceReferences(HTMLParser):
    def __init__(self):
        super().__init__()
        self.current = None
        self.links = {}
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == 'li' and 'resource-item' in attrs.get('class', '').split():
            self.current = attrs['id']
            self.links[self.current] = []
        if tag == 'a' and self.current:
            self.links[self.current].append(attrs.get('href', ''))
    def handle_endtag(self, tag):
        if tag == 'li':
            self.current = None

references = ResourceReferences()
references.feed(home)
for resource, post in [('agentic-rl', '2115463997537255835'), ('paperforge', '6a300c2e00000000060363b6'), ('best-papers', '6983f11e000000000d009446')]:
    assert any(post in url for url in references.links['resource-' + resource]), ('discussion mismatch', resource)
resource_count = len(re.findall(r'^- id: ', (data_dir / 'resources.yml').read_text(encoding='utf-8'), re.M))
assert len(references.links) == resource_count
assert 'diffusion_tutorial' not in home and 'ai-reviewer' not in home
guide = (site / 'reports/agentic-rl/index.html').read_text()
assert 'id="full-reading-outline"' in guide
assert guide.count('<section><h3>') == 9

robots = RobotFileParser()
robots.parse((site / 'robots.txt').read_text().splitlines())
for bot in ('Googlebot', 'bingbot', 'OAI-SearchBot'):
    assert robots.can_fetch(bot, 'https://feijianghan.com/notes/')
assert robots.site_maps() == ['https://feijianghan.com/sitemap.xml']

sitemap = ET.parse(site / 'sitemap.xml')
urls = [e.text for e in sitemap.iter() if e.tag.endswith('}loc')]
assert all(u.startswith('https://feijianghan.com/') for u in urls), urls
assert 'https://feijianghan.com/writing/' not in urls
for path in paths:
    assert 'https://feijianghan.com/' + path in urls, ('not in sitemap', path)
feed = ET.parse(site / 'writing-feed.xml')
assert len(feed.findall('.//item')) == 5
assert 'https://feijianghan.com/#resources' in (site / 'llms.txt').read_text()
assert 'https://feijianghan.com/writing/' not in (site / 'llms.txt').read_text()
assert '/#resources' in (site / 'writing/index.html').read_text(), 'missing /writing/ redirect'
print(f'Discovery verified: {len(paths)} pages with unique canonicals and valid JSON-LD; {resource_count} resources with correctly matched discussions; {total} Chinese notes; 9 static reading sessions; HTTPS sitemap, robots, directory, and feed.')
