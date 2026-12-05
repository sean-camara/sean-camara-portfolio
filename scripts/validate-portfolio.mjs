import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();
const app = readFileSync(resolve(root, "src/App.tsx"), "utf8");
const projects = readFileSync(resolve(root, "src/data/projects.ts"), "utf8");
const hero = readFileSync(resolve(root, "src/components/Hero.tsx"), "utf8");
const contact = readFileSync(resolve(root, "src/components/Contact.tsx"), "utf8");
const showcase = readFileSync(resolve(root, "src/components/ProjectShowcase.tsx"), "utf8");
const caseStudy = readFileSync(resolve(root, "src/components/ProjectCaseStudy.tsx"), "utf8");
const experience = readFileSync(resolve(root, "src/components/ExperienceEducation.tsx"), "utf8");
const professionalExperience = readFileSync(resolve(root, "src/components/ProfessionalExperience.tsx"), "utf8");
const html = readFileSync(resolve(root, "index.html"), "utf8");
const files = [app, projects, hero, contact, showcase, html];
const resumeFiles = ["Sean_John_Camara_Resume.pdf", "Sean_John_Camara_Data_QA_Resume.pdf"];

const checks = [
  [app.includes('label: "Main GitHub"') && app.includes("https://github.com/sean-camara"), "Main GitHub link"],
  [app.includes('label: "ApplyPH GitHub"') && app.includes("https://github.com/potatsukki"), "ApplyPH GitHub link"],
  [["https://github.com/potatsukki/ApplyPH", "https://github.com/potatsukki/rmv-web", "https://github.com/potatsukki/rmv-server", "https://github.com/potatsukki/ShelfLife"].every((url) => projects.includes(url)), "Canonical project repository owners"],
  [projects.includes('label: "Backend Repository"') && projects.includes("MoneyFlow_Backend"), "FlowMoney backend label"],
  [projects.includes("Public demo not yet available"), "Missing ApplyPH demo handling"],
  [resumeFiles.every((file) => existsSync(resolve(root, "public", file))), "Both résumé PDFs"],
  [resumeFiles.every((file) => hero.includes(`href="/${file}" download`)), "Both résumé download links"],
  [contact.includes("mailto:camara.sean13@gmail.com"), "Public email contact"],
  [showcase.includes('/work/${project.visual}/') && caseStudy.includes("Return to work"), "Shareable case-study navigation"],
  [["problem", "approach", "implementation", "delivery"].every((id) => caseStudy.includes(`id="${id}"`)), "Complete case-study sections"],
  [professionalExperience.includes("Executive Property Specialist") && professionalExperience.includes("Seller Central") && experience.includes("Third-year standing") && experience.includes("Undergraduate"), "Employment and education copy"],
  [["Data & CRM", "Testing", "Development"].every((label) => projects.includes(`label: "${label}"`)), "Requested capability groups"],
  [html.includes('content="https://seanjohncamara.vercel.app/og.png"') && html.includes('property="og:image:width" content="1200"') && html.includes('property="og:image:height" content="630"'), "Social image metadata"],
  [html.includes('"@type": "Person"') && html.includes('"email":"mailto:camara.sean13@gmail.com"'), "Person structured data"],
  [existsSync(resolve(root, "public/og.png")), "Open Graph image"],
  [["rmv-screenshot.png", "academiazen-screenshot.png", "shelflife-screenshot.jpg", "flowmoney-screenshot.png"].every((asset) => existsSync(resolve(root, "public/assets", asset))), "Project gallery assets"],
  [files.every((source) => !source.includes('href="#"')), "No fake destinations"],
];

const failures = checks.filter(([passed]) => !passed);
if (failures.length) {
  for (const [, label] of failures) console.error(`FAIL: ${label}`);
  process.exit(1);
}

for (const [, label] of checks) console.log(`PASS: ${label}`);
