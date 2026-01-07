import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("books", "routes/books.tsx"),
  route("books/:id/edit", "routes/book-edit.tsx"),
  route("authors", "routes/authors.tsx"),
  route("publishers", "routes/publishers.tsx"),
] satisfies RouteConfig;
