import os
import re

path = 'src/services/nvidiaAIService.js'
with open(path, 'r', encoding='utf-8') as f:
    code = f.read()

geminiFunc = """
export async function callGeminiLLM(prompt, apiKey) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;
  const body = {
    contents: [{ parts: [{ text: prompt }] }],
    generationConfig: {
      temperature: 0.3,
      maxOutputTokens: 500,
      responseMimeType: 'application/json'
    }
  };

  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });

  if (!response.ok) {
    const err = await response.text();
    throw new Error('Gemini API Error: ' + err);
  }
  
  const data = await response.json();
  return data.candidates?.[0]?.content?.parts?.[0]?.text || '';
}
"""

if "callGeminiLLM" not in code:
    code = code.replace("export async function callNvidiaLLM", geminiFunc + "\nexport async function callNvidiaLLM")

# Find the old nvidiaLLM call
old_call = """    const res = await callNvidiaLLM([
      { role: 'system', content: 'You are an ATS Resume Reviewer. Output valid JSON only.' },
      { role: 'user', content: prompt }
    ], { max_tokens: 250, temperature: 0.3 });

    const jsonMatch = res.text?.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0]);"""

new_call = """    const geminiKey = 'GEMINI_API_KEY_PLACEHOLDER';
    const resText = await callGeminiLLM(prompt, geminiKey);
    const jsonMatch = resText.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0]);"""

code = code.replace(old_call, new_call)

with open(path, 'w', encoding='utf-8') as f:
    f.write(code)
print("Updated nvidiaAIService.js to use Gemini for Resume Analyzer.")
