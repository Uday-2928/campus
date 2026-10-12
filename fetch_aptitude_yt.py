import urllib.request
import re

urls = [
    "https://youtu.be/AFh1-fqdaf4",
    "https://youtu.be/o7pY9hCqDZk",
    "https://youtu.be/Qx73gH1kdfw"
]

for url in urls:
    try:
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        html = urllib.request.urlopen(req).read().decode('utf-8')
        title = re.search(r'<title>(.*?)</title>', html)
        print(f"{url} -> {title.group(1).replace(' - YouTube', '') if title else 'Unknown'}")
    except Exception as e:
        print(f"Error for {url}: {e}")
