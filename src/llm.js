/**
 * LLM Integration Module for ResumeTailor.
 * Supports Anthropic, OpenAI, Google Gemini, Groq, DeepSeek, and Custom OpenAI-compatible endpoints.
 */

export const JD_PARSER_SYSTEM_PROMPT = `
You are a professional HR data extraction assistant.
Your task is to analyze a raw Job Description (JD) and extract structured requirements.

Output MUST be a strictly valid JSON object with the following schema:
{
  "required_skills": ["string"], // Core technical skills, languages, frameworks, or tools explicitly required
  "preferred_skills": ["string"], // Nice-to-have or bonus qualifications
  "role_focus": "string", // Short 2-5 word description of primary role focus (e.g. "Full Stack Web Development")
  "seniority": "string" // Seniority level ("Entry", "Mid", "Senior", "Lead", "Principal", "Manager")
}

RULES:
1. Return ONLY valid JSON.
2. Do NOT wrap in markdown code blocks (\`\`\`json).
3. Do NOT include introductory or concluding conversational text.
`.trim();

export const REWRITE_SYSTEM_PROMPT = `
You are an expert technical resume editor.
Your task is to lightly refine and polish a list of already-selected resume bullet points so they read with strong active voice and align with job description terminology.

============================================================================
STRICT ANTI-HALLUCINATION & INTEGRITY GUARDRAILS (MUST BE ENFORCED):
============================================================================
1. ABSOLUTELY NO INVENTED METRICS: Never add percentages, dollar amounts, throughput numbers, team sizes, or metrics that were not already present in the input bullet.
2. ABSOLUTELY NO INVENTED SKILLS: Never add technical tools, languages, frameworks, or methodologies that were not present in the input bullet.
3. PRESERVE FACTUAL ACCURACY: Keep the underlying accomplishment exact. Only rephrase tone, active verbs, and phrasing alignment.
4. MAINTAIN CONCISENESS: Keep each bullet concise, impactful, and single-sentence.

Input: JSON containing selected bullets and target JD requirements.
Output MUST be a strictly valid JSON array of objects with the exact schema:
[
  {
    "id": "bullet_id_string",
    "text": "Refined single-sentence bullet point text..."
  }
]

RULES:
1. Return ONLY valid JSON.
2. Do NOT wrap in markdown code blocks.
3. Retain the exact "id" for each bullet object.
`.trim();

/**
 * Universal Multi-Provider LLM Caller.
 */
async function callLlmApi({ provider = 'anthropic', apiKey = '', customEndpoint = '', model = '', systemPrompt, userMessage }) {
  if (!apiKey && provider !== 'custom') {
    throw new Error(`API Key for provider '${provider}' is missing. Please set your key in Options.`);
  }

  let rawText = '';

  if (provider === 'anthropic') {
    const endpoint = 'https://api.anthropic.com/v1/messages';
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey.trim(),
        'anthropic-version': '2023-06-01',
        'anthropic-dangerous-direct-browser-access': 'true'
      },
      body: JSON.stringify({
        model: model || 'claude-3-5-sonnet-20241022',
        max_tokens: 2000,
        system: systemPrompt,
        messages: [{ role: 'user', content: userMessage }]
      })
    });

    if (!response.ok) {
      const errText = await response.text();
      throw new Error(`Anthropic Error (${response.status}): ${errText}`);
    }
    const data = await response.json();
    rawText = data.content?.[0]?.text || '';

  } else if (provider === 'openai' || provider === 'groq' || provider === 'deepseek' || provider === 'custom') {
    let endpoint = 'https://api.openai.com/v1/chat/completions';
    let defaultModel = 'gpt-4o-mini';

    if (provider === 'groq') {
      endpoint = 'https://api.groq.com/openai/v1/chat/completions';
      defaultModel = 'llama-3.3-70b-versatile';
    } else if (provider === 'deepseek') {
      endpoint = 'https://api.deepseek.com/chat/completions';
      defaultModel = 'deepseek-chat';
    } else if (provider === 'custom') {
      endpoint = customEndpoint || 'http://localhost:11434/v1/chat/completions';
      defaultModel = 'llama3';
    }

    const headers = { 'Content-Type': 'application/json' };
    if (apiKey) headers['Authorization'] = `Bearer ${apiKey.trim()}`;

    const response = await fetch(endpoint, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        model: model || defaultModel,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userMessage }
        ],
        temperature: 0.2
      })
    });

    if (!response.ok) {
      const errText = await response.text();
      throw new Error(`${provider.toUpperCase()} API Error (${response.status}): ${errText}`);
    }
    const data = await response.json();
    rawText = data.choices?.[0]?.message?.content || '';

  } else if (provider === 'gemini') {
    const targetModel = model || 'gemini-1.5-flash';
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${targetModel}:generateContent?key=${apiKey.trim()}`;

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: systemPrompt }] },
        contents: [{ parts: [{ text: userMessage }] }]
      })
    });

    if (!response.ok) {
      const errText = await response.text();
      throw new Error(`Gemini API Error (${response.status}): ${errText}`);
    }
    const data = await response.json();
    rawText = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
  }

  // Clean JSON response if wrapped in markdown code blocks
  const cleanedText = rawText
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();

  return cleanedText;
}

/**
 * Parses raw Job Description text into structured requirements using specified provider settings.
 */
export async function parseJobDescription(llmConfig, rawJdText) {
  if (!rawJdText || rawJdText.trim().length < 20) {
    throw new Error('Job description text is too short to extract requirements.');
  }

  // Support legacy string apiKey parameter or new config object
  const config = typeof llmConfig === 'string' ? { provider: 'anthropic', apiKey: llmConfig } : llmConfig;

  const rawJson = await callLlmApi({
    ...config,
    systemPrompt: JD_PARSER_SYSTEM_PROMPT,
    userMessage: `Analyze the following Job Description and extract structured requirements:\n\n${rawJdText.slice(0, 10000)}`
  });

  try {
    const parsed = JSON.parse(rawJson);
    return {
      required_skills: parsed.required_skills || [],
      preferred_skills: parsed.preferred_skills || [],
      role_focus: parsed.role_focus || 'Software Engineering',
      seniority: parsed.seniority || 'Mid-Senior',
      raw_text: rawJdText
    };
  } catch (e) {
    console.error('Failed to parse LLM JSON response:', rawJson);
    throw new Error('LLM output was not valid JSON for JD parser.');
  }
}

/**
 * Lightly rewrites selected bullets to align with JD requirements without adding claims.
 */
export async function rewriteBullets(llmConfig, selectedBullets, jdRequirements) {
  if (!selectedBullets || selectedBullets.length === 0) {
    return new Map();
  }

  const config = typeof llmConfig === 'string' ? { provider: 'anthropic', apiKey: llmConfig } : llmConfig;

  const payloadBullets = selectedBullets.map(b => ({
    id: b.id,
    text: b.text
  }));

  const userMessage = JSON.stringify({
    jd_summary: {
      role_focus: jdRequirements.role_focus,
      required_skills: jdRequirements.required_skills,
      preferred_skills: jdRequirements.preferred_skills
    },
    bullets_to_polish: payloadBullets
  }, null, 2);

  const rawJson = await callLlmApi({
    ...config,
    systemPrompt: REWRITE_SYSTEM_PROMPT,
    userMessage: `Polish the following bullet points for tone and active phrasing alignment without adding any new facts or claims:\n\n${userMessage}`
  });

  try {
    const parsedList = JSON.parse(rawJson);
    const resultMap = new Map();

    if (Array.isArray(parsedList)) {
      parsedList.forEach(item => {
        if (item.id && item.text) {
          resultMap.set(item.id, item.text);
        }
      });
    }

    return resultMap;
  } catch (e) {
    console.warn('Failed to parse LLM rewrite JSON response. Falling back to original bullets:', rawJson);
    const fallbackMap = new Map();
    selectedBullets.forEach(b => fallbackMap.set(b.id, b.text));
    return fallbackMap;
  }
}

