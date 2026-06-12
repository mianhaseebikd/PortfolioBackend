import { AdminUser } from "../models/admin.model.js";
import { ApiError } from "../utils/ApiErrors.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { hashPassword } from "../utils/authTokens.js";
import { getDefaultSectionsForRole, normalizeSections } from "../middlewares/auth.middleware.js";

const VALID_ROLES = ["superadmin", "editor", "viewer"];

const serializeAdmin = (admin) => ({
  id: admin._id,
  name: admin.name,
  email: admin.email,
  role: admin.role,
  allowedSections: admin.allowedSections,
  active: admin.active,
  avatarUrl: admin.avatarUrl,
  jobTitle: admin.jobTitle,
  bio: admin.bio,
  phone: admin.phone,
  lastLoginAt: admin.lastLoginAt,
  createdAt: admin.createdAt,
  updatedAt: admin.updatedAt,
});

const normalizeAvatarUrl = (body = {}) =>
  String(body.avatarUrl ?? body.avatar ?? "").trim();

const parseBoolean = (value, fallback = false) => {
  if (value === undefined) return fallback;
  if (typeof value === "boolean") return value;
  if (typeof value === "string") {
    const normalized = value.trim().toLowerCase();
    if (["true", "1", "yes", "on"].includes(normalized)) return true;
    if (["false", "0", "no", "off"].includes(normalized)) return false;
  }
  return Boolean(value);
};

const resolveSections = (role, providedSections) => {
  if (Array.isArray(providedSections) && providedSections.length > 0) {
    return normalizeSections(providedSections);
  }
  return getDefaultSectionsForRole(role);
};

const listAdminUsers = asyncHandler(async (_req, res) => {
  const admins = await AdminUser.find().select("-passwordHash").sort({ createdAt: -1 });
  res.status(200).json(new ApiResponse(200, admins.map(serializeAdmin)));
});

const createAdminUser = asyncHandler(async (req, res) => {
  const {
    name,
    email,
    password,
    role = "editor",
    allowedSections,
    active = true,
    jobTitle = "",
    bio = "",
    phone = "",
  } = req.body || {};

  if (!name || !email || !password) {
    throw new ApiError(400, "Name, email and password are required");
  }

  if (!VALID_ROLES.includes(role)) {
    throw new ApiError(400, "Invalid role");
  }

  const normalizedEmail = String(email).toLowerCase().trim();
  const existing = await AdminUser.findOne({ email: normalizedEmail });
  if (existing) {
    throw new ApiError(409, "Admin with this email already exists");
  }

  const admin = await AdminUser.create({
    name: String(name).trim(),
    email: normalizedEmail,
    passwordHash: hashPassword(password),
    role,
    allowedSections: resolveSections(role, allowedSections),
    active: parseBoolean(active, true),
    avatarUrl: normalizeAvatarUrl(req.body || {}),
    jobTitle: String(jobTitle).trim(),
    bio: String(bio).trim(),
    phone: String(phone).trim(),
  });

  const saved = await AdminUser.findById(admin._id).select("-passwordHash");

  res.status(201).json(
    new ApiResponse(201, serializeAdmin(saved), "Admin created successfully")
  );
});

const getAdminUserById = asyncHandler(async (req, res) => {
  const admin = await AdminUser.findById(req.params.id).select("-passwordHash");
  if (!admin) {
    throw new ApiError(404, "Admin not found");
  }

  res.status(200).json(new ApiResponse(200, serializeAdmin(admin)));
});

const updateAdminUser = asyncHandler(async (req, res) => {
  const admin = await AdminUser.findById(req.params.id);
  if (!admin) {
    throw new ApiError(404, "Admin not found");
  }

  const {
    name,
    email,
    password,
    role,
    allowedSections,
    active,
    jobTitle,
    bio,
    phone,
  } = req.body || {};

  if (role && !VALID_ROLES.includes(role)) {
    throw new ApiError(400, "Invalid role");
  }

  if (email) {
    const normalizedEmail = String(email).toLowerCase().trim();
    const duplicate = await AdminUser.findOne({
      email: normalizedEmail,
      _id: { $ne: admin._id },
    });
    if (duplicate) {
      throw new ApiError(409, "Another admin already uses this email");
    }
    admin.email = normalizedEmail;
  }

  if (name !== undefined) admin.name = String(name).trim();
  if (password) admin.passwordHash = hashPassword(password);
  if (role) admin.role = role;
  if (allowedSections !== undefined) {
    admin.allowedSections = resolveSections(role || admin.role, allowedSections);
  } else if (role) {
    admin.allowedSections = getDefaultSectionsForRole(role);
  }
  if (active !== undefined) admin.active = parseBoolean(active, admin.active);
  if (jobTitle !== undefined) admin.jobTitle = String(jobTitle).trim();
  if (bio !== undefined) admin.bio = String(bio).trim();
  if (phone !== undefined) admin.phone = String(phone).trim();
  if (req.body?.avatarUrl !== undefined || req.body?.avatar !== undefined) {
    admin.avatarUrl = normalizeAvatarUrl(req.body || {});
  }

  if (admin.role === "superadmin" && (!admin.allowedSections || admin.allowedSections.length === 0)) {
    admin.allowedSections = getDefaultSectionsForRole("superadmin");
  }

  await admin.save();
  const updated = await AdminUser.findById(admin._id).select("-passwordHash");

  res.status(200).json(
    new ApiResponse(200, serializeAdmin(updated), "Admin updated successfully")
  );
});

const deleteAdminUser = asyncHandler(async (req, res) => {
  const admin = await AdminUser.findById(req.params.id);
  if (!admin) {
    throw new ApiError(404, "Admin not found");
  }

  if (String(admin._id) === String(req.admin._id)) {
    throw new ApiError(400, "You cannot delete your own account");
  }

  if (admin.role === "superadmin") {
    const activeSuperadmins = await AdminUser.countDocuments({
      role: "superadmin",
      active: true,
    });
    if (activeSuperadmins <= 1) {
      throw new ApiError(400, "At least one active superadmin must remain");
    }
  }

  await admin.deleteOne();
  res.status(200).json(new ApiResponse(200, serializeAdmin(admin), "Admin deleted successfully"));
});

export {
  createAdminUser,
  deleteAdminUser,
  getAdminUserById,
  listAdminUsers,
  updateAdminUser,
  serializeAdmin,
};
