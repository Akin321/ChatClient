import React from 'react'
import { useState } from 'react';
import Chat from './chat';

const App = () => {
    const [username, setUsername] = useState("");
  const [receiver, setReceiver] = useState("");
  if(!username,!receiver){
     return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <input placeholder='username' onChange={(e)=>setUsername(e.target.value)} />
      <input placeholder='reciever' onChange={(e)=>setReceiver(e.target.value)} />
    </div>
  )
  }
    return <Chat username={username} receiver={receiver} />;

 
}

export default App
