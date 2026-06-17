# FinOps Domain | Advanced DevOps Portfolio

A premium, high-performance portfolio website built for **Prasanth Nanneboina**, a DevOps Engineer specializing in the Financial Services domain. It showcases expertise in cloud operations, CI/CD, monitoring, and strict security controls. The entire site is designed to look and feel like a modern, secure fintech web application.

## 👁️ System Previews

![FinOps Dashboard Preview](assets/finance-hero.png)
*(Note: You can add more screenshots of your live transaction flow and command center to this section once deployed!)*

## 📄 Pages

- Home
- About
- DevOps Profile
- Services
- Projects
- Contact

## ✨ What This Project Features

This static website goes beyond a standard portfolio by incorporating advanced, GPU-accelerated UI techniques without the bloat of heavy frameworks:
- **Interactive Fintech Dashboard**: A holographic, end-to-end payment transaction map (Client App -> API Gateway -> Risk Engine -> Core Ledger) built entirely with CSS and SVG.
- **Live Compliance Gates**: Animated command center sequences that simulate real-time AML, Fraud, and KYC security checks.
- **Premium UI Effects**: Glassmorphism floating navigation, 3D hover-tilt buttons, custom dark scrollbars, and terminal typewriter effects.
- **Dynamic Backgrounds**: Section-specific animated data nodes, radar sweeps, and floating cybernetic orbs.
- **Hardened Security**: Client-side protected with strict Content-Security-Policy (CSP) headers and HTML5 input validation.

## 🛠️ Tech Stack

- HTML
- CSS
- Vanilla JavaScript

## 🚀 End Point & Deployment

### Local Preview (Development)
Since this project uses pure HTML, CSS, and JS without a backend server, you can view it instantly on any machine:
1. Clone this repository to your local machine:
   ```bash
   git clone https://github.com/nanneboinaprasanth/Finops-domain-website.git
   ```
2. Navigate into the folder and double-click the `index.html` file to open it in your default web browser.
3. *Optional:* Use VS Code's "Live Server" extension for a hot-reloading development experience.

### Production Deployment
This project is highly optimized, secure, and ready to be hosted on any static hosting provider.
- **GitHub Pages**: Push this code to a public GitHub repository, go to `Settings > Pages`, and select the `main` branch to deploy for free.
- **Vercel / Netlify**: Simply drag and drop the project folder into their dashboard for an instant, secure live URL.

## Security Testing

Because this is a static frontend website, security policies are enforced via HTML `<meta>` tags rather than server-side HTTP headers. You can run the following bash script in your terminal to verify that all HTML files contain the required security hardening tags:

```bash
#!/bin/bash
echo "Scanning HTML files for security meta tags..."
echo "----------------------------------------------"

for file in *.html; do
  echo "Checking $file:"
  grep -q 'http-equiv="Content-Security-Policy"' "$file" && echo "  [PASSED] Content-Security-Policy" || echo "  [FAILED] Content-Security-Policy missing!"
  grep -q 'http-equiv="X-Content-Type-Options"' "$file" && echo "  [PASSED] X-Content-Type-Options" || echo "  [FAILED] X-Content-Type-Options missing!"
  grep -q 'name="referrer" content="strict-origin-when-cross-origin"' "$file" && echo "  [PASSED] Referrer-Policy" || echo "  [FAILED] Referrer-Policy missing!"
  echo ""
done
```
