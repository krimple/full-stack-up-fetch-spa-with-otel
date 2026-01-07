import type { Route } from "./+types/home";
import { Link } from "react-router";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Library App" },
    { name: "description", content: "Library Management System" },
  ];
}

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-4xl font-bold mb-8">Library Management System</h1>
      <div className="space-x-4">
        <Link to="/books" className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700">
          View Books
        </Link>
        <Link to="/authors" className="bg-green-600 text-white px-6 py-3 rounded hover:bg-green-700">
          View Authors
        </Link>
        <Link to="/publishers" className="bg-purple-600 text-white px-6 py-3 rounded hover:bg-purple-700">
          View Publishers
        </Link>
      </div>
    </div>
  );
}
