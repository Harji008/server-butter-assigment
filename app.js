const express = require('express');
const app = express();
const PORT = 4000;
const USStates = require('./data/states.json'); // array of US states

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

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
