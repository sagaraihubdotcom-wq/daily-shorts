#!/usr/bin/env python3
"""Direct publishing (no Zapier): YouTube Data API v3, Facebook Page video, Instagram Reel via Meta Graph API.
Secrets come ONLY from environment variables (never commit them):
  YT_CLIENT_ID, YT_CLIENT_SECRET, YT_REFRESH_TOKEN        (Google OAuth, scope youtube.upload + youtube)
  META_PAGE_TOKEN (long-lived Page access token), FB_PAGE_ID=1591267034063112, IG_USER_ID=17841405591836798
Hosts that must be allowed in the workspace: oauth2.googleapis.com, www.googleapis.com, upload.googleapis.com (or *.googleapis.com), graph.facebook.com, rupload.facebook.com
usage:
  publish_direct.py youtube  video.mp4 --title T --desc D [--thumb cover.jpg] [--tags a,b] [--loc '{"hi":{"title":"..","description":".."}}'] [--lang en]
  publish_direct.py facebook video_url --desc D [--title T]
  publish_direct.py instagram video_url --caption C [--cover cover_url]
"""
import argparse, json, os, sys, time, urllib.parse, urllib.request

def req(url, data=None, headers=None, method=None):
    r = urllib.request.Request(url, data=data, headers=headers or {}, method=method)
    try:
        with urllib.request.urlopen(r, timeout=300) as x: return x.status, dict(x.headers), x.read()
    except urllib.error.HTTPError as e: return e.code, dict(e.headers), e.read()

def yt_token():
    d = urllib.parse.urlencode({'client_id': os.environ['YT_CLIENT_ID'], 'client_secret': os.environ['YT_CLIENT_SECRET'], 'refresh_token': os.environ['YT_REFRESH_TOKEN'], 'grant_type': 'refresh_token'}).encode()
    s, h, b = req('https://oauth2.googleapis.com/token', d); j = json.loads(b)
    if 'access_token' not in j: sys.exit(f'google token error {s}: {j}')
    return j['access_token']

def youtube(a):
    tok = yt_token(); auth = {'Authorization': 'Bearer ' + tok}
    meta = {'snippet': {'title': a.title, 'description': a.desc, 'tags': (a.tags or '').split(',') if a.tags else [], 'categoryId': '27', 'defaultLanguage': a.lang, 'defaultAudioLanguage': a.lang},
            'status': {'privacyStatus': 'public', 'selfDeclaredMadeForKids': False, 'embeddable': True}}
    parts = 'snippet,status'
    if a.loc: meta['localizations'] = {k: {'title': v['title'], 'description': v['description']} for k, v in json.loads(a.loc).items()}; parts += ',localizations'
    size = os.path.getsize(a.video)
    s, h, b = req(f'https://www.googleapis.com/upload/youtube/v3/videos?uploadType=resumable&part={parts}', json.dumps(meta).encode(),
                  {**auth, 'Content-Type': 'application/json; charset=UTF-8', 'X-Upload-Content-Length': str(size), 'X-Upload-Content-Type': 'video/mp4'}, 'POST')
    if s != 200: sys.exit(f'youtube init {s}: {b[:300]}')
    s, h, b = req(h.get('Location') or h['location'], open(a.video, 'rb').read(), {**auth, 'Content-Type': 'video/mp4'}, 'PUT')
    if s not in (200, 201): sys.exit(f'youtube upload {s}: {b[:300]}')
    vid = json.loads(b)['id']
    if a.thumb:
        s, h, b = req(f'https://www.googleapis.com/upload/youtube/v3/thumbnails/set?videoId={vid}', open(a.thumb, 'rb').read(), {**auth, 'Content-Type': 'image/jpeg'}, 'POST')
        print('thumbnail', s)
    print('https://www.youtube.com/watch?v=' + vid)

def graph(path, params, method='POST'):
    params = {**params, 'access_token': os.environ['META_PAGE_TOKEN']}
    s, h, b = req(f'https://graph.facebook.com/v21.0/{path}', urllib.parse.urlencode(params).encode() if method == 'POST' else None, method=method) if method == 'POST' else req(f'https://graph.facebook.com/v21.0/{path}?' + urllib.parse.urlencode(params))
    return s, json.loads(b)

def facebook(a):
    p = {'file_url': a.video, 'description': a.desc}
    if a.title: p['title'] = a.title
    s, j = graph(os.environ.get('FB_PAGE_ID', '1591267034063112') + '/videos', p); print(s, j)

def instagram(a):
    ig = os.environ.get('IG_USER_ID', '17841405591836798')
    p = {'media_type': 'REELS', 'video_url': a.video, 'caption': a.caption, 'share_to_feed': 'true', 'is_ai_generated': 'true'}
    if a.cover: p['cover_url'] = a.cover
    s, j = graph(f'{ig}/media', p)
    if 'id' not in j: sys.exit(f'ig container {s}: {j}')
    cid = j['id']
    for _ in range(30):
        time.sleep(10); s, st = graph(cid, {'fields': 'status_code'}, 'GET')
        if st.get('status_code') == 'FINISHED': break
        if st.get('status_code') == 'ERROR': sys.exit(f'ig processing failed: {st}')
    s, j = graph(f'{ig}/media_publish', {'creation_id': cid})      # ONCE only
    print(s, j)

ap = argparse.ArgumentParser(); ap.add_argument('cmd', choices=['youtube', 'facebook', 'instagram']); ap.add_argument('video')
ap.add_argument('--title'); ap.add_argument('--desc', default=''); ap.add_argument('--thumb'); ap.add_argument('--tags'); ap.add_argument('--loc'); ap.add_argument('--lang', default='hi')
ap.add_argument('--caption', default=''); ap.add_argument('--cover')
a = ap.parse_args(); {'youtube': youtube, 'facebook': facebook, 'instagram': instagram}[a.cmd](a)
