import { Model, DataTypes, Sequelize } from 'sequelize';
import { UserModel } from '../types/model.type';

export const defineUser = (sequelize: Sequelize) => {

    const users = sequelize.define<UserModel>("user", {

        id: {

            type: DataTypes.INTEGER,
            allowNull: false,
            autoIncrement: true,
            primaryKey: true

        },

        username: {

            type: DataTypes.STRING,
            allowNull: false,
            unique: true

        },

        email: {

            type: DataTypes.STRING,
            allowNull: false

        },

        password: {

            type: DataTypes.STRING,
            allowNull: false

        },

        role: {

            type: DataTypes.STRING,
            allowNull: false,
            defaultValue: "user"

        },

        isVerified: {

            type: DataTypes.BOOLEAN,
            allowNull: false,
            defaultValue: false

        }

    }, { timestamps: true, tableName: "user", freezeTableName: true, charset: "utf8mb4", collate: "utf8mb4_general_ci" });

    (users as any)['associate'] = (models: any) => {

        users.hasMany(models.otps, { foreignKey: "userId", onDelete: "CASCADE" });
        users.hasMany(models.messages, { foreignKey: "senderId", onDelete: "CASCADE" });
        users.hasMany(models.receiverMessages, { foreignKey: "receiverId", onDelete: "CASCADE" });

    };


    return users;

}