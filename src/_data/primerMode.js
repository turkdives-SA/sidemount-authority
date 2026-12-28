// Decides whether the Primer sign-up is on the site. Settings are in primer.json.
//   live    - "enabled" is true and "kit_form_id" is a number
//   preview - Netlify deploy preview or local dev server, so it can be checked before launch
//   off     - everything else: no pages, no links
const settings = require("./primer.json");

module.exports = function () {
  const hasForm = /^\d+$/.test(settings.kit_form_id);
  if (settings.enabled === true && hasForm) return "live";
  if (settings.enabled === true) {
    console.warn("[primer] enabled, but kit_form_id is not a number. The sign-up stays off.");
  }
  const isPreview =
    process.env.CONTEXT === "deploy-preview" || process.env.ELEVENTY_RUN_MODE === "serve";
  return isPreview ? "preview" : "off";
};
