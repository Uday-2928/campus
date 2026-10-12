import re

path = 'src/services/nvidiaAIService.js'
with open(path, 'r', encoding='utf-8') as f:
    code = f.read()

# 1. Rename the newly injected function
# We know it looks like: export async function callNvidiaLLM(prompt, apiKey)
code = re.sub(
    r'export async function callNvidiaLLM\(prompt, apiKey\)',
    'export async function callNvidiaLLMForATS(prompt, apiKey)',
    code,
    count=1
)

# 2. Update the call site in the try-catch block
code = re.sub(
    r'resText = await callNvidiaLLM\(prompt, nvidiaKey\);',
    'resText = await callNvidiaLLMForATS(prompt, nvidiaKey);',
    code,
    count=1
)

with open(path, 'w', encoding='utf-8') as f:
    f.write(code)

print("Renamed callNvidiaLLM to callNvidiaLLMForATS to fix duplicate export error.")
