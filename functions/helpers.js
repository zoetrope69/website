const fs = require('node:fs');
const path = require('node:path');

const RATING_TO_STAR_MAP = {
  0: "None",
  0.5: "½",
  1.0: "★",
  1.5: "★½",
  2.0: "★★",
  2.5: "★★½",
  3.0: "★★★",
  3.5: "★★★½",
  4.0: "★★★★",
  4.5: "★★★★½",
  5.0: "★★★★★",
};

function getFilmImage({ 
  data,
  isLarge,
  widths
}) {
  const image = `/images/films/${data.page.fileSlug}${isLarge ? '-background' : ''}.jpg`;

  console.log('path.resolve(__dirname, image)', path.resolve(__dirname, image))

  if (!fs.existsSync(image)) {
    return '';
  }

  return `
    <img
      src="${image}"
      alt=""
      width="${widths}"
      loading="lazy"
      eleventy:optional
    />
  `;
}

function humanisedList(list) {
  return list.slice(0, -1).join(", ") + " and " + list.slice(-1);
}

function ratingToStar(rating) {
  return RATING_TO_STAR_MAP[rating];
}

function truncate(input) {
   if (input.length > 160) {
      return input.substring(0, 160) + '…';
   }
   return input;
};

module.exports = {
  getFilmImage,
  humanisedList,
  ratingToStar,
  truncate,
};
