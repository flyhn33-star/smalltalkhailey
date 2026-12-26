"""Collect design / 3D printing news for The Fluent Me (작업실 · 인사이트).

Runs once a day (GitHub Actions). Keeps only title, link, source, a short
excerpt and the feed's own image link (shown with credit, linked to the source).
Also picks ~10 English keywords from today's stories (glossary.py) for the quiz.
Writes news/feed.json. Standard library only.
"""
import json, os, re, sys, html, hashlib, datetime, time, urllib.request, urllib.parse
import xml.etree.ElementTree as ET
from email.utils import parsedate_to_datetime
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from glossary import GLOSS

FEEDS = [
    ('Dezeen', 'design', 'https://www.dezeen.com/feed/'),
    ('designboom', 'design', 'https://www.designboom.com/feed/'),
    ('Yanko Design', 'design', 'https://www.yankodesign.com/feed/'),
    ('Design Milk', 'design', 'https://design-milk.com/feed/'),
    ('Colossal', 'design', 'https://www.thisiscolossal.com/feed/'),
    ('Creative Bloq', 'design', 'https://www.creativebloq.com/feeds/all'),
    ('3D Printing Industry', '3d', 'https://3dprintingindustry.com/feed/'),
    ('VoxelMatters', '3d', 'https://www.voxelmatters.com/feed/'),
]
SKIP_CAT = re.compile(r'\b(deals?|shop|sponsored|giveaway|jobs?)\b', re.I)
BASIC = {'design', 'designer', 'product', 'home', 'light', 'team', 'user', 'company', 'create', 'space', 'project',
         'experience', 'print', 'printing', 'printer', 'colour', 'color', 'feature', 'price', 'cost', 'everyday', 'digital', 'AI'}
NS = {'media': 'http://search.yahoo.com/mrss/', 'content': 'http://purl.org/rss/1.0/modules/content/'}
KST = datetime.timezone(datetime.timedelta(hours=9))
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, '..', 'news', 'feed.json')
MAX_ITEMS, KEEP_DAYS, PER_FEED = 60, 14, 6


def get(url):
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (FluentMe insight reader; once a day)'})
    with urllib.request.urlopen(req, timeout=25) as r:
        return r.read()


def text(h):
    h = re.sub(r'(?is)<(script|style).*?</\1>', ' ', h or '')
    h = re.sub(r'(?is)<p[^>]*>\s*The post .*?appeared first on.*?</p>', ' ', h)
    h = re.sub(r'(?s)<[^>]+>', ' ', h)
    h = html.unescape(h)
    h = re.sub(r'The post .* appeared first on .*$', '', h)
    h = re.sub(r'\[\s*(…|&#8230;|\.\.\.)\s*\]', '…', h)
    return re.sub(r'\s+', ' ', h).strip()


def cut(s, n):
    if len(s) <= n:
        return s
    s = s[:n].rsplit(' ', 1)[0]
    return s.rstrip(',;:–-') + '…'


def image(it, desc, content):
    for tag in ('media:content', 'media:thumbnail'):
        for m in it.findall(tag, NS):
            u = m.get('url', '')
            if u and (m.get('medium', 'image') == 'image' or re.search(r'\.(jpe?g|png|webp)', u, re.I)):
                return u
    e = it.find('enclosure')
    if e is not None and 'image' in (e.get('type') or ''):
        return e.get('url')
    for h in (desc, content):
        m = re.search(r'<img[^>]+src="(https?://[^"]+)"', h or '')
        if m:
            return html.unescape(m.group(1))
    return ''


def parse(src, cat, raw):
    root = ET.fromstring(raw)
    out = []
    for it in root.iter('item'):
        cats = ' '.join((c.text or '') for c in it.findall('category'))
        if SKIP_CAT.search(cats):
            continue
        t = text(it.findtext('title') or '')
        u = (it.findtext('link') or '').strip()
        if not t or not u.startswith('http'):
            continue
        u = re.sub(r'\?utm_[^#]*', '', u)
        desc = it.findtext('description') or ''
        content = it.findtext('content:encoded', default='', namespaces=NS)
        try:
            d = parsedate_to_datetime(it.findtext('pubDate')).astimezone(KST)
        except Exception:
            d = datetime.datetime.now(KST)
        x = text(desc) or text(content)
        if x.startswith(t):
            x = x[len(t):].lstrip(' .:–-')
        out.append({'id': hashlib.sha1(u.encode()).hexdigest()[:10], 't': t, 'u': u, 's': src, 'c': cat,
                    'd': d.strftime('%Y-%m-%d %H:%M'), 'x': cut(x, 220), 'i': image(it, desc, content)})
        if len(out) >= PER_FEED:
            break
    return out


def forms(w):
    if w.isupper():
        return re.compile(r'\b(' + re.escape(w) + r's?)\b')
    b = re.escape(w)
    alts = [b, b + 's', b + 'es', b + 'd', b + 'ed', b + 'ing']
    if w.endswith('e'):
        alts.append(re.escape(w[:-1]) + 'ing')
    if w.endswith('y'):
        alts += [re.escape(w[:-1]) + 'ies', re.escape(w[:-1]) + 'ied']
    return re.compile(r'\b(' + '|'.join(alts) + r')\b', re.I)


def sentence(txt, m):
    j = txt.rfind('. ', 0, m.start())
    a = j + 2 if j >= 0 else 0
    b = txt.find('. ', m.end())
    s = txt[a:(b + 1 if b > 0 else len(txt))].strip()
    if len(s) > 200:
        st = max(m.start() - a - 90, 0)
        s = ('…' if st else '') + cut(s[st:], 190)
    return s


def pick(items, recent):
    P = {w: forms(w) for w in GLOSS}
    found, used_item = [], {}
    for it in items:
        txt = it['t'] + '. ' + it['x']
        for w, rx in P.items():
            m = rx.search(txt)
            if m:
                found.append((w in BASIC, w in recent, it['d'][:10], w, m.group(1), sentence(txt, m), it['id']))
    found.sort(key=lambda f: (f[0], f[1], ''.join(chr(255 - ord(c)) for c in f[2])))
    out, seen = [], set()
    for b, r, d, w, f, ex, iid in found:
        if w in seen or used_item.get(iid, 0) >= 2:
            continue
        seen.add(w)
        used_item[iid] = used_item.get(iid, 0) + 1
        out.append({'w': w, 'f': f, 'k': GLOSS[w], 'ex': ex, 'id': iid})
        if len(out) >= 10:
            break
    return out


def tr(s):
    # free MyMemory API (no key, about 5000 characters a day): English -> Korean
    q = urllib.parse.urlencode({'q': s[:480], 'langpair': 'en|ko'})
    d = json.loads(get('https://api.mymemory.translated.net/get?' + q))
    t = (d.get('responseData') or {}).get('translatedText') or ''
    if str(d.get('responseStatus')) != '200' or d.get('quotaFinished') or 'MYMEMORY WARNING' in t.upper():
        raise RuntimeError('translate quota')
    return html.unescape(t).strip()


def korean(items):
    # Korean title + summary for the story picks: the newest 8 design and 6 3D items
    want = [i for i in items if i['c'] == 'design'][:8] + [i for i in items if i['c'] != 'design'][:6]
    n = 0
    for i in want:
        if i.get('kt'):
            continue
        try:
            i['kt'] = tr(i['t'])
            i['kx'] = tr(i['x']) if i.get('x') else ''
            n += 1
            time.sleep(1)
        except Exception as e:
            print('korean stopped:', str(e)[:80])
            break
    print(n, 'translated')


def main():
    old = {}
    if os.path.exists(OUT):
        try:
            old = json.load(open(OUT, encoding='utf-8'))
        except Exception:
            old = {}
    fresh, errs = [], []
    for src, cat, url in FEEDS:
        try:
            fresh += parse(src, cat, get(url))
        except Exception as e:
            errs.append(src + ': ' + str(e)[:80])
    byid = {i['id']: i for i in old.get('items', [])}
    for i in fresh:
        o = byid.get(i['id'])
        if o and o.get('kt'):
            i['kt'], i['kx'] = o['kt'], o.get('kx', '')
        byid[i['id']] = i
    items = sorted(byid.values(), key=lambda i: i['d'], reverse=True)[:MAX_ITEMS]
    korean(items)
    today = datetime.datetime.now(KST).strftime('%Y-%m-%d')
    days = {k: v for k, v in (old.get('days') or {}).items() if k != today}
    recent = {w['w'] for k in sorted(days)[-5:] for w in days[k]['words']}
    pool = [i for i in items if i['d'][:10] >= (datetime.datetime.now(KST) - datetime.timedelta(days=2)).strftime('%Y-%m-%d')]
    if len(pool) < 12:
        pool = items[:20]
    if items:
        days[today] = {'words': pick(pool, recent)}
    days = {k: days[k] for k in sorted(days)[-KEEP_DAYS:]}
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    json.dump({'v': 1, 'at': datetime.datetime.now(KST).strftime('%Y-%m-%d %H:%M'), 'items': items, 'days': days, 'errors': errs},
              open(OUT, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print(len(fresh), 'new from feeds,', len(items), 'kept,', len(days.get(today, {}).get('words', [])), 'words', errs)


if __name__ == '__main__':
    main()
