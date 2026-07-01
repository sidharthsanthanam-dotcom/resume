import urllib.request
import json

API_KEY = 'rnd_a2YTAIHHSg2xhcjW9qtPbJy4RNOk'
HEADERS = {
    'Accept': 'application/json',
    'Authorization': f'Bearer {API_KEY}'
}

req = urllib.request.Request('https://api.render.com/v1/services', headers=HEADERS)
services = json.loads(urllib.request.urlopen(req).read().decode())

for s in services:
    service_id = s['service']['id']
    print(f"Triggering deploy for {s['service']['name']}...")
    deploy_req = urllib.request.Request(
        f'https://api.render.com/v1/services/{service_id}/deploys',
        data=b'',
        headers={**HEADERS, 'Content-Type': 'application/json'},
        method='POST'
    )
    urllib.request.urlopen(deploy_req)

print('Successfully triggered deploy on Render for all services!')
