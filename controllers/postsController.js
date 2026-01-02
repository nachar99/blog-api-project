// **Strategy:** Implement one function at a time. Start with `getAllPosts()`, test it, then move to `getPostById()`, and so on.

// **Implement these functions:**
// - [ ] `getAllPosts()` - Return all posts
// - [ ] `getPostById()` - Find and return specific post
// - [ ] `createPost()` - Validate and add new post
// - [ ] `updatePost()` - Find and update existing post
// - [ ] `deletePost()` - Find and remove post

// **Post structure:**
// ```javascript
// {
//   id: number,
//   title: string,           // required, min 3 chars
//   content: string,         // required, min 10 chars
//   author: string,          // required
//   published: boolean,      // optional, default false
//   createdAt: string
// }
// ```

// **Tip:** Copy sample data from `sample-data.js` in the module folder.

// **Test each function:** After implementing each controller function, test it in Postman before moving to the next.

// ---
let posts = [
  {
    id: 1,
    title: "Getting Started with Express.js",
    content:
      "Express.js is a minimal and flexible Node.js web application framework that provides a robust set of features for web and mobile applications.",
    author: "Alice Johnson",
    createdAt: new Date("2024-01-15").toISOString(),
    published: true,
  },
  {
    id: 2,
    title: "Understanding RESTful APIs",
    content:
      "REST (Representational State Transfer) is an architectural style for designing networked applications. RESTful APIs use HTTP requests to perform CRUD operations.",
    author: "Bob Smith",
    createdAt: new Date("2024-01-20").toISOString(),
    published: true,
  },
  {
    id: 3,
    title: "JavaScript Best Practices",
    content:
      "Writing clean, maintainable JavaScript code is essential for building robust applications. Here are some best practices to follow.",
    author: "Carol Davis",
    createdAt: new Date("2024-01-25").toISOString(),
    published: false,
  },
];

const getAllPosts = (req, res) => {
  res.json({
    posts: posts,
    count: posts.length,
  });
};

const getPostById = (req, res) => {
  const { id } = req.params;
  const post = posts.find((post) => post.id === parseInt(id));

  if (!post) {
    return res.status(404).json({
      error: "Post not found with the requested id",
      requestedID: id,
    });
  }

  res.json({
    requestedID: id,
    posts: post,
  });
};
const createPost = (req, res) => {
  const { title, content, author, published } = req.body;
  if (!title || !content || !author) {
    return res.status(404).json({
      error: "title, content, and author are required",
      received: { title, content, author },
    });
  }

  if (title.length < 3 || content.length < 10) {
    return res.status(404).json({
      error:
        "title has to be minimum 3 characters & content has to be minimum 10 characters",
      received: { title, content },
      titleCount: title.length,
      contentCount: content.length,
    });
  }

  const newPost = {
    id: posts.length + 1,
    title,
    content,
    author,
    published: published || false,
    createdAt: new Date().toISOString(),
  };

  posts.push(newPost);

  res.status(201).json({
    message: "Post created successfully",
    post: newPost,
  });
};
const updatePost = (req, res) => {
  const { id } = req.params;
  const targetIndex = posts.findIndex((post) => post.id === parseInt(id));
  const { title, content, author, published } = req.body;

  if (targetIndex === -1) {
    return res.status(404).json({
      error: "post with this id wasn't found",
      requestedID: id,
    });
  }
  posts[targetIndex] = {
    id,
    title: title || posts[targetIndex].title,
    content: content || posts[targetIndex].content,
    author: author || posts[targetIndex].author,
    published: published || false,
  };

  res.status(201).json({
    message: "post updated successfully",
    post: posts[targetIndex],
  });
};
const deletePost = (req, res) => {
  const { id } = req.params;
  const targetIndex = posts.findIndex((post) => post.id === parseInt(id));
  if (targetIndex === -1) {
    return res.status(404).json({
      error: "post with this id wasn't found",
      requestedID: id,
    });
  }

  const deletedPost = posts.splice(targetIndex, 1)[0];

  res.status(201).json({
    message: "post successfully deleted",
    post: deletedPost,
  });
};

module.exports = {
  getAllPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost,
};
