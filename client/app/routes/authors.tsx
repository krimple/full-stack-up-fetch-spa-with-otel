import { useLoaderData, Link } from "react-router";
import type { Route } from "./+types/authors";
import { api } from "../lib/api";

export async function loader() {
  const authors = await api("/authors");
  return { authors };
}

export default function Authors({ loaderData }: Route.ComponentProps) {
  const { authors } = loaderData;

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Authors</h1>
        <div className="space-x-4">
          <Link to="/books" className="text-blue-600 hover:underline">
            Books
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
            <th className="border border-gray-300 px-4 py-2">Name</th>
            <th className="border border-gray-300 px-4 py-2">Bio</th>
          </tr>
        </thead>
        <tbody>
          {authors.map((author: any) => (
            <tr key={author.id}>
              <td className="border border-gray-300 px-4 py-2">{author.name}</td>
              <td className="border border-gray-300 px-4 py-2">{author.bio}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
