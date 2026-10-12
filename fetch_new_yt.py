import urllib.request
import re

url = "https://youtu.be/z2HFclpQHWc"
try:
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    html = urllib.request.urlopen(req).read().decode('utf-8')
    title = re.search(r'<title>(.*?)</title>', html)
    print(f"{url} -> {title.group(1).replace(' - YouTube', '') if title else 'Unknown'}")
except Exception as e:
    print(f"Error for {url}: {e}")
