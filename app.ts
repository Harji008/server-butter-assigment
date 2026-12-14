import express from 'express';
import sgMail from '@sendgrid/mail';

const app = express();
const PORT = 4000;
 import USStates from './data/states.json'; // array of US states


// Load environment variables
process.loadEnvFile();

// Retrieve the API key
const value = process.env.SENDGRID_API_KEY;

// Validate the API key
if (!value) {
  throw new Error('Environment variable is missing');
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
  const stateName = USStates.filter(state => state.toLowerCase().includes(abbreviation.toLowerCase()));
  if (stateName.length > 0) {
    res.json({ abbreviation, stateName, message: null });
  } else {
    res.json({ abbreviation, stateName: [], message: 'State not found!' });
  }
});

// states route for US states
app.post('/updateStateSelection', (req, res) => {
  const { selectedState } = req.body;
  
  if (selectedState.length > 0) {
    const msg = {
      to: 'harjimasoun@gmail.com',  
      from: 'harjimasoun@gmail.com',  
      subject: 'Hi',
      text: 'and easy to do anywhere, even with Node.js',
      html: '"Hello World! The US state selected is: ' + selectedState + '"',
    }
    sgMail
      .send(msg)
      .then(() => {
        console.log('Email sent')
      })
      .catch((error) => {
        console.error(error)
      })
  }
  res.json({ message: 'Email sent successfully!' });
});



app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
