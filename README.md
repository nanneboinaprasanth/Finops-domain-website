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
- **Reactive Fintech Dashboard**: A holographic, end-to-end payment transaction map that reacts to risk levels. High-risk states trigger "Red Alerts," changing data flow visuals and synthesizing auditory warnings via the **Web Audio API**.
- **Dynamic Compliance Gates**: Real-time simulation of AML, Fraud, and KYC security checks that dynamically pass or fail based on the system's calculated risk score.
- **Advanced 3D Interactivity**: Interactive 3D hover-tilt effects on buttons and service cards using perspective-based CSS transforms.
- **Premium UI Effects**: Glassmorphism floating navigation, custom dark scrollbars, and terminal typewriter effects.
- **Dynamic Backgrounds**: Section-specific animated data nodes, radar sweeps, and floating cybernetic orbs.
- **Hardened Security**: Client-side protected with strict Content-Security-Policy (CSP) headers and HTML5 input validation.

## 🛠️ Tech Stack

- HTML
- CSS
- Vanilla JavaScript (Web Audio API, Intersection Observer, requestAnimationFrame)
- Apache Maven (`pom.xml`) for CI/CD integration

## 🏗️ Enterprise Integration

This project includes a `pom.xml` file, allowing it to be managed within a standard **Maven** build lifecycle. This is a critical feature for Financial Services DevOps, as it enables:
- **Standardized Pipelines**: Easy integration with enterprise CI/CD tools like Jenkins or Bamboo.
- **Build Orchestration**: Automated management of frontend dependencies and build tasks within a Java-based ecosystem.
- **Security Compliance**: Readiness for automated security scanning tools (e.g., SonarQube, Nexus IQ) triggered via Maven.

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
