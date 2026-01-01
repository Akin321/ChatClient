import SockJS from "sockjs-client";
import {over} from "stompjs";

let stompClient=null;

export const connect=(username,onMessageRecieved)=>{
    const socket=new SockJS("http://localhost:8082/ws");
    stompClient=over(socket);

    stompClient.connect({},()=>{
        console.log(username+"connected");
        stompClient.subscribe(`/topic/private/${username}`,(msg)=>{
            onMessageRecieved(JSON.parse(msg.body));
        });
    });
};

export const sendMessage=(message)=>{
    stompClient.send("/app/chat.private",{},JSON.stringify(message));
}