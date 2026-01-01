import React, { useEffect,useState } from 'react'
import { connect, sendMessage } from './socket';

const Chat = ({username,receiver}) => {
    const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  useEffect(()=>{
    connect(username,(msg)=>{
        setMessages((prev)=>[...prev,msg]);
    });
  },[username]);

  const handleSend=()=>{
    if (!text) return;
    sendMessage({sender:username,receiver,content:text});
    setMessages((prev)=>[...prev,{sender:username,content:text}]);
    setText("");
  }
  return (
     <div style={{ maxWidth: 400, margin: "auto" }}>
      <h2>Chat with {receiver}</h2>
      <div style={{ border: "1px solid #ccc", height: 300, overflowY: "scroll", padding: "10px" }}>
        {messages.map((msg, i) => (
          <div
            key={i}
            style={{
              textAlign: msg.sender === username ? "right" : "left",
              margin: "5px 0",
            }}
          >
            <span style={{
              display: "inline-block",
              padding: "5px 10px",
              borderRadius: "10px",
              backgroundColor: msg.sender === username ? "#dcf8c6" : "#fff",
              border: "1px solid #ccc"
            }}>
              <strong>{msg.sender}:</strong> {msg.content}
            </span>
          </div>
        ))}
      </div>
      <input
        style={{ width: "80%" }}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type a message..."
      />
      <button style={{ width: "18%" }} onClick={handleSend}>Send</button>
    </div>
  )
}

export default Chat
