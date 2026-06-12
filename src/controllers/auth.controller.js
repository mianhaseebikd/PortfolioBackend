import { AdminUser } from "../models/admin.model.js";
import { ApiError } from "../utils/ApiErrors.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { createAdminToken, hashPassword } from "../utils/authTokens.js";
import { serializeAdmin } from "./admin.controller.js";

const loginAdmin = asyncHandler(async (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) {
    throw new ApiError(400, "Email and password are required");
  }

  const normalizedEmail = String(email).toLowerCase().trim();
  const admin = await AdminUser.findOne({ email: normalizedEmail });
  if (!admin || !admin.active) {
    throw new ApiError(401, "Invalid credentials");
  }

  if (admin.passwordHash !== hashPassword(password)) {
    throw new ApiError(401, "Invalid credentials");
  }

  admin.lastLoginAt = new Date();
  await admin.save();

  const token = createAdminToken({
    adminId: admin._id.toString(),
    email: admin.email,
    role: admin.role,
    name: admin.name,
    exp: Date.now() + 1000 * 60 * 60 * 24 * 7,
  });

  res.cookie("admin_token", token, {
    httpOnly: true,
    sameSite: "lax",
    secure: false,
    maxAge: 1000 * 60 * 60 * 24 * 7,
  });

  res.status(200).json(
    new ApiResponse(200, {
      token,
      admin: serializeAdmin(admin),
    }, "Login successful")
  );
});

const me = asyncHandler(async (req, res) => {
  res.status(200).json(
    new ApiResponse(200, {
      admin: serializeAdmin(req.admin),
    })
  );
});

const logoutAdmin = asyncHandler(async (_req, res) => {
  res.clearCookie("admin_token");
  res.status(200).json(new ApiResponse(200, null, "Logged out"));
});

const updateMyProfile = asyncHandler(async (req, res) => {
  const { name, avatarUrl, avatar, jobTitle, bio, phone } = req.body || {};

  const admin = await AdminUser.findById(req.admin._id);
  if (!admin) {
    throw new ApiError(404, "Admin not found");
  }

  if (name !== undefined) admin.name = String(name).trim();
  if (jobTitle !== undefined) admin.jobTitle = String(jobTitle).trim();
  if (bio !== undefined) admin.bio = String(bio).trim();
  if (phone !== undefined) admin.phone = String(phone).trim();
  if (avatarUrl !== undefined || avatar !== undefined) {
    admin.avatarUrl = String(avatarUrl ?? avatar ?? "").trim();
  }

  await admin.save();

  res.status(200).json(
    new ApiResponse(200, { admin: serializeAdmin(admin) }, "Profile updated")
  );
});

const updateMyPassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body || {};

  if (!currentPassword || !newPassword) {
    throw new ApiError(400, "Current password and new password are required");
  }

  const admin = await AdminUser.findById(req.admin._id);
  if (!admin) {
    throw new ApiError(404, "Admin not found");
  }

  if (admin.passwordHash !== hashPassword(currentPassword)) {
    throw new ApiError(401, "Current password is incorrect");
  }

  admin.passwordHash = hashPassword(newPassword);
  await admin.save();

  res.status(200).json(new ApiResponse(200, null, "Password updated successfully"));
});

export { loginAdmin, me, logoutAdmin, updateMyProfile, updateMyPassword };
