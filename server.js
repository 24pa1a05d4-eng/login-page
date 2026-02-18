const express = require("express");
const cors = require("cors");
const bcrypt = require("bcrypt");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// Serve frontend
app.use(express.static("public"));

// Test route
app.get("/api/test", (req, res) => {
  res.json({ message: "Server working ✅" });
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});


let users = []; // temporary storage (you can later use Firestore)

//signup
app.post("/signup", async (req, res) => {
  const { name, email, password } = req.body;

  const existingUser = users.find(user => user.email === email);
  if (existingUser) {
    return res.json({ message: "Email already exists" });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  users.push({
    name,
    email,
    password: hashedPassword
  });

  res.json({ message: "Signup successful ✅" });
});

//login
app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = users.find(user => user.email === email);
  if (!user) {
    return res.json({ message: "User not found ❌" });
  }

  const match = await bcrypt.compare(password, user.password);

  if (!match) {
    return res.json({ message: "Invalid password ❌" });
  }

  res.json({ message: "Login successful ✅" });
});
