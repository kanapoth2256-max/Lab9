import express from "express";
import path from "path";
import * as bookController from "./controllers/bookController";

const app = express();
const PORT = process.env.PORT || 3000;


app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(process.cwd(), "public")));


app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));


app.get("/", bookController.renderHome);
app.get("/books", bookController.renderBooks);
app.get("/books/search", bookController.renderSearch);
app.post("/books", bookController.addBook);           
app.post("/books/add", bookController.addBookOld);  
app.post("/books/:bookNo/delete", bookController.deleteBook); 

app.listen(PORT, () => {
  console.log(`Server running: http://localhost:${PORT}`);
});