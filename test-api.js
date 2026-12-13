// Quick API test script - run with: node test-api.js
require('dotenv').config();
const Groq = require('groq-sdk');

async function testGroq() {
  const API_KEY = process.env.GROQ_API_KEY;
  if (!API_KEY) { console.error('❌ GROQ_API_KEY not found in .env'); return; }
  console.log('Testing GROQ API...');
  console.log('Key preview:', API_KEY.substring(0, 20) + '...\n');

  try {
    const client = new Groq({ apiKey: API_KEY });
    const response = await client.chat.completions.create({
      model: process.env.GROQ_MODEL || 'openai/gpt-oss-20b',
      messages: [{ role: 'user', content: 'Say hello in one sentence.' }]
    });
    console.log('✅ Groq API is WORKING!');
    console.log('AI Response:', response.choices[0].message.content);
  } catch (err) {
    console.error('❌ Groq API FAILED:', err.message);
  }
}

testGroq();
