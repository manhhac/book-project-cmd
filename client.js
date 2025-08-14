const axios = require("axios");
const API_URL = "http://localhost:3000";

// Task 10: Get all books
async function getAllBooks() {
  console.log("\n--- Task 10: Getting all books (Callback Style) ---");
  try {
    const response = await axios.get(`${API_URL}/books`);
    console.log(response.data);
  } catch (error) {
    console.error("Error:", error.message);
  }
}

// Task 11: Search by ISBN
function searchByISBN(isbn) {
  console.log(`\n--- Task 11: Searching by ISBN ${isbn} (Promise) ---`);
  return axios
    .get(`${API_URL}/books/isbn/${isbn}`)
    .then((response) => console.log(response.data))
    .catch((error) =>
      console.error(
        "Error:",
        error.response ? error.response.data.message : error.message
      )
    );
}

// Task 12: Search by Author
async function searchByAuthor(author) {
  console.log(
    `\n--- Task 12: Searching by Author '${author}' (Async/Await) ---`
  );
  try {
    const response = await axios.get(`${API_URL}/books/author/${author}`);
    console.log(response.data);
  } catch (error) {
    console.error(
      "Error:",
      error.response ? error.response.data.message : error.message
    );
  }
}

// Task 13: Search by Title
async function searchByTitle(title) {
  console.log(`\n--- Task 13: Searching by Title '${title}' (Async/Await) ---`);
  try {
    const response = await axios.get(`${API_URL}/books/title/${title}`);
    console.log(response.data);
  } catch (error) {
    console.error(
      "Error:",
      error.response ? error.response.data.message : error.message
    );
  }
}

async function runAllTasks() {
  await getAllBooks();
  await searchByISBN("978-0132350884");
  await searchByAuthor("gamma");
  await searchByTitle("language");
}

runAllTasks();
