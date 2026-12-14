import fs from 'fs';
import express from 'express';
import USStates from './data/states.json'
import sgMail from '@sendgrid/mail';

const app = express();
const PORT = process.env.PORT || 4000;


// Load environment variables only if .env exists (local dev)
if (fs.existsSync('.env')) {
  process.loadEnvFile();
}

// Retrieve the API key
const value = process.env.SENDGRID_API_KEY;

// Validate the API key
if (!value) {
  throw new Error('Environment variable SENDGRID_API_KEY is missing');
}

// Configure SendGrid
sgMail.setApiKey(value);

app.use(express.json());

// root route
app.get('/', (req, res) => {
  res.send('Hello World from Root Route!');
});

// states route for US states
app.get('/states/:abbreviation', (req, res) => {
  const { abbreviation } = req.params;
  const stateName = USStates.filter(state =>
    state.toLowerCase().includes(abbreviation.toLowerCase())
  );
  if (stateName.length > 0) {
    res.json({ abbreviation, stateName, message: null });
  } else {
    res.json({ abbreviation, stateName: [], message: 'State not found!' });
  }
});

// states route for US states
app.post('/updateStateSelection', async (req, res) => {
  const { selectedState } = req.body;

  if (selectedState && selectedState.length > 0) {
    const msg1 = {
      to: 'harjimasoun@gmail.com',
      from: 'harjimasoun@gmail.com',
      subject: 'Hi',
      text: 'and easy to do anywhere, even with Node.js',
      html: `"Hello World! The US state selected is: ${selectedState}"`,
    };
    const msg2 = {
      to: 'harjikaur008@gmail.com',
      from: 'harjimasoun@gmail.com',
      subject: 'Hi',
      text: 'and easy to do anywhere, even with Node.js',
      html: `"Hello World! The US state selected is: ${selectedState}"`,
    };

    try {
      await sgMail.send(msg1);
      await sgMail.send(msg2);

      return res.json({ message: 'Email sent successfully!' });
    } catch (error) {
      return res.status(500).json({ message: 'Failed to send email' });
    }
  }

  res.status(400).json({ message: 'No state selected' });
});

const BASE_URL = process.env.VERCEL_URL 
  ? `https://${process.env.VERCEL_URL}` 
  : `http://localhost:${PORT}`;

// Only listen on a port when running locally
if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, () => {
    console.log(`Server is running at ${BASE_URL}`);
  });
}

export default app;
