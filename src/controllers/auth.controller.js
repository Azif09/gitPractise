import { User } from "../model/user.model.js";
import { response } from "../utils/response.utils.js";
import * as customerService from "../service/customer.service.js"; 
import { sendEmail } from "../service/email.service.js";

// SIGNUP
export const signUp = async (req, res) => {
  try {
    const data = req.body;

    const createdUser = await customerService.createCustomer(data);

    await sendEmail(
      data.email,
      "Welcome to HRMS",
      "Your account has been created successfully!"
    );

    return res.send(response(201, "Success", createdUser));
  } catch (err) {
    return res.send(
      response(err.statusCode || 500, err.message || "Internal server error")
    );
  }
};


// LOGIN 
export const login = async (req, res) => {
  try {
    const result = await customerService.loginUser(req.body);

    return res.send(response(200, "OTP sent successfully", result));

    

  } catch (err) {
    return res.send(
      response(err.statusCode || 500, err.message || "Internal server error")
    );
  }
};


// VERIFY OTP
export const verifyOtp = async (req, res) => {
  try {
    const result = await customerService.verifyOtpService(req.body);

    return res.send(response(200, "OTP verified successfully", result));
  } catch (err) {
    return res.send(
      response(err.statusCode || 500, err.message || "Internal server error")
    );
  }
};


// READ PROFILE
export const readProfile = (req, res) => {
  const user = req.user;

  if (!user) {
    return res.send(response(404, "User not found"));
  }

  return res.send(
    response(200, "Profile fetched successfully", {
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      countryCode: user.countryCode,
      fullPhone: user.fullPhone,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    })
  );
};


// UPDATE USER
export const updateUser = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await customerService.updateCustomer(id, req.body);

    return res.send(response(200, "User updated successfully", result));
  } catch (err) {
    return res.send(
      response(err.statusCode || 500, err.message || "Internal server error")
    );
  }
};


// DELETE USER
export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findByPk(id);

    if (!user) {
      return res.send(response(404, "User not found"));
    }

    await user.destroy();

    return res.send(response(200, "User deleted successfully"));
  } catch (err) {
    return res.send(response(500, err.message));
  }
};
