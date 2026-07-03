import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import sendEmail from "../utils/sendEmail.js";
import { forgotPasswordTemplate } from "../utils/emailTemplate.js";

export const forgotPassword = async (req, res, next) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const tempPassword = Math.random().toString(36).slice(-8) + "A1";
    const hashedPassword = await bcrypt.hash(tempPassword, 10);

    user.password = hashedPassword;
    await user.save();

    await sendEmail({
      to: user.email,
      subject: "Your Temporary Password",
      html: forgotPasswordTemplate(user.name, tempPassword),
    });

    res.status(200).json({ message: "Temporary password sent to your email" });
  } catch (error) {
    next(error);
  }
};


export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ msg: "Email and password required" });
    }

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ msg: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ msg: "Invalid password" });

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "10h" }
    );

    const { password: _, ...safeUser } = user._doc;

    res.json({
      token,
      user: safeUser
    });
  } catch (err) {
    res.status(500).json({ msg: "Login failed" });
  }
};