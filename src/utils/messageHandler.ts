import { WebSocket, WebSocketServer } from 'ws';
import { messages, users, receiverMessages } from '../models/index';
import { loginAttribute, messageAttribute, messagesAttribute } from '../types/message.type';


export const loginHandler = async (params: loginAttribute) => {

    const { username, socket, clients } = params;
    if (!username || !socket) {

        socket.send(JSON.stringify({ type: "error", message: "Fields are requiered!" }));
        return false;

    };

    const checkDB = await users.findOne({ where: { username: username } });
    if (!checkDB) {

        socket.send(JSON.stringify({ type: "error", message: "Username does not exists first of all you should login!" }));
        return false;

    };

    const isAvailable = clients.get(username);
    if (isAvailable) {

        socket.send(JSON.stringify({ type: "error", message: "The user already exists!" }));
        return false;

    }

    return true;

};



export const messageHandler = async (params: messageAttribute) => {

    const { senderUsername, receiverUsername, text } = params.msg;
    const { socket, clients } = params;
    
    try {

        if (!senderUsername || !receiverUsername || !text) {

            socket.send(JSON.stringify({ type: "error", message: "Fields are requeired!" }));
            return false;

        };

        const sender = await users.findOne({ where: { username: senderUsername, isVerified: true } });
        const receiver = await users.findOne({ where: { username: receiverUsername, isVerified: true } });

        if (!sender || !receiver) {

            socket.send(JSON.stringify({ type: "error", message: "Sender username or receiver username not found!" }));
            return false;

        };

        const senderId = sender.getDataValue("id");
        const receiverId = receiver.getDataValue("id");

        const savedMessage = await messages.create({ senderId: senderId, senderUsername: senderUsername, text: text, createdAt: new Date(Date.now()) });
        const savedReceiverMessage = await receiverMessages.create({ messageId: savedMessage.getDataValue("id"), receiverId: receiverId, receiverUsername: receiverUsername });

        const payload = {

            type: "NEW_MESSAGE",
            msg: {

                senderId: senderId,
                senderUsername: senderUsername,
                receiverId: receiverId,
                receiverUsername: receiverUsername,
                text: text

            }

        };

        const receiverSocket = clients.get(receiverUsername);

        if (receiverSocket && receiverSocket.readyState === WebSocket.OPEN) receiverSocket.send(JSON.stringify(payload));
        
        socket.send(JSON.stringify({ type: "success", message: "The message sent successfully!" }));
        return true;

    }

    catch(error) {

        console.log(error);
        socket.send(JSON.stringify({ type: "error", message: "Internal server occurred" }));
        return false;

    }
};



export const messagesHandler = async (params: messagesAttribute) => {

    const { senderUsername, receiverUsernames, text } = params.msg;
    const { socket, clients } = params;

    try {

        if (!senderUsername || !receiverUsernames || !text) {

            socket.send(JSON.stringify({ type: "error", message: "Fields are required!" }));
            return false;

        }


        const sender = await users.findOne({ where: { username: senderUsername } });
        if (!sender) {

            socket.send(JSON.stringify({ type: "error", message: "Sender or receiver username not found" }));
            return false;

        };

        console.log(`\n\n${receiverUsernames}\n\n`);
        console.log(typeof receiverUsernames, "\n\n");

        for (const receiverUsername of receiverUsernames) {

            const receiver = await users.findOne({ where: { username: receiverUsername } });
            if (!receiver) {

                socket.send(JSON.stringify({ type: "error", message: "Sender or receiver username not found" }));
                return false;

            };

            const savedMessage = await messages.create({senderUsername: senderUsername, senderId: sender.getDataValue("id"), text: text, createdAt: new Date(Date.now())});
            const savedReceiverMessage = await receiverMessages.create({ receiverUsername: receiverUsername, receiverId: receiver.getDataValue("id"), messageId: savedMessage.getDataValue("id") });

            const payload = {

                type: "NEW_MESSAGE",
                msg: {

                    senderUsername: senderUsername,
                    senderId: sender.getDataValue("id"),
                    receiverUsername: receiverUsername,
                    receiverId: receiver.getDataValue("id"),
                    text: text

                }

            };

            const receiverSocket = clients.get(receiverUsername);

            if (receiverSocket && receiverSocket.readyState === WebSocket.OPEN) receiverSocket.send(JSON.stringify(payload));

                        
        };

        socket.send(JSON.stringify({ type: "success", message: "The messages sent successfully!" }));
        return true;

    }

    catch(error) {

        console.log(error);
        socket.send(JSON.stringify({ type: "error", message: "Internal Server Error Occurred!" }));
        return false;

    }

}