import urllib.request
import json
import sys

API_KEY = 'rnd_a2YTAIHHSg2xhcjW9qtPbJy4RNOk'
HEADERS = {
    'Accept': 'application/json',
    'Authorization': f'Bearer {API_KEY}'
}

# 1. Get Owner ID
req = urllib.request.Request('https://api.render.com/v1/owners', headers=HEADERS)
try:
    with urllib.request.urlopen(req) as response:
        owners = json.loads(response.read().decode())
        owner_id = owners[0]['owner']['id']
except Exception as e:
    sys.exit(1)

# 2. Create Web Service
payload = {
    'type': 'web_service',
    'name': 'talenthub',
    'ownerId': owner_id,
    'repo': 'https://github.com/sidharthsanthanam-dotcom/resume',
    'autoDeploy': 'yes',
    'rootDir': 'apps/seeker-portal',
    'serviceDetails': {
        'env': 'node',
        'plan': 'free',
        'envSpecificDetails': {
            'buildCommand': 'npm install && npm run build',
            'startCommand': 'npm run start'
        },
        'envVars': [
            {
                'key': 'NODE_ENV',
                'value': 'production'
            }
        ]
    }
}

req2 = urllib.request.Request(
    'https://api.render.com/v1/services',
    data=json.dumps(payload).encode('utf-8'),
    headers={**HEADERS, 'Content-Type': 'application/json'},
    method='POST'
)

try:
    with urllib.request.urlopen(req2) as response2:
        result = json.loads(response2.read().decode())
        print('Service created successfully!')
        print(json.dumps(result, indent=2))
except urllib.error.HTTPError as e:
    print(f'Error creating service: {e.code}')
    print(e.read().decode())
    sys.exit(1)
