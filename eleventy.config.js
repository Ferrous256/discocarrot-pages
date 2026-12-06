module.exports = function(eleventyConfig) {
  // Pass through static assets
  eleventyConfig.addPassthroughCopy("src/assets");
  eleventyConfig.addPassthroughCopy("src/admin");
  eleventyConfig.addPassthroughCopy("src/games");
  eleventyConfig.addPassthroughCopy("src/_headers");
  eleventyConfig.ignores.add("src/games/**");

  // Date formatting filter
  eleventyConfig.addFilter("dateFormat", function(date) {
    const d = new Date(date);
    const months = ["January","February","March","April","May","June","July","August","September","October","November","December"];
    return `${months[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
  });

  // Cloudinary optimization: resize and compress every Cloudinary image on the way out.
  // Originals stay full size in Cloudinary; only what visitors download is optimized.
  // Only touches <img src> URLs that have no transformation yet, so og:image and
  // hand-tuned URLs are left alone.
  const CLD_PREFIX = "https://res.cloudinary.com/dctaixj2i/image/upload/";
  const CLD_OPTS = "f_auto,q_auto,c_limit,w_1600/";
  eleventyConfig.addTransform("cloudinary-optimize", function(content) {
    if (!(this.page.outputPath || "").endsWith(".html")) return content;
    return content.replace(
      /(src=["'])https:\/\/res\.cloudinary\.com\/dctaixj2i\/image\/upload\/(?![a-z]{1,3}_[^\/"']*\/)/g,
      `$1${CLD_PREFIX}${CLD_OPTS}`
    );
  });

  // Collections
  eleventyConfig.addCollection("adventures", function(collectionApi) {
    return collectionApi.getFilteredByGlob("src/blog/adventures/*.md").sort((a, b) => b.date - a.date);
  });

  eleventyConfig.addCollection("ourStory", function(collectionApi) {
    return collectionApi.getFilteredByGlob("src/blog/our-story/*.md").sort((a, b) => b.date - a.date);
  });

  return {
    dir: {
      input: "src",
      output: "_site",
      includes: "includes",
      data: "_data"
    },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    templateFormats: ["md", "njk", "html"]
  };
};
