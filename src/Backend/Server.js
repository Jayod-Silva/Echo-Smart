// server.js
import express from 'express';
import cors from 'cors';
import { config } from 'dotenv';
import { createClient } from '@supabase/supabase-js';

config(); // loads .env

const app = express();
const port = 5000;

app.use(cors());
app.use(express.json());

const supabase = createClient(
  process.env.VITE_SUPABASE_URL,
  process.env.VITE_SUPABASE_ANON_KEY
);

app.post('/api/register', async (req, res) => {
  const { name, email, password } = req.body;

  const { data, error } = await supabase.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: { name },
  });

  if (error) return res.status(400).json({ error: error.message });
  res.status(200).json({ message: 'User registered successfully' });
  
});

app.listen(port, () => {
  console.log(`✅ Server running on http://localhost:${port}`);
});
