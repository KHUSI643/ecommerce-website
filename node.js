const express = require('express');
const mysql = require('mysql');
const bodyParser = require('body-parser');

const app = express();
app.use(bodyParser.json());

// Connect to MySQL database
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'your_database_name'
});

db.connect(err => {
    if (err) throw err;
    console.log('Connected to database');
});

// Admin route to fetch data
app.get('/admin/products', (req, res) => {
    const query = 'SELECT * FROM products';
    db.query(query, (err, results) => {
        if (err) throw err;
        res.json(results);
    });
});

// Start the server
app.listen(3000, () => console.log('Server running on http://localhost:3000'));
// Get all
app.get('/admin/products', async (req, res) => {
  const conn = await getConn();
  const result = await conn.execute(`SELECT id, name, price FROM products`);
  res.json(result.rows);
  await conn.close();
});

// Add
app.post('/admin/products', async (req, res) => {
  const { name, price } = req.body;
  const conn = await getConn();
  await conn.execute(
    `INSERT INTO products (name, price) VALUES (:n, :p)`,
    { n: name, p: price },
    { autoCommit: true }
  );
  res.json({ success: true });
  await conn.close();
});

// Update
app.put('/admin/products/:id', async (req, res) => {
  const { id } = req.params;
  const { name, price } = req.body;
  const conn = await getConn();
  await conn.execute(
    `UPDATE products SET name = :n, price = :p WHERE id = :id`,
    { n: name, p: price, id },
    { autoCommit: true }
  );
  res.json({ success: true });
  await conn.close();
});

// Delete
app.delete('/admin/products/:id', async (req, res) => {
  const { id } = req.params;
  const conn = await getConn();
  await conn.execute(`DELETE FROM products WHERE id = :id`, { id }, { autoCommit: true });
  res.json({ success: true });
  await conn.close();
});
