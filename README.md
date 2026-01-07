# Library Management System

A simple CRUD application for managing a library of books, authors, and publishers.

## Structure

- `client/` - React Router frontend application using up-fetch
- `server/` - Node.js Express backend with in-memory storage

## Getting Started

1. Install dependencies:
```bash
pnpm install
```

2. Set up environment variables:
```bash
cp .env.example .env
# Edit .env and add your Honeycomb API key
```

3. Start the server (in one terminal):
```bash
pnpm dev:server
```

4. Start the client (in another terminal):
```bash
pnpm dev:client
```

5. Open http://localhost:5173 in your browser

## OpenTelemetry Instrumentation

This application is instrumented with OpenTelemetry and sends traces to Honeycomb.

### Client (library-client)
- Uses `@honeycombio/opentelemetry-web` SDK
- Automatically instruments fetch requests, XHR, and document load events
- Configured in `client/app/entry.client.tsx`

### Server (library-server)
- Uses `@opentelemetry/sdk-node` with auto-instrumentation
- Automatically instruments Express, HTTP requests, and more
- Sends traces via OTLP with `x-honeycomb-team` header
- Configured in `server/tracing.js`

### Environment Variables
- `HONEYCOMB_API_KEY` - Used by server
- `VITE_HONEYCOMB_API_KEY` - Used by client (exposed in browser)

### Trace Propagation Notes

**up-fetch Integration**: When using `up-fetch` with OpenTelemetry, you need lazy initialization to ensure OTel can instrument fetch before `up()` wraps it. If you instantiate `up(fetch, ...)` at module load time, it captures the un-instrumented fetch and trace headers won't be injected.

**CORS Configuration**: The server explicitly allows `traceparent` and `tracestate` headers through CORS configuration to enable trace propagation from client to server.

## Features

- View, add, edit, and delete books
- Track books on hand and lent out
- View authors and publishers
- Full CRUD operations using up-fetch library

## Data Model

- **Books**: title, author, publisher, onHand, lentOut
- **Authors**: name, bio
- **Publishers**: name, location

## API Endpoints

Server runs on http://localhost:3001

### Authors
- GET /api/authors - List all authors
- GET /api/authors/:id - Get author by ID
- POST /api/authors - Create author
- PUT /api/authors/:id - Update author
- DELETE /api/authors/:id - Delete author

### Publishers
- GET /api/publishers - List all publishers
- GET /api/publishers/:id - Get publisher by ID
- POST /api/publishers - Create publisher
- PUT /api/publishers/:id - Update publisher
- DELETE /api/publishers/:id - Delete publisher

### Books
- GET /api/books - List all books (includes author and publisher details)
- GET /api/books/:id - Get book by ID
- POST /api/books - Create book
- PUT /api/books/:id - Update book
- DELETE /api/books/:id - Delete book
