import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Chatbox from './Chatbox'
import Chatmessage from './Chatmessage'

function App() {

  const [messages, setMessages] = useState([])

  const handleSend = (text) => {
    setMessages(prev => [...prev, { message: text, sender: 'user'}]);


    setTimeout(() => {
      const botReply = generateBotReply(text);
      setMessages(prev => [...prev, { message: botReply, sender: 'robot'}]);

    }, 1000);


     const generateBotReply = (userText) => {
  const text = userText.toLowerCase();

  if (text.includes("hello") || text.includes("hi")) {
    return "Hello 👋 How can I assist you today?";
  }

  if (text.includes("how are you")) {
    return "I'm just a bunch of code 🤖 but I'm doing great!";
  }

  if (text.includes("your name")) {
    return "I'm SITERYX-Bot, your friendly chatbot 😎";
  }

  if (text.includes("weather")) {
    return "I can't check real weather yet, but I hope it's sunny ☀️";
  }

  if (text.includes("time")) {
    return `The current time is ${new Date().toLocaleTimeString()}`;
  }

  if (text.includes("date")) {
    return `Today's date is ${new Date().toLocaleDateString()}`;
  }

  if (text.endsWith("?")) {
    return "That's an interesting question 🤔 tell me more.";
  }

  return "Hmm 🤔 I'm still learning. Can you explain differently?";
};
  }

  return (


    <>
     <div style={{ maxWidth: '500px', margin: '0 auto', padding: '20px' }}>
      {messages.map((msg, index) => (
        <Chatmessage key={index} message={msg.message} sender= {msg.sender}/>
      ))}

      <Chatbox onSend={handleSend}/>
     </div>
    </>
  )
}

export default App
