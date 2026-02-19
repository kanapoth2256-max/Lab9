import fs from "fs";
import path from "path";
import { Book, DbShape } from "../models/ Book"; 

const dbPath = path.join(process.cwd(), "data", "books.json");

function readDb(): DbShape {
  try {
    const data = fs.readFileSync(dbPath, "utf-8");
    return JSON.parse(data) as DbShape;
  } catch (error) {
    const dirPath = path.dirname(dbPath);
    if (!fs.existsSync(dirPath)) {
      fs.mkdirSync(dirPath, { recursive: true });
    }
    const initialDb: DbShape = { books: [] };
    writeDb(initialDb);
    return initialDb;
  }
}

function writeDb(db: DbShape) {
  fs.writeFileSync(dbPath, JSON.stringify(db, null, 2), "utf-8");
}

export function getAllBooks(): Book[] {
  return readDb().books;
}

export function addBook(bookName: string): Book {
  if (!bookName || bookName.trim() === "") {
    throw new Error("Book name cannot be empty");
  }
  
  const db = readDb();
  const maxBookNo = db.books.reduce(
    (max, book) => (book.bookNo > max ? book.bookNo : max),
    0
  );
  
  const newBook: Book = {
    bookNo: maxBookNo + 1,
    bookName: bookName.trim()
  };
  
  db.books.push(newBook);
  writeDb(db);
  return newBook;
}

export function searchBooks(query: string): Book[] {
  const db = readDb();
  
  if (!query || query.trim() === "") {
    return db.books;
  }
  
  const searchTerm = query.trim().toLowerCase();
  return db.books.filter(book => 
    book.bookName.toLowerCase().includes(searchTerm)
  );
}


export function deleteBook(bookNo: number): boolean {
  const db = readDb();
  const initialLength = db.books.length;
  
  db.books = db.books.filter(book => book.bookNo !== bookNo);
  
  if (db.books.length !== initialLength) {
    writeDb(db);
    return true;
  }
  return false;
}