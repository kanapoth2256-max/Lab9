import { Request, Response } from "express";
import * as bookService from "../services/fileDb";


export const renderHome = (req: Request, res: Response) => {
  res.render("home");
};


export const renderBooks = (req: Request, res: Response) => {
  const books = bookService.getAllBooks();
  res.render("books", { books });
};


export const renderSearch = (req: Request, res: Response) => {
  
  const query = (req.query.q || req.query.name) as string || "";
  const books = bookService.searchBooks(query);
  res.render("search", { books, query });
};


export const addBookOld = (req: Request, res: Response) => {
  const bookName = req.body.bookName?.trim();
  
  if (!bookName) {
    return res.status(400).send("Book name is required");
  }

  bookService.addBook(bookName);
  res.redirect("/"); 
};


export const addBook = (req: Request, res: Response) => {
  const bookName = req.body.bookName?.trim();
  
  if (!bookName) {
    return res.status(400).send("Book name is required");
  }

  bookService.addBook(bookName);
  res.redirect("/books"); 
};


export const deleteBook = (req: Request, res: Response) => {
  const bookNo = parseInt(req.params.bookNo);
  
  if (isNaN(bookNo)) {
    return res.status(400).json({ error: "Invalid book number" });
  }
  
  const deleted = bookService.deleteBook(bookNo);
  
  if (deleted) {
    
    if (req.xhr || req.headers.accept?.includes('json')) {
      return res.status(200).json({ message: "Book deleted successfully" });
    }
    
    return res.redirect("/books");
  } else {
    return res.status(404).json({ error: "Book not found" });
  }
};