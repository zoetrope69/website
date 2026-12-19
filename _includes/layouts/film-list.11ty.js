const { format: dateFormat } = require("date-fns");
const baseLayout = require("./base.11ty");
const {
  ratingToStar,
  getFilmImage,
  truncate
} = require('../../functions/helpers.js');

const renderFilmListItem = (item) => {
  const { page, rating, title, dateWatched, isSpoiler, isFavourite, isRewatch } = item.data;
  const review = item.rawInput;

  return `
    <li class="item item--film">
      <a href="${page.url}">
        <span class="item__media">
          ${getFilmImage({ data: item.data, widths: 150 })}
        </span>
        <span class="item__content">
            <span class="item__details">
                ${dateWatched ?
                `<time class="item__details__time" datetime="${dateWatched}">
                    ${dateFormat(new Date(dateWatched), "do LLLL yyyy")}
                </time>` : ''}
                
                ${isFavourite || isRewatch || rating ? 
                `<span class="item__details__emoji">️️️
                  ${rating ? `
                    <span aria-label="${rating}/5 stars">
                      ${ratingToStar(rating)}
                    </span>`: ''}
                    ${isRewatch ? `<span aria-label="Is a rewatch">♻️</span>` : ''}
                    ${isFavourite ? `<span aria-label="Favourite">💖</span>` : ''}
                </span>` : ''}
            </span>
            <span class="item__title">
                ${title}
            </span>
            ${review ?
            `<span class="item__description ${isSpoiler ? 'item__description--spoiler' : ''}" aria-hidden="true">
                ${truncate(review)}
            </span>` : ''}
        </span>
      </a>
    </li>
  `;
}

function itemList(data) {
  data.content = `
    ${data.content}
    
    <ol class="items">
      ${data.pagination.items.map(renderFilmListItem).join("")}
    </ol>
  `;

  return baseLayout(data, this);
}

exports.data = {
  title: "Films",
  pagination: {
    data: "collections.film",
    size: 50,
    alias: "films",
    before: function(paginationData) {
      return paginationData.sort((a, b) => {
        if (a.data.dateWatched) {
          if (new Date(a.data.dateWatched) < new Date(b.data.dateWatched)) {
            return 1;
          }

          if (new Date(a.data.dateWatched) > new Date(b.data.dateWatched)) {
            return -1;
          }
        }

        if (new Date(a.data.date) < new Date(b.data.date)) {
          return 1;
        }

         if (new Date(a.data.date) > new Date(b.data.date)) {
          return -1;
        }

        return 0;
      });
    }
  },
};

exports.render = itemList;
