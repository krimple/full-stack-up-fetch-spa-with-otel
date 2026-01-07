import { useLoaderData, Form, useNavigate } from "react-router";
import type { Route } from "./+types/book-edit";
import { api } from "../lib/api";

export async function loader({ params }: Route.LoaderArgs) {
  const [authors, publishers] = await Promise.all([
    api("/authors"),
    api("/publishers"),
  ]);

  let book = null;
  if (params.id !== "new") {
    book = await api(`/books/${params.id}`);
  }

  return { book, authors, publishers };
}

export default function BookEdit({ loaderData }: Route.ComponentProps) {
  const { book, authors, publishers } = loaderData;
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    const bookData = {
      title: formData.get("title"),
      authorId: parseInt(formData.get("authorId") as string),
      publisherId: parseInt(formData.get("publisherId") as string),
      onHand: parseInt(formData.get("onHand") as string),
      lentOut: parseInt(formData.get("lentOut") as string),
    };

    if (book) {
      await api(`/books/${book.id}`, { method: "PUT", body: bookData });
    } else {
      await api("/books", { method: "POST", body: bookData });
    }

    navigate("/books");
  };

  return (
    <div className="p-8 max-w-2xl">
      <h1 className="text-3xl font-bold mb-6">
        {book ? "Edit Book" : "Add New Book"}
      </h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block mb-1">Title</label>
          <input
            type="text"
            name="title"
            defaultValue={book?.title || ""}
            required
            className="w-full border border-gray-300 rounded px-3 py-2"
          />
        </div>

        <div>
          <label className="block mb-1">Author</label>
          <select
            name="authorId"
            defaultValue={book?.authorId || ""}
            required
            className="w-full border border-gray-300 rounded px-3 py-2"
          >
            <option value="">Select an author</option>
            {authors.map((author: any) => (
              <option key={author.id} value={author.id}>
                {author.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block mb-1">Publisher</label>
          <select
            name="publisherId"
            defaultValue={book?.publisherId || ""}
            required
            className="w-full border border-gray-300 rounded px-3 py-2"
          >
            <option value="">Select a publisher</option>
            {publishers.map((publisher: any) => (
              <option key={publisher.id} value={publisher.id}>
                {publisher.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block mb-1">On Hand</label>
          <input
            type="number"
            name="onHand"
            defaultValue={book?.onHand || 0}
            required
            min="0"
            className="w-full border border-gray-300 rounded px-3 py-2"
          />
        </div>

        <div>
          <label className="block mb-1">Lent Out</label>
          <input
            type="number"
            name="lentOut"
            defaultValue={book?.lentOut || 0}
            required
            min="0"
            className="w-full border border-gray-300 rounded px-3 py-2"
          />
        </div>

        <div className="flex space-x-4">
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Save
          </button>
          <button
            type="button"
            onClick={() => navigate("/books")}
            className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
