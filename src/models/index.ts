import { sequelize } from '../config/database';
import { defineUser } from './userDB';
import { defineMessage } from './messageDB';
import { defineOtp } from './otpDB';
import { defineReceiverMessage } from './receiverMessageDB';


const users = defineUser(sequelize);
const messages = defineMessage(sequelize);
const otps = defineOtp(sequelize);
const receiverMessages = defineReceiverMessage(sequelize);


const models = {users, messages, otps, receiverMessages};


(Object.values(models) as any[]).forEach((model) => model.associate?.(models));


export {users, messages, otps, receiverMessages};