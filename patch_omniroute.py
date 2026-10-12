import re

path = 'src/services/nvidiaAIService.js'
with open(path, 'r', encoding='utf-8') as f:
    code = f.read()

omniroute_fn = """
export async function callOmnirouteLLM(messages, options = {}) {
  const url = "http://localhost:20128/v1/messages";
  
  // Format for Anthropic Messages API
  const systemMessage = messages.find(m => m.role === 'system')?.content || '';
  const userMessages = messages.filter(m => m.role !== 'system').map(m => ({
    role: m.role,
    content: m.content
  }));

  const payload = {
    model: "my-combo",
    max_tokens: options.max_tokens || 1024,
    system: systemMessage,
    messages: userMessages
  };

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'x-api-key': 'sk-822c7bb6e627ef9e-841a09-74aec17a',
      'anthropic-version': '2023-06-01',
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    const err = await response.text();
    throw new Error('Omniroute API Error: ' + err);
  }

  const data = await response.json();
  return data.content[0].text;
}
"""

# Insert the Omniroute function before callNvidiaLLMForATS
code = code.replace("export async function callNvidiaLLMForATS", omniroute_fn.strip() + "\n\nexport async function callNvidiaLLMForATS")

# Patch ATS logic:
# It currently has:
#    let resText = '';
#    try {
#      resText = await callNvidiaLLMForATS(prompt, nvidiaKey);
#    } catch (nvidiaErr) {
#      console.warn("NVIDIA failed, falling back to Gemini:", nvidiaErr);
#      resText = await callGeminiLLM(prompt, geminiKey);
#    }
ats_try_block_old = """
    let resText = '';
    try {
      resText = await callNvidiaLLMForATS(prompt, nvidiaKey);
    } catch (nvidiaErr) {
      console.warn("NVIDIA failed, falling back to Gemini:", nvidiaErr);
      resText = await callGeminiLLM(prompt, geminiKey);
    }
"""

ats_try_block_new = """
    let resText = '';
    try {
      console.warn("Attempting Primary (Omniroute)...");
      resText = await callOmnirouteLLM([
        { role: "system", content: "You are an ATS evaluation assistant. Return only valid JSON." },
        { role: "user", content: prompt }
      ]);
    } catch (omniErr) {
      console.warn("Omniroute failed, falling back to NVIDIA:", omniErr);
      try {
        resText = await callNvidiaLLMForATS(prompt, nvidiaKey);
      } catch (nvidiaErr) {
        console.warn("NVIDIA failed, falling back to Gemini:", nvidiaErr);
        resText = await callGeminiLLM(prompt, geminiKey);
      }
    }
"""
code = code.replace(ats_try_block_old.strip(), ats_try_block_new.strip())

# Patch Bunty (callNvidiaLLM) logic:
bunty_try_block_old = """
  try {
    const response = await fetch("https://integrate.api.nvidia.com/v1/chat/completions", {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer NVIDIA_API_KEY_PLACEHOLDER`
      },
      body: JSON.stringify(payload)
    });

    if (response.ok) {
      const data = await response.json();
      const content = data.choices?.[0]?.message?.content;
      if (content && content.trim()) {
        return { success: true, text: content.trim(), model: payload.model };
      }
    } else {
      console.warn("Nvidia Chat API error: ", await response.text());
    }
  } catch (err) {
    console.warn(`NVIDIA Chat API failed: `, err);
  }
"""

bunty_try_block_new = """
  // Primary to Omniroute
  try {
    console.warn("Bunty attempting Primary (Omniroute)...");
    const omniRes = await callOmnirouteLLM(messages, { max_tokens: maxTokens });
    if (omniRes) {
      return { success: true, text: omniRes.trim(), model: "omniroute-my-combo" };
    }
  } catch (omniErr) {
    console.warn("Omniroute Chat API failed: ", omniErr);
  }

  // Secondary to NVIDIA
  try {
    console.warn("Bunty falling back to Secondary (NVIDIA)...");
    const response = await fetch("https://integrate.api.nvidia.com/v1/chat/completions", {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer NVIDIA_API_KEY_PLACEHOLDER`
      },
      body: JSON.stringify(payload)
    });

    if (response.ok) {
      const data = await response.json();
      const content = data.choices?.[0]?.message?.content;
      if (content && content.trim()) {
        return { success: true, text: content.trim(), model: payload.model };
      }
    } else {
      console.warn("Nvidia Chat API error: ", await response.text());
    }
  } catch (err) {
    console.warn(`NVIDIA Chat API failed: `, err);
  }
"""

# Be careful replacing bunty's try block, as there might be exact matches needed.
# Since my previous patch created bunty's try block, I will replace it using regex.

import re
code = re.sub(r'try \{\s*const response = await fetch\("https://integrate\.api\.nvidia\.com/v1/chat/completions".*?console\.warn\(`NVIDIA Chat API failed: `, err\);\s*\}', bunty_try_block_new.strip(), code, flags=re.DOTALL)

with open(path, 'w', encoding='utf-8') as f:
    f.write(code)

print("Patched 3-tier routing strategy!")
