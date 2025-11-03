import { Model, DataTypes, Sequelize } from 'sequelize';
import { ReceiverMessageModel } from '../types/model.type';


export const defineReceiverMessage = (sequelize: Sequelize) => {

    const receiverMessages = sequelize.define<ReceiverMessageModel>("receiverMessage", {

        id: {

            type: DataTypes.INTEGER,
            allowNull: false,
            autoIncrement: true,
            primaryKey: true

        },

        messageId: {

            type: DataTypes.INTEGER,
            allowNull: false

        },

        receiverUsername: {

            type: DataTypes.STRING,
            allowNull: false

        },

        receiverId: {

            type: DataTypes.INTEGER,
            allowNull: false

        }

    }, { tableName: "receiverMessage", freezeTableName: true, timestamps: true, charset: "utf8mb4", collate: "utf8mb4_general_ci" });

    (receiverMessages as any)['associate'] = (models: any) => {

        receiverMessages.belongsTo(models.users, { foreignKey: "receiverId", onDelete: "CASCADE" });
        receiverMessages.belongsTo(models.messages, { foreignKey: "messageId", onDelete: "CASCADE" });

    };

    return receiverMessages;

}