import React from 'react'
import { useState } from 'react'

const Chatbox = ({ onSend}) => {
    const [text, setText] = useState("");

    const handleSend = () => {
        if (text.trim() !== "") {
            onSend(text);
            setText("")
        }
    }

      const handleKeyPress = (e) => {
    if (e.key === 'Enter') handleSend(); // Press Enter to send
  };

    


    return (
        <>

         <div style={{ display: 'flex', margin: '10px 0' }}>
            
            <input type="text"
                placeholder='Send a message to Chatbot'
                size="30"
                onChange={(e) => setText(e.target.value)}
                value={text}
                onKeyPress={handleKeyPress}
                 style={{ flex: 1, padding: '8px', borderRadius: '5px' }}
                
            />
            <button onClick={handleSend}style={{ marginLeft: '5px', padding: '8px 12px', borderRadius: '5px', backgroundColor: '#4f46e5', color: 'white', border: 'none', cursor: 'pointer' }}>Send</button>
        </div>
        </>
    )
}

export default Chatbox
