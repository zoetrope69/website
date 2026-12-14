const getShareImage = (data) => {
  if (!data.image) {
    return null;
  }

  return `${data.metadata.url}${data.image}`;
};

const renderPagination = (data) => {
  return `
    <nav class="pagination" aria-labelledby="pagination">
      <h2 class="pagination__heading hidden-visually" id="pagination">Pagination</h2>
      ${data.pagination.href.previous ? `<a class="pagination__link pagination__link--previous" href="${data.pagination.href.previous}">Newer</a>` : `<div></div>`}
      ${data.pagination.href.next ? `<a class="pagination__link pagination__link--next" href="${data.pagination.href.next}">Older</a>` : `<div></div>`}
    </nav>
  `;
}

function base(data, that = this) {
  const { metadata, page } = data;

  const shareImage = getShareImage(data);

  return `
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <title>${data.title} | ${metadata.title} - ${metadata.description}</title>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <meta name="theme-color" content="#ddd">
        <meta name="generator" content="${that.eleventy.generator}">

        <link rel="icon" href="/images/icons/notepad-16x16.png" />
        <link rel="icon" sizes="192x192" href="/images/icons/notepad-192x192.png">

        <style nonce="inlined-styles">${that.getStyles()}</style>

        <meta name="title" content="${data.title} | ${metadata.title}">
        <meta name="description" content="${
          data.description || metadata.description
        }">

        <!-- Open Graph / Facebook -->
        <meta property="og:type" content="website">
        <meta property="og:url" content="${metadata.url}${page.url}">
        <meta property="og:title" content="${data.title} | ${metadata.title}">
        <meta property="og:description" content="${
          data.description || metadata.description
        }">
        ${shareImage ? `<meta property="og:image" content="${shareImage}">` : ''}

        <!-- Twitter -->
        <meta property="twitter:card" content="summary">
        <meta property="twitter:url" content="${metadata.url}${page.url}">
        <meta property="twitter:title" content="${data.title} | ${metadata.title}">
        <meta property="twitter:description" content="${
          data.description || metadata.description
        }">
        ${shareImage ? `<meta property="twitter:image" content="${shareImage}">` : ''}

        <link rel="manifest" href="/manifest.json">
      </head>

      <body>
        <a class="skip-to-main-content-link" href="#main">
          <span aria-hidden="true">⏭️</span>
          Skip to main content
        </a>

        <div class="wrapper">
          <header class="header">
            <div class="header__titles">
              <span class="header__title">
                ${metadata.title}
              </span>
              <p class="header__subtitle">
                ${metadata.description}
              </p>
            </div>

            <nav class="header__nav">
              <ul class="header__nav__list">
                <li class="header__nav__list__item">
                  <a href="/">
                    <span aria-hidden="true">🏠</span>
                    Home
                  </a>
                </li>
                <li class="header__nav__list__item">
                  <a href="/posts/">
                    <span aria-hidden="true">📝</span>
                    Posts
                  </a>
                </li>
                <li class="header__nav__list__item">
                  <a href="/films/">
                    <span aria-hidden="true">🍿</span>
                    Films
                  </a>
                </li>
              </ul>
            </nav>
          </header>

          <div class="main" id="main">
            <main>
              <h1 class="main__title">${data.title}</h1>

              ${data.content}
            </main>

            ${data.pagination ? renderPagination(data) : ''}
          </div>

          <footer class="footer">
            Last built on ${that.getUTCDateTime()} UTC.
          </footer>
        </div>
      </body>
    </html>
  `;
}

module.exports = base;
