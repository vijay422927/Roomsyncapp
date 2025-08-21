import Room from "../models/room.model.js";
import { Apierror } from "../utils/Apierrors.js";
import { Apiresponse } from "../utils/Apiresponse.js";
import { Asynchanler } from "../utils/Asynchhandler.js";
import Book from "../models/booking.model.js";
const sendreq = Asynchanler(async (req, res) => {
    const userid = req.user._id;
    const { roomid } = req.body;
     console.log(roomid);

    const Roomreq = await Room.findById(roomid);
    if (!Roomreq) {
        throw new Apierror(404, "Room not found");
    }

    const bookroom = await Book.create({
        user: userid,
        room: roomid,
        owner: Roomreq.owner,
        status: "pending"
    });

    res.status(200).json(
        new Apiresponse(200, bookroom, "Booking request sent")
    );
});

const getOwnerBookings = Asynchanler(async (req, res) => {
  const ownerId = req.user._id;

  const bookings = await Book.find({ owner: ownerId })
    .populate("room", "title location Rent Image")   // only works if room exists
    .populate("user", "email username");          // use actual fields present

  if (!bookings || bookings.length === 0) {
    throw new Apierror(404, "No booking requests found for you");
  }

  res.status(200).json(
    new Apiresponse(200, bookings, "Owner booking requests fetched")
  );
});

const getUserBookings = Asynchanler(async (req, res) => {
  const userId = req.user._id;

  const bookings = await Book.find({ user: userId })
    .populate("room", "title location Rent Image") // room details
    .populate("owner", "username email phone");    // owner details

  if (!bookings || bookings.length === 0) {
    throw new Apierror(404, "No booking requests found for you");
  }

  res.status(200).json(
    new Apierror(200, bookings, "Your booking requests fetched")
  );
});

const bookreq = Asynchanler(async (req, res) => {
    const id = req.user._id;
    const { bookingid } = req.params;
    const { status } = req.body;

    if (!["accept", "reject"].includes(status)) {
        throw new Apierror(400, "Invalid booking status");
    }

    const finalbook = await Book.findOne({ _id: bookingid, owner: id });
    if (!finalbook) {
        throw new Apierror(404, "Booking not found");
    }

    finalbook.status = status;
    await finalbook.save();

    res.status(200).json(
        new Apiresponse(200, finalbook, `Booking ${status}`)
    );
});
export {sendreq,bookreq,getOwnerBookings,getUserBookings};