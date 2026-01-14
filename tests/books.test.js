process.env.NODE_ENV = "test";

const request = require("supertest");
const app = require("../app");
const db = require("../db");

let testBook = {
  isbn: "0691161518",
  amazon_url: "http://a.co/eobPtX2",
  author: "Matthew Lane",
  language: "english",
  pages: 264,
  publisher: "Princeton University Press",
  title: "Power-Up",
  year: 2017
};

beforeEach(async () => {
  await db.query("DELETE FROM books");
  await request(app).post("/books").send(testBook);
});

afterAll(async () => {
  await db.end();
});

test("GET /books", async () => {
  const res = await request(app).get("/books");
  expect(res.statusCode).toBe(200);
});

test("GET /books/:isbn", async () => {
  const res = await request(app).get(`/books/${testBook.isbn}`);
  expect(res.statusCode).toBe(200);
});

test("POST /books valid", async () => {
  const res = await request(app).post("/books").send({
    isbn: "1234567890",
    amazon_url: "http://a.co/test",
    author: "Test",
    language: "english",
    pages: 100,
    publisher: "Test Pub",
    title: "Test Book",
    year: 2022
  });

  expect(res.statusCode).toBe(201);
});

test("POST /books invalid", async () => {
  const res = await request(app).post("/books").send({ title: "Bad" });
  expect(res.statusCode).toBe(400);
});

test("PUT /books/:isbn", async () => {
  const res = await request(app)
    .put(`/books/${testBook.isbn}`)
    .send({ ...testBook, title: "Updated" });

  expect(res.statusCode).toBe(200);
});

test("DELETE /books/:isbn", async () => {
  const res = await request(app).delete(`/books/${testBook.isbn}`);
  expect(res.statusCode).toBe(200);
});
