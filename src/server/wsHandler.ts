import { WebSocket, WebSocketServer } from 'ws';
import { loginHandler, messageHandler, messagesHandler } from '../utils/messageHandler';

export const clients = new Map<string, WebSocket>();


export const webSocketSetup = (wss: WebSocketServer) => {

    wss.on("connection", (socket: WebSocket) => {

        console.log("New Unknown Client Connected");

        socket.on("message", async (msg: string) => {

            const message = JSON.parse(msg.toString());

            switch (message.type) {

                case "login": 

                    const isTrue = await loginHandler({ username: message.username, socket: socket, clients: clients });
                    if (!isTrue) {

                        return;
            
                    }

                    else {

                        clients.set(message.username, socket);
                        console.log(`The User With Username = ${message.username} Connected`);
                        break;

                    }


                case "message":

                    const isMessageValid = await messageHandler({msg: {senderUsername: message.senderUsername, receiverUsername: message.receiverUsername, text: message.text}, socket, clients });
                    if (!isMessageValid) return;
                    break;


                case "messages":

                    const isMessagesValid = messagesHandler({msg: {senderUsername: message.senderUsername, receiverUsernames: message.receiverUsernames, text: message.text}, socket, clients});
                    if (!isMessagesValid) return;
                    break;


                default:

                    console.log("Unknown Type!");
                    break;


            };

        });


        socket.on("close", () => {

            console.log("User Disconnected!");

        })

    });

};