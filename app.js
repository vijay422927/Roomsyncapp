import express from 'express';
import cors from 'cors';
const app=express();
app.use(express.json());
app.use(
    cors(
        {
            origin:"*",
            credentials:true
        }
    )
);
app.use('/uploads', express.static('uploads'));

import userrouter from "./src/routes/user.route.js";
import roomrouter from "./src/routes/room.route.js";
import bookingrouter from "./src/routes/booking.route.js"
app.use("/api/v2/users",userrouter);
app.use("/api/v2/rooms",roomrouter);
app.use("/api/v2/book",bookingrouter);
export {app};