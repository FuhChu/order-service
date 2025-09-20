// order.js
const express = require('express');
const app = express();
const port = 3002;

app.get('/orders', (req, res) => {
  res.json([{ id: 101, item: 'Product A', quantity: 1 }, { id: 102, item: 'Product B', quantity: 2 }]);
});

app.listen(port, () => {
  console.log(`Order service listening at http://localhost:${port}`);
});