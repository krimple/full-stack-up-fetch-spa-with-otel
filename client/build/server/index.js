import { jsx, jsxs } from "react/jsx-runtime";
import { PassThrough } from "node:stream";
import { createReadableStreamFromReadable } from "@react-router/node";
import { ServerRouter, UNSAFE_withComponentProps, Outlet, UNSAFE_withErrorBoundaryProps, isRouteErrorResponse, Meta, Links, ScrollRestoration, Scripts, Link, useNavigate } from "react-router";
import { isbot } from "isbot";
import { renderToPipeableStream } from "react-dom/server";
import { up } from "up-fetch";
const streamTimeout = 5e3;
function handleRequest(request, responseStatusCode, responseHeaders, routerContext, loadContext) {
  if (request.method.toUpperCase() === "HEAD") {
    return new Response(null, {
      status: responseStatusCode,
      headers: responseHeaders
    });
  }
  return new Promise((resolve, reject) => {
    let shellRendered = false;
    let userAgent = request.headers.get("user-agent");
    let readyOption = userAgent && isbot(userAgent) || routerContext.isSpaMode ? "onAllReady" : "onShellReady";
    let timeoutId = setTimeout(
      () => abort(),
      streamTimeout + 1e3
    );
    const { pipe, abort } = renderToPipeableStream(
      /* @__PURE__ */ jsx(ServerRouter, { context: routerContext, url: request.url }),
      {
        [readyOption]() {
          shellRendered = true;
          const body = new PassThrough({
            final(callback) {
              clearTimeout(timeoutId);
              timeoutId = void 0;
              callback();
            }
          });
          const stream = createReadableStreamFromReadable(body);
          responseHeaders.set("Content-Type", "text/html");
          pipe(body);
          resolve(
            new Response(stream, {
              headers: responseHeaders,
              status: responseStatusCode
            })
          );
        },
        onShellError(error) {
          reject(error);
        },
        onError(error) {
          responseStatusCode = 500;
          if (shellRendered) {
            console.error(error);
          }
        }
      }
    );
  });
}
const entryServer = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: handleRequest,
  streamTimeout
}, Symbol.toStringTag, { value: "Module" }));
const links = () => [{
  rel: "preconnect",
  href: "https://fonts.googleapis.com"
}, {
  rel: "preconnect",
  href: "https://fonts.gstatic.com",
  crossOrigin: "anonymous"
}, {
  rel: "stylesheet",
  href: "https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap"
}];
function Layout({
  children
}) {
  return /* @__PURE__ */ jsxs("html", {
    lang: "en",
    children: [/* @__PURE__ */ jsxs("head", {
      children: [/* @__PURE__ */ jsx("meta", {
        charSet: "utf-8"
      }), /* @__PURE__ */ jsx("meta", {
        name: "viewport",
        content: "width=device-width, initial-scale=1"
      }), /* @__PURE__ */ jsx(Meta, {}), /* @__PURE__ */ jsx(Links, {})]
    }), /* @__PURE__ */ jsxs("body", {
      children: [children, /* @__PURE__ */ jsx(ScrollRestoration, {}), /* @__PURE__ */ jsx(Scripts, {})]
    })]
  });
}
const root = UNSAFE_withComponentProps(function App() {
  return /* @__PURE__ */ jsx(Outlet, {});
});
const ErrorBoundary = UNSAFE_withErrorBoundaryProps(function ErrorBoundary2({
  error
}) {
  let message = "Oops!";
  let details = "An unexpected error occurred.";
  let stack;
  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404" : "Error";
    details = error.status === 404 ? "The requested page could not be found." : error.statusText || details;
  }
  return /* @__PURE__ */ jsxs("main", {
    className: "pt-16 p-4 container mx-auto",
    children: [/* @__PURE__ */ jsx("h1", {
      children: message
    }), /* @__PURE__ */ jsx("p", {
      children: details
    }), stack]
  });
});
const route0 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  ErrorBoundary,
  Layout,
  default: root,
  links
}, Symbol.toStringTag, { value: "Module" }));
function meta({}) {
  return [{
    title: "Library App"
  }, {
    name: "description",
    content: "Library Management System"
  }];
}
const home = UNSAFE_withComponentProps(function Home() {
  return /* @__PURE__ */ jsxs("div", {
    className: "flex flex-col items-center justify-center min-h-screen",
    children: [/* @__PURE__ */ jsx("h1", {
      className: "text-4xl font-bold mb-8",
      children: "Library Management System"
    }), /* @__PURE__ */ jsxs("div", {
      className: "space-x-4",
      children: [/* @__PURE__ */ jsx(Link, {
        to: "/books",
        className: "bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700",
        children: "View Books"
      }), /* @__PURE__ */ jsx(Link, {
        to: "/authors",
        className: "bg-green-600 text-white px-6 py-3 rounded hover:bg-green-700",
        children: "View Authors"
      }), /* @__PURE__ */ jsx(Link, {
        to: "/publishers",
        className: "bg-purple-600 text-white px-6 py-3 rounded hover:bg-purple-700",
        children: "View Publishers"
      })]
    })]
  });
});
const route1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: home,
  meta
}, Symbol.toStringTag, { value: "Module" }));
const api = up(fetch, () => ({
  baseUrl: "http://localhost:3001/api",
  headers: {
    "Content-Type": "application/json"
  }
}));
async function loader$3() {
  const books2 = await api("/books");
  return {
    books: books2
  };
}
const books = UNSAFE_withComponentProps(function Books({
  loaderData
}) {
  const {
    books: books2
  } = loaderData;
  const handleDelete = async (id) => {
    if (!confirm("Delete this book?")) return;
    await api(`/books/${id}`, {
      method: "DELETE"
    });
    window.location.reload();
  };
  return /* @__PURE__ */ jsxs("div", {
    className: "p-8",
    children: [/* @__PURE__ */ jsxs("div", {
      className: "flex justify-between items-center mb-6",
      children: [/* @__PURE__ */ jsx("h1", {
        className: "text-3xl font-bold",
        children: "Library Books"
      }), /* @__PURE__ */ jsxs("div", {
        className: "space-x-4",
        children: [/* @__PURE__ */ jsx(Link, {
          to: "/books/new/edit",
          className: "bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700",
          children: "Add Book"
        }), /* @__PURE__ */ jsx(Link, {
          to: "/authors",
          className: "text-blue-600 hover:underline",
          children: "Authors"
        }), /* @__PURE__ */ jsx(Link, {
          to: "/publishers",
          className: "text-blue-600 hover:underline",
          children: "Publishers"
        }), /* @__PURE__ */ jsx(Link, {
          to: "/",
          className: "text-blue-600 hover:underline",
          children: "Home"
        })]
      })]
    }), /* @__PURE__ */ jsxs("table", {
      className: "w-full border-collapse border border-gray-300",
      children: [/* @__PURE__ */ jsx("thead", {
        className: "bg-gray-100",
        children: /* @__PURE__ */ jsxs("tr", {
          children: [/* @__PURE__ */ jsx("th", {
            className: "border border-gray-300 px-4 py-2",
            children: "Title"
          }), /* @__PURE__ */ jsx("th", {
            className: "border border-gray-300 px-4 py-2",
            children: "Author"
          }), /* @__PURE__ */ jsx("th", {
            className: "border border-gray-300 px-4 py-2",
            children: "Publisher"
          }), /* @__PURE__ */ jsx("th", {
            className: "border border-gray-300 px-4 py-2",
            children: "On Hand"
          }), /* @__PURE__ */ jsx("th", {
            className: "border border-gray-300 px-4 py-2",
            children: "Lent Out"
          }), /* @__PURE__ */ jsx("th", {
            className: "border border-gray-300 px-4 py-2",
            children: "Actions"
          })]
        })
      }), /* @__PURE__ */ jsx("tbody", {
        children: books2.map((book) => /* @__PURE__ */ jsxs("tr", {
          children: [/* @__PURE__ */ jsx("td", {
            className: "border border-gray-300 px-4 py-2",
            children: book.title
          }), /* @__PURE__ */ jsx("td", {
            className: "border border-gray-300 px-4 py-2",
            children: book.author?.name
          }), /* @__PURE__ */ jsx("td", {
            className: "border border-gray-300 px-4 py-2",
            children: book.publisher?.name
          }), /* @__PURE__ */ jsx("td", {
            className: "border border-gray-300 px-4 py-2",
            children: book.onHand
          }), /* @__PURE__ */ jsx("td", {
            className: "border border-gray-300 px-4 py-2",
            children: book.lentOut
          }), /* @__PURE__ */ jsxs("td", {
            className: "border border-gray-300 px-4 py-2 space-x-2",
            children: [/* @__PURE__ */ jsx(Link, {
              to: `/books/${book.id}/edit`,
              className: "text-blue-600 hover:underline",
              children: "Edit"
            }), /* @__PURE__ */ jsx("button", {
              onClick: () => handleDelete(book.id),
              className: "text-red-600 hover:underline",
              children: "Delete"
            })]
          })]
        }, book.id))
      })]
    })]
  });
});
const route2 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: books,
  loader: loader$3
}, Symbol.toStringTag, { value: "Module" }));
async function loader$2({
  params
}) {
  const [authors2, publishers2] = await Promise.all([api("/authors"), api("/publishers")]);
  let book = null;
  if (params.id !== "new") {
    book = await api(`/books/${params.id}`);
  }
  return {
    book,
    authors: authors2,
    publishers: publishers2
  };
}
const bookEdit = UNSAFE_withComponentProps(function BookEdit({
  loaderData
}) {
  const {
    book,
    authors: authors2,
    publishers: publishers2
  } = loaderData;
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const bookData = {
      title: formData.get("title"),
      authorId: parseInt(formData.get("authorId")),
      publisherId: parseInt(formData.get("publisherId")),
      onHand: parseInt(formData.get("onHand")),
      lentOut: parseInt(formData.get("lentOut"))
    };
    if (book) {
      await api(`/books/${book.id}`, {
        method: "PUT",
        body: bookData
      });
    } else {
      await api("/books", {
        method: "POST",
        body: bookData
      });
    }
    navigate("/books");
  };
  return /* @__PURE__ */ jsxs("div", {
    className: "p-8 max-w-2xl",
    children: [/* @__PURE__ */ jsx("h1", {
      className: "text-3xl font-bold mb-6",
      children: book ? "Edit Book" : "Add New Book"
    }), /* @__PURE__ */ jsxs("form", {
      onSubmit: handleSubmit,
      className: "space-y-4",
      children: [/* @__PURE__ */ jsxs("div", {
        children: [/* @__PURE__ */ jsx("label", {
          className: "block mb-1",
          children: "Title"
        }), /* @__PURE__ */ jsx("input", {
          type: "text",
          name: "title",
          defaultValue: book?.title || "",
          required: true,
          className: "w-full border border-gray-300 rounded px-3 py-2"
        })]
      }), /* @__PURE__ */ jsxs("div", {
        children: [/* @__PURE__ */ jsx("label", {
          className: "block mb-1",
          children: "Author"
        }), /* @__PURE__ */ jsxs("select", {
          name: "authorId",
          defaultValue: book?.authorId || "",
          required: true,
          className: "w-full border border-gray-300 rounded px-3 py-2",
          children: [/* @__PURE__ */ jsx("option", {
            value: "",
            children: "Select an author"
          }), authors2.map((author) => /* @__PURE__ */ jsx("option", {
            value: author.id,
            children: author.name
          }, author.id))]
        })]
      }), /* @__PURE__ */ jsxs("div", {
        children: [/* @__PURE__ */ jsx("label", {
          className: "block mb-1",
          children: "Publisher"
        }), /* @__PURE__ */ jsxs("select", {
          name: "publisherId",
          defaultValue: book?.publisherId || "",
          required: true,
          className: "w-full border border-gray-300 rounded px-3 py-2",
          children: [/* @__PURE__ */ jsx("option", {
            value: "",
            children: "Select a publisher"
          }), publishers2.map((publisher) => /* @__PURE__ */ jsx("option", {
            value: publisher.id,
            children: publisher.name
          }, publisher.id))]
        })]
      }), /* @__PURE__ */ jsxs("div", {
        children: [/* @__PURE__ */ jsx("label", {
          className: "block mb-1",
          children: "On Hand"
        }), /* @__PURE__ */ jsx("input", {
          type: "number",
          name: "onHand",
          defaultValue: book?.onHand || 0,
          required: true,
          min: "0",
          className: "w-full border border-gray-300 rounded px-3 py-2"
        })]
      }), /* @__PURE__ */ jsxs("div", {
        children: [/* @__PURE__ */ jsx("label", {
          className: "block mb-1",
          children: "Lent Out"
        }), /* @__PURE__ */ jsx("input", {
          type: "number",
          name: "lentOut",
          defaultValue: book?.lentOut || 0,
          required: true,
          min: "0",
          className: "w-full border border-gray-300 rounded px-3 py-2"
        })]
      }), /* @__PURE__ */ jsxs("div", {
        className: "flex space-x-4",
        children: [/* @__PURE__ */ jsx("button", {
          type: "submit",
          className: "bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700",
          children: "Save"
        }), /* @__PURE__ */ jsx("button", {
          type: "button",
          onClick: () => navigate("/books"),
          className: "bg-gray-300 px-4 py-2 rounded hover:bg-gray-400",
          children: "Cancel"
        })]
      })]
    })]
  });
});
const route3 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: bookEdit,
  loader: loader$2
}, Symbol.toStringTag, { value: "Module" }));
async function loader$1() {
  const authors2 = await api("/authors");
  return {
    authors: authors2
  };
}
const authors = UNSAFE_withComponentProps(function Authors({
  loaderData
}) {
  const {
    authors: authors2
  } = loaderData;
  return /* @__PURE__ */ jsxs("div", {
    className: "p-8",
    children: [/* @__PURE__ */ jsxs("div", {
      className: "flex justify-between items-center mb-6",
      children: [/* @__PURE__ */ jsx("h1", {
        className: "text-3xl font-bold",
        children: "Authors"
      }), /* @__PURE__ */ jsxs("div", {
        className: "space-x-4",
        children: [/* @__PURE__ */ jsx(Link, {
          to: "/books",
          className: "text-blue-600 hover:underline",
          children: "Books"
        }), /* @__PURE__ */ jsx(Link, {
          to: "/publishers",
          className: "text-blue-600 hover:underline",
          children: "Publishers"
        }), /* @__PURE__ */ jsx(Link, {
          to: "/",
          className: "text-blue-600 hover:underline",
          children: "Home"
        })]
      })]
    }), /* @__PURE__ */ jsxs("table", {
      className: "w-full border-collapse border border-gray-300",
      children: [/* @__PURE__ */ jsx("thead", {
        className: "bg-gray-100",
        children: /* @__PURE__ */ jsxs("tr", {
          children: [/* @__PURE__ */ jsx("th", {
            className: "border border-gray-300 px-4 py-2",
            children: "Name"
          }), /* @__PURE__ */ jsx("th", {
            className: "border border-gray-300 px-4 py-2",
            children: "Bio"
          })]
        })
      }), /* @__PURE__ */ jsx("tbody", {
        children: authors2.map((author) => /* @__PURE__ */ jsxs("tr", {
          children: [/* @__PURE__ */ jsx("td", {
            className: "border border-gray-300 px-4 py-2",
            children: author.name
          }), /* @__PURE__ */ jsx("td", {
            className: "border border-gray-300 px-4 py-2",
            children: author.bio
          })]
        }, author.id))
      })]
    })]
  });
});
const route4 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: authors,
  loader: loader$1
}, Symbol.toStringTag, { value: "Module" }));
async function loader() {
  const publishers2 = await api("/publishers");
  return {
    publishers: publishers2
  };
}
const publishers = UNSAFE_withComponentProps(function Publishers({
  loaderData
}) {
  const {
    publishers: publishers2
  } = loaderData;
  return /* @__PURE__ */ jsxs("div", {
    className: "p-8",
    children: [/* @__PURE__ */ jsxs("div", {
      className: "flex justify-between items-center mb-6",
      children: [/* @__PURE__ */ jsx("h1", {
        className: "text-3xl font-bold",
        children: "Publishers"
      }), /* @__PURE__ */ jsxs("div", {
        className: "space-x-4",
        children: [/* @__PURE__ */ jsx(Link, {
          to: "/books",
          className: "text-blue-600 hover:underline",
          children: "Books"
        }), /* @__PURE__ */ jsx(Link, {
          to: "/authors",
          className: "text-blue-600 hover:underline",
          children: "Authors"
        }), /* @__PURE__ */ jsx(Link, {
          to: "/",
          className: "text-blue-600 hover:underline",
          children: "Home"
        })]
      })]
    }), /* @__PURE__ */ jsxs("table", {
      className: "w-full border-collapse border border-gray-300",
      children: [/* @__PURE__ */ jsx("thead", {
        className: "bg-gray-100",
        children: /* @__PURE__ */ jsxs("tr", {
          children: [/* @__PURE__ */ jsx("th", {
            className: "border border-gray-300 px-4 py-2",
            children: "Name"
          }), /* @__PURE__ */ jsx("th", {
            className: "border border-gray-300 px-4 py-2",
            children: "Location"
          })]
        })
      }), /* @__PURE__ */ jsx("tbody", {
        children: publishers2.map((publisher) => /* @__PURE__ */ jsxs("tr", {
          children: [/* @__PURE__ */ jsx("td", {
            className: "border border-gray-300 px-4 py-2",
            children: publisher.name
          }), /* @__PURE__ */ jsx("td", {
            className: "border border-gray-300 px-4 py-2",
            children: publisher.location
          })]
        }, publisher.id))
      })]
    })]
  });
});
const route5 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: publishers,
  loader
}, Symbol.toStringTag, { value: "Module" }));
const serverManifest = { "entry": { "module": "/assets/entry.client-ztP7peC8.js", "imports": ["/assets/chunk-WWGJGFF6-B-HyCZZL.js"], "css": [] }, "routes": { "root": { "id": "root", "parentId": void 0, "path": "", "index": void 0, "caseSensitive": void 0, "hasAction": false, "hasLoader": false, "hasClientAction": false, "hasClientLoader": false, "hasClientMiddleware": false, "hasErrorBoundary": true, "module": "/assets/root-BNmxxnW0.js", "imports": ["/assets/chunk-WWGJGFF6-B-HyCZZL.js"], "css": ["/assets/root-BQCqHvmS.css"], "clientActionModule": void 0, "clientLoaderModule": void 0, "clientMiddlewareModule": void 0, "hydrateFallbackModule": void 0 }, "routes/home": { "id": "routes/home", "parentId": "root", "path": void 0, "index": true, "caseSensitive": void 0, "hasAction": false, "hasLoader": false, "hasClientAction": false, "hasClientLoader": false, "hasClientMiddleware": false, "hasErrorBoundary": false, "module": "/assets/home-DfEIVzfX.js", "imports": ["/assets/chunk-WWGJGFF6-B-HyCZZL.js"], "css": [], "clientActionModule": void 0, "clientLoaderModule": void 0, "clientMiddlewareModule": void 0, "hydrateFallbackModule": void 0 }, "routes/books": { "id": "routes/books", "parentId": "root", "path": "books", "index": void 0, "caseSensitive": void 0, "hasAction": false, "hasLoader": true, "hasClientAction": false, "hasClientLoader": false, "hasClientMiddleware": false, "hasErrorBoundary": false, "module": "/assets/books-BtLivqb2.js", "imports": ["/assets/chunk-WWGJGFF6-B-HyCZZL.js", "/assets/api-wJxdu1Kg.js"], "css": [], "clientActionModule": void 0, "clientLoaderModule": void 0, "clientMiddlewareModule": void 0, "hydrateFallbackModule": void 0 }, "routes/book-edit": { "id": "routes/book-edit", "parentId": "root", "path": "books/:id/edit", "index": void 0, "caseSensitive": void 0, "hasAction": false, "hasLoader": true, "hasClientAction": false, "hasClientLoader": false, "hasClientMiddleware": false, "hasErrorBoundary": false, "module": "/assets/book-edit-CjpGgAdZ.js", "imports": ["/assets/chunk-WWGJGFF6-B-HyCZZL.js", "/assets/api-wJxdu1Kg.js"], "css": [], "clientActionModule": void 0, "clientLoaderModule": void 0, "clientMiddlewareModule": void 0, "hydrateFallbackModule": void 0 }, "routes/authors": { "id": "routes/authors", "parentId": "root", "path": "authors", "index": void 0, "caseSensitive": void 0, "hasAction": false, "hasLoader": true, "hasClientAction": false, "hasClientLoader": false, "hasClientMiddleware": false, "hasErrorBoundary": false, "module": "/assets/authors-Cd58iK8r.js", "imports": ["/assets/chunk-WWGJGFF6-B-HyCZZL.js"], "css": [], "clientActionModule": void 0, "clientLoaderModule": void 0, "clientMiddlewareModule": void 0, "hydrateFallbackModule": void 0 }, "routes/publishers": { "id": "routes/publishers", "parentId": "root", "path": "publishers", "index": void 0, "caseSensitive": void 0, "hasAction": false, "hasLoader": true, "hasClientAction": false, "hasClientLoader": false, "hasClientMiddleware": false, "hasErrorBoundary": false, "module": "/assets/publishers-rPGq7w1O.js", "imports": ["/assets/chunk-WWGJGFF6-B-HyCZZL.js"], "css": [], "clientActionModule": void 0, "clientLoaderModule": void 0, "clientMiddlewareModule": void 0, "hydrateFallbackModule": void 0 } }, "url": "/assets/manifest-1c0b5854.js", "version": "1c0b5854", "sri": void 0 };
const assetsBuildDirectory = "build/client";
const basename = "/";
const future = { "unstable_optimizeDeps": false, "unstable_subResourceIntegrity": false, "v8_middleware": false, "v8_splitRouteModules": false, "v8_viteEnvironmentApi": false };
const ssr = true;
const isSpaMode = false;
const prerender = [];
const routeDiscovery = { "mode": "lazy", "manifestPath": "/__manifest" };
const publicPath = "/";
const entry = { module: entryServer };
const routes = {
  "root": {
    id: "root",
    parentId: void 0,
    path: "",
    index: void 0,
    caseSensitive: void 0,
    module: route0
  },
  "routes/home": {
    id: "routes/home",
    parentId: "root",
    path: void 0,
    index: true,
    caseSensitive: void 0,
    module: route1
  },
  "routes/books": {
    id: "routes/books",
    parentId: "root",
    path: "books",
    index: void 0,
    caseSensitive: void 0,
    module: route2
  },
  "routes/book-edit": {
    id: "routes/book-edit",
    parentId: "root",
    path: "books/:id/edit",
    index: void 0,
    caseSensitive: void 0,
    module: route3
  },
  "routes/authors": {
    id: "routes/authors",
    parentId: "root",
    path: "authors",
    index: void 0,
    caseSensitive: void 0,
    module: route4
  },
  "routes/publishers": {
    id: "routes/publishers",
    parentId: "root",
    path: "publishers",
    index: void 0,
    caseSensitive: void 0,
    module: route5
  }
};
export {
  serverManifest as assets,
  assetsBuildDirectory,
  basename,
  entry,
  future,
  isSpaMode,
  prerender,
  publicPath,
  routeDiscovery,
  routes,
  ssr
};
