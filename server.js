const express = require('express');
const path = require('path');
const app = express();

app.use(express.json());

// Serve the frontend index.html automatically
app.use(express.static(path.join(__dirname)));

// --- IN-MEMORY DATABASE ---
let posts = [
  {
    id: "1",
    title: "Welcome to My Quick Blog",
    slug: "welcome-to-my-quick-blog",
    content: "This project uses a clean architecture with zero external database dependencies. It runs smoothly completely in memory!",
    author: "Developer"
  }
];

let comments = [
  { id: "101", postId: "1", author: "Reviewer", text: "Wow, this loaded instantly without configuration errors!" }
];

// --- API ROUTES ---

// Get all posts
app.get('/api/posts', (req, res) => {
  res.json(posts);
});

// Get a single post and its comments by slug
app.get('/api/posts/:slug', (req, res) => {
  const post = posts.find(p => p.slug === req.params.slug);
  if (!post) return res.status(404).json({ message: "Post not found" });
  
  const postComments = comments.filter(c => c.postId === post.id);
  res.json({ post, comments: postComments });
});

// Create a post
app.post('/api/posts', (req, res) => {
  const { title, content, author } = req.body;
  const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  
  const newPost = { id: String(posts.length + 1), title, slug, content, author };
  posts.push(newPost);
  res.status(201).json(newPost);
});

// Create a comment
app.post('/api/posts/:id/comments', (req, res) => {
  const { author, text } = req.body;
  const newComment = { id: String(comments.length + 1), postId: req.params.id, author, text };
  
  comments.push(newComment);
  res.status(201).json(newComment);
});

// Start Server
const PORT = 3000;
app.listen(PORT, () => console.log(`🚀 System ready at http://localhost:${PORT}`));