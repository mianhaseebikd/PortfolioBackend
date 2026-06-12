import mongoose from "mongoose";

const socialSchema = new mongoose.Schema(
  {
    facebook: { type: String, default: "" },
    twitter: { type: String, default: "" },
    linkedin: { type: String, default: "" },
    instagram: { type: String, default: "" },
    github: { type: String, default: "" },
    youtube: { type: String, default: "" },
  },
  { _id: false }
);

const siteSettingsSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      unique: true,
      default: "main",
    },
    siteName: { type: String, default: "Haseeb Ahmad" },
    logoUrl: { type: String, default: "/images/ha-webz.png" },
    heroGreeting: { type: String, default: "Hello, I'm" },
    heroName: { type: String, default: "Haseeb Ahmad" },
    heroTitle: { type: String, default: "Creative Web Designer" },
    heroSubtitle: { type: String, default: "Designing clean, fast, and modern websites" },
    heroDescription: {
      type: String,
      default:
        "I build practical, polished, and responsive portfolio and business websites that feel personal and professional.",
    },
    heroImage: { type: String, default: "/images/Haseeb-dsk.png" },
    heroTagline: { type: String, default: "A Creative Web Designer From Pakistan" },
    heroButtonLabel: { type: String, default: "About Me" },
    resumeButtonLabel: { type: String, default: "Download CV" },
    navHomeLabel: { type: String, default: "Home" },
    navAboutLabel: { type: String, default: "About" },
    navResumeLabel: { type: String, default: "Resume" },
    navPortfolioLabel: { type: String, default: "Portfolio" },
    navServicesLabel: { type: String, default: "Services" },
    navBlogLabel: { type: String, default: "Blog" },
    navContactLabel: { type: String, default: "Contact" },
    processTitle: { type: String, default: "Process" },
    processSubtitle: { type: String, default: "How I Work" },
    processDescription: {
      type: String,
      default: "A simple workflow that keeps projects clear, fast, and focused on results.",
    },
    skillTitle: { type: String, default: "Skills" },
    skillSubtitle: { type: String, default: "What I Can Do" },
    skillDescription: {
      type: String,
      default: "Tools and technologies I use regularly to build modern websites.",
    },
    companiesTitle: { type: String, default: "Trusted Platforms" },
    companiesSubtitle: { type: String, default: "Companies & Tools I Work With" },
    companiesDescription: {
      type: String,
      default: "Platforms, tools, and ecosystems I use to deliver projects efficiently.",
    },
    portfolioTitle: { type: String, default: "Portfolio" },
    portfolioSubtitle: { type: String, default: "My Amazing Works" },
    portfolioDescription: {
      type: String,
      default: "Selected projects and experiments that show how I solve design and development problems.",
    },
    servicesTitle: { type: String, default: "Services" },
    servicesSubtitle: { type: String, default: "What I Do for Clients" },
    servicesDescription: {
      type: String,
      default: "A focused set of services for websites, stores, and brand experiences.",
    },
    timelineTitle: { type: String, default: "Resume" },
    timelineSubtitle: { type: String, default: "My Education & Expertise" },
    timelineDescription: {
      type: String,
      default: "Education, internships, freelance work, and professional experience in one timeline.",
    },
    blogTitle: { type: String, default: "Blog" },
    blogSubtitle: { type: String, default: "Our Recent Blogs" },
    blogDescription: {
      type: String,
      default: "Short articles, practical tips, and technical notes from recent work.",
    },
    contactTitle: { type: String, default: "Contact Me" },
    contactSubtitle: { type: String, default: "I Want To Hear From You" },
    contactDescription: {
      type: String,
      default: "Use the form below for project questions, support, or a quick conversation.",
    },
    contactButtonLabel: { type: String, default: "Submit Now" },
    newsletterPre: { type: String, default: "Subscribe Now" },
    newsletterTitle: { type: String, default: "Get My Newsletter" },
    newsletterDescription: {
      type: String,
      default: "Get updates, tips, and short notes delivered directly to your inbox.",
    },
    newsletterButtonLabel: { type: String, default: "Send Now" },
    primaryPhone: { type: String, default: "+92 304 1051616" },
    primaryEmail: { type: String, default: "hello@example.com" },
    notificationEmail: { type: String, default: "" },
    address: { type: String, default: "Pakistan" },
    whatsappNumber: { type: String, default: "923041051616" },
    resumeUrl: { type: String, default: "/docs/HaseebAhmad.pdf" },
    footerTagline: {
      type: String,
      default: "Clean, modern web design with a strong focus on clarity and user experience.",
    },
    socialLinks: { type: socialSchema, default: () => ({}) },
  },
  { timestamps: true }
);

const SiteSettings = mongoose.model("SiteSettings", siteSettingsSchema);

export { SiteSettings };
