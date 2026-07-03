// server/controllers/holidayController.js
import Holiday from "../models/Holiday.js";

export const createHoliday = async (req, res) => {
  try {
    const { title, date, description, type } = req.body;

    if (!title || !date) {
      return res.status(400).json({ msg: "Title and date are required" });
    }

    const existing = await Holiday.findOne({ date: new Date(date) });
    if (existing) {
      return res
        .status(400)
        .json({ msg: "Holiday already exists on this date" });
    }

    const holiday = await Holiday.create({
      title,
      date,
      description,
      type: type || "public",
    });

    res.status(201).json(holiday);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

export const getHolidays = async (req, res) => {
  try {
    const year = req.query.year
      ? parseInt(req.query.year, 10)
      : new Date().getFullYear();

    const start = new Date(year, 0, 1);
    const end = new Date(year, 11, 31, 23, 59, 59, 999);

    const holidays = await Holiday.find({
      date: { $gte: start, $lte: end },
    }).sort({ date: 1 });

    res.json(holidays);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

export const updateHoliday = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, date, description, type } = req.body;

    const holiday = await Holiday.findById(id);
    if (!holiday) {
      return res.status(404).json({ msg: "Holiday not found" });
    }

    if (title) holiday.title = title;
    if (date) holiday.date = date;
    if (description !== undefined) holiday.description = description;
    if (type) holiday.type = type;

    await holiday.save();
    res.json(holiday);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

export const deleteHoliday = async (req, res) => {
  try {
    const { id } = req.params;
    const holiday = await Holiday.findByIdAndDelete(id);
    if (!holiday) {
      return res.status(404).json({ msg: "Holiday not found" });
    }
    res.json({ msg: "Holiday deleted" });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};
