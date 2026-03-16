import jwt from "jsonwebtoken";
import User from "../models/user.model.js";
import bcrypt from "bcrypt";

export const registerController = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    const isAlreadyRegistered = await User.findOne({
      $or: [{ username }, { email }],
    });
    if (isAlreadyRegistered) {
      return res.status(409).json({
        message: "user already exists",
      });
    }
    const hashPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      username: username,
      email: email,
      password: hashPassword,
    });
    const token = jwt.sign(
      {
        id: user._id,
        email: user.email,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "2d",
      },
    );

    res.cookie("token", token);
    return res.status(201).json({
      message: "user registered successfully"
    
    });
  } catch (err) {
    res.status(500).json({
      message: "errror in regestring user ",
      err: err.message,
    });
  }
};

export const loginController = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    const user = await User.findOne({
      $or: [{ email }, { username }],
    });
    if (!user) {
      return res.status(400).json({
        message: "invaild credientials ",
      });
    }
    const isCorrectPassword = await bcrypt.compare(password, user.password);
    if (!isCorrectPassword) {
      return res.status(400).json({
        message: "invailid credientils ",
      });
    }
    const token = jwt.sign(
      {
        id: user._id,
        email: user.email,
      },
      process.env.JWT_SECRET,
      { expiresIn: "2d" },
    );

    res.cookie("token", token);
    return res.status(200).json({
      message: "user login sucessfully",
    });
  } catch (err) {
    return res.status(500).json({
      message: "error in loggged in ?",
    });
  }
};
