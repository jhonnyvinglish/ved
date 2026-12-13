const express = require('express');
const cors = require('cors');
const axios = require('axios');
const Groq = require('groq-sdk');
require('dotenv').config();

/**
 * PrepAI Hackathon Backend (Fixed & Enhanced)
 * ------------------------------------------
 * Supports: Gemini, OpenAI, and Groq.
 * Also serves frontend files from the current directory.
 */

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname)); // Serve frontend files (index.html, etc.)

const PORT = process.env.PORT || 3000;

// Initialize Groq if key exists
let groqClient = null;
if (process.env.GROQ_API_KEY) {
  groqClient = new Groq({ apiKey: process.env.GROQ_API_KEY });
}

// AI Provider toggle: 'gemini', 'openai', or 'groq'
const AI_PROVIDER = (process.env.AI_PROVIDER || 'gemini').toLowerCase();

// Groq model (override with GROQ_MODEL in .env if your account has others)
const GROQ_MODEL = process.env.GROQ_MODEL || 'openai/gpt-oss-20b';

app.post('/api/chat', async (req, res) => {
  const { message, context } = req.body;

  if (!message) {
    return res.status(400).json({ error: 'Message is required' });
  }

  console.log(`[${AI_PROVIDER}] Received request: ${message.substring(0, 50)}...`);

  try {
    let aiResponse;
    
    if (AI_PROVIDER === 'gemini') {
      aiResponse = await callGemini(message, context);
    } else if (AI_PROVIDER === 'openai') {
      aiResponse = await callOpenAI(message, context);
    } else if (AI_PROVIDER === 'groq') {
      aiResponse = await callGroq(message, context);
    } else {
      throw new Error(`Invalid AI_PROVIDER: ${AI_PROVIDER}. Use gemini, openai, or groq.`);
    }

    res.json({ response: aiResponse });
    
  } catch (error) {
    const errorData = error.response ? error.response.data : error.message;
    console.error('AI API Error Details:', JSON.stringify(errorData, null, 2));
    
    res.status(500).json({ 
      error: 'Failed to fetch AI response',
      details: errorData 
    });
  }
});

// --- API Implementations ---

async function callGemini(message, context) {
  const API_KEY = process.env.GEMINI_API_KEY;
  if (!API_KEY) throw new Error('GEMINI_API_KEY missing in .env');

  // Auto-detect: OAuth Bearer token (AQ.* / ya29.*) vs standard API key (AIza*)
  const isOAuthToken = API_KEY.startsWith('AQ.') || API_KEY.startsWith('ya29.');

  const baseUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent`;
  const url = isOAuthToken ? baseUrl : `${baseUrl}?key=${API_KEY}`;

  const headers = { 'Content-Type': 'application/json' };
  if (isOAuthToken) {
    headers['Authorization'] = `Bearer ${API_KEY}`;
    headers['x-goog-user-project'] = process.env.GOOGLE_PROJECT_ID || '';
  }

  const payload = {
    contents: [{
      parts: [{
        text: `You are PrepAI Coach, a professional career assistant. 
        User Context: ${JSON.stringify(context)}
        User Query: ${message}`
      }]
    }]
  };

  const response = await axios.post(url, payload, { headers });
  return response.data.candidates[0].content.parts[0].text;
}

async function callOpenAI(message, context) {
  const API_KEY = process.env.OPENAI_API_KEY;
  if (!API_KEY) throw new Error('OPENAI_API_KEY missing in .env');

  const url = 'https://api.openai.com/v1/chat/completions';
  const response = await axios.post(url, {
    model: 'gpt-3.5-turbo',
    messages: [
      { role: 'system', content: `You are PrepAI Coach. Context: ${JSON.stringify(context)}` },
      { role: 'user', content: message }
    ]
  }, { headers: { 'Authorization': `Bearer ${API_KEY}` } });

  return response.data.choices[0].message.content;
}

async function callGroq(message, context) {
  if (!groqClient) throw new Error('GROQ_API_KEY missing in .env');

  const completion = await groqClient.chat.completions.create({
    messages: [
      { role: "system", content: `You are PrepAI Coach. Context: ${JSON.stringify(context)}` },
      { role: "user", content: message }
    ],
    model: GROQ_MODEL,
  });

  return completion.choices[0].message.content;
}

// Health check
app.get('/health', (req, res) => res.send('PrepAI Backend is Healthy!'));

app.listen(PORT, () => {
  console.log('-----------------------------------------');
  console.log(`🚀 PrepAI Backend running on http://localhost:${PORT}`);
  console.log(`🤖 Active AI Provider: ${AI_PROVIDER.toUpperCase()}${AI_PROVIDER === 'groq' ? ` (model: ${GROQ_MODEL})` : ''}`);
  console.log('-----------------------------------------');
});
