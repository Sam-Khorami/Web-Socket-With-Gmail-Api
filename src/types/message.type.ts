import { WebSocket } from 'ws';


export interface loginAttribute {
    username: string,
    socket: WebSocket,
    clients: Map<string, WebSocket>
};


export interface messageAttribute {
    msg: {
        senderUsername: string,
        receiverUsername: string,
        text: string
    },
    socket: WebSocket,
    clients: Map<string, WebSocket>
};


export interface messagesAttribute {
    msg: {
        senderUsername: string,
        receiverUsernames: string[],
        text: string
    },
    socket: WebSocket,
    clients: Map<string, WebSocket>
};