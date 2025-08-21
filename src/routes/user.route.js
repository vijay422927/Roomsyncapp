import { registeruser ,userlogin,logout} from "../controllers/user.controllers.js";
import { newAccess } from "../controllers/authref.controller.js";
import express from 'express';
import { VerifyJwt } from "../middlewares/verifyjwt.js";
const router=express.Router();
router.post('/register',registeruser);
router.post('/login',userlogin);
router.post('/logout',VerifyJwt,logout);
router.post('/refresh',newAccess);

export default router;