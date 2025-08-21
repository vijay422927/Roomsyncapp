import express from 'express';
import { roomdetails, myrooms,deletRooms } from "../controllers/owner.controller.js";
import searchRoom from '../controllers/user.controller.js';
import { VerifyJwt } from '../middlewares/verifyjwt.js';
import upload_file from '../middlewares/upload.js';

const router=express.Router();
router.post("/room",VerifyJwt,upload_file.single("Image"),roomdetails);
router.get("/myr",VerifyJwt,myrooms);
router.get("/search",VerifyJwt,searchRoom);
router.delete("/del/:id",VerifyJwt,deletRooms);
export default router;