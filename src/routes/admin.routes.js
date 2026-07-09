import { Router } from "express";
import { getDashboardStats } from "../controllers/dashboard.controller.js";
import { getAnalyticsOverview } from "../controllers/analytics.controller.js";
import { createCrudController } from "../controllers/crud.controller.js";
import {
  requireAdmin,
  requireSectionAccess,
  requireSuperAdmin,
} from "../middlewares/auth.middleware.js";
import { About } from "../models/about.model.js";
import { Blog } from "../models/blog.model.js";
import { ContactMessage } from "../models/contact.model.js";
import { CompanyTool } from "../models/company.model.js";
import { NewsletterSubscriber } from "../models/newsletter.model.js";
import { ProcessBlock } from "../models/process.model.js";
import { Project } from "../models/project.model.js";
import { SkillItem } from "../models/skill.model.js";
import { Service } from "../models/service.model.js";
import { SiteSettings } from "../models/siteSettings.model.js";
import { Testimonial } from "../models/testimonial.model.js";
import { TimelineItem } from "../models/timeline.model.js";
import { getContacts, getNewsletterSubscribers, updateContactStatus } from "../controllers/public.controller.js";
import {
  createAdminUser,
  deleteAdminUser,
  getAdminUserById,
  listAdminUsers,
  updateAdminUser,
} from "../controllers/admin.controller.js";
import {
  createCategory,
  getCategoryById,
  listCategories,
  removeCategory,
  updateCategory,
} from "../controllers/category.controller.js";
import { sendContactReplyEmail } from "../services/email.service.js";

const router = Router();

const serviceCrud = createCrudController(Service);
const processCrud = createCrudController(ProcessBlock);
const skillCrud = createCrudController(SkillItem);
const companyCrud = createCrudController(CompanyTool);
const projectCrud = createCrudController(Project);
const testimonialCrud = createCrudController(Testimonial);
const blogCrud = createCrudController(Blog);
const timelineCrud = createCrudController(TimelineItem);

router.use(requireAdmin);

router.get("/dashboard", requireSectionAccess("dashboard"), getDashboardStats);
router.get("/analytics", requireSectionAccess("dashboard"), getAnalyticsOverview);

router.get("/site-settings", requireSectionAccess("site-settings"), async (req, res, next) => {
  try {
    const doc = await SiteSettings.findOne({ key: "main" });
    res.json({ success: true, data: doc });
  } catch (error) {
    next(error);
  }
});
router.put("/site-settings", requireSectionAccess("site-settings"), async (req, res, next) => {
  try {
    const doc = await SiteSettings.findOneAndUpdate(
      { key: "main" },
      { $set: { key: "main", ...req.body } },
      { new: true, upsert: true, runValidators: true }
    );
    res.json({ success: true, data: doc, message: "Site settings updated" });
  } catch (error) {
    next(error);
  }
});

router.get("/about", requireSectionAccess("about"), async (req, res, next) => {
  try {
    const doc = await About.findOne({ key: "main" });
    res.json({ success: true, data: doc });
  } catch (error) {
    next(error);
  }
});
router.put("/about", requireSectionAccess("about"), async (req, res, next) => {
  try {
    const doc = await About.findOneAndUpdate(
      { key: "main" },
      { $set: { key: "main", ...req.body } },
      { new: true, upsert: true, runValidators: true }
    );
    res.json({ success: true, data: doc, message: "About updated" });
  } catch (error) {
    next(error);
  }
});

router.route("/services").get(requireSectionAccess("services"), serviceCrud.list).post(requireSectionAccess("services"), serviceCrud.create);
router.route("/services/:id").get(requireSectionAccess("services"), serviceCrud.getOne).put(requireSectionAccess("services"), serviceCrud.update).delete(requireSectionAccess("services"), serviceCrud.remove);

router.route("/processes").get(requireSectionAccess("processes"), processCrud.list).post(requireSectionAccess("processes"), processCrud.create);
router.route("/processes/:id").get(requireSectionAccess("processes"), processCrud.getOne).put(requireSectionAccess("processes"), processCrud.update).delete(requireSectionAccess("processes"), processCrud.remove);

router.route("/skills").get(requireSectionAccess("skills"), skillCrud.list).post(requireSectionAccess("skills"), skillCrud.create);
router.route("/skills/:id").get(requireSectionAccess("skills"), skillCrud.getOne).put(requireSectionAccess("skills"), skillCrud.update).delete(requireSectionAccess("skills"), skillCrud.remove);

router.route("/companies").get(requireSectionAccess("companies"), companyCrud.list).post(requireSectionAccess("companies"), companyCrud.create);
router.route("/companies/:id").get(requireSectionAccess("companies"), companyCrud.getOne).put(requireSectionAccess("companies"), companyCrud.update).delete(requireSectionAccess("companies"), companyCrud.remove);

router.route("/service-categories").get(requireSectionAccess("services"), listCategories("services")).post(requireSectionAccess("services"), createCategory("services"));
router.route("/service-categories/:id").get(requireSectionAccess("services"), getCategoryById("services")).patch(requireSectionAccess("services"), updateCategory("services")).delete(requireSectionAccess("services"), removeCategory("services"));

router.route("/projects").get(requireSectionAccess("projects"), projectCrud.list).post(requireSectionAccess("projects"), projectCrud.create);
router.route("/projects/:id").get(requireSectionAccess("projects"), projectCrud.getOne).put(requireSectionAccess("projects"), projectCrud.update).delete(requireSectionAccess("projects"), projectCrud.remove);

router.route("/project-categories").get(requireSectionAccess("projects"), listCategories("projects")).post(requireSectionAccess("projects"), createCategory("projects"));
router.route("/project-categories/:id").get(requireSectionAccess("projects"), getCategoryById("projects")).patch(requireSectionAccess("projects"), updateCategory("projects")).delete(requireSectionAccess("projects"), removeCategory("projects"));

router.route("/testimonials").get(requireSectionAccess("testimonials"), testimonialCrud.list).post(requireSectionAccess("testimonials"), testimonialCrud.create);
router.route("/testimonials/:id").get(requireSectionAccess("testimonials"), testimonialCrud.getOne).put(requireSectionAccess("testimonials"), testimonialCrud.update).delete(requireSectionAccess("testimonials"), testimonialCrud.remove);

router.route("/blogs").get(requireSectionAccess("blogs"), blogCrud.list).post(requireSectionAccess("blogs"), blogCrud.create);
router.route("/blogs/:id").get(requireSectionAccess("blogs"), blogCrud.getOne).put(requireSectionAccess("blogs"), blogCrud.update).delete(requireSectionAccess("blogs"), blogCrud.remove);

router.route("/blog-categories").get(requireSectionAccess("blogs"), listCategories("blogs")).post(requireSectionAccess("blogs"), createCategory("blogs"));
router.route("/blog-categories/:id").get(requireSectionAccess("blogs"), getCategoryById("blogs")).patch(requireSectionAccess("blogs"), updateCategory("blogs")).delete(requireSectionAccess("blogs"), removeCategory("blogs"));

router.route("/timeline").get(requireSectionAccess("timeline"), timelineCrud.list).post(requireSectionAccess("timeline"), timelineCrud.create);
router.route("/timeline/:id").get(requireSectionAccess("timeline"), timelineCrud.getOne).put(requireSectionAccess("timeline"), timelineCrud.update).delete(requireSectionAccess("timeline"), timelineCrud.remove);

router.get("/contacts", requireSectionAccess("contacts"), getContacts);
router.patch("/contacts/:id/status", requireSectionAccess("contacts"), updateContactStatus);
router.post("/contacts/:id/reply", requireSectionAccess("contacts"), async (req, res, next) => {
  try {
    const { message = "", subject = "" } = req.body || {};
    const replyMessage = String(message).trim();
    if (!replyMessage) {
      return res.status(400).json({ success: false, message: "Reply message is required" });
    }

    const contact = await ContactMessage.findById(req.params.id);
    if (!contact) {
      return res.status(404).json({ success: false, message: "Message not found" });
    }

    const siteSettings = await SiteSettings.findOne({ key: "main" }).lean();
    const replySubject = String(subject || `Re: ${contact.subject}`).trim();
    const emailResult = await sendContactReplyEmail({
      contact,
      replyMessage,
      subject: replySubject,
      siteSettings,
    });

    contact.replyMessage = replyMessage;
    contact.repliedAt = new Date();
    contact.repliedBy = req.admin?.name || req.admin?.email || "admin";
    contact.status = "replied";
    await contact.save();

    res.json({
      success: true,
      data: {
        contact,
        emailStatus: { replySent: emailResult.sent, reason: emailResult.reason || "" },
        notificationEmail: siteSettings?.notificationEmail || "",
      },
      message: emailResult.sent ? "Reply sent by email" : "Reply saved. Configure SMTP to send emails automatically.",
    });
  } catch (error) {
    next(error);
  }
});

router.get("/newsletter", requireSectionAccess("newsletter"), getNewsletterSubscribers);
router.delete("/newsletter/:id", requireSectionAccess("newsletter"), async (req, res, next) => {
  try {
    const deleted = await NewsletterSubscriber.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: "Subscriber not found" });
    }
    res.json({ success: true, data: deleted, message: "Subscriber deleted" });
  } catch (error) {
    next(error);
  }
});

router.get("/admin-users", requireSuperAdmin, listAdminUsers);
router.post("/admin-users", requireSuperAdmin, createAdminUser);
router.get("/admin-users/:id", requireSuperAdmin, getAdminUserById);
router.patch("/admin-users/:id", requireSuperAdmin, updateAdminUser);
router.delete("/admin-users/:id", requireSuperAdmin, deleteAdminUser);

export default router;
