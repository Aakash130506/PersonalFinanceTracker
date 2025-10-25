const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// MySQL Database Connection
const db = mysql.createConnection({
  host: 'localhost',
  user: 'aakash',
  password: 'Har@2006', // Change this to your MySQL password
  database: 'expense_tracker'
});

db.connect((err) => {
  if (err) {
    console.error('Database connection failed:', err);
    return;
  }
  console.log('Connected to MySQL database');
});

// API Routes

// Get all expenses
app.get('/api/expenses', (req, res) => {
  const query = 'SELECT * FROM expenses ORDER BY date DESC, id DESC';
  db.query(query, (err, results) => {
    if (err) {
      res.status(500).json({ error: 'Failed to fetch expenses' });
      return;
    }
    res.json(results);
  });
});

// Add new expense
app.post('/api/expenses', (req, res) => {
  const { description, amount, category, date } = req.body;
  
  if (!description || !amount || !category || !date) {
    res.status(400).json({ error: 'All fields are required' });
    return;
  }

  const query = 'INSERT INTO expenses (description, amount, category, date) VALUES (?, ?, ?, ?)';
  db.query(query, [description, amount, category, date], (err, result) => {
    if (err) {
      res.status(500).json({ error: 'Failed to add expense' });
      return;
    }
    res.json({ id: result.insertId, message: 'Expense added successfully' });
  });
});

// Delete expense
app.delete('/api/expenses/:id', (req, res) => {
  const { id } = req.params;
  const query = 'DELETE FROM expenses WHERE id = ?';
  
  db.query(query, [id], (err) => {
    if (err) {
      res.status(500).json({ error: 'Failed to delete expense' });
      return;
    }
    res.json({ message: 'Expense deleted successfully' });
  });
});

// Update expense
app.put('/api/expenses/:id', (req, res) => {
  const { id } = req.params;
  const { description, amount, category, date } = req.body;
  
  const query = 'UPDATE expenses SET description = ?, amount = ?, category = ?, date = ? WHERE id = ?';
  db.query(query, [description, amount, category, date, id], (err) => {
    if (err) {
      res.status(500).json({ error: 'Failed to update expense' });
      return;
    }
    res.json({ message: 'Expense updated successfully' });
  });
});

// Get statistics
app.get('/api/statistics', (req, res) => {
  const query = `
    SELECT 
      category,
      SUM(amount) as total
    FROM expenses
    GROUP BY category
  `;
  
  db.query(query, (err, results) => {
    if (err) {
      res.status(500).json({ error: 'Failed to fetch statistics' });
      return;
    }
    res.json(results);
  });
});

// Get total expenses
app.get('/api/total', (req, res) => {
  const query = 'SELECT SUM(amount) as total FROM expenses';
  db.query(query, (err, results) => {
    if (err) {
      res.status(500).json({ error: 'Failed to fetch total' });
      return;
    }
    res.json({ total: results[0].total || 0 });
  });
});

// Serve the main page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
