import { useState, useEffect } from 'react';
import { io } from 'socket.io-client';
import * as messagesAPI from '../api/messages';

export const useMessages = (user) => {
  const [messages, setMessages] = useState([]);
  const [socket, setSocket] = useState(null);
  
  useEffect(() => {
    if (!user) return;
    
    loadMessages();
    
    const newSocket = io('http://localhost:3001');
    newSocket.emit('join', user.id);
    
    // Слушаем только новые сообщения от других пользователей
    newSocket.on('newMessage', (msg) => {
      console.log('��� WebSocket новое сообщение:', msg);
      // Добавляем сообщение только если оно не от текущего пользователя
      if (msg.senderId !== user.id) {
        setMessages(prev => [...prev, msg]);
      }
    });
    
    setSocket(newSocket);
    
    return () => newSocket.disconnect();
  }, [user]);
  
  const loadMessages = async () => {
    try {
      const data = await messagesAPI.getMessages();
      setMessages(data);
    } catch (error) {
      console.error('Ошибка загрузки сообщений:', error);
    }
  };
  
  const sendMessage = async (text, receiverId = null) => {
    try {
      // Отправляем только через API, WebSocket только уведомляет
      const newMessage = await messagesAPI.sendMessage(text, receiverId);
      console.log('��� Сообщение отправлено через API:', newMessage);
      
      // Добавляем сообщение в список сразу (оптимистичное обновление)
      setMessages(prev => [...prev, newMessage]);
      
      // Уведомляем через WebSocket других пользователей
      if (socket) {
        socket.emit('sendMessage', newMessage);
      }
      
      return newMessage;
    } catch (error) {
      console.error('Ошибка отправки сообщения:', error);
      throw error;
    }
  };
  
  return { messages, sendMessage };
};
