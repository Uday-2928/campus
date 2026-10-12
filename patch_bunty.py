import re

path = 'src/services/nvidiaAIService.js'
with open(path, 'r', encoding='utf-8') as f:
    code = f.read()

# 1. Update callNvidiaLLM to use the public endpoint directly, and fallback to Gemini
new_callNvidiaLLM = """
export async function callNvidiaLLM(messages, options = {}) {
  const model = options.model || PRIMARY_MODEL;
  const maxTokens = options.max_tokens || 400;
  const temperature = options.temperature || 0.6;

  const payload = {
    model: "z-ai/glm-5.3", // Forcing GLM as per user earlier preference, or use default
    messages: messages,
    max_tokens: maxTokens,
    temperature: temperature
  };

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

  // Fallback to Gemini
  try {
    console.warn("Falling back to Gemini Chat...");
    const lastUserMessage = messages.filter(m => m.role === 'user').pop();
    const prompt = lastUserMessage ? lastUserMessage.content : "Hello";
    const res = await callGeminiLLM(prompt, 'GEMINI_API_KEY_PLACEHOLDER');
    if (res) {
      return { success: true, text: res, model: "gemini-fallback" };
    }
  } catch (err) {
    console.warn("Gemini Chat API failed: ", err);
  }

  // Graceful local fallback if offline or API failure
  return {
    success: false,
    text: getSmartLocalFallback(messages[messages.length - 1]?.content || ''),
    model: 'fallback-local',
    isFallback: true
  };
}
"""

# Replace the old `callNvidiaLLM` block
code = re.sub(
    r"export async function callNvidiaLLM\(messages, options = \{\}\) \{.*?\n(?=function getSmartLocalFallback|/\*\*|\n\n)",
    new_callNvidiaLLM.strip() + "\n\n",
    code,
    flags=re.DOTALL
)

# 2. Update getSmartLocalFallback to be randomized
new_fallback = """
function getSmartLocalFallback(query) {
  const q = query.toLowerCase();
  
  const randomGreetings = [
    "Hello! How can I assist with your career prep today?",
    "Hi there! Are you looking for internships or resume advice?",
    "Greetings! What career goals are we tackling right now?",
    "Hey! I'm Bunty, your Career AI. Ask me about jobs or skills."
  ];

  const randomGeneric = [
    "I'm currently running in offline fallback mode, but I can still tell you that reviewing your resume against the NVIDIA rubric is a great idea this week!",
    "It seems my cloud connection is resting. Make sure to keep your coding streak going while I reconnect!",
    "I'm operating on local circuits at the moment. Keep pushing forward with those mock interviews!",
    "Could you rephrase that? Or perhaps try asking me about 'internships' or 'skills'!"
  ];

  if (q.includes("hi") || q.includes("hello") || q.includes("hey")) {
    return randomGreetings[Math.floor(Math.random() * randomGreetings.length)];
  }

  if (q.includes("internship")) {
    return `Based on your Resume v1 (84% score, Python + OpenCV + C/C++), your #1 top match is NVIDIA Labs - AI Systems Research Intern (96% match, ₹185,000/mo). Deadline is in 5 days!`;
  }
  if (q.includes("skill") || q.includes("learn")) {
    return `Comparing your profile against 240+ campus AI/ML roles reveals two key gaps:\\n1. PyTorch TensorRT / Quantization\\n2. SQL & Relational Databases\\nClosing these two gaps will elevate your ATS score from 84% to 94%!`;
  }
  if (q.includes("campus") || q.includes("drive")) {
    return `With your 8.84 CGPA and ECE branch, you are eligible for 100% of campus placement drives! Google DeepMind (₹28-34 LPA, Oct 18) and Texas Instruments (₹22-26 LPA, Oct 20) are your top targets.`;
  }
  
  return randomGeneric[Math.floor(Math.random() * randomGeneric.length)];
}
"""

# Replace the old `getSmartLocalFallback` block
code = re.sub(
    r"function getSmartLocalFallback\(query\) \{.*?\n\}\n",
    new_fallback.strip() + "\n\n",
    code,
    flags=re.DOTALL
)

with open(path, 'w', encoding='utf-8') as f:
    f.write(code)

print("Patched Bunty's chat logic to use dual API + random fallback.")
