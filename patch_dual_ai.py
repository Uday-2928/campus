import re

path = 'src/services/nvidiaAIService.js'
with open(path, 'r', encoding='utf-8') as f:
    code = f.read()

nvidia_function = """
export async function callNvidiaLLM(prompt, apiKey) {
  const url = "https://integrate.api.nvidia.com/v1/chat/completions";
  const body = {
    model: "z-ai/glm-5.3",
    messages: [
      { role: "system", content: "You are an ATS evaluation assistant. Return only valid JSON." },
      { role: "user", content: prompt }
    ],
    temperature: 0.5,
    max_tokens: 1024
  };

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(body)
  });

  if (!response.ok) {
    const err = await response.text();
    throw new Error('NVIDIA API Error: ' + err);
  }

  const data = await response.json();
  return data.choices[0].message.content;
}

export async function callGeminiLLM
"""

code = code.replace("export async function callGeminiLLM", nvidia_function.strip())

# Now replace the try block in analyzeResumeAndGiveCorrections
old_try_block = """
    const geminiKey = 'GEMINI_API_KEY_PLACEHOLDER';
    const resText = await callGeminiLLM(prompt, geminiKey);
    const jsonMatch = resText.match(/\\{[\\s\\S]*\\}/);
"""

new_try_block = """
    const nvidiaKey = 'NVIDIA_API_KEY_PLACEHOLDER';
    const geminiKey = 'GEMINI_API_KEY_PLACEHOLDER';
    
    let resText = '';
    try {
      resText = await callNvidiaLLM(prompt, nvidiaKey);
    } catch (nvidiaErr) {
      console.warn("NVIDIA failed, falling back to Gemini:", nvidiaErr);
      resText = await callGeminiLLM(prompt, geminiKey);
    }
    
    const jsonMatch = resText.match(/\\{[\\s\\S]*\\}/);
"""

code = code.replace(old_try_block.strip(), new_try_block.strip())

with open(path, 'w', encoding='utf-8') as f:
    f.write(code)
print("Added Nvidia primary & Gemini secondary!")
