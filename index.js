const express = require("express");
const bodyParser = require("body-parser");
const app = express();
const PORT = 3000;

app.use(bodyParser.json());

let books = require("./books.json");
let users = require("./users.json");
let reviews = require("./reviews.json");

// Task 1: Get all books
app.get("/books", (req, res) => res.json(books));

// Task 2: Get book by ISBN
app.get("/books/isbn/:isbn", (req, res) => {
  const book = books.find((b) => b.isbn === req.params.isbn);
  book ? res.json(book) : res.status(404).json({ message: "Book not found" });
});

// Task 3: Get books by Author
app.get("/books/author/:author", (req, res) => {
  const authorBooks = books.filter((b) =>
    b.author.toLowerCase().includes(req.params.author.toLowerCase())
  );
  res.json(authorBooks);
});

// Task 4: Get books by Title
app.get("/books/title/:title", (req, res) => {
  const titleBooks = books.filter((b) =>
    b.title.toLowerCase().includes(req.params.title.toLowerCase())
  );
  res.json(titleBooks);
});

// Task 5: Get book reviews
app.get("/reviews/:isbn", (req, res) => {
  reviews[req.params.isbn]
    ? res.json(reviews[req.params.isbn])
    : res.status(404).json({ message: "No reviews found" });
});

// Task 6: Register new user
app.post("/register", (req, res) => {
  const { username, password } = req.body;
  if (!username || !password)
    return res
      .status(400)
      .json({ message: "Username and password are required" });
  if (users.some((u) => u.username === username))
    return res.status(409).json({ message: "Username already exists" });

  users.push({ username, password });
  res.status(201).json({ message: "User registered successfully" });
});

// Task 7: Login user
app.post("/login", (req, res) => {
  const { username, password } = req.body;
  const user = users.find(
    (u) => u.username === username && u.password === password
  );
  user
    ? res.json({ message: "Login successful" })
    : res.status(401).json({ message: "Invalid credentials" });
});

// Task 8: Add/Modify a review
app.post("/reviews/:isbn", (req, res) => {
  const { isbn } = req.params;
  const { username, review } = req.body;
  if (!reviews[isbn]) reviews[isbn] = [];

  const existingReview = reviews[isbn].find((r) => r.username === username);
  if (existingReview) {
    existingReview.review = review;
    res.json({ message: "Review updated", review: existingReview });
  } else {
    const newReview = { username, review };
    reviews[isbn].push(newReview);
    res.status(201).json({ message: "Review added", review: newReview });
  }
});

// Task 9: Delete a review
app.delete("/reviews/:isbn", (req, res) => {
  const { isbn } = req.params;
  const { username } = req.body;
  if (reviews[isbn]) {
    const originalLength = reviews[isbn].length;
    reviews[isbn] = reviews[isbn].filter((r) => r.username !== username);
    if (reviews[isbn].length < originalLength) {
      res.json({ message: "Review deleted" });
    } else {
      res.status(404).json({ message: "Review not found for this user" });
    }
  } else {
    res.status(404).json({ message: "No reviews for this ISBN" });
  }
});

app.listen(PORT, () =>
  console.log(`Server is running on http://localhost:${PORT}`)
);
