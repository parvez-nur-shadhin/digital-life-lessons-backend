import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { User } from "../models/user.model.js";
import { uploadOnCloudinary } from "../utils/cloudinary.js";
import { ApiResponse } from "../utils/ApiResponse.js";

const registerUser = asyncHandler(async (req, res) => {
  const [name, password, email, role, isPremium] = req.body;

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
  if (!photoLocalPath) {
    throw new ApiError(400, "Photo Required");
  }
  const photo = await uploadOnCloudinary(photoLocalPath);
  if (!photo) {
    throw new ApiError(400, "Photo Required");
  }

  const user = await User.create({
    name,
    email,
    password,
    role,
    isPremium,
    photo: photo,
  });

  if (!user) {
    throw new ApiError(500, "Something went wrong while registering User");
  }

  const createdUser = await User.findById(user._id).select(
    "-password -refreshToken",
  );

  return res
    .status(201)
    .json(new ApiResponse(200), createdUser, "User Successfully Created.");
});
