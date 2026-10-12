import urllib.request
import json

# This key starts with AQ. which is a Google AI Studio / Gemini format
# Let's check what models are available with this key
key = "GEMINI_API_KEY_PLACEHOLDER"

# List models first
list_url = f"https://generativelanguage.googleapis.com/v1beta/models?key={key}"
req = urllib.request.Request(list_url, method="GET")
try:
    with urllib.request.urlopen(req) as resp:
        data = json.loads(resp.read())
        models = [m["name"] for m in data.get("models", [])]
        print("Available models:")
        for m in models[:10]:
            print(f"  {m}")
except Exception as e:
    print(f"List models error: {e}")

# Also try the AI Studio specific endpoint pattern
urls_to_try = [
    (f"https://aistudio.googleapis.com/v1beta/models/gemini-pro:generateContent?key={key}", "aistudio-gemini-pro"),
    (f"https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-pro:generateContent?key={key}", "gemini-1.5-pro"),
    (f"https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key={key}", "gemini-1.5-flash-latest"),
]

payload = {
    "contents": [{"parts": [{"text": "Say hello."}]}],
}

for url, name in urls_to_try:
    req = urllib.request.Request(
        url,
        data=json.dumps(payload).encode(),
        headers={"Content-Type": "application/json"},
        method="POST"
    )
    try:
        with urllib.request.urlopen(req) as resp:
            data = json.loads(resp.read())
            text = data["candidates"][0]["content"]["parts"][0]["text"]
            print(f"SUCCESS {name}: {text.strip()}")
    except Exception as e:
        print(f"FAIL {name}: {str(e)[:100]}")
