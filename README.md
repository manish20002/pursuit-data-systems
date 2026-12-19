# Pursuit Data Systems India Private Limited — Corporate Website
## About the Company

Headquartered in Gandhinagar, Hyderabad, Telangana, **Pursuit Data Systems India Private Limited** provides integrated workforce, payroll, and software services to enterprises across India.

### Core Services
- **IT Staffing & Talent Acquisition:** Sourcing and placing technical consultants for contract, temporary, and permanent roles.
- **Payroll & Back-Office Management:** End-to-end salary disbursements, statutory compliance, leave administration, and HR outsourcing.
- **Software & IT Services:** Custom application development, website maintenance, technical consulting, and digital support.
- **Corporate Training & Consulting:** Workforce skill development and operational process consulting.

### Scope & Operational Focus
- **Market Focus:** Primarily supports domestic businesses and enterprise operations across India.
- **Infrastructure Note:** Specializes in workforce deployment, software services, and IT consulting rather than owning or operating physical cloud data centers.

## Website Overview

This repository contains the source code and assets for the company's public-facing website, designed to present corporate information, service offerings, and contact channels for clients and job seekers.

### Key Pages & Sections
- **Home:** Hero overview, core value proposition, and quick service highlights.
- **About Us:** Company background, mission, operational scope, and leadership details.
- **Services:** Detailed breakdown of IT staffing, payroll outsourcing, software development, and corporate training.
- **Careers / Talent:** Information for IT consultants and candidates looking for placement opportunities.
- **Contact:** Registered office location in Hyderabad, inquiry form, and direct business contact details.

## Hostinger Deployment

This is a static, multi-page website. Build it locally, then upload the **contents** of `dist/` to the domain's `public_html/` directory in Hostinger. The web server does not need Node.js.

```sh
npm ci
npm run build
```

The default build uses the domain root (`/`), which is suitable for Hostinger and custom domains. Keep `index.html`, the other `.html` pages, `assets/`, `company profile/`, and `logos-clients/` at the root of `public_html/`; do not upload the `dist` directory as a nested folder.

The contact form opens an email to the listed contact address when `VITE_CONTACT_ENDPOINT` is unset. To send submissions to a backend instead, configure that variable before building. GitHub Pages with a custom domain uses `/` as its base path and requires `public/CNAME` to be included in the deployed artifact; if using the default `github.io` repository URL instead, set `VITE_BASE_PATH` to `/pursuit-data-systems/` in the workflow.

## Search engine indexing

The deployed site includes `robots.txt` and `sitemap.xml` at the domain root, plus a canonical URL on each HTML page. After deploying a build:

1. Verify ownership of `https://pursuitdatasystems.in/` in [Google Search Console](https://search.google.com/search-console/) (a DNS verification record is a good choice).
2. In Search Console, submit `https://pursuitdatasystems.in/sitemap.xml`.
3. Use URL Inspection to test the homepage and important pages, then request indexing for them.
4. Confirm the deployed files are reachable at `https://pursuitdatasystems.in/robots.txt` and `https://pursuitdatasystems.in/sitemap.xml`.

Submitting a sitemap or requesting indexing asks Google to crawl the pages; it does not guarantee when or whether they will appear in search results.
