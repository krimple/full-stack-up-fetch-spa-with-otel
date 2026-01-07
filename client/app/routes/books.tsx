import { useLoaderData, Link } from "react-router";
import type { Route } from "./+types/books";
import { api } from "../lib/api";

export async function loader() {
  const books = await api("/books");
  return { books };
}

export default function Books({ loaderData }: Route.ComponentProps) {
  const { books } = loaderData;

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this book?")) return;

    await api(`/books/${id}`, { method: "DELETE" });
    window.location.reload();
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Library Books</h1>
        <div className="space-x-4">
          <Link to="/books/new/edit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
            Add Book
          </Link>
          <Link to="/authors" className="text-blue-600 hover:underline">
            Authors
          </Link>
          <Link to="/publishers" className="text-blue-600 hover:underline">
            Publishers
          </Link>
          <Link to="/" className="text-blue-600 hover:underline">
            Home
          </Link>
        </div>
      </div>

      <table className="w-full border-collapse border border-gray-300">
        <thead className="bg-gray-100">
          <tr>
            <th className="border border-gray-300 px-4 py-2">Title</th>
            <th className="border border-gray-300 px-4 py-2">Author</th>
            <th className="border border-gray-300 px-4 py-2">Publisher</th>
            <th className="border border-gray-300 px-4 py-2">On Hand</th>
            <th className="border border-gray-300 px-4 py-2">Lent Out</th>
            <th className="border border-gray-300 px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {books.map((book: any) => (
            <tr key={book.id}>
              <td className="border border-gray-300 px-4 py-2">{book.title}</td>
              <td className="border border-gray-300 px-4 py-2">{book.author?.name}</td>
              <td className="border border-gray-300 px-4 py-2">{book.publisher?.name}</td>
              <td className="border border-gray-300 px-4 py-2">{book.onHand}</td>
              <td className="border border-gray-300 px-4 py-2">{book.lentOut}</td>
              <td className="border border-gray-300 px-4 py-2 space-x-2">
                <Link
                  to={`/books/${book.id}/edit`}
                  className="text-blue-600 hover:underline"
                >
                  Edit
                </Link>
                <button
                  onClick={() => handleDelete(book.id)}
                  className="text-red-600 hover:underline"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
