import { ApiError } from "../utils/ApiError.js";
import { verifyToken } from "../utils/jwt.js";

export const requireAuth = (req, res, next) => {
  const header = req.headers.authorization;

  if (!header?.startsWith("Bearer ")) {
    return next(new ApiError(401, "Missing authorization token"));
  }

  try {
    req.user = verifyToken(header.split(" ")[1]);
    next();
  } catch {
    next(new ApiError(401, "Invalid or expired token"));
  }
};
