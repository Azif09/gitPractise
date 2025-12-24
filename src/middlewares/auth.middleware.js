import jwt from "jsonwebtoken";
import { User } from "../model/user.model.js";
import { response } from "../utils/response.utils.js";

const SECRET_KEY = "MY_SECRET_KEY";

export const authMiddleware = async (req, res, next) => {
  try {
    const authHeader = "Bearer "+ req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.send(response(401,"Invalid or expired token",{}))
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(token, SECRET_KEY);

     req.userId = decoded.id; 
    req.user = decoded; 

    const user = await User.findByPk(decoded.id);

    if (!user) {
      return res.send(response( 404,"User not found"));
    }

    req.user = user; // attach user object
    next();
  } catch (err) {
    return res.send(response( 401, "Invalid or expired token"));
  }
};
