import { DataTypes, Sequelize, Model } from 'sequelize';
import { MessageModel } from '../types/model.type';


export const defineMessage = (sequelize: Sequelize) => {

    const messages = sequelize.define<MessageModel>("message", {

        id: {

            type: DataTypes.INTEGER,
            allowNull: false,
            autoIncrement: true,
            primaryKey: true

        },

        senderId: {

            type: DataTypes.INTEGER,
            allowNull: false

        },

        senderUsername: {

            type: DataTypes.STRING,
            allowNull: false

        },

        text: {

            type: DataTypes.STRING,
            allowNull: false

        },

        createdAt: {

            type: DataTypes.DATE,
            allowNull: false

        }

    }, { timestamps: true, tableName: "message", freezeTableName: true, charset: "utf8mb4", collate: "utf8mb4_general_ci" });


    (messages as any)['associate'] = (models: any) => {

        messages.belongsTo(models.users, { foreignKey: "senderId", onDelete: "CASCADE" });
        messages.hasMany(models.receiverMessages, { foreignKey: "messageId", onDelete: "CASCADE" });

    };

    return messages;

}