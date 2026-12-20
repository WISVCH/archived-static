import * as yaml from "js-yaml";

export default function (eleventyConfig) {
  eleventyConfig.addDataExtension("yaml,yml", (contents) => yaml.load(contents));
  eleventyConfig.addPassthroughCopy({ public: "/" });

  eleventyConfig.addCollection("events", (api) => {
    return api
      .getFilteredByTag("events")
      .sort(
        (a, b) => new Date(a.data.eventDate) - new Date(b.data.eventDate),
      );
  });

  const toDate = (v) => (v instanceof Date ? v : new Date(v));

  eleventyConfig.addFilter("upcomingEvents", (events) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return events.filter((e) => toDate(e.data.eventDate) >= today);
  });

  eleventyConfig.addFilter("pastEvents", (events) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return events.filter((e) => toDate(e.data.eventDate) < today).reverse();
  });

  eleventyConfig.addFilter("dmy", (value) => {
    const d = toDate(value);
    const dd = String(d.getDate()).padStart(2, "0");
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    return `${dd}-${mm}-${d.getFullYear()}`;
  });

  eleventyConfig.addFilter("longDate", (value) => {
    const d = toDate(value);
    const months = [
      "January", "February", "March", "April", "May", "June",
      "July", "August", "September", "October", "November", "December",
    ];
    return `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
  });

  return {
    dir: {
      input: ".",
      output: "_site",
      includes: "_includes",
      data: "_data",
    },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}
