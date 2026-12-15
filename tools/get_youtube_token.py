#!/usr/bin/env python3
"""One-time helper: run on YOUR computer (not in the cloud) to get a YouTube refresh token.
Usage:  python get_youtube_token.py client_secret.json
Opens a browser, you log in and press Allow, then it prints YT_CLIENT_ID, YT_CLIENT_SECRET, YT_REFRESH_TOKEN.
Keep those three values private (never put them in a public repo or chat)."""
import json, sys, subprocess
try:
    from google_auth_oauthlib.flow import InstalledAppFlow
except ImportError:
    subprocess.check_call([sys.executable, "-m", "pip", "install", "google-auth-oauthlib"])
    from google_auth_oauthlib.flow import InstalledAppFlow

SCOPES = ["https://www.googleapis.com/auth/youtube.upload", "https://www.googleapis.com/auth/youtube"]
path = sys.argv[1]
flow = InstalledAppFlow.from_client_secrets_file(path, SCOPES)
creds = flow.run_local_server(port=0, access_type="offline", prompt="consent")
cfg = json.load(open(path)); cfg = cfg.get("installed") or cfg.get("web")
print("\nYT_CLIENT_ID=" + cfg["client_id"])
print("YT_CLIENT_SECRET=" + cfg["client_secret"])
print("YT_REFRESH_TOKEN=" + creds.refresh_token)
