import pugPlugin from "@11ty/eleventy-plugin-pug";

export default function (eleventyConfig) {
  eleventyConfig.addPlugin(pugPlugin);
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });

  return {
    dir: { input: "src" },
  };
}
