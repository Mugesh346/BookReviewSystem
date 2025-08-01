const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');
const app = express();
const port = 5000;

// Setup PostgreSQL connection pool
const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'BookReview',
  password: 'welcome',
  port: 5432,
});

app.use(express.json());
app.use(cors());  

// Add a new book
app.post('/api/books', async (req, res) => {
  const { title, author, description } = req.body;
  try {
    const result = await pool.query(
      'INSERT INTO books (title, author, description) VALUES ($1, $2, $3) RETURNING *',
      [title, author, description]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to add book' });
  }
});


// Get list of all books
app.get('/api/books', async (req, res) => {
  const { page = 1, limit = 16 } = req.query;
  const offset = (page - 1) * limit;

  try {
    const result = await pool.query('SELECT * FROM books LIMIT $1 OFFSET $2', [limit, offset]);
    const totalBooksResult = await pool.query('SELECT COUNT(*) FROM books');
    const totalBooks = totalBooksResult.rows[0].count;

    res.status(200).json({ books: result.rows, totalBooks });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch books' });
  }
});

// Get book details along with reviews
app.get('/api/books/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const bookResult = await pool.query('SELECT * FROM books WHERE id = $1', [id]);
    const reviewsResult = await pool.query('SELECT * FROM reviews WHERE book_id = $1', [id]);
    const book = bookResult.rows[0];
    const reviews = reviewsResult.rows;
    
    if (!book) {
      return res.status(404).json({ error: 'Book not found' });
    }

    res.status(200).json({ book, reviews });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch book details' });
  }
});

// Add a new review
app.post('/api/reviews', async (req, res) => {
  const { book_id, reviewer_name, rating, review_text } = req.body;

  const bookResult = await pool.query('SELECT * FROM books WHERE id = $1', [book_id]);

    // Insert the review
    const result = await pool.query(
      'INSERT INTO reviews (book_id, reviewer_name, rating, review_text) VALUES ($1, $2, $3, $4) RETURNING *',
      [book_id, reviewer_name, rating, review_text]
    );

    res.status(201).json(result.rows[0]);

  } 
);

// Edit a review
app.put('/api/reviews/:id', async (req, res) => {
  const { id } = req.params;
  const { reviewer_name, rating, review_text } = req.body;

  const result = await pool.query(
    'UPDATE reviews SET reviewer_name = $1, rating = $2, review_text = $3 WHERE id = $4 RETURNING *',
    [reviewer_name, rating, review_text, id]
  );

  if (result.rowCount === 0) {
    return res.status(404).json({ error: 'Review not found' });
  }

  res.status(200).json(result.rows[0]);
});

// Delete a review
app.delete('/api/reviews/:id', async (req, res) => {
  const { id } = req.params;

  const result = await pool.query('DELETE FROM reviews WHERE id = $1 RETURNING *', [id]);

  if (result.rowCount === 0) {
    return res.status(404).json({ error: 'Review not found' });
  }

  res.status(200).json({ message: 'Review deleted successfully' });
});






app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
