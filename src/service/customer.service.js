import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import {
  createUser,
  validateEmailPhone,
  findByEmailOrPhone,
  findUserById,
  updateUser as repoUpdateUser,
  findDuplicateUser,
  saveUser,
} from "../domain/repositories/IUserRepository.js";
import { sendEmail } from "../service/email.service.js";
import { sendSms } from "../service/sms.service.js";

const SECRET_KEY = "MY_SECRET_KEY";

//SIGN UP  
export async function createCustomer(data) {
  await validateEmailPhone(data.email, data.phone);

  const hashedPass = await bcrypt.hash(data.password, 10);

  const customerData = {
    name: data.name,
    email: data.email,
    phone: data.countryCode + data.phone,
    countryCode: data.countryCode,
    password: hashedPass,
  };

  return createUser(customerData);

}
// LOGIN
export async function loginUser(data) {
  const { user_Id, password } = data;

  const user = await findByEmailOrPhone(user_Id);

  if (!user) {
    const err = new Error("Invalid Email or Phone");
    err.statusCode = 400;
    throw err;
  }
   
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    const err = new Error("Incorrect password");
    err.statusCode = 400;
    throw err;
  }

  // Generate OTP
  const otp = Math.floor(100000 + Math.random() * 900000).toString();

  await repoUpdateUser(user, {
    otp,
    otpExpires: new Date(Date.now() + 5 * 60 * 1000),
  });

  if (user_Id.includes("@")) {
    await sendEmail(
      user.email,
      "Your Login OTP",
      `Your OTP is: ${otp}`
    );
  } else {
    // SMS
    await sendSms(user.phone, `Your OTP is: ${otp}`);
  }

  return {
    userId: user.id,
    otp,
  };
}

// VERIFY OTP
export async function verifyOtpService(data) {
  const { user_Id, otp } = data;

  if (!user_Id || !otp) {
    const err = new Error("User ID and OTP are required");
    err.statusCode = 400;
    throw err;
  }

  let user;

  if (isNaN(user_Id)) {
    user = await findByEmailOrPhone(user_Id);
  } else {
    user = await findUserById(user_Id);
  }

  if (!user) {
    const err = new Error("User not found");
    err.statusCode = 400;
    throw err;
  }

  if (user.otp !== otp) {
    const err = new Error("Incorrect OTP");
    err.statusCode = 400;
    throw err;
  }

  if (user.otpExpires < new Date()) {
    const err = new Error("OTP expired");
    err.statusCode = 400;
    throw err;
  }

  const token = jwt.sign(
    { id: user.id, name: user.name, email: user.email },
    SECRET_KEY,
    { expiresIn: "1h" }
  );

  await repoUpdateUser(user, { otp: null, otpExpires: null });

  return { token };
}

// UPDATE USER 
export async function updateCustomer(id, data) {
  const { name, email, phone, countryCode, password } = data;

  const user = await findUserById(id);
  if (!user) {
    const err = new Error("User not found");
    err.statusCode = 404;
    throw err;
  }

  // PHONE VALIDATION
  if (phone && (phone.length !== 10 || isNaN(phone))) {
    const err = new Error("Phone must be 10 digits");
    err.statusCode = 400;
    throw err;
  }

  // COUNTRY CODE VALIDATION
  if (countryCode && (countryCode[0] !== "+" || isNaN(countryCode.slice(1)))) {
    const err = new Error("Invalid country code");
    err.statusCode = 400;
    throw err;
  }

  // DUPLICATE EMAIL/PHONE CHECK
  if (email || phone) {
    const duplicateUser = await findDuplicateUser(email, phone, id);

    if (duplicateUser) {
      const err = new Error("Email or Phone already used by another user");
      err.statusCode = 400;
      throw err;
    }
  }

  // UPDATE FIELDS
  if (name) user.name = name;
  if (email) user.email = email;
  if (phone) user.phone = phone;
  if (countryCode) user.countryCode = countryCode;

  if (countryCode && phone) {
    user.fullPhone = countryCode + phone;
  }

  if (password) {
    user.password = await bcrypt.hash(password, 10);
  }

  return await saveUser(user);
}
