const { format: dateFormat } = require("date-fns");
const baseLayout = require("./base.11ty");

function truncate(input) {
   if (input.length > 160) {
      return input.substring(0, 160) + '…';
   }
   return input;
};

const ratingToTextMap = {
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

const getImage = (image) => {
  return `
    <img
      src="${image}"
      alt=""
      loading="lazy"
    />
  `;
};

const renderFilmListItem = (item) => {
  const { image, page, rating, title, dateWatched, isSpoiler, isFavourite, isRewatch } = item.data;
  const review = item.rawInput;

  return `
    <li class="item item--film">
      <a href="${page.url}">
        ${image ? `         
          <span class="item__media">
            ${getImage(image)}
          </span>` : ''}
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
                      ${ratingToTextMap[rating]}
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
