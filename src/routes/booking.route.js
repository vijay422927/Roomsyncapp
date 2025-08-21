import express from 'express';
import { sendreq,bookreq,getOwnerBookings ,getUserBookings} from '../controllers/booking.controller.js';
import { VerifyJwt } from '../middlewares/verifyjwt.js';
const router=express.Router();
router.post("/sendrequest",VerifyJwt,sendreq);
router.get("/owner", VerifyJwt, getOwnerBookings);
router.patch("/bookrequest/:bookingid",VerifyJwt,bookreq);
router.get("/userbook",VerifyJwt,getUserBookings);
export default router;