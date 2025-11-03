import express from 'express';
import bodyParser from 'body-parser';
import { sequelize } from '../config/database';
import routes from '../routes/index.route';
import { WebSocket, WebSocketServer } from 'ws';
import { webSocketSetup } from './wsHandler';
import dotenv from 'dotenv';
dotenv.config();


const app = express();


app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extended:true}));


app.use(routes);

export const startServer = async () => {

    await sequelize.authenticate();
    await sequelize.sync();
    console.log("The database is working successfully!");

    const server = app.listen(process.env.PORT || "", () => {

        console.log(`The server is running on http://localhost:${process.env.PORT || ""}`);

    });

    const wss = new WebSocketServer({ server: server });
    webSocketSetup(wss);

};