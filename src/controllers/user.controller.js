import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { User } from "../models/user.model.js";

const registerUser = asyncHandler(async (req, res) => {
  const [name, password, email, photo, role, isPremium] = req.body;

  if (!(email && password)) {
    throw new ApiError(400, "All fields are required.");
  }

  const existedUser = await User.findOne({
    $or: [{ email }],
  });

  if (existedUser) {
    throw new ApiError(409, "User with this email is Already existed.");
  }

  const photoLocalPath = req.files?.photo[0]?.path;
});
