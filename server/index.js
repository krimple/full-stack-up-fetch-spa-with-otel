import './tracing.js';
import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 3001;

app.use(cors({
  origin: true,
  credentials: true,
  exposedHeaders: ['traceparent', 'tracestate'],
  allowedHeaders: ['Content-Type', 'traceparent', 'tracestate']
}));
app.use(express.json());

// In-memory storage
let authors = [
  { id: 1, name: 'J.K. Rowling', bio: 'British author' },
  { id: 2, name: 'George Orwell', bio: 'English novelist' },
];

let publishers = [
  { id: 1, name: 'Bloomsbury', location: 'London' },
  { id: 2, name: 'Penguin Books', location: 'New York' },
];

let books = [
  { id: 1, title: 'Harry Potter and the Philosopher\'s Stone', authorId: 1, publisherId: 1, onHand: 5, lentOut: 2 },
  { id: 2, title: '1984', authorId: 2, publisherId: 2, onHand: 3, lentOut: 1 },
];

let nextAuthorId = 3;
let nextPublisherId = 3;
let nextBookId = 3;

// Authors endpoints
app.get('/api/authors', (req, res) => {
  res.json(authors);
});

app.get('/api/authors/:id', (req, res) => {
  const author = authors.find(a => a.id === parseInt(req.params.id));
  if (!author) return res.status(404).json({ error: 'Author not found' });
  res.json(author);
});

app.post('/api/authors', (req, res) => {
  const author = { id: nextAuthorId++, ...req.body };
  authors.push(author);
  res.status(201).json(author);
});

app.put('/api/authors/:id', (req, res) => {
  const index = authors.findIndex(a => a.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ error: 'Author not found' });
  authors[index] = { id: parseInt(req.params.id), ...req.body };
  res.json(authors[index]);
});

app.delete('/api/authors/:id', (req, res) => {
  const index = authors.findIndex(a => a.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ error: 'Author not found' });
  authors.splice(index, 1);
  res.status(204).send();
});

// Publishers endpoints

// simulate a slow API response
app.get('/api/publishers', (req, res) => {
  setTimeout(() => {
    res.json(publishers);
  }, 4500);
});

app.get('/api/publishers/:id', (req, res) => {
  const publisher = publishers.find(p => p.id === parseInt(req.params.id));
  if (!publisher) return res.status(404).json({ error: 'Publisher not found' });
  res.json(publisher);
});

app.post('/api/publishers', (req, res) => {
  const publisher = { id: nextPublisherId++, ...req.body };
  publishers.push(publisher);
  res.status(201).json(publisher);
});

app.put('/api/publishers/:id', (req, res) => {
  const index = publishers.findIndex(p => p.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ error: 'Publisher not found' });
  publishers[index] = { id: parseInt(req.params.id), ...req.body };
  res.json(publishers[index]);
});

app.delete('/api/publishers/:id', (req, res) => {
  const index = publishers.findIndex(p => p.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ error: 'Publisher not found' });
  publishers.splice(index, 1);
  res.status(204).send();
});

// Books endpoints
app.get('/api/books', (req, res) => {
  const booksWithDetails = books.map(book => ({
    ...book,
    author: authors.find(a => a.id === book.authorId),
    publisher: publishers.find(p => p.id === book.publisherId),
  }));
  res.json(booksWithDetails);
});

app.get('/api/books/:id', (req, res) => {
  const book = books.find(b => b.id === parseInt(req.params.id));
  if (!book) return res.status(404).json({ error: 'Book not found' });

  const bookWithDetails = {
    ...book,
    author: authors.find(a => a.id === book.authorId),
    publisher: publishers.find(p => p.id === book.publisherId),
  };
  res.json(bookWithDetails);
});

app.post('/api/books', (req, res) => {
  const book = { id: nextBookId++, ...req.body };
  books.push(book);
  res.status(201).json(book);
});

app.put('/api/books/:id', (req, res) => {
  const index = books.findIndex(b => b.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ error: 'Book not found' });
  books[index] = { id: parseInt(req.params.id), ...req.body };
  res.json(books[index]);
});

app.delete('/api/books/:id', (req, res) => {
  const index = books.findIndex(b => b.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ error: 'Book not found' });
  books.splice(index, 1);
  res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
