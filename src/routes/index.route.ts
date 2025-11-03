import express from 'express';
import accountRoute from './account.route';

const router = express.Router();


router.use(accountRoute);

export default router;