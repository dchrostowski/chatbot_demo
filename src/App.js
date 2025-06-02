
import React, { useState } from 'react';

import { ChatBox } from 'react-chatbox-component';
import 'react-chatbox-component/dist/style.css';
import Fuse from 'fuse.js'

import questionsAndAnswers from './questionsAndAnswers';

const App = () => {
  const [messages, setMessages] = useState([]);

  const fuse = new Fuse(questionsAndAnswers, {
    keys: ['question'],
    threshold: 0.4,
  });

  const handleSendMessage = (msgText) => {
    const userMessage = {
      text: msgText,
      id: 'user',
      sender: {
        name: 'You',
        avatar: 'https://cdn-icons-png.flaticon.com/512/9187/9187532.png'
      },
    };

    const result = fuse.search(msgText);
    const match = result.length > 0 ? result[0].item : null;

    const botMessage = {
      text: match ? match.answer : "Sorry, I don't understand that question.",
      id: 'bot',
      sender: {
        name: 'Bot',
        avatar: "https://img.freepik.com/free-vector/graident-ai-robot-vectorart_78370-4114.jpg?semt=ais_items_boosted&w=740"

      },

    };

    setMessages([...messages, userMessage, botMessage]);
  };

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto' }}>
      <ChatBox
        messages={messages}
        userId="user"
        onSubmit={(msg) => handleSendMessage(msg)}
      />
    </div>
  );
};

export default App;
