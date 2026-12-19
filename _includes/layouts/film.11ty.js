const { format: dateFormat } = require("date-fns");
const baseLayout = require("./base.11ty");
const { ratingToStar, getFilmImage } = require('../../functions/helpers.js');

function film(data) {
  data.content = `
    <article class="article">
      <div class="article__info">
        ${data.rating ? `
          <p class="article__rating" aria-label="${data.rating}/5 stars">
            ${ratingToStar(data.rating)}
          </p>  
        ` : ''}
        ${data.isFavourite ? `
          <p class="article__favourite">
            <span aria-hidden="true">💖</span> Favourite
          </p>
          ` : ''}
        ${data.isRewatch ? `
          <p class="article__rewatch">
            <span aria-hidden="true">♻️</span> Rewatch
          </p>
          ` : ''}
      </div>
      
      ${data.dateWatched ?
        `<time class="article__date" datetime="${data.dateWatched}">
          ${dateFormat(new Date(data.dateWatched), "do LLLL yyyy")}
        </time>` : ''}
      <div class="article__content">
        ${data.isSpoiler ? `
        <div class="spoiler">
          <details class="spoiler__details">
            <summary class="spoiler__details__button">👀 Toggle spoiler</summary>
            <span class="spoiler__details__content">${data.content}</span>
          </details>
          <div class="spoiler__blurred" aria-hidden="true">${data.content}</div>
        </div>
        ` : data.content}
        ${getFilmImage({ data, isLarge: true, widths: 300 })}
      </div>
      <div class="article__author">
        <h2>About z</h2>

        <p>I'm z and I like making stuff <span aria-hidden="true">🤹‍♂️🔌🎨</span>.</p>
        
        <p>I'm passionate about removing barriers for people. I'm trying to do this through things like education, accessibility, diversity and inclusion <span aria-hidden="true">🚧🚫</span>.</p>
      </div>
    </article>
  `;

  return baseLayout(data, this);
}

module.exports = film;
