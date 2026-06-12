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
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const getDashboardStats = asyncHandler(async (_req, res) => {
  const [
    services,
    processes,
    skills,
    companies,
    projects,
    blogs,
    testimonials,
    timeline,
    contacts,
    newsletters,
    siteSettings,
    about,
  ] = await Promise.all([
    Service.countDocuments(),
    ProcessBlock.countDocuments(),
    SkillItem.countDocuments(),
    CompanyTool.countDocuments(),
    Project.countDocuments(),
    Blog.countDocuments(),
    Testimonial.countDocuments(),
    TimelineItem.countDocuments(),
    ContactMessage.countDocuments(),
    NewsletterSubscriber.countDocuments(),
    SiteSettings.findOne({ key: "main" }).lean(),
    About.findOne({ key: "main" }).lean(),
  ]);

  const newMessages = await ContactMessage.countDocuments({ status: "new" });
  const newSubscribers = await NewsletterSubscriber.countDocuments({ status: "active" });

  res.status(200).json(
    new ApiResponse(200, {
      services,
      processes,
      skills,
      companies,
      projects,
      blogs,
      testimonials,
      timeline,
      contacts,
      newsletters,
      newMessages,
      newSubscribers,
      siteSettings,
      about,
    })
  );
});

export { getDashboardStats };
