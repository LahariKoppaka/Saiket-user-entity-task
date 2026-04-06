const express = require('express');
const router = express.Router();

// Temporary In-memory database
let users = [
    { id: 1, name: "Lahari Koppaka", email: "lahari@example.com", age: 22 },
    { id: 2, name: "Sonika Kalavakuri", email: "sonika@example.com", age: 23 }
];

// 1. GET all users
router.get('/', (req, res) => {
    res.json(users);
});

// 2. POST (Create) a new user
router.post('/', (req, res) => {
    const { name, email, age } = req.body;
    if (!name || !email || !age) {
        return res.status(400).json({ message: "Please provide name, email, and age" });
    }
    const newUser = { id: Date.now(), name, email, age };
    users.push(newUser);
    res.status(201).json(newUser);
});

// 3. PUT (Update) an existing user
router.put('/:id', (req, res) => {
    const { id } = req.params;
    const { name, email, age } = req.body;
    
    let user = users.find(u => u.id === parseInt(id));
    if (!user) return res.status(404).json({ message: "User not found" });

    user.name = name || user.name;
    user.email = email || user.email;
    user.age = age || user.age;

    res.json(user);
});

// 4. DELETE a user
router.delete('/:id', (req, res) => {
    const { id } = req.params;
    users = users.filter(u => u.id !== parseInt(id));
    res.json({ message: `User ${id} deleted successfully` });
});

module.exports = router;