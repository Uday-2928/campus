import urllib.request
import json

url = "http://localhost:20128/v1/messages"
headers = {
    "x-api-key": "sk-822c7bb6e627ef9e-841a09-74aec17a",
    "anthropic-version": "2023-06-01",
    "Content-Type": "application/json"
}
data = {
    "model": "my-combo",
    "max_tokens": 1024,
    "messages": [{"role": "user", "content": "Hello"}]
}

try:
    req = urllib.request.Request(url, data=json.dumps(data).encode(), headers=headers, method="POST")
    with urllib.request.urlopen(req) as response:
        res = json.loads(response.read())
        print("ANTHROPIC FORMAT SUCCESS:", str(res)[:200])
except Exception as e:
    print("ANTHROPIC FORMAT ERROR:", e)

# Try OpenAI format just in case
url2 = "http://localhost:20128/v1/chat/completions"
headers2 = {
    "Authorization": "Bearer sk-822c7bb6e627ef9e-841a09-74aec17a",
    "Content-Type": "application/json"
}
data2 = {
    "model": "my-combo",
    "max_tokens": 1024,
    "messages": [{"role": "user", "content": "Hello"}]
}

try:
    req = urllib.request.Request(url2, data=json.dumps(data2).encode(), headers=headers2, method="POST")
    with urllib.request.urlopen(req) as response:
        res = json.loads(response.read())
        print("OPENAI FORMAT SUCCESS:", str(res)[:200])
except Exception as e:
    print("OPENAI FORMAT ERROR:", e)

