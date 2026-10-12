import urllib.request
import json

key = "GEMINI_API_KEY_PLACEHOLDER"
url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key={key}"

payload = {
    "contents": [{"parts": [{"text": "Return only JSON: {\"status\": \"working\", \"message\": \"Gemini API is active\"}"}]}],
    "generationConfig": {"temperature": 0.1, "maxOutputTokens": 100}
}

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
        print(f"SUCCESS: API is working!")
        print(f"Response: {text[:200]}")
except Exception as e:
    print(f"ERROR: {e}")
