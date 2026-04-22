const express = require('express');
const router = express.Router();

let messages = [];

router.get('/', (req, res) => {
  res.json(messages);
});

router.post('/', (req, res) => {
  const { text, receiverId } = req.body;
  const message = {
    id: Date.now(),
    text,
    senderId: req.user.id,
    senderName: req.user.username,
    receiverId: receiverId || null,
    time: new Date().toISOString()
  };
  messages.push(message);
  res.json(message);
});

router.delete('/:id', (req, res) => {
  messages = messages.filter(m => m.id !== parseInt(req.params.id));
  res.json({ message: 'Сообщение удалено' });
});

module.exports = router;