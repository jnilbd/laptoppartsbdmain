#!/usr/bin/env python3
"""Upload share images from og-out/ to R2 (bucket site-media, key laptoppartsbd/og/<slug>.jpg). Skips ones already there."""
import json, os, sys, boto3
from concurrent.futures import ThreadPoolExecutor
c = json.load(open(os.path.expanduser('~/.secrets/r2.json')))
s3 = boto3.client('s3', endpoint_url=c['endpoint'], aws_access_key_id=c['id'], aws_secret_access_key=c['secret'], region_name='auto')
B = c.get('bucket', 'site-media'); D = os.path.join(os.path.dirname(__file__), '..', 'og-out')
have = set(); tok = None
while True:
    r = s3.list_objects_v2(Bucket=B, Prefix='laptoppartsbd/og/', **({'ContinuationToken': tok} if tok else {}))
    have |= {o['Key'] for o in r.get('Contents', [])}
    if not r.get('IsTruncated'): break
    tok = r['NextContinuationToken']
todo = [f for f in os.listdir(D) if f.endswith('.jpg') and 'laptoppartsbd/og/' + f not in have]
def up(f): s3.upload_file(os.path.join(D, f), B, 'laptoppartsbd/og/' + f, ExtraArgs={'ContentType': 'image/jpeg', 'CacheControl': 'public, max-age=31536000'})
with ThreadPoolExecutor(16) as ex: list(ex.map(up, todo))
print('uploaded', len(todo), 'already', len(have))
