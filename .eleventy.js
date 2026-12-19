const { eleventyImageTransformPlugin } = require("@11ty/eleventy-img");

const getStyles = require("./functions/styles");
const getLastFMArtists = require("./functions/lastfm");

module.exports = (eleventyConfig) => {
  eleventyConfig.addPlugin(eleventyImageTransformPlugin);

  // Copy different directories and files
  eleventyConfig.addPassthroughCopy("downloads");
  eleventyConfig.addPassthroughCopy("images");
  eleventyConfig.addPassthroughCopy("_redirects");
  eleventyConfig.addPassthroughCopy("manifest.json");

  eleventyConfig.addJavaScriptFunction("getStyles", getStyles);
  eleventyConfig.addJavaScriptFunction("getUTCDateTime", () => {
    return new Date().toLocaleString("en-GB", { timeZone: "UTC" });
  });
  eleventyConfig.addShortcode("latestLastFmArtists", async function () {
    const artists = await getLastFMArtists();

    if (!artists || artists.length === 0) {
      return "";
    }

    return ` I've been listening to ${artists}.`;
  });

  return {
    passthroughFileCopy: true,
  };
};
