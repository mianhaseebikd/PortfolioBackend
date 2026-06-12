import { About } from "../models/about.model.js";
import { AdminUser } from "../models/admin.model.js";
import { Category } from "../models/category.model.js";
import { Blog } from "../models/blog.model.js";
import { CompanyTool } from "../models/company.model.js";
import { ProcessBlock } from "../models/process.model.js";
import { Project } from "../models/project.model.js";
import { SkillItem } from "../models/skill.model.js";
import { Service } from "../models/service.model.js";
import { SiteSettings } from "../models/siteSettings.model.js";
import { Testimonial } from "../models/testimonial.model.js";
import { TimelineItem } from "../models/timeline.model.js";
import { defaultContent } from "./defaultContent.js";
import { hashPassword } from "../utils/authTokens.js";

const seedPortfolioData = async () => {
  const adminEmail = (process.env.ADMIN_EMAIL || "mianhaseebikd@gmail.com").toLowerCase().trim();
  const adminPassword = process.env.ADMIN_PASSWORD || "h@$eeb16";
  const adminName = process.env.ADMIN_NAME || "Mian Haseeb";
  const defaultAllowedSections = [
    "dashboard",
    "analytics",
    "admins",
    "site-settings",
    "about",
    "timeline",
    "services",
    "processes",
    "skills",
    "companies",
    "projects",
    "testimonials",
    "blogs",
    "contacts",
    "newsletter",
  ];

  await AdminUser.findOneAndUpdate(
    { email: adminEmail },
    {
      $set: {
        name: adminName,
        email: adminEmail,
        passwordHash: hashPassword(adminPassword),
        role: "superadmin",
        allowedSections: defaultAllowedSections,
        active: true,
      },
      $setOnInsert: {
        avatarUrl: "",
        jobTitle: "",
        bio: "",
        phone: "",
      },
    },
    { upsert: true, new: true, runValidators: true }
  );

  await SiteSettings.updateOne(
    { key: "main" },
    { $set: defaultContent.siteSettings },
    { upsert: true }
  );

  await About.updateOne(
    { key: "main" },
    { $set: defaultContent.about },
    { upsert: true }
  );

  await Promise.all(
    defaultContent.services.map((service) =>
      Service.updateOne({ slug: service.slug }, { $set: service }, { upsert: true }),
    ),
  );

  await Promise.all(
    defaultContent.processes.map((process) =>
      ProcessBlock.updateOne(
        { title: process.title, order: process.order },
        { $set: process },
        { upsert: true },
      ),
    ),
  );

  await Promise.all(
    defaultContent.skills.map((skill) =>
      SkillItem.updateOne(
        { title: skill.title, order: skill.order },
        { $set: skill },
        { upsert: true },
      ),
    ),
  );

  await Promise.all(
    defaultContent.companies.map((company) =>
      CompanyTool.updateOne(
        { name: company.name, order: company.order },
        { $set: company },
        { upsert: true },
      ),
    ),
  );

  await Promise.all(
    defaultContent.categories.map((category) =>
      Category.updateOne(
        { type: category.type, slug: category.slug },
        { $set: category },
        { upsert: true },
      ),
    ),
  );

  await Promise.all(
    defaultContent.projects.map((project) =>
      Project.updateOne({ slug: project.slug }, { $set: project }, { upsert: true }),
    ),
  );

  await Promise.all(
    defaultContent.testimonials.map((testimonial) =>
      Testimonial.updateOne(
        { name: testimonial.name, order: testimonial.order },
        { $set: testimonial },
        { upsert: true },
      ),
    ),
  );

  await Promise.all(
    defaultContent.blogs.map((blog) =>
      Blog.updateOne({ slug: blog.slug }, { $set: blog }, { upsert: true }),
    ),
  );

  await Promise.all(
    defaultContent.timeline.map((item) =>
      TimelineItem.updateOne(
        { section: item.section, year: item.year, college: item.college, order: item.order },
        { $set: item },
        { upsert: true },
      ),
    ),
  );
};

export { seedPortfolioData };
