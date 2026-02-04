const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors()); // Allows your frontend to talk to this backend
app.use(express.json());

// This is your "Database" (Mocked)
// Inside your backend/index.js
const topics = [
  {
    id: "1",
    title: "1 Introduction to Full-Stack",
    content: "<h2>Welcome</h2><p>This is the first topic.</p>" + "<p>Scroll down to see the next button. </p>".repeat(100)
  },
  {
    id: "2",
    title: "2 React Components",
    content: "<h2>React Basics</h2><p>Components are the building blocks of React.</p>" + "<p>Scroll down to see the next button. </p>".repeat(100)
  },
  {
    id: "3",
    title: "3 State & Props",
    content: "<h2>Data Flow</h2><p>Understanding how data moves between components.</p>" + "<p>Scroll down to see the next button. </p>".repeat(100)
  },
  {
    id: "4",
    title: "4 Node.js Fundamentals",
    content: "<h2>Backend Basics</h2><p>Learning how to build a server with Express.</p>" + "<p>Scroll down to see the next button. </p>".repeat(100)
  },
  {
    id: "5",
    title: "5 Database Integration",
    content: "<h2>Data Persistence</h2><p>Connecting your app to a real database.</p>" + "<p>Scroll down to see the next button. </p>".repeat(100)
  }
];

// Endpoint to get the list of topics (for the sidebar)
app.get('/api/topics', (req, res) => {
  const list = topics.map(t => ({ id: t.id, title: t.title }));
  res.json(list);
});

// Endpoint to get a single topic's full content
app.get('/api/topics/:id', (req, res) => {
  const topic = topics.find(t => t.id === req.params.id);
  if (topic) res.json(topic);
  else res.status(404).json({ message: "Not found" });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`));