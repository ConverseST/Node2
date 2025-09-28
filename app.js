// cards-api.js
const express = require("express");
const app = express();
const PORT = 3000;

// Middleware to parse JSON body
app.use(express.json());

// In-memory card storage
let cards = [];
let nextId = 1;

// Root route
app.get("/", (req, res) => {
  res.send("🃏 Playing Cards API is running! Use /cards endpoint.");
});

// 1. List all cards
app.get("/cards", (req, res) => {
  res.json(cards);
});

// 2. Add a new card
app.post("/cards", (req, res) => {
  const { suit, value } = req.body;

  if (!suit || !value) {
    return res.status(400).json({ error: "Suit and value are required" });
  }

  const newCard = { id: nextId++, suit, value };
  cards.push(newCard);

  res.status(201).json(newCard);
});

// 3. Get card by ID
app.get("/cards/:id", (req, res) => {
  const cardId = parseInt(req.params.id);
  const card = cards.find((c) => c.id === cardId);

  if (!card) {
    return res.status(404).json({ error: "Card not found" });
  }

  res.json(card);
});

// 4. Delete card by ID
app.delete("/cards/:id", (req, res) => {
  const cardId = parseInt(req.params.id);
  const index = cards.findIndex((c) => c.id === cardId);

  if (index === -1) {
    return res.status(404).json({ error: "Card not found" });
  }

  const removedCard = cards.splice(index, 1);
  res.json({ message: "Card deleted", card: removedCard[0] });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
