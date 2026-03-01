import React from 'react'
import user from '../src/assets/user.png'
import robot from '../src/assets/robot.png'

const Chatmessage = ({message, sender}) => {
   // const message = props.message
   // const sender = props.sender;
//const { message, sender } = props ;
    // if (sender === 'robot') {
    //     return (
    //         <div>
    //             <img src={robot} width="50" alt="" />
    //             {message}
    //         </div>
    //     )

    // }
    return (
       <div style={{ display: 'flex', alignItems: 'center', justifyContent: sender === 'user' ? 'flex-end' : 'flex-start', margin: '5px 0' }}>
      {sender === 'robot' && <img src={robot} width="40" alt="robot" />}
      <div style={{ backgroundColor: sender === 'user' ? '#4f46e5' : '#e5e7eb', color: sender === 'user' ? 'white' : 'black', padding: '8px 12px', borderRadius: '10px', margin: '0 8px', maxWidth: '60%' }}>
        {message}
      </div>
      {sender === 'user' && <img src={user} width="40" alt="user" />}
    </div>
    )
}

export default Chatmessage
