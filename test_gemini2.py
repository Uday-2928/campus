import urllib.request
import json

# The key looks like a Google AI Studio API key - try v1 and different model
key = "GEMINI_API_KEY_PLACEHOLDER"

endpoints = [
    f"https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key={key}",
    f"https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key={key}",
    f"https://generativelanguage.googleapis.com/v1/models/gemini-pro:generateContent?key={key}",
    f"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key={key}",
]

payload = {
    "contents": [{"parts": [{"text": "Say hello in one word."}]}],
    "generationConfig": {"temperature": 0.1, "maxOutputTokens": 50}
}

for url in endpoints:
    model = url.split("/models/")[1].split(":")[0]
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
            print(f"SUCCESS with {model}: {text.strip()}")
            break
    except Exception as e:
        print(f"FAIL {model}: {str(e)[:80]}")
