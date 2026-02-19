export interface Book {
  bookNo: number;
  bookName: string;
}

export interface DbShape {
  books: Book[];
}