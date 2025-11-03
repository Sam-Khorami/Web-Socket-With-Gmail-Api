import { DataTypes, Sequelize } from 'sequelize';
import { OtpModel } from '../types/model.type';


export const defineOtp = (sequelize: Sequelize) => {

    const otp = sequelize.define<OtpModel>("otp", {

        id: {

            type: DataTypes.INTEGER,
            allowNull: false,
            autoIncrement: true,
            primaryKey: true

        },

        userId: {

            type: DataTypes.INTEGER,
            allowNull: false

        },

        otp: {

            type: DataTypes.STRING,
            allowNull: false

        },

        expiresAt: {

            type: DataTypes.DATE,
            allowNull: true

        },

        isRevoked: {

            type: DataTypes.BOOLEAN,
            allowNull: false,
            defaultValue: false

        }

    }, { timestamps: true, tableName: "otp", freezeTableName: true, charset: "utf8mb4", collate: "utf8mb4_general_ci" });


    (otp as any)['associate'] = (models: any) => {

        otp.belongsTo(models.users, { foreignKey: "userId", onDelete: "CASCADE" });

    }

    return otp;
    
}