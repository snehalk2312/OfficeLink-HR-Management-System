import Attendance from "../models/Attendance.js";
import mongoose from "mongoose";
import User from "../models/User.js";

// ======= Present employees (for Assign Task) =======
export const getPresentEmployees = async (req, res, next) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Assuming Attendance schema has:
    // userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
    const presentRecords = await Attendance.find({
      date: { $gte: today },
      status: "present",
    }).populate("userId", "name email role");

    const employees = presentRecords
      .map((record) => record.userId)
      .filter((emp) => emp && emp.role === "employee");

    res.status(200).json(employees);
  } catch (error) {
    next(error);
  }
};

// ======= Check-in =======
export const checkIn = async (req, res) => {
  try {
    const today = new Date().toISOString().split("T")[0];

    const exists = await Attendance.findOne({
      userId: req.user.id,
      date: today,
    });

    if (exists) {
      return res.status(400).json({ msg: "Already checked in" });
    }

    const record = await Attendance.create({
      userId: req.user.id,
      date: today,
      checkIn: new Date(),
      status: "present",
    });

    res.json(record);
  } catch (err) {
    res.status(500).json({ msg: "Check-in failed" });
  }
};

// ======= Check-out =======
export const checkOut = async (req, res) => {
  try {
    const today = new Date().toISOString().split("T")[0];

    const record = await Attendance.findOne({
      userId: req.user.id,
      date: today,
    });

    if (!record) {
      return res.status(400).json({ msg: "Check-in first" });
    }

    record.checkout = new Date();
    await record.save();

    res.json(record);
  } catch (err) {
    res.status(500).json({ msg: "Check-out failed" });
  }
};

// ======= Today attendance (for logged-in user) =======
export const todayAttendance = async (req, res) => {
  try {
    const today = new Date().toISOString().split("T")[0];

    const attendance = await Attendance.findOne({
      userId: req.user.id,
      date: today,
    });

    if (!attendance) {
      return res.json({
        checkIn: null,
        checkOut: null,
      });
    }

    res.json({
      checkIn: attendance.checkIn,
      checkOut: attendance.checkout,
    });
  } catch (err) {
    res.status(500).json({ msg: "Error fetching attendance" });
  }
};

// ======= All attendance (admin) =======
export const getAllAttendance = async (req, res) => {
  try {
    const data = await Attendance.find();
    res.json(data);
  } catch (err) {
    res.status(500).json({ msg: "Error fetching attendance" });
  }
};

// ======= Single user last attendance =======
export const getUserAttendance = async (req, res) => {
  try {
    const { userId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ msg: "Invalid user ID" });
    }

    const record = await Attendance.findOne({
      userId: new mongoose.Types.ObjectId(userId),
    }).sort({ checkIn: -1 });

    res.json(record || null);
  } catch (err) {
    console.log(err);
    res.status(500).json({ msg: "Error fetching attendance" });
  }
};

// ======= Filters (months list) for logged-in user =======
export const getAttendanceFilters = async (req, res) => {
  try {
    if (!req.user?.id) return res.status(401).json({ msg: "Unauthorized" });

    const filters = await Attendance.aggregate([
      {
        $match: {
          userId: new mongoose.Types.ObjectId(req.user.id),
          date: { $ne: null, $ne: "" },
        },
      },
      {
        $addFields: {
          validDate: { $toDate: "$date" },
        },
      },
      {
        $group: {
          _id: {
            year: { $year: "$validDate" },
            month: { $month: "$validDate" },
          },
        },
      },
      { $sort: { "_id.year": -1, "_id.month": -1 } },
    ]);

    res.json(filters);
  } catch (err) {
    console.error("Filter Fetch Error:", err);
    res.status(500).json({ msg: "Server error fetching filters" });
  }
};

// ======= Paginated attendance for logged-in user =======
export const getMyAttendance = async (req, res) => {
  try {
    const { month, year, page = 1 } = req.query;
    const limit = 31;
    const skip = (page - 1) * limit;

    let query = { userId: req.user.id };

    if (month && year) {
      const formattedMonth = month.toString().padStart(2, "0");
      const startStr = `${year}-${formattedMonth}-01`;
      const endStr = `${year}-${formattedMonth}-31T23:59:59`;

      query.date = { $gte: startStr, $lte: endStr };
    }

    const logs = await Attendance.find(query)
      .sort({ date: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Attendance.countDocuments(query);

    res.json({
      logs,
      pagination: {
        total,
        page: parseInt(page),
        pages: Math.ceil(total / limit),
      },
    });
  } catch (err) {
    console.error("Attendance Fetch Error:", err);
    res.status(500).json({ msg: "Server error fetching attendance" });
  }
};