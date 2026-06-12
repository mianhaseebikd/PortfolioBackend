# Portfolio Backend API Documentation

This backend powers the portfolio website. It provides:

- Public content for the frontend
- Contact form submission
- Newsletter subscription
- Admin authentication
- Admin dashboard stats
- CRUD APIs for portfolio content

## Base Info

- Base URL: `http://localhost:5000`
- Health check: `GET /api/health`
- Root test route: `GET /`

## Tech Stack

- Node.js
- Express.js
- MongoDB with Mongoose
- Cookie-based admin auth token

## Project Start

### Install

```bash
cd backend
npm install
```

### Run

```bash
npm run dev
```

The server starts on the port from `.env` or defaults to `5000`.

## Environment Variables

Create a `.env` file in the `backend` folder.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
CORS_ORIGIN=http://localhost:3000

ADMIN_NAME=Mian Haseeb
ADMIN_EMAIL=mianhaseebikd@gmail.com
ADMIN_PASSWORD=h@$eeb16
ADMIN_TOKEN_SECRET=portfolio-admin-secret
ADMIN_PASSWORD_SECRET=portfolio-password-secret
```

## Seed / Default Data

On startup, the app runs `seedPortfolioData()`.

This does the following:

- Creates a default admin user if it does not already exist
- Inserts default site settings if missing
- Inserts default about content if missing
- Inserts default services, projects, testimonials, blogs, and timeline entries if the collections are empty

### Default Admin for Testing

If you do not override the env values, the default admin credentials are:

- Name: `Mian Haseeb`
- Email: `mianhaseebikd@gmail.com`
- Password: `h@$eeb16`

## Auth

Admin routes are protected by `requireAdmin`.

The token can be sent in any of these ways:

- Cookie: `admin_token`
- Header: `Authorization: Bearer <token>`
- Header: `x-admin-token: <token>`

## Standard Response Format

Most successful APIs return:

```json
{
  "statusCode": 200,
  "data": {},
  "message": "Request Successful",
  "success": true
}
```

Error responses return:

```json
{
  "success": false,
  "statusCode": 400,
  "message": "Error message",
  "error": [],
  "data": null
}
```

## Public APIs

### 1) Get Combined Public Content

- Method: `GET`
- URL: `/api/public/content`
- Auth: Not required

Returns:

- `siteSettings`
- `about`
- `services`
- `projects`
- `testimonials`
- `blogs`
- `education`
- `experience`

Important:

- Only `visible: true` documents are returned for services, projects, testimonials, blogs, and timeline items
- Blogs must also have `published: true`
- Timeline items are split into `education` and `experience`

### 2) Submit Contact Message

- Method: `POST`
- URL: `/api/public/contact`
- Auth: Not required

Body:

```json
{
  "name": "Ali",
  "email": "ali@example.com",
  "phone": "03001234567",
  "subject": "Project Inquiry",
  "message": "I want a portfolio website."
}
```

Required fields:

- `name`
- `email`
- `subject`
- `message`

Optional field:

- `phone`

What it does:

- Saves a contact message with `status: "new"`
- Sets `source: "contact-form"`

### 3) Subscribe Newsletter

- Method: `POST`
- URL: `/api/public/newsletter`
- Auth: Not required

Body:

```json
{
  "email": "ali@example.com"
}
```

What it does:

- Creates a new subscriber if email does not exist
- If the email already exists, it re-activates the subscriber and returns the existing record
- Sets `source: "newsletter-form"`

## Auth APIs

### 1) Login Admin

- Method: `POST`
- URL: `/api/auth/login`
- Auth: Not required

Body:

```json
{
  "email": "mianhaseebikd@gmail.com",
  "password": "h@$eeb16"
}
```

What it does:

- Verifies admin credentials
- Updates `lastLoginAt`
- Returns an admin token
- Also sets `admin_token` cookie

### 2) Get Current Admin

- Method: `GET`
- URL: `/api/auth/me`
- Auth: Required

What it does:

- Returns the logged-in admin profile

### 3) Update My Profile

- Method: `PATCH`
- URL: `/api/auth/me`
- Auth: Required

Body example:

```json
{
  "name": "Mian Haseeb",
  "jobTitle": "Frontend Developer",
  "bio": "I build modern portfolio websites",
  "phone": "+92 300 1234567",
  "avatarUrl": "https://example.com/avatar.jpg"
}
```

What it does:

- Updates the logged-in admin profile
- Lets the admin change name, job title, bio, phone, and profile picture URL

### 4) Update My Password

- Method: `PATCH`
- URL: `/api/auth/me/password`
- Auth: Required

Body example:

```json
{
  "currentPassword": "h@$eeb16",
  "newPassword": "NewStrongPass123!"
}
```

What it does:

- Verifies current password
- Replaces it with a new hashed password

### 5) Logout Admin

- Method: `POST`
- URL: `/api/auth/logout`
- Auth: Required

What it does:

- Clears the `admin_token` cookie

## Admin APIs

All routes below require admin auth.

Section access is also enforced for most content routes.

Default role access:

- `superadmin`: full access including admin management
- `editor`: dashboard + content editing access
- `viewer`: dashboard + contacts + newsletter access

### 1) Dashboard Stats

- Method: `GET`
- URL: `/api/admin/dashboard`

Returns:

- Count of services
- Count of projects
- Count of blogs
- Count of testimonials
- Count of timeline items
- Count of contacts
- Count of newsletter subscribers
- Count of new contact messages
- Count of active newsletter subscribers
- Current `siteSettings`
- Current `about`

### 2) Admin Users Management

Only `superadmin` can use these APIs.

- Method: `GET`
- URL: `/api/admin/admin-users`
- Method: `POST`
- URL: `/api/admin/admin-users`
- Method: `GET`
- URL: `/api/admin/admin-users/:id`
- Method: `PATCH`
- URL: `/api/admin/admin-users/:id`
- Method: `DELETE`
- URL: `/api/admin/admin-users/:id`

Admin user fields:

- `name`
- `email`
- `password`
- `role`
- `allowedSections`
- `active`
- `avatarUrl`
- `jobTitle`
- `bio`
- `phone`

Supported roles:

- `superadmin`
- `editor`
- `viewer`

Example create body:

```json
{
  "name": "Test Admin",
  "email": "editor@test.com",
  "password": "Test@12345",
  "role": "editor",
  "allowedSections": ["dashboard", "services", "projects", "blogs"],
  "active": true,
  "jobTitle": "Content Editor",
  "bio": "Handles content updates",
  "phone": "+92 300 1111111",
  "avatarUrl": "https://example.com/admin.png"
}
```

### 3) Site Settings

- Method: `GET`
- URL: `/api/admin/site-settings`
- Method: `PUT`
- URL: `/api/admin/site-settings`

What it does:

- Reads or updates the main site settings document
- Uses `key: "main"`
- Creates the document if it does not exist

Main fields:

- `siteName`
- `logoUrl`
- `heroName`
- `heroTitle`
- `heroSubtitle`
- `heroDescription`
- `heroImage`
- `heroTagline`
- `primaryPhone`
- `primaryEmail`
- `address`
- `whatsappNumber`
- `resumeUrl`
- `footerTagline`
- `socialLinks`

### 4) About Section

- Method: `GET`
- URL: `/api/admin/about`
- Method: `PUT`
- URL: `/api/admin/about`

What it does:

- Reads or updates the main about document
- Uses `key: "main"`
- Creates the document if it does not exist

Main fields:

- `eyebrow`
- `title`
- `description`
- `image`
- `stats`

### 5) Services CRUD

- Method: `GET`
- URL: `/api/admin/services`
- Method: `POST`
- URL: `/api/admin/services`
- Method: `GET`
- URL: `/api/admin/services/:id`
- Method: `PUT`
- URL: `/api/admin/services/:id`
- Method: `DELETE`
- URL: `/api/admin/services/:id`

Main fields:

- `title`
- `slug`
- `shortDescription`
- `description`
- `heading`
- `image`
- `icon`
- `iconBg`
- `priceFrom`
- `featured`
- `visible`
- `order`

Notes:

- `slug` is auto-generated from `title` if not provided

### 6) Projects CRUD

- Method: `GET`
- URL: `/api/admin/projects`
- Method: `POST`
- URL: `/api/admin/projects`
- Method: `GET`
- URL: `/api/admin/projects/:id`
- Method: `PUT`
- URL: `/api/admin/projects/:id`
- Method: `DELETE`
- URL: `/api/admin/projects/:id`

Main fields:

- `title`
- `slug`
- `category`
- `description`
- `image`
- `liveDemo`
- `sourceCode`
- `featured`
- `visible`
- `order`

Notes:

- `slug` is auto-generated from `title` if not provided

### 7) Testimonials CRUD

- Method: `GET`
- URL: `/api/admin/testimonials`
- Method: `POST`
- URL: `/api/admin/testimonials`
- Method: `GET`
- URL: `/api/admin/testimonials/:id`
- Method: `PUT`
- URL: `/api/admin/testimonials/:id`
- Method: `DELETE`
- URL: `/api/admin/testimonials/:id`

Main fields:

- `name`
- `role`
- `company`
- `service`
- `avatar`
- `quote`
- `rating`
- `visible`
- `order`

### 8) Blogs CRUD

- Method: `GET`
- URL: `/api/admin/blogs`
- Method: `POST`
- URL: `/api/admin/blogs`
- Method: `GET`
- URL: `/api/admin/blogs/:id`
- Method: `PUT`
- URL: `/api/admin/blogs/:id`
- Method: `DELETE`
- URL: `/api/admin/blogs/:id`

Main fields:

- `title`
- `slug`
- `category`
- `excerpt`
- `content`
- `image`
- `author`
- `published`
- `publishedAt`
- `visible`
- `order`

Notes:

- `slug` is auto-generated from `title` if not provided

### 9) Timeline CRUD

- Method: `GET`
- URL: `/api/admin/timeline`
- Method: `POST`
- URL: `/api/admin/timeline`
- Method: `GET`
- URL: `/api/admin/timeline/:id`
- Method: `PUT`
- URL: `/api/admin/timeline/:id`
- Method: `DELETE`
- URL: `/api/admin/timeline/:id`

Main fields:

- `section` (`education` or `experience`)
- `year`
- `college`
- `degree`
- `description`
- `visible`
- `order`

### 10) Contact Messages

- Method: `GET`
- URL: `/api/admin/contacts`
- Method: `PATCH`
- URL: `/api/admin/contacts/:id/status`

Status values:

- `new`
- `read`
- `replied`

PATCH body:

```json
{
  "status": "read"
}
```

What it does:

- Updates a contact message status

### 11) Newsletter Subscribers

- Method: `GET`
- URL: `/api/admin/newsletter`
- Method: `DELETE`
- URL: `/api/admin/newsletter/:id`

Subscriber fields:

- `email`
- `source`
- `status`

Status values:

- `active`
- `inactive`

## Quick Testing Flow

1. Check server is running: `GET /api/health`
2. Login as admin: `POST /api/auth/login`
3. Copy the returned token or use the cookie
4. Call protected admin routes
5. Test public content: `GET /api/public/content`
6. Submit a contact message: `POST /api/public/contact`
7. Subscribe a newsletter email: `POST /api/public/newsletter`

## Recommended Test Data

Use these payloads while testing:

### Login

```json
{
  "email": "mianhaseebikd@gmail.com",
  "password": "h@$eeb16"
}
```

### Create Admin

```json
{
  "name": "Editor One",
  "email": "editor1@example.com",
  "password": "Editor@12345",
  "role": "editor",
  "allowedSections": ["dashboard", "services", "projects", "blogs"],
  "active": true,
  "jobTitle": "Content Editor",
  "bio": "Updates services and blogs",
  "phone": "+92 300 1234567",
  "avatarUrl": "https://example.com/editor1.png"
}
```

### Update Profile

```json
{
  "name": "Mian Haseeb",
  "jobTitle": "Frontend Developer",
  "bio": "Portfolio owner and admin",
  "phone": "+92 300 1234567",
  "avatarUrl": "https://example.com/my-avatar.jpg"
}
```

### Contact Form

```json
{
  "name": "Ali Test",
  "email": "ali@test.com",
  "phone": "03001234567",
  "subject": "Portfolio Inquiry",
  "message": "Need a new website"
}
```

### Newsletter

```json
{
  "email": "subscriber@test.com"
}
```

### Service

```json
{
  "title": "UI Design",
  "shortDescription": "Modern UI service",
  "description": "Full UI design service",
  "priceFrom": "$150",
  "featured": true,
  "visible": true,
  "order": 1
}
```

### Project

```json
{
  "title": "Portfolio Website",
  "category": "Web",
  "description": "A clean personal portfolio project",
  "liveDemo": "https://example.com",
  "sourceCode": "https://github.com/example/repo",
  "featured": true,
  "visible": true,
  "order": 1
}
```

### Testimonial

```json
{
  "name": "Ayesha Khan",
  "role": "Client",
  "company": "ABC Studio",
  "quote": "Great work and communication",
  "rating": 5,
  "visible": true,
  "order": 1
}
```

### Blog

```json
{
  "title": "How to Build a Portfolio",
  "category": "Development",
  "excerpt": "Short introduction",
  "content": "Long form content",
  "author": "Mian Haseeb",
  "published": true,
  "visible": true,
  "order": 1
}
```

### Timeline

```json
{
  "section": "education",
  "year": "2024 - Present",
  "college": "Test University",
  "degree": "BS Computer Science",
  "description": "Current study timeline item",
  "visible": true,
  "order": 1
}
```

## Notes for Testing

- Use MongoDB running and connected through `MONGO_URI`
- If you want a clean test dataset, delete the collections and restart the backend so the seed runs again
- Admin routes will return `401 Unauthorized` if the token is missing or invalid
- Not-found routes return `404` with `Route not found: <path>`

## Common HTTP Status Codes

- `200` OK
- `201` Created
- `204` No Content for preflight `OPTIONS`
- `400` Bad Request
- `401` Unauthorized
- `404` Not Found
- `500` Internal Server Error
