import { About } from "../models/about.model.js";
import { Blog } from "../models/blog.model.js";
import { ContactMessage } from "../models/contact.model.js";
import { Category } from "../models/category.model.js";
import { NewsletterSubscriber } from "../models/newsletter.model.js";
import { CompanyTool } from "../models/company.model.js";
import { ProcessBlock } from "../models/process.model.js";
import { Project } from "../models/project.model.js";
import { SkillItem } from "../models/skill.model.js";
import { Service } from "../models/service.model.js";
import { SiteSettings } from "../models/siteSettings.model.js";
import { Testimonial } from "../models/testimonial.model.js";
import { TimelineItem } from "../models/timeline.model.js";
import { ApiError } from "../utils/ApiErrors.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import {
  sendContactAutoReply,
  sendContactNotification,
  sendNewsletterOwnerAlert,
  sendNewsletterWelcome,
} from "../services/email.service.js";

const getPublicContent = asyncHandler(async (_req, res) => {
  const [siteSettings, about, services, processBlocks, skillItems, companyTools, projects, testimonials, blogs, timelineItems, serviceCategories, projectCategories, blogCategories] =
    await Promise.all([
      SiteSettings.findOne({ key: "main" }).lean(),
      About.findOne({ key: "main" }).lean(),
      Service.find({ visible: true }).sort({ order: 1, updatedAt: -1 }).lean(),
      ProcessBlock.find({ visible: true }).sort({ order: 1, updatedAt: -1 }).lean(),
      SkillItem.find({ visible: true }).sort({ order: 1, updatedAt: -1 }).lean(),
      CompanyTool.find({ visible: true }).sort({ order: 1, updatedAt: -1 }).lean(),
      Project.find({ visible: true }).sort({ order: 1, updatedAt: -1 }).lean(),
      Testimonial.find({ visible: true }).sort({ order: 1, updatedAt: -1 }).lean(),
      Blog.find({ visible: true, published: true }).sort({ order: 1, publishedAt: -1 }).lean(),
      TimelineItem.find({ visible: true }).sort({ order: 1, updatedAt: -1 }).lean(),
      Category.find({ type: "services", visible: true }).sort({ isDefault: -1, order: 1, updatedAt: -1 }).lean(),
      Category.find({ type: "projects", visible: true }).sort({ isDefault: -1, order: 1, updatedAt: -1 }).lean(),
      Category.find({ type: "blogs", visible: true }).sort({ isDefault: -1, order: 1, updatedAt: -1 }).lean(),
    ]);

  const education = timelineItems.filter((item) => item.section === "education");
  const experience = timelineItems.filter((item) => item.section === "experience");

  res.status(200).json(
    new ApiResponse(200, {
      siteSettings,
      about,
      services,
      processes: processBlocks,
      skills: skillItems,
      companies: companyTools,
      projects,
      testimonials,
      blogs,
      serviceCategories,
      projectCategories,
      blogCategories,
      education,
      experience,
    })
  );
});

const submitContactMessage = asyncHandler(async (req, res) => {
  const { name, email, phone = "", subject, message } = req.body || {};
  if (!name || !email || !subject || !message) {
    throw new ApiError(400, "Name, email, subject and message are required");
  }

  const siteSettings = await SiteSettings.findOne({ key: "main" }).lean();

  const saved = await ContactMessage.create({
    name,
    email,
    phone,
    subject,
    message,
    source: "contact-form",
  });

  const [ownerMail, autoReply] = await Promise.all([
    sendContactNotification({ contact: saved, siteSettings }),
    sendContactAutoReply({ contact: saved, siteSettings }),
  ]);

  res
    .status(201)
    .json(
      new ApiResponse(
        201,
        {
          ...saved.toObject(),
          notificationEmail: siteSettings?.notificationEmail || "",
          emailStatus: {
            ownerNotified: ownerMail.sent,
            autoReplySent: autoReply.sent,
          },
        },
        "Your message has been received",
      ),
    );
});

const subscribeNewsletter = asyncHandler(async (req, res) => {
  const { email } = req.body || {};
  if (!email) {
    throw new ApiError(400, "Email is required");
  }

  const normalizedEmail = String(email).toLowerCase().trim();
  const existing = await NewsletterSubscriber.findOne({ email: normalizedEmail });
  const siteSettings = await SiteSettings.findOne({ key: "main" }).lean();

  if (existing) {
    existing.status = "active";
    await existing.save();
    const [welcomeMail, ownerMail] = await Promise.all([
      sendNewsletterWelcome({ subscriber: existing, siteSettings }),
      sendNewsletterOwnerAlert({ subscriber: existing, siteSettings }),
    ]);
    return res
      .status(200)
      .json(
        new ApiResponse(
          200,
          {
            ...existing.toObject(),
            notificationEmail: siteSettings?.notificationEmail || "",
            emailStatus: {
              welcomeSent: welcomeMail.sent,
              ownerNotified: ownerMail.sent,
            },
          },
          "You are already subscribed",
        ),
      );
  }

  const saved = await NewsletterSubscriber.create({
    email: normalizedEmail,
    source: "newsletter-form",
  });

  const [welcomeMail, ownerMail] = await Promise.all([
    sendNewsletterWelcome({ subscriber: saved, siteSettings }),
    sendNewsletterOwnerAlert({ subscriber: saved, siteSettings }),
  ]);

  res.status(201).json(
    new ApiResponse(
      201,
      {
        ...saved.toObject(),
        notificationEmail: siteSettings?.notificationEmail || "",
        emailStatus: {
          welcomeSent: welcomeMail.sent,
          ownerNotified: ownerMail.sent,
        },
      },
      "Subscribed successfully",
    ),
  );
});

const getContacts = asyncHandler(async (_req, res) => {
  const messages = await ContactMessage.find().sort({ createdAt: -1 });
  res.status(200).json(new ApiResponse(200, messages));
});

const updateContactStatus = asyncHandler(async (req, res) => {
  const { status } = req.body || {};
  if (!status) throw new ApiError(400, "Status is required");

  const updated = await ContactMessage.findByIdAndUpdate(
    req.params.id,
    { status },
    { new: true, runValidators: true }
  );
  if (!updated) throw new ApiError(404, "Message not found");

  res.status(200).json(new ApiResponse(200, updated, "Status updated"));
});

const getNewsletterSubscribers = asyncHandler(async (_req, res) => {
  const subscribers = await NewsletterSubscriber.find().sort({ createdAt: -1 });
  res.status(200).json(new ApiResponse(200, subscribers));
});

export {
  getPublicContent,
  submitContactMessage,
  subscribeNewsletter,
  getContacts,
  updateContactStatus,
  getNewsletterSubscribers,
};
