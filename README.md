# MR Legal Solutions — Advocates & Legal Consultants Website

A responsive, multi-page static website built with semantic **HTML5**, modular **CSS3**, and **Vanilla JavaScript** for **MR Legal Solutions** (Anna Nagar & Nungambakkam, Chennai).

## Project Structure

```text
mr-legal-solutions/
├── index.html                 # Home page ("Clarity in Law. Confidence in Action.")
├── about.html                 # Firm introduction, mission, philosophy & service workflow
├── practice-areas.html        # 9 core practice areas with interactive Read More panels
├── sectors.html               # 6 industry sectors served
├── advocates.html             # Advocate directory with verified-detail placeholders
├── retained-counsel.html      # Ongoing corporate retained counsel services
├── contact.html               # Contact details, consultation form, & Anna Nagar / Nungambakkam maps
├── 404.html                   # Custom 404 error page
├── sitemap.xml                # XML sitemap for search engines
├── robots.txt                 # Crawler directives
├── assets/
│   ├── css/
│   │   ├── style.css          # Core design tokens, components & layout
│   │   └── responsive.css     # Mobile-first & multi-breakpoint responsive rules
│   ├── js/
│   │   ├── navigation.js      # Sticky header, mobile drawer & active link state
│   │   ├── main.js            # Dynamic copyright year, back-to-top, scroll reveal & accordions
│   │   └── contact-form.js    # Client-side validation, spam protection & endpoint integration
│   ├── images/                # Custom SVG brand & chamber visuals
│   └── icons/
│       └── favicon.svg        # Custom MR monogram favicon
└── README.md
```

## Pre-Deployment Content & Compliance Checklist

Before publishing to a live domain, the firm should verify and update:
1. **Telephone & WhatsApp Numbers:** Replace placeholder numbers (`+91 44 4000 0000` and `919000000000`) across the HTML files with verified chamber numbers.
2. **Email Address:** Confirm `office@mrlegalsolutions.com` is active and monitored.
3. **Advocates Directory (`advocates.html`):** Populate verified advocate names, designations, law degrees, State Bar Council enrolment numbers, biographies, and approved portraits.
4. **Contact Form Endpoint (`contact.html`):** Add your live form-processing URL (e.g., Formspree, AWS API Gateway, or custom backend) to the `data-endpoint="..."` attribute on `<form id="consultation-form">`. Until configured, the script validates inputs and transparently informs the user that no backend endpoint is connected.
5. **Bar Council Review:** Have the firm's senior partners review all copy and disclaimers prior to launch.

## Local Preview & Static Deployment

### Local Testing
Open `index.html` directly in any modern browser, or run a lightweight local server:
```bash
cd mr-legal-solutions
python3 -m http.server 8080
```
Then visit `http://localhost:8080`.

### Static Hosting Deployment
This project requires no build step, server-side runtime, or database and can be deployed directly to:
- **Netlify / Vercel / Cloudflare Pages:** Drag and drop the `mr-legal-solutions/` folder or connect your Git repository with the publish directory set to `/`.
- **GitHub Pages:** Push the contents of `mr-legal-solutions/` to your repository's `main` branch and enable Pages in repository settings.
- **Nginx / Apache / cPanel:** Upload the contents of `mr-legal-solutions/` into `public_html/` or `/var/www/html/` and configure custom 404 routing to `/404.html`.
