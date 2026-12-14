// Eleventy konfiguracija za pilateslara.si
// Vsebina: src/**/*.md (urejaj kar v GitHubu), podatki: src/_data/*.json
const MONTHS = ["januar","februar","marec","april","maj","junij","julij","avgust","september","oktober","november","december"];

export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ "src/img": "img", "src/css": "css", "src/favicon.svg": "favicon.svg", "src/CNAME": "CNAME", "src/.nojekyll": ".nojekyll" });

  // /pages/x.html -> /pages/x (GitHub Pages streže x.html tudi na /x, kot je bilo na Shopify)
  eleventyConfig.addFilter("cleanUrl", (url = "/") => url.replace(/index\.html$/, "").replace(/\.html$/, ""));
  eleventyConfig.addFilter("findClass", (classes, id) => classes.find((c) => c.id === id));
  eleventyConfig.addFilter("dateSl", (d) => { const x = new Date(d); return `${x.getUTCDate()}. ${MONTHS[x.getUTCMonth()]} ${x.getUTCFullYear()}`; });
  eleventyConfig.addFilter("isoDate", (d) => new Date(d).toISOString().slice(0, 10));
  eleventyConfig.addGlobalData("build", { year: new Date().getFullYear(), date: new Date().toISOString().slice(0, 10) });
  eleventyConfig.addCollection("blog", (api) => api.getFilteredByTag("blog").filter((p) => p.inputPath.endsWith(".md")).sort((a, b) => b.date - a.date));

  return {
    dir: { input: "src", output: "_site", includes: "_includes", data: "_data" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}
