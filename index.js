import express from 'express';

const app = express();
const port = 3000;

app.use(express.json());  // Important: to parse JSON bodies

let teaData = [];
let nextId = 1;

// Create a new tea
app.post('/teas', (req, res) => {
  const { name, price } = req.body;
  if (!name || !price) {
    return res.status(400).json({ error: "Name and price are required" });
  }
  const newTea = { id: nextId++, name, price };
  teaData.push(newTea);
  res.status(201).json(newTea);
});

// Get all teas
app.get('/teas', (req, res) => {
  res.status(200).json(teaData);
});

// Get tea by ID
app.get('/teas/:id', (req, res) => {
  const tea = teaData.find(t => t.id === parseInt(req.params.id));
  if (!tea) {
    return res.status(404).json({ error: "Tea not found" });
  }
  res.status(200).json(tea);
});

// Update tea by ID
app.put('/teas/:id', (req, res) => {
  const tea = teaData.find(t => t.id === parseInt(req.params.id));
  if (!tea) {
    return res.status(404).json({ error: "Tea not found" });
  }
  const { name, price } = req.body;
  if (name !== undefined) tea.name = name;
  if (price !== undefined) tea.price = price;
  res.status(200).json(tea);
});

// Delete tea by ID
app.delete('/teas/:id', (req, res) => {
  const index = teaData.findIndex(t => t.id === parseInt(req.params.id));
  if (index === -1) {
    return res.status(404).json({ error: "Tea not found" });
  }
  teaData.splice(index, 1);
  res.status(204).send();  // 204 = No Content
});

// Start server
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});