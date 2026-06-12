import { ContactMessage } from "../models/contact.model.js";
import { NewsletterSubscriber } from "../models/newsletter.model.js";
import { PageView } from "../models/pageView.model.js";
import { ApiError } from "../utils/ApiErrors.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const trackPageView = asyncHandler(async (req, res) => {
  const { pageKey, pageTitle = "", path = "/", visitorId, referrer = "", meta = {} } = req.body || {};

  if (!pageKey || !visitorId) {
    throw new ApiError(400, "pageKey and visitorId are required");
  }

  const saved = await PageView.create({
    pageKey,
    pageTitle,
    path,
    visitorId,
    referrer,
    userAgent: req.get("user-agent") || "",
    meta,
  });

  res.status(201).json(new ApiResponse(201, saved, "Page view tracked"));
});

const getAnalyticsOverview = asyncHandler(async (_req, res) => {
  const [
    totalViews,
    uniqueVisitors,
    pageStats,
    visitorStats,
    recentViews,
    recentLeads,
    contactLeads,
    newLeads,
    newsletterSubscribers,
    newSubscribers,
  ] = await Promise.all([
    PageView.countDocuments(),
    PageView.distinct("visitorId"),
    PageView.aggregate([
      { $sort: { createdAt: 1 } },
      {
        $group: {
          _id: "$pageKey",
          pageTitle: { $last: "$pageTitle" },
          viewCount: { $sum: 1 },
          uniqueVisitors: { $addToSet: "$visitorId" },
          lastSeen: { $last: "$createdAt" },
          firstSeen: { $first: "$createdAt" },
        },
      },
      { $sort: { viewCount: -1, lastSeen: -1 } },
    ]),
    PageView.aggregate([
      { $sort: { createdAt: 1 } },
      {
        $group: {
          _id: "$visitorId",
          totalViews: { $sum: 1 },
          pages: { $addToSet: "$pageKey" },
          firstSeen: { $first: "$createdAt" },
          lastSeen: { $last: "$createdAt" },
          lastPath: { $last: "$path" },
        },
      },
      { $sort: { lastSeen: -1 } },
    ]),
    PageView.find().sort({ createdAt: -1 }).limit(10).lean(),
    ContactMessage.find().sort({ createdAt: -1 }).limit(8).lean(),
    ContactMessage.countDocuments(),
    ContactMessage.countDocuments({ status: "new" }),
    NewsletterSubscriber.countDocuments(),
    NewsletterSubscriber.countDocuments({ status: "active" }),
  ]);

  res.status(200).json(
    new ApiResponse(200, {
      overview: {
        totalViews,
        uniqueVisitors: uniqueVisitors.length,
        trackedPages: pageStats.length,
        contactLeads,
        newLeads,
        newsletterSubscribers,
        newSubscribers,
      },
      pageViews: pageStats.map((item) => ({
        pageKey: item._id,
        pageTitle: item.pageTitle || item._id,
        viewCount: item.viewCount,
        uniqueVisitors: item.uniqueVisitors.length,
        firstSeen: item.firstSeen,
        lastSeen: item.lastSeen,
      })),
      visitors: visitorStats.map((item) => ({
        visitorId: item._id,
        totalViews: item.totalViews,
        pageCount: item.pages.length,
        firstSeen: item.firstSeen,
        lastSeen: item.lastSeen,
        lastPath: item.lastPath,
      })),
      recentViews,
      recentLeads,
    })
  );
});

export { trackPageView, getAnalyticsOverview };
