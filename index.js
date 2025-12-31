const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

let cities = [
  { id: 1, name: 'Addis Ababa', country: 'Ethiopia' },
  { id: 2, name: 'Paris', country: 'France' }
];

// Reusable function to find a city by ID
const findCityById = (id) => cities.find(c => c.id === parseInt(id));

// GET /cities - Get all cities
app.get('/cities', (req, res) => {
  res.json(cities);
});

// GET /cities/:id - Get a specific city
app.get('/cities/:id', (req, res) => {
  const city = findCityById(req.params.id);
  if (!city) return res.status(404).send('City not found');
  res.json(city);
});

// POST /cities - Add a new city
app.post('/cities', (req, res) => {
  const { name, country } = req.body;
  
  if (!name || !country) {
    return res.status(400).send('Name and Country are required');
  }

  const newCity = {
    id: cities.length > 0 ? Math.max(...cities.map(c => c.id)) + 1 : 1,
    name,
    country
  };

  cities.push(newCity);
  res.status(201).json(newCity);
});

// PUT /cities/:id - Update an existing city
app.put('/cities/:id', (req, res) => {
  const city = findCityById(req.params.id);
  if (!city) return res.status(404).send('City not found');

  const { name, country } = req.body;
  if (name) city.name = name;
  if (country) city.country = country;

  res.json(city);
});

// DELETE /cities/:id - Delete a city
app.delete('/cities/:id', (req, res) => {
  const cityIndex = cities.findIndex(c => c.id === parseInt(req.params.id));
  if (cityIndex === -1) return res.status(404).send('City not found');

  const deletedCity = cities.splice(cityIndex, 1);
  res.json(deletedCity[0]);
});

app.listen(port, () => {
  console.log(`City CRUD API listening at http://localhost:${port}`);
});
