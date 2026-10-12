import re

path = 'src/App.jsx'
with open(path, 'r', encoding='utf-8') as f:
    code = f.read()

# Replace direct state setters with a ternary that checks for externalLink
# We want to replace all occurrences of `setSelectedDetailsOpp(opp)` with `opp.externalLink ? window.open(opp.externalLink, '_blank') : setSelectedDetailsOpp(opp)`
code = code.replace("setSelectedDetailsOpp(opp)", "opp.externalLink ? window.open(opp.externalLink, '_blank') : setSelectedDetailsOpp(opp)")
code = code.replace("setSelectedApplyOpp(opp)", "opp.externalLink ? window.open(opp.externalLink, '_blank') : setSelectedApplyOpp(opp)")

with open(path, 'w', encoding='utf-8') as f:
    f.write(code)

print("Patched App.jsx to handle external links!")
