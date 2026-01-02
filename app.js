const express = require("express");
const userRoutes = require("./routes/users");
const postRoutes = require("./routes/posts");
const errorHandler = require("./middleware/errorHandler");

const app = express();
const PORT = 3000;
app.use(express.json());

const logger = (req, res, next) => {
  const type = req.method;
  const url = req.url;

  console.log(`New log entry: type: ${type}: url:${url}`);
  console.log("Logger Working !!!!!!!!!!!!!!!!!!!");
  next();
};
app.use(logger);

app.use("/api/users", userRoutes);
app.use("/api/posts", postRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "Blog Post API",
    version: "1.0.0",
    endpoints: {
      posts: {
        "GET /api/posts": "Get all blog posts",
        "GET /api/posts/:id": "Get specific blog post",
        "POST /api/posts": "Create new blog post",
        "PUT /api/posts/:id": "Update existing blog post",
        "DELETE /api/posts/:id": "Delete blog post",
      },
      users: {
        "GET /api/users": "Get all users",
        "GET /api/users/:id": "Get specific user",
        "POST /api/users": "Create new user",
        "PUT /api/users/:id": "Update existing user",
        "DELETE /api/users/:id": "Delete user",
      },
    },
    documentation: {
      posts: {
        createPost: {
          method: "POST",
          url: "/api/posts",
          body: {
            title: "string (required, min 3 chars)",
            content: "string (required, min 10 chars)",
            author: "string (required)",
            published: "boolean (optional, default false)",
          },
        },
        updatePost: {
          method: "PUT",
          url: "/api/posts/:id",
          body: {
            title: "string (optional)",
            content: "string (optional)",
            author: "string (optional)",
            published: "boolean (optional)",
          },
        },
      },
      users: {
        createUser: {
          method: "POST",
          url: "/api/users",
          body: {
            name: "string (required, min 2 chars)",
            email: "string (required, valid email)",
            role: "string (optional: admin|author|reader, default author)",
          },
        },
        updateUser: {
          method: "PUT",
          url: "/api/users/:id",
          body: {
            name: "string (optional)",
            email: "string (optional)",
            role: "string (optional: admin|author|reader)",
          },
        },
      },
    },
  });
});

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "Working",
  });
});

app.use((req, res) => {
  res.status(404).json({
    error: "Route not found",
    message: `The route ${req.method} ${req.originalUrl} does not exist`,
    availableRoutes: [
      "GET /",
      "GET /health",
      "GET /api/posts",
      "POST /api/posts",
      "GET /api/posts/:id",
      "PUT /api/posts/:id",
      "DELETE /api/posts/:id",
      "GET /api/users",
      "POST /api/users",
      "GET /api/users/:id",
      "PUT /api/users/:id",
      "DELETE /api/users/:id",
    ],
  });
});

app.use(errorHandler);

app.listen(PORT, () => {
  console.log("app working at:", PORT);
});
