import pugPlugin from "@11ty/eleventy-plugin-pug";

export default function (eleventyConfig) {
  const siteUrl = process.env.SITE_URL;
  eleventyConfig.addGlobalData("socialImageUrl", siteUrl
    ? new URL("assets/icon-512x512.png", `${siteUrl.replace(/\/+$/, "")}/`).href
    : null);

  eleventyConfig.addPlugin(pugPlugin);
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });

  return {
    dir: { input: "src" },
  };
}
