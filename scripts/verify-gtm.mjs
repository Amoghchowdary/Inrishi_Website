import fs from "node:fs";

const pkg = JSON.parse(fs.readFileSync("package.json", "utf8"));
const sites = {
  "inrishi-website-v113-main-production": ["Main", "GTM-WSCMN3T2", "GTM-NH8FPTZF"],
  "inrishi-partner-v113-production": ["Partner", "GTM-NH8FPTZF", "GTM-WSCMN3T2"],
};
const site = sites[pkg.name];
if (!site || pkg.version !== "113.0.0") {
  throw new Error("Expected an INRISHI V113 production package.");
}
const [label, expected, forbidden] = site;
const html = fs.readFileSync(process.argv[2] || "index.html", "utf8").replace(/<!--[\s\S]*?-->/g, "");
const errors = [];
const requireCheck = (ok, message) => { if (!ok) errors.push(message); };
const urls = (markup, tag) => [...markup.matchAll(new RegExp(`<${tag}\\b[^>]*?\\bsrc\\s*=\\s*["']([^"']+)["'][^>]*>`, "gi"))].map(m => m[1]);
const loaders = urls(html, "script").filter(u => u.includes("googletagmanager.com/gtm.js"));
const frames = urls(html, "iframe").filter(u => u.includes("googletagmanager.com/ns.html"));
const noscript = [...html.matchAll(/<noscript\b[^>]*>([\s\S]*?)<\/noscript\s*>/gi)].map(m => m[1]).join("\n");
const fallbacks = urls(noscript, "iframe").filter(u => u.includes("googletagmanager.com/ns.html"));
const loader = `https://www.googletagmanager.com/gtm.js?id=${expected}`;
const fallback = `https://www.googletagmanager.com/ns.html?id=${expected}`;
requireCheck(loaders.length === 1 && loaders[0] === loader, "Expected exactly one correct GTM JavaScript loader.");
requireCheck(frames.length === 1 && frames[0] === fallback && fallbacks.length === 1 && fallbacks[0] === fallback, "Expected exactly one correct GTM iframe inside noscript.");
requireCheck(!html.includes(forbidden), `Wrong site GTM container detected: ${forbidden}.`);
requireCheck(/window\.dataLayer\s*=\s*window\.dataLayer\s*\|\|\s*\[\s*\]/.test(html), "dataLayer initialization missing.");
requireCheck(/gtag\(\s*['"]js['"]\s*,\s*new\s+Date\(\s*\)\s*\)/.test(html), "Existing analytics initialization event missing.");
requireCheck(html.includes("https://www.clarity.ms/tag/") && html.includes("znosxuzf2f"), "Microsoft Clarity configuration missing.");
requireCheck(/gtm\.start[\s\S]*?event:\s*['"]gtm\.js['"]/.test(html), "Standard GTM startup event missing.");
requireCheck(html.indexOf("window.dataLayer") < html.indexOf(loader), "dataLayer must initialize before the async loader.");
if (errors.length) {
  console.error(errors.map(e => `ERROR: ${e}`).join("\n"));
  process.exit(1);
}
console.log(`PASS: ${label} ${expected}: one GTM loader, one noscript fallback, correct container isolation and Clarity configuration.`);
