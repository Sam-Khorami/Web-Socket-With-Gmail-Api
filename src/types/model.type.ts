import { Model } from 'sequelize';

interface userAttribute {

    id?: number,
    username: string,
    email: string,
    password: string,
    role: "admin" | "user",
    isVerified?: boolean

};

interface messageAttibute {

    id?: number,
    senderId: number | undefined,
    senderUsername: string,
    text: string,
    createdAt: Date

};

interface receiverMessageAttribute {

    id?: number,
    messageId?: number | undefined,
    receiverUsername: string,
    receiverId: number | undefined

};

interface otpAttribute {

    id?: number,
    userId: number | undefined,
    otp: string,
    expiresAt: Date,
    isRevoked?: boolean

};


export type UserModel = Model<userAttribute, userAttribute>
export type OtpModel = Model<otpAttribute, otpAttribute>
export type MessageModel = Model<messageAttibute, messageAttibute>
export type ReceiverMessageModel = Model<receiverMessageAttribute, receiverMessageAttribute>