import { useState, useRef, useEffect } from 'react';

function Chat({ user, messages, onSendMessage }) {
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    if (!inputText.trim()) return;
    onSendMessage(inputText);
    setInputText('');
  };

  return (
    <div className="chat">
      <div className="chat-header">
        <h3>💬 Общий чат</h3>
        <span>👤 {user.username}</span>
      </div>
      <div className="messages">
        {messages.map((msg, idx) => (
          <div key={idx} className={`message ${msg.senderId === user.id ? 'own' : ''}`}>
            <strong>{msg.senderName || msg.senderId === user.id ? 'Вы' : 'Пользователь'}</strong>
            <p>{msg.text}</p>
            <small>{new Date(msg.time).toLocaleTimeString()}</small>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>
      <div className="input-area">
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Введите сообщение..."
        />
        <button onClick={handleSend}>➤</button>
      </div>
    </div>
  );
}

export default Chat;