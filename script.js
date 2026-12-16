const app = document.querySelector('#app');
const menuButton = document.querySelector('.menu-button');
const navigation = document.querySelector('.main-navigation');

const pages = {
  home: `
    <section class="hero">
      <div class="hero-copy">
        <p class="eyebrow">A children's book</p>
        <h1>Luna</h1>
        <p class="tagline">[SHORT BOOK DESCRIPTION]</p>
        <a class="button" href="#/about">Discover the book</a>
      </div>

      <div class="book-cover" role="img" aria-label="Placeholder for the Luna book cover">
        <div class="cover-inner">
          <span class="cover-kicker">Children's book</span>
          <strong>Luna</strong>
          <span class="cover-art" aria-hidden="true">[ILLUSTRA&hyphen;TION]</span>
          <span class="cover-author">by [AUTHOR NAME]</span>
        </div>
      </div>
    </section>

    <section class="preview" aria-labelledby="preview-heading">
      <p class="eyebrow">Inside the story</p>
      <h2 id="preview-heading">[ONE-SENTENCE HOOK]</h2>
      <p>[Brief preview or summary of the story.]</p>
      <a class="text-link" href="#/about">Learn more <span aria-hidden="true">&rarr;</span></a>
    </section>
  `,

  about: `
    <section class="about-hero">
      <p class="eyebrow">About the book</p>
      <h1>Luna</h1>
      <p class="about-lead">[A detailed introduction to the book.]</p>
    </section>

    <section class="about-grid">
      <div class="cover-small" role="img" aria-label="Placeholder for the Luna book cover">
        <span>Luna</span>
      </div>

      <div class="book-details">
        <h2>About the story</h2>
        <p>[Describe the story, its themes, and who it is for.]</p>

        <dl>
          <div>
            <dt>Genre</dt>
            <dd>Children's book</dd>
          </div>
          <div>
            <dt>Author</dt>
            <dd>[AUTHOR NAME]</dd>
          </div>
          <div>
            <dt>Illustrator</dt>
            <dd>[ILLUSTRA&hyphen;TOR NAME]</dd>
          </div>
          <div>
            <dt>Age range</dt>
            <dd>[AGE RANGE]</dd>
          </div>
        </dl>

        <a class="button" href="#/">Back to home</a>
      </div>
    </section>
  `,
};

function getRoute() {
  const route = window.location.hash.replace(/^#/, '') || '/';
  return route === '/about' ? 'about' : 'home';
}

function render() {
  const page = getRoute();
  app.innerHTML = pages[page];
  document.title = page === 'about' ? 'About Luna' : 'Luna';

  document.querySelectorAll('[data-nav]').forEach((link) => {
    const active = link.dataset.nav === page;
    link.classList.toggle('active', active);

    if (active) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  });

  navigation.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  window.scrollTo({ top: 0, behavior: 'auto' });
}

menuButton.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});

window.addEventListener('hashchange', render);
document.querySelector('#year').textContent = new Date().getFullYear();
render();
