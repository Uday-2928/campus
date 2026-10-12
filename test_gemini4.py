import urllib.request
import json

key = "GEMINI_API_KEY_PLACEHOLDER"

# Use the correct model names from the list
models_to_try = [
    "gemini-2.5-flash",
    "gemini-flash-latest", 
    "gemini-flash-lite-latest",
    "gemini-2.5-flash-lite",
]

payload = {
    "contents": [{"parts": [{"text": "Say hello in one word."}]}],
    "generationConfig": {"temperature": 0.1, "maxOutputTokens": 50}
}

for model in models_to_try:
    url = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent?key={key}"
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
            print(f"SUCCESS {model}: {text.strip()}")
    except Exception as e:
        print(f"FAIL {model}: {str(e)[:100]}")
