import type { Request, Response } from "express";

let books: { id: number; title: string; author: string }[] = [
  { id: 1, title: "Math Book", author: "John" },
  { id: 2, title: "Science Book", author: "Smith" }
];


export const getBooks = (req: Request, res: Response) => {
  return res.status(200).json(books);
};


export const getBook = (req: Request, res: Response) => {
  const idParam = req.params.id;
  if (!idParam) return res.status(400).json({ message: "Book ID is required" });

  const id = parseInt(idParam, 10);
  if (isNaN(id) || id <= 0) return res.status(400).json({ message: "Invalid book ID" });

  const book = books.find(b => b.id === id);
  if (!book) return res.status(404).json({ message: "Book not found" });

  return res.status(200).json(book);
};


export const createBook = (req: Request, res: Response) => {
  const { title, author } = req.body;

  if (!title || !author) {
    return res.status(400).json({ message: "Title and author are required" });
  }
  if (typeof title !== "string" || typeof author !== "string") {
    return res.status(400).json({ message: "Title and author must be strings" });
  }

  const newBook = {
    id: books.length === 0 ? 1 : Math.max(...books.map(b => b.id)) + 1,
    title: title.trim(),
    author: author.trim()
  };

  books.push(newBook);
  return res.status(201).json(newBook);
}
export const updateBook = (req: Request, res: Response) => {
  const idParam = req.params.id;
  if (!idParam) return res.status(400).json({ message: "Book ID is required" });

  const id = parseInt(idParam, 10);
  if (isNaN(id) || id <= 0) return res.status(400).json({ message: "Invalid book ID" });

  const { title, author } = req.body;
  if (!title && !author) {
    return res.status(400).json({ message: "At least one field (title or author) is required" });
  }

  const book = books.find(b => b.id === id);
  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }

  if (title && typeof title === "string") book.title = title.trim();
  if (author && typeof author === "string") book.author = author.trim();

  return res.status(200).json(book);
};


export const deleteBook = (req: Request, res: Response) => {
  const idParam = req.params.id;
  if (!idParam) return res.status(400).json({ message: "Book ID is required" });

  const id = parseInt(idParam, 10);
  if (isNaN(id) || id <= 0) return res.status(400).json({ message: "Invalid book ID" });

  const bookIndex = books.findIndex(b => b.id === id);
  if (bookIndex === -1) {
    return res.status(404).json({ message: "Book not found" });
  }

  const deletedBook = books.splice(bookIndex, 1)[0];

  return res.status(200).json({
    message: "Book deleted successfully",
    deletedBook
  });
};