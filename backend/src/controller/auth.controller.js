const { hash, hashCompare } = require("../../utils/helper/bcrypt.helper");
const { generateToken } = require("../../utils/helper/jwt.helper");
const User = require("../model/user.model");
const { sendMail } = require("../../utils/helper/nodemailler.helper");

const register = async (req, res, next) => {
  const { username, email, password } = req.body;
  const validemail = email.toLowerCase();
  const findUser = await User.findOne({ email: validemail });
  console.log(findUser);
  if (findUser) {
    return res.status(400).json({
      error: true,
      status: 400,
      message: "User already exists",
      //   user: findUser
    });
  }
  const hashedPassword = await hash(password);
  await User.create({
    username,
    email: email.toLowerCase(),
    password: hashedPassword,
  });
  await sendMail(
    email,
    "Welcome to Our Platform",
    `<h1>Hi ${username}</h1><p>Thank you for registering on our platform.</p><p>We're excited to have you on board!</p>`
  );
  return res.status(201).json({
    error: false,
    status: 201,
    message: "User registered successfully. Please check your email.",
  });
};

const login = async (req, res, next) => {
  const { email, password } = req.body;
  const validemail = email.toLowerCase();
  const user = await User.findOne({ email: validemail });
  if (!user) {
    return res.status(404).json({
      error: true,
      status: 404,
      message: "incorrect credentials,please try again",
    });
  }

  const databasePassword = user.password;
  const isPasswordValid = await hashCompare(password, databasePassword);

  if (!isPasswordValid) {
    return res.status(401).json({
      error: true,
      status: 401,
      message: "incorrect credentials,please try again",
    });
  }

  const token = generateToken({ _id: user._id });
  return res.json({
    error: false,
    status_code: 200,
    message: "Login successful",
    data: {
      token: {
        token: token,
        expiresIn: "1h",
      },
      user: {
        name: user.username,
        email: user.email,
      },
    },
  });
};

module.exports = {
  login,
  register,
};
