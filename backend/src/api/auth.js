const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const router = express.Router();

// Временное хранилище пользователей
let users = [];

router.post('/register', async (req, res) => {
  try {
    const { username, password } = req.body;
    
    const existingUser = users.find(u => u.username === username);
    if (existingUser) {
      return res.status(400).json({ error: 'Пользователь уже существует' });
    }
    
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = { id: Date.now(), username, password: hashedPassword };
    users.push(user);
    
    const token = jwt.sign({ id: user.id, username }, process.env.JWT_SECRET);
    res.json({ token, user: { id: user.id, username } });
  } catch (error) {
    res.status(500).json({ error: 'Ошибка регистрации' });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    
    const user = users.find(u => u.username === username);
    if (!user) {
      return res.status(401).json({ error: 'Неверные учетные данные' });
    }
    
    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(401).json({ error: 'Неверные учетные данные' });
    }
    
    const token = jwt.sign({ id: user.id, username }, process.env.JWT_SECRET);
    res.json({ token, user: { id: user.id, username } });
  } catch (error) {
    res.status(500).json({ error: 'Ошибка входа' });
  }
});

module.exports = router;