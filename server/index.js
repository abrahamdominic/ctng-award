const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;
const DB_PATH = path.join(__dirname, 'db.json');

// Initial in-memory database
let db = {
  users: [],
  nominees: [],
};

// Read from db.json if it exists, otherwise create it
if (fs.existsSync(DB_PATH)) {
  const dbData = fs.readFileSync(DB_PATH);
  db = JSON.parse(dbData);
} else {
  fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2));
}

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Helper function to save to db.json
const saveDb = () => {
  fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2));
};

// Routes
app.get('/', (req, res) => {
  res.send('CTNG Dragging Awards API is running!');
});

// --- API Endpoints ---

// User Registration
app.post('/api/users/register', (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ message: 'Username and password are required' });
  }
  if (db.users.find(user => user.username === username)) {
    return res.status(400).json({ message: 'Username already exists' });
  }
  const newUser = {
    id: db.users.length + 1,
    username,
    password, // In a real app, hash this password!
    voted: false,
    profilePicture: ''
  };
  db.users.push(newUser);
  saveDb();
  res.status(201).json({ message: 'User registered successfully', userId: newUser.id });
});

// User Login
app.post('/api/users/login', (req, res) => {
  const { username, password } = req.body;
  const user = db.users.find(u => u.username === username && u.password === password);
  if (!user) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }
  // In a real app, you would return a JWT token here
  res.json({ message: 'Login successful', user });
});

// Get User Profile (A mock for now)
app.get('/api/users/profile/:id', (req, res) => {
    const userId = parseInt(req.params.id, 10);
    const user = db.users.find(u => u.id === userId);
    if (!user) {
        return res.status(404).json({ message: 'User not found' });
    }
    // Don't send the password back
    const { password, ...userProfile } = user;
    res.json(userProfile);
});

// Get all nominees
app.get('/api/nominees', (req, res) => {
  const sortedNominees = [...db.nominees].sort((a, b) => b.votes - a.votes);
  res.json(sortedNominees);
});

// Nominate someone
app.post('/api/nominees', (req, res) => {
  const { name } = req.body;
  if (!name) {
    return res.status(400).json({ message: 'Nominee name is required' });
  }
  if (db.nominees.find(n => n.name.toLowerCase() === name.toLowerCase())) {
    return res.status(400).json({ message: 'This person has already been nominated' });
  }
  const newNominee = {
    id: db.nominees.length + 1,
    name,
    votes: 0
  };
  db.nominees.push(newNominee);
  saveDb();
  res.status(201).json(newNominee);
});

// Vote for a nominee
app.post('/api/nominees/:id/vote', (req, res) => {
  const nomineeId = parseInt(req.params.id, 10);
  const { userId } = req.body; // In a real app, get this from an auth token

  const user = db.users.find(u => u.id === userId);
  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }
  if (user.voted) {
    return res.status(403).json({ message: 'You have already voted' });
  }

  const nominee = db.nominees.find(n => n.id === nomineeId);
  if (!nominee) {
    return res.status(404).json({ message: 'Nominee not found' });
  }

  nominee.votes += 1;
  user.voted = true;
  saveDb();

  res.json({ message: 'Vote cast successfully', nominee });
});


// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
