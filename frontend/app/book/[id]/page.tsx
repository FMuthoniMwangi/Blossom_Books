import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BookDetailClient from "./BookDetailClient";

/* Fetch a single book by ID from the backend */
async function getBook(id: string) {
  const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
  try {
    const res = await fetch(`${API}/books/${id}`, { cache: "no-store" });
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}

/* Fetch all books for the related books section */
async function getAllBooks() {
  const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
  try {
    const res = await fetch(`${API}/books`, { cache: "no-store" });
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const book = await getBook(params.id);
  if (!book) return { title: "Book not found" };
  return {
    title: `${book.title} by ${book.author}`,
    description: book.description,
  };
}

export default async function BookPage({ params }: { params: { id: string } }) {
  const [book, allBooks] = await Promise.all([getBook(params.id), getAllBooks()]);

  if (!book) notFound();

  /* Related books are other books excluding the current one */
  const related = allBooks.filter((b: { id: string }) => b.id !== params.id).slice(0, 4);

  return <BookDetailClient book={book} related={related} />;
}
