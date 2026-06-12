const defaultSiteSettings = {
  key: "main",
  siteName: "Haseeb Ahmad",
  logoUrl: "/images/ha-webz.png",
  heroGreeting: "Hello, I'm",
  heroName: "Haseeb Ahmad",
  heroTitle: "Creative Web Designer",
  heroSubtitle: "Designing clean, fast, and modern websites",
  heroDescription:
    "I build practical, polished, and responsive portfolio and business websites that feel personal and professional.",
  heroImage: "/images/Haseeb-dsk.png",
  heroTagline: "A Creative Web Designer From Pakistan",
  heroButtonLabel: "About Me",
  resumeButtonLabel: "Download CV",
  navHomeLabel: "Home",
  navAboutLabel: "About",
  navResumeLabel: "Resume",
  navPortfolioLabel: "Portfolio",
  navServicesLabel: "Services",
  navBlogLabel: "Blog",
  navContactLabel: "Contact",
  processTitle: "Process",
  processSubtitle: "How I Work",
  processDescription: "A simple workflow that keeps projects clear, fast, and focused on results.",
  skillTitle: "Skills",
  skillSubtitle: "What I Can Do",
  skillDescription: "Tools and technologies I use regularly to build modern websites.",
  companiesTitle: "Trusted Platforms",
  companiesSubtitle: "Companies & Tools I Work With",
  companiesDescription: "Platforms, tools, and ecosystems I use to deliver projects efficiently.",
  portfolioTitle: "Portfolio",
  portfolioSubtitle: "My Amazing Works",
  portfolioDescription: "Selected projects and experiments that show how I solve design and development problems.",
  servicesTitle: "Services",
  servicesSubtitle: "What I Do for Clients",
  servicesDescription: "A focused set of services for websites, stores, and brand experiences.",
  timelineTitle: "Resume",
  timelineSubtitle: "My Education & Expertise",
  timelineDescription: "Education, internships, freelance work, and professional experience in one timeline.",
  blogTitle: "Blog",
  blogSubtitle: "Our Recent Blogs",
  blogDescription: "Short articles, practical tips, and technical notes from recent work.",
  contactTitle: "Contact Me",
  contactSubtitle: "I Want To Hear From You",
  contactDescription: "Use the form below for project questions, support, or a quick conversation.",
  contactButtonLabel: "Submit Now",
  newsletterPre: "Subscribe Now",
  newsletterTitle: "Get My Newsletter",
  newsletterDescription: "Get updates, tips, and short notes delivered directly to your inbox.",
  newsletterButtonLabel: "Send Now",
  primaryPhone: "+92 304 1051616",
  primaryEmail: "hello@example.com",
  address: "Pakistan",
  whatsappNumber: "923041051616",
  resumeUrl: "/docs/HaseebAhmad.pdf",
  footerTagline:
    "Clean, modern web design with a strong focus on clarity and user experience.",
  socialLinks: {
    facebook: "#",
    twitter: "#",
    linkedin: "#",
    instagram: "#",
    github: "#",
    youtube: "#",
  },
};

const defaultAbout = {
  key: "main",
  eyebrow: "Hello, I'm Developer",
  title: "I Can Design Anything You Want",
  description:
    "I am a web designer and developer who enjoys turning ideas into clean, useful, and engaging websites.",
  image: "/images/about-image.png",
  stats: [
    { label: "Total Projects", value: "100+" },
    { label: "Years of Experience", value: "2+" },
  ],
};

const defaultServices = [
  {
    title: "Frontend Development",
    category: "Development",
    slug: "frontend-development",
    shortDescription:
      "We build modern, responsive, and interactive user interfaces using React, Angular, and other frameworks.",
    heading: "Build Responsive and Modern Frontend Applications",
    description:
      "Frontend development is the process of creating the parts of a website or web application that users directly interact with. A good frontend ensures that the website is fast, responsive, and user-friendly across all devices. We focus on writing clean, efficient code that provides smooth navigation and visually appealing layouts. With technologies like React, Tailwind CSS, and JavaScript, we create modern interfaces that not only look good but also enhance user engagement. A well-built frontend improves conversions, increases visitor trust, and represents your brand in the best way possible.",
    image: "/images/portfolio/portfolio-1.jpg",
    icon: "/images/price-card-1.svg",
    iconBg: "/images/burch-org.webp",
    priceFrom: "$99",
    packages: [
      {
        name: "Basic",
        price: "$99",
        note: "Best for landing pages",
        features: ["1 page setup", "Responsive layout", "Email support"],
      },
      {
        name: "Standard",
        price: "$199",
        note: "Best for business sites",
        features: ["Up to 5 sections", "Content setup", "Priority support"],
      },
      {
        name: "Premium",
        price: "$349",
        note: "Best for advanced builds",
        features: ["Custom UI", "SEO ready", "Fast turnaround"],
      },
    ],
    featured: true,
    visible: true,
    order: 1,
  },
  {
    title: "Website Design",
    category: "Design",
    slug: "website-design",
    shortDescription:
      "We design attractive and user-friendly websites that reflect your brand identity.",
    heading: "Creative and Professional Website Designs for Your Business",
    description:
      "Website design plays a crucial role in the success of any online business. A well-designed website gives the first impression of your brand and helps in building credibility. We provide modern and mobile-friendly designs that are easy to navigate and tailored to your business goals. Our design process focuses on balancing aesthetics with functionality, ensuring that visitors stay longer and explore your services. Whether you need a simple business site or a complex portal, we craft designs that represent your business vision effectively. An engaging design can set you apart from competitors and help grow your online presence.",
    image: "/images/portfolio/portfolio-2.jpg",
    icon: "/images/prices-2.svg",
    iconBg: "/images/burch-yel.webp",
    priceFrom: "$99",
    packages: [
      {
        name: "Basic",
        price: "$89",
        note: "Simple business layout",
        features: ["Home page design", "Mobile responsive", "Contact section"],
      },
      {
        name: "Standard",
        price: "$179",
        note: "Most popular choice",
        features: ["Multiple pages", "Brand styling", "Speed optimization"],
      },
      {
        name: "Premium",
        price: "$299",
        note: "Full custom design",
        features: ["Unique layout", "Advanced sections", "Premium support"],
      },
    ],
    featured: true,
    visible: true,
    order: 2,
  },
  {
    title: "WordPress & Ecommerce Store",
    category: "Ecommerce",
    slug: "wordpress-ecommerce-store",
    shortDescription:
      "We create secure, fast, and user-friendly online stores using WordPress and WooCommerce.",
    heading: "Launch Your Online Store with WordPress & WooCommerce",
    description:
      "Having an online store is essential for businesses that want to sell products or services digitally. With WordPress and WooCommerce, we build ecommerce websites that are powerful, customizable, and easy to manage. From product pages to secure checkout, we ensure that everything works seamlessly to provide the best shopping experience for your customers. We also integrate payment gateways, shipping options, and user-friendly dashboards so that you can manage your store without technical hassle. Our ecommerce solutions are scalable, meaning your website can grow as your business grows. A well-built store increases sales, improves customer trust, and gives your brand a professional edge.",
    image: "/images/portfolio/portfolio-1.jpg",
    icon: "/images/price-card-3.svg",
    iconBg: "/images/burch-blue.webp",
    priceFrom: "$99",
    packages: [
      {
        name: "Basic",
        price: "$149",
        note: "Small shop setup",
        features: ["Shop homepage", "Products setup", "Checkout ready"],
      },
      {
        name: "Standard",
        price: "$249",
        note: "Growing store package",
        features: ["Collections", "Payment integration", "Basic automation"],
      },
      {
        name: "Premium",
        price: "$399",
        note: "Full ecommerce build",
        features: ["Custom UX", "Cart optimization", "Priority delivery"],
      },
    ],
    featured: false,
    visible: true,
    order: 3,
  },
  {
    title: "SEO Optimization",
    category: "Marketing",
    slug: "seo-optimization",
    shortDescription:
      "We optimize your website to rank higher on search engines and reach the right audience.",
    heading: "Improve Your Rankings and Drive More Organic Traffic",
    description:
      "Search Engine Optimization (SEO) is one of the most effective strategies to increase your website visibility on Google and other search engines. A well-optimized website helps you attract potential customers who are actively searching for your products or services. We focus on both on-page and off-page SEO, including keyword research, content optimization, link building, and technical improvements. Our goal is to make your website load faster, perform better, and rank higher. With the right SEO strategy, you can generate long-term traffic, increase conversions, and achieve sustainable business growth without relying solely on paid advertising.",
    image: "/images/portfolio/portfolio-3.jpg",
    icon: "/images/price-card-4.svg",
    iconBg: "/images/burch-gren.webp",
    priceFrom: "$99",
    packages: [
      {
        name: "Basic",
        price: "$79",
        note: "Keyword essentials",
        features: ["On-page audit", "Meta setup", "Keyword plan"],
      },
      {
        name: "Standard",
        price: "$159",
        note: "Monthly growth plan",
        features: ["Content optimization", "Tracking setup", "Reports"],
      },
      {
        name: "Premium",
        price: "$279",
        note: "Advanced SEO strategy",
        features: ["Technical SEO", "Link strategy", "Priority support"],
      },
    ],
    featured: false,
    visible: true,
    order: 4,
  },
];

const defaultProjects = [
  {
    title: "E-Commerce Website",
    slug: "e-commerce-website",
    category: "Web",
    image: "/images/portfolio/portfolio-1.jpg",
    description: "A modern online store built with React & Node.js",
    liveDemo: "https://example.com/live-demo-1",
    sourceCode: "https://github.com/example/repo-1",
    featured: true,
    visible: true,
    order: 1,
  },
  {
    title: "Mobile App UI",
    slug: "mobile-app-ui",
    category: "Design",
    image: "/images/portfolio/portfolio-2.jpg",
    description: "Figma prototype for a finance mobile app",
    liveDemo: "https://example.com/live-demo-2",
    sourceCode: "https://github.com/example/repo-2",
    featured: false,
    visible: true,
    order: 2,
  },
  {
    title: "Portfolio Website",
    slug: "portfolio-website",
    category: "Web",
    image: "/images/portfolio/portfolio-3.jpg",
    description: "Personal portfolio using React + Tailwind",
    liveDemo: "https://example.com/live-demo-1",
    sourceCode: "https://github.com/example/repo-1",
    featured: true,
    visible: true,
    order: 3,
  },
  {
    title: "Mobile App UI",
    slug: "mobile-app-ui-design-2",
    category: "Design",
    image: "/images/portfolio/portfolio-2.jpg",
    description: "Figma prototype for a finance mobile app",
    liveDemo: "https://example.com/live-demo-1",
    sourceCode: "https://github.com/example/repo-1",
    featured: false,
    visible: true,
    order: 4,
  },
  {
    title: "Portfolio Website",
    slug: "portfolio-website-2",
    category: "Web",
    image: "/images/portfolio/portfolio-3.jpg",
    description: "Personal portfolio using React + Tailwind",
    liveDemo: "https://example.com/live-demo-1",
    sourceCode: "https://github.com/example/repo-1",
    featured: true,
    visible: true,
    order: 5,
  },
];

const defaultTestimonials = [
  {
    name: "Anaya Ali",
    role: "Client",
    company: "Ecommerce Store",
    avatar: "https://shtheme.com/demosd/dizme/wp-content/uploads/2022/05/3-1.jpg",
    quote:
      "I rarely like to write reviews, but the Marketify team truly deserve a standing ovation for their customer support, customisation and most importantly, friendliness and professionalism.",
    rating: 5,
    visible: true,
    order: 1,
  },
  {
    name: "Fawad Hussain",
    role: "Client",
    company: "Web Design",
    avatar: "https://shtheme.com/demosd/dizme/wp-content/uploads/2022/05/2-1.jpg",
    quote:
      "I rarely like to write reviews, but the Marketify team truly deserve a standing ovation for their customer support, customisation and most importantly, friendliness and professionalism.",
    rating: 5,
    visible: true,
    order: 2,
  },
  {
    name: "Anaya Ali",
    role: "Client",
    company: "Ecommerce Store",
    avatar: "https://shtheme.com/demosd/dizme/wp-content/uploads/2022/05/3-1.jpg",
    quote:
      "I rarely like to write reviews, but the Marketify team truly deserve a standing ovation for their customer support, customisation and most importantly, friendliness and professionalism.",
    rating: 5,
    visible: true,
    order: 3,
  },
  {
    name: "Fawad Hussain",
    role: "Client",
    company: "Web Design",
    avatar: "https://shtheme.com/demosd/dizme/wp-content/uploads/2022/05/2-1.jpg",
    quote:
      "I rarely like to write reviews, but the Marketify team truly deserve a standing ovation for their customer support, customisation and most importantly, friendliness and professionalism.",
    rating: 5,
    visible: true,
    order: 4,
  },
];

const buildDefaultBlogContent = (title, category, focus) => `
  <p>${focus}</p>
  <h2>Start with the goal</h2>
  <p>Before improving any ${category.toLowerCase()} project, define what the visitor should understand and what action they should take next. Clear goals make design, content, speed, and conversion choices much easier.</p>
  <h2>Practical steps</h2>
  <ul>
    <li>Use simple headings that explain the offer quickly.</li>
    <li>Keep pages fast, responsive, and easy to scan.</li>
    <li>Place contact and conversion actions where users naturally need them.</li>
  </ul>
  <p>${title} works best when the technical setup and visual experience support the same business goal. Small improvements in layout, copy, and trust signals can make the full website feel more professional.</p>
`;

const defaultBlogs = [
  {
    title: "How to Build a Fast WordPress Website in 2024",
    slug: "how-to-build-a-fast-wordpress-website-in-2024",
    category: "WordPress",
    image: "/images/imgi_65_2-2.jpg",
    excerpt:
      "A practical guide to improving page speed, reducing plugin bloat, and keeping your site lean for better conversions.",
    content: buildDefaultBlogContent(
      "How to Build a Fast WordPress Website in 2024",
      "WordPress",
      "A fast WordPress website depends on clean hosting, a lightweight theme, optimized images, and careful plugin choices.",
    ),
    author: "Haseeb Ahmad",
    published: true,
    publishedAt: new Date("2024-03-12"),
    visible: true,
    order: 1,
  },
  {
    title: "Top 10 Shopify Tips to Boost Your Ecommerce Sales",
    slug: "top-10-shopify-tips-to-boost-your-ecommerce-sales",
    category: "Ecommerce",
    image: "/images/imgi_64_3-2.jpg",
    excerpt:
      "A focused checklist for stronger product pages, smarter checkout flows, and better customer retention.",
    content: buildDefaultBlogContent(
      "Top 10 Shopify Tips to Boost Your Ecommerce Sales",
      "Ecommerce",
      "Shopify stores convert better when product pages are clear, checkout is simple, and customers can quickly trust the brand.",
    ),
    author: "Haseeb Ahmad",
    published: true,
    publishedAt: new Date("2024-04-05"),
    visible: true,
    order: 2,
  },
  {
    title: "React vs Next.js - Which One Should You Choose?",
    slug: "react-vs-next-js-which-one-should-you-choose",
    category: "Development",
    image: "/images/imgi_66_1-2.jpg",
    excerpt:
      "Compare performance, SEO, routing, and developer experience so you can choose the right framework.",
    content: buildDefaultBlogContent(
      "React vs Next.js - Which One Should You Choose?",
      "Development",
      "React and Next.js both help build modern interfaces, but the right choice depends on SEO needs, routing, performance, and project scale.",
    ),
    author: "Haseeb Ahmad",
    published: true,
    publishedAt: new Date("2024-04-18"),
    visible: true,
    order: 3,
  },
  {
    title: "UI/UX Design Principles Every Developer Should Know",
    slug: "ui-ux-design-principles-every-developer-should-know",
    category: "Design",
    image: "/images/imgi_66_1-2.jpg",
    excerpt:
      "Learn how subtle spacing, hierarchy, and visual rhythm improve usability and make your interfaces feel premium.",
    content: buildDefaultBlogContent(
      "UI/UX Design Principles Every Developer Should Know",
      "Design",
      "Better UI/UX starts with spacing, hierarchy, contrast, and interaction patterns that make users feel confident.",
    ),
    author: "Haseeb Ahmad",
    published: true,
    publishedAt: new Date("2024-05-02"),
    visible: true,
    order: 4,
  },
  {
    title: "How to Get Your First Client on Fiverr & Upwork",
    slug: "how-to-get-your-first-client-on-fiverr-and-upwork",
    category: "Freelancing",
    image: "/images/imgi_64_3-2.jpg",
    excerpt:
      "Practical steps to positioning your services, writing better proposals, and building trust with early clients.",
    content: buildDefaultBlogContent(
      "How to Get Your First Client on Fiverr & Upwork",
      "Freelancing",
      "Freelance platforms reward clear positioning, strong samples, fast communication, and proposals that solve a specific problem.",
    ),
    author: "Haseeb Ahmad",
    published: true,
    publishedAt: new Date("2024-05-14"),
    visible: true,
    order: 5,
  },
  {
    title: "WooCommerce vs Shopify - A Complete Comparison",
    slug: "woocommerce-vs-shopify-a-complete-comparison",
    category: "Ecommerce",
    image: "/images/imgi_65_2-2.jpg",
    excerpt:
      "A side-by-side breakdown of flexibility, ease of use, and long-term growth so you can choose the right platform.",
    content: buildDefaultBlogContent(
      "WooCommerce vs Shopify - A Complete Comparison",
      "Ecommerce",
      "WooCommerce and Shopify both support online stores, but they differ in flexibility, maintenance, pricing, and long-term control.",
    ),
    author: "Haseeb Ahmad",
    published: true,
    publishedAt: new Date("2024-05-22"),
    visible: true,
    order: 6,
  },
];

const defaultTimeline = [
  {
    section: "education",
    year: "2025 - Present",
    college: "Al Bahria University",
    degree: "BS Computer Science",
    description:
      "Current degree program focused on programming fundamentals and applied software engineering.",
    visible: true,
    order: 1,
  },
  {
    section: "education",
    year: "May 2023 - Oct 2023",
    college: "Kite College Gujar Khan",
    degree: "Diploma in Software Engineering / Web Development",
    description:
      "Practical training in modern frontend development and website building.",
    visible: true,
    order: 2,
  },
  {
    section: "education",
    year: "2021 - 2023",
    college: "Aspire College Burewala",
    degree: "FSC (Pre Engineering)",
    description:
      "Strong academic foundation in mathematics and sciences before moving into software development.",
    visible: true,
    order: 3,
  },
  {
    section: "experience",
    year: "Sep 2024 - Present",
    college: "Soft Solutions",
    degree: "Frontend Developer",
    description:
      "Building responsive interfaces and collaborating on client-facing website projects.",
    visible: true,
    order: 1,
  },
  {
    section: "experience",
    year: "2023 - Present",
    college: "Upwork & Fiverr",
    degree: "Freelance Frontend Developer",
    description:
      "Delivering WordPress, frontend, and ecommerce projects for freelance clients.",
    visible: true,
    order: 2,
  },
  {
    section: "experience",
    year: "June 2024 - Sep 2024",
    college: "Soft Solutions",
    degree: "Frontend Developer Internship",
    description:
      "Worked on client-facing website tasks and improved responsive UI implementation.",
    visible: true,
    order: 3,
  },
];

const defaultProcesses = [
  {
    title: "Research",
    text: "I start by understanding the goal, audience, and content so the project direction stays clear.",
    bgImage: "/images/process-bg-1.png",
    iconImage: "/images/process-icon-1.svg",
    visible: true,
    order: 1,
  },
  {
    title: "Design",
    text: "Wireframes and visual direction are shaped to keep the layout simple, readable, and focused.",
    bgImage: "/images/process-bg-1.png",
    iconImage: "/images/process-icon-1.svg",
    visible: true,
    order: 2,
  },
  {
    title: "Build",
    text: "The final interface is developed carefully with responsive behavior, performance, and polish in mind.",
    bgImage: "/images/process-bg-1.png",
    iconImage: "/images/process-icon-1.svg",
    visible: true,
    order: 3,
  },
];

const defaultSkills = [
  { title: "HTML, CSS & JavaScript", value: 90, visible: true, order: 1 },
  { title: "React JS", value: 60, visible: true, order: 2 },
  { title: "WordPress", value: 85, visible: true, order: 3 },
  { title: "Tailwind CSS", value: 80, visible: true, order: 4 },
];

const defaultCompanies = [
  { name: "WordPress", iconName: "WordPress", logoUrl: "", visible: true, order: 1 },
  { name: "Shopify", iconName: "Shopify", logoUrl: "", visible: true, order: 2 },
  { name: "Fiverr", iconName: "Fiverr", logoUrl: "", visible: true, order: 3 },
  { name: "Upwork", iconName: "Upwork", logoUrl: "", visible: true, order: 4 },
  { name: "WooCommerce", iconName: "WooCommerce", logoUrl: "", visible: true, order: 5 },
  { name: "Elementor", iconName: "Elementor", logoUrl: "", visible: true, order: 6 },
  { name: "Figma", iconName: "Figma", logoUrl: "", visible: true, order: 7 },
  { name: "React", iconName: "React", logoUrl: "", visible: true, order: 8 },
];

const defaultCategories = [
  {
    type: "services",
    name: "Development",
    slug: "development",
    description: "Frontend, backend, and custom website development services.",
    isDefault: true,
    visible: true,
    order: 1,
  },
  {
    type: "services",
    name: "Design",
    slug: "design",
    description: "UI and visual design services for modern websites.",
    visible: true,
    order: 2,
  },
  {
    type: "services",
    name: "Ecommerce",
    slug: "ecommerce",
    description: "Online store setup, optimization, and sales-focused builds.",
    visible: true,
    order: 3,
  },
  {
    type: "services",
    name: "Marketing",
    slug: "marketing",
    description: "SEO and digital marketing support for growing brands.",
    visible: true,
    order: 4,
  },
  {
    type: "projects",
    name: "Web",
    slug: "web",
    description: "Website and web application projects.",
    isDefault: true,
    visible: true,
    order: 1,
  },
  {
    type: "projects",
    name: "Design",
    slug: "design",
    description: "UI/UX, branding, and interface design projects.",
    visible: true,
    order: 2,
  },
  {
    type: "projects",
    name: "App",
    slug: "app",
    description: "Mobile and app interface projects.",
    visible: true,
    order: 3,
  },
  {
    type: "projects",
    name: "Branding",
    slug: "branding",
    description: "Identity and visual branding projects.",
    visible: true,
    order: 4,
  },
  {
    type: "blogs",
    name: "Development",
    slug: "development",
    description: "Development tutorials, frameworks, and technical guides.",
    isDefault: true,
    visible: true,
    order: 1,
  },
  {
    type: "blogs",
    name: "Design",
    slug: "design",
    description: "UI, UX, and product design articles.",
    visible: true,
    order: 2,
  },
  {
    type: "blogs",
    name: "WordPress",
    slug: "wordpress",
    description: "WordPress tips, tutorials, and workflows.",
    visible: true,
    order: 3,
  },
  {
    type: "blogs",
    name: "Ecommerce",
    slug: "ecommerce",
    description: "Shopify, WooCommerce, and online selling content.",
    visible: true,
    order: 4,
  },
  {
    type: "blogs",
    name: "Freelancing",
    slug: "freelancing",
    description: "Client work, proposals, and freelancing tips.",
    visible: true,
    order: 5,
  },
  {
    type: "blogs",
    name: "Marketing",
    slug: "marketing",
    description: "SEO, content strategy, and digital growth articles.",
    visible: true,
    order: 6,
  },
];

const defaultContent = {
  siteSettings: defaultSiteSettings,
  about: defaultAbout,
  services: defaultServices,
  projects: defaultProjects,
  testimonials: defaultTestimonials,
  blogs: defaultBlogs,
  timeline: defaultTimeline,
  processes: defaultProcesses,
  skills: defaultSkills,
  companies: defaultCompanies,
  categories: defaultCategories,
};

export {
  defaultContent,
  defaultSiteSettings,
  defaultAbout,
  defaultServices,
  defaultProjects,
  defaultTestimonials,
  defaultBlogs,
  defaultTimeline,
  defaultProcesses,
  defaultSkills,
  defaultCompanies,
  defaultCategories,
};
