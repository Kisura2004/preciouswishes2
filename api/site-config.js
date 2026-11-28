var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// api/_src/site-config.ts
var site_config_exports = {};
__export(site_config_exports, {
  default: () => handler
});
module.exports = __toCommonJS(site_config_exports);
function handler(req, res) {
  res.setHeader("Content-Type", "application/json");
  res.setHeader("Cache-Control", "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800");
  return res.status(200).json({
    branding: {
      siteName: "PreciousWishes",
      tagline: "Digital Greeting Cards & Personalized Wishes",
      logoSvg: "",
      faviconSvg: ""
    },
    features: {
      interactiveWishCardEnabled: true,
      halloweenWishCardEnabled: true,
      deepawaliWishCardEnabled: true,
      festivalYear: "auto"
    },
    templates: [],
    elements: [],
    stats: {
      totalSharedCards: 0,
      customTemplatesCount: 0,
      customElementsCount: 0,
      adminUsersCount: 1
    }
  });
}
if(module.exports&&typeof module.exports.default==='function'){const _d=module.exports.default;Object.assign(_d,module.exports);module.exports=_d;}
