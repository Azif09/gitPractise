import { Op } from "sequelize";
import { User } from "../../model/user.model.js";

// Find by Email OR Phone 
export function findByEmailOrPhone(value) {
  return User.findOne({
    where: {
      [Op.or]: [
        { email: value },
        { phone: value }
      ]
    }
  });
}

// Signup duplicate & validation
export async function validateEmailPhone(email, phone) {
  if (email === phone) {
    const err = new Error("Email and Phone cannot be same");
    err.statusCode = 400;
    throw err;
  }

  // Duplicate check
  const existingUser = await User.findOne({
    where: {
      [Op.or]: [{ email }, { phone }]
    }
  });

  if (existingUser) {
    const err = new Error("Email or Phone already exists!");
    err.statusCode = 400;
    throw err;
  }

  return true;
}

// Create User
export function createUser(data) {
  return User.create(data);
}

// Update User fields
export function updateUser(user, updateData) {
  return user.update(updateData);
}

// Find By ID
export function findUserById(id) {
  return User.findByPk(id);
}

// Duplicate for update user 
export function findDuplicateUser(email, phone, id) {
  return User.findOne({
    where: {
      [Op.or]: [{ email }, { phone }],
      id: { [Op.ne]: id },
    },
  });
}

// Save User
export function saveUser(user) {
  return user.save();
}
