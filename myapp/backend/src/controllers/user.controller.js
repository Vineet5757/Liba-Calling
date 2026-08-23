import User from "../models/user.js";
import bcrypt from "bcrypt";
import httpStatus from "http-status";
import crypto from "crypto";
import { meeting } from "../models/meeting.model.js";


const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(httpStatus.BAD_REQUEST).json({
        message: "name, email, and password are required",
      });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(httpStatus.CONFLICT).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      name,
      email,
      password: hashedPassword,
    });

    await user.save();


    return res.status(httpStatus.CREATED).json({
      message: "User registered successfully",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({
      message: error.message,
    });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(httpStatus.BAD_REQUEST).json({
        message: "email and password are required",
      });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(httpStatus.UNAUTHORIZED).json({ message: "Invalid email or password" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(httpStatus.UNAUTHORIZED).json({ message: "Invalid email or password" });
    }
    const token = crypto.randomBytes(10).toString("hex");
    user.token = token;
    await user.save();
    return res.status(httpStatus.OK).json({ token });
  } catch (error) {
    return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({
      message: error.message,
    });
  }
};

const getUserHistory= async (req,res)=>{
  try{
    const token = req.headers.authorization?.replace("Bearer ", "");
    const user = await User.findOne({ token });
    if(!user){
      return res.status(httpStatus.NOT_FOUND).json({message:"User not found"});
    }

    const meetings = await meeting.find({ user_id: user._id.toString() }).sort({ date: -1 });
    return res.status(httpStatus.OK).json({ meetings });
  }catch(error){
    return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({message:error.message});
  }
}

const addToHistory = async (req, res) => {
    try {
        const token = req.headers.authorization?.replace("Bearer ", "");
        const { meetingCode } = req.body;
        const user = await User.findOne({ token });

        if (!user) {
            return res.status(httpStatus.NOT_FOUND).json({ message: "User not found" });
        }
        if (!meetingCode) {
            return res.status(httpStatus.BAD_REQUEST).json({ message: "Meeting code is required" });
        }

        const newMeeting = new meeting({
            user_id: user._id.toString(),
            meetingCode
        })

        await newMeeting.save();

        res.status(httpStatus.CREATED).json({ message: "Added code to history" })
    } catch (e) {
        res.status(httpStatus.INTERNAL_SERVER_ERROR).json({ message: e.message })
    }
}


export {login,register,getUserHistory,addToHistory};
