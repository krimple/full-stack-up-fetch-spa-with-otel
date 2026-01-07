import { useLoaderData, Link } from "react-router";
import type { Route } from "./+types/publishers";
import { api } from "../lib/api";

export async function loader() {
  const publishers = await api("/publishers");
  return { publishers };
}

export default function Publishers({ loaderData }: Route.ComponentProps) {
  const { publishers } = loaderData;

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Publishers</h1>
        <div className="space-x-4">
          <Link to="/books" className="text-blue-600 hover:underline">
            Books
          </Link>
          <Link to="/authors" className="text-blue-600 hover:underline">
            Authors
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
            <th className="border border-gray-300 px-4 py-2">Location</th>
          </tr>
        </thead>
        <tbody>
          {publishers.map((publisher: any) => (
            <tr key={publisher.id}>
              <td className="border border-gray-300 px-4 py-2">{publisher.name}</td>
              <td className="border border-gray-300 px-4 py-2">{publisher.location}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
