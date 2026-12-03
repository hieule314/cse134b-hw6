import { HtmlBasePlugin } from "@11ty/eleventy";

export default function (eleventyConfig) {
  eleventyConfig.addPlugin(HtmlBasePlugin);

  for (const path of ["assets", "styles.css", "theme.js", "portfolio.js", "form.js", "dog-photos.js", "project-code-comparison.js"]) {
    eleventyConfig.addPassthroughCopy(path);
  }

  return {
    templateFormats: ["html", "11ty.js"],
    htmlTemplateEngine: false,
    dir: { input: "src", output: "_site" },
  };
}
