import re
import json

path = 'src/data/mockData.js'
with open(path, 'r', encoding='utf-8') as f:
    code = f.read()

# Add externalLinks to existing opportunities
replacements = [
    (
        '"organization": "NVIDIA Labs",',
        '"organization": "NVIDIA",\n      externalLink: "https://www.linkedin.com/jobs/search?keywords=NVIDIA%20Internship",',
    ),
    (
        '"organization": "Google DeepMind",',
        '"organization": "Google DeepMind",\n      externalLink: "https://www.linkedin.com/jobs/search?keywords=Google%20DeepMind",',
    ),
    (
        '"organization": "Texas Instruments",',
        '"organization": "Texas Instruments",\n      externalLink: "https://www.naukri.com/texas-instruments-jobs",',
    ),
    (
        '"title": "Microsoft & OpenAI GenAI Hackathon",',
        '"title": "Microsoft & OpenAI GenAI Hackathon",\n      externalLink: "https://unstop.com/hackathons",',
    ),
    (
        '"organization": "Ministry of Electronics & IT",',
        '"organization": "Ministry of Electronics & IT",\n      externalLink: "https://www.naukri.com/government-jobs",',
    ),
    (
        '"organization": "National Informatics Centre",',
        '"organization": "National Informatics Centre",\n      externalLink: "https://www.naukri.com/nic-jobs",',
    ),
    (
        '"organization": "Indian Space Research Organisation (ISRO)",',
        '"organization": "Indian Space Research Organisation (ISRO)",\n      externalLink: "https://www.naukri.com/isro-jobs",',
    )
]

for old, new in replacements:
    code = code.replace(old, new)

with open(path, 'w', encoding='utf-8') as f:
    f.write(code)

print("Injected real LinkedIn, Naukri, and Unstop links into mockData.js!")
