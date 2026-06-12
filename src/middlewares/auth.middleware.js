import { ApiError } from "../utils/ApiErrors.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { parseBearerToken, verifyAdminToken } from "../utils/authTokens.js";
import { AdminUser } from "../models/admin.model.js";

const SECTION_DEFAULTS = {
  superadmin: [
    "dashboard",
    "analytics",
    "admins",
    "site-settings",
    "about",
    "timeline",
    "processes",
    "skills",
    "companies",
    "services",
    "projects",
    "testimonials",
    "blogs",
    "contacts",
    "newsletter",
  ],
  editor: [
    "dashboard",
    "site-settings",
    "about",
    "timeline",
    "processes",
    "skills",
    "companies",
    "services",
    "projects",
    "testimonials",
    "blogs",
  ],
  viewer: ["dashboard", "contacts", "newsletter"],
};

const normalizeSections = (sections = []) =>
  [...new Set((Array.isArray(sections) ? sections : []).map((section) => String(section).trim()).filter(Boolean))];

const SECTION_ALIASES = {
  dashboard: ["analytics"],
  analytics: ["dashboard"],
};

const requireAdmin = asyncHandler(async (req, _res, next) => {
  const token =
    parseBearerToken(req.headers.authorization) ||
    req.cookies?.admin_token ||
    req.header("x-admin-token");

  const payload = verifyAdminToken(token);
  if (!payload?.adminId) {
    throw new ApiError(401, "Unauthorized");
  }

  const admin = await AdminUser.findById(payload.adminId).select("-passwordHash");
  if (!admin || !admin.active) {
    throw new ApiError(401, "Admin account is inactive");
  }

  req.admin = admin;
  next();
});

const requireSuperAdmin = (req, _res, next) => {
  if (!req.admin) {
    return next(new ApiError(401, "Unauthorized"));
  }

  if (req.admin.role !== "superadmin") {
    return next(new ApiError(403, "Superadmin access required"));
  }

  next();
};

const requireSectionAccess = (section) => (req, _res, next) => {
  if (!req.admin) {
    return next(new ApiError(401, "Unauthorized"));
  }

  if (req.admin.role === "superadmin") {
    return next();
  }

  const allowedSections = normalizeSections(req.admin.allowedSections);
  const requiredSections = [section, ...(SECTION_ALIASES[section] || [])];
  const hasAccess = requiredSections.some((key) => allowedSections.includes(key));

  if (!hasAccess) {
    return next(new ApiError(403, `Access denied for ${section}`));
  }

  next();
};

const getDefaultSectionsForRole = (role) => {
  if (SECTION_DEFAULTS[role]) {
    return [...SECTION_DEFAULTS[role]];
  }
  return [...SECTION_DEFAULTS.editor];
};

export { requireAdmin, requireSuperAdmin, requireSectionAccess, getDefaultSectionsForRole, normalizeSections };
