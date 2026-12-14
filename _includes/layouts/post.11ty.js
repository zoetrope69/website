const { format: dateFormat } = require("date-fns");
const baseLayout = require("./base.11ty");

function post(data) {
  data.content = `
    <article class="article">
      <time class="article__date" datetime="${data.date}">
        ${dateFormat(new Date(data.date), "do LLLL yyyy")}
      </time>
      <div class="article__content">
        ${data.content}
      </div>
      <div class="article__author">
        <h2>About Zoe</h2>

        <p>I'm Zoe and I like making stuff <span aria-hidden="true">🤹‍♂️🔌🎨</span>.</p>
        
        <p>I'm passionate about removing barriers for people. I'm trying to do this through things like education, accessibility, diversity and inclusion <span aria-hidden="true">🚧🚫</span>.</p>
      </div>
    </article>
  `;

  return baseLayout(data, this);
}

module.exports = post;
