import urllib.request
import re

urls = [
    "https://youtu.be/DOHD-8smkTs",
    "https://youtu.be/9qEMbbNGAGI",
    "https://youtu.be/SG6VYXLGUBk",
    "https://youtu.be/fHKPQEVCX-s",
    "https://youtu.be/cKeKp17afZw"
]

for url in urls:
    try:
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        html = urllib.request.urlopen(req).read().decode('utf-8')
        title = re.search(r'<title>(.*?)</title>', html)
        print(f"{url} -> {title.group(1).replace(' - YouTube', '') if title else 'Unknown'}")
    except Exception as e:
        print(f"Error for {url}: {e}")
