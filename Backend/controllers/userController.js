import userModel from "../models/userModel.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import validator from "validator";

const createToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET);
};

// Login User
const loginUser = async (req, res) => {
  const { email, password } = req.body;
  try {
    const userExist = await userModel.findOne({ email });
    if (!userExist) {
      return res.json({ success: false, message: "User doesn't Exist" });
    }
    const isMatch = await bcrypt.compare(password, userExist.password);
    if (!isMatch) {
      return res.json({ success: false, message: "Invalid Credentials" });
    }
    const token = createToken(userExist._id);
    res.json({ success: true, token, userInfo: userExist });
  } catch (error) {
    res.json({ success: false, message: "Error" });
  }
};

// Register User
const registerUser = async (req, res) => {
  const { name, email, password } = req.body;
  try {
    // check if user already exist
    const userExist = await userModel.findOne({ email });
    if (userExist) {
      return res.json({ success: false, message: "User already exists" });
    }
    // validate Email Format and Strong password
    if (!validator.isEmail(email)) {
      return res.json({
        success: false,
        message: "Please enter a valid Email",
      });
    }
    if (password.length < 8) {
      return res.json({
        success: false,
        message: "Please provide a strong password",
      });
    }
    // Encrypt the password using bcrypt
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new userModel({
      name: name,
      email: email,
      password: hashedPassword,
    });
    // Save the user into database
    const response = await newUser.save();
    const token = createToken(response._id);
    res.json({ success: true, message: "User Registered Successfully", token });
  } catch (error) {
    res.json({ success: false, message: "User not Registered" });
  }
};

export { loginUser, registerUser };
