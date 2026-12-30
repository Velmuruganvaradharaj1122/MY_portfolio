(() => {
  const filters = document.querySelector(".filters");
  const query = filters.querySelector("input");
  const topic = filters.querySelector("select");
  const count = document.querySelector(".article-count");
  const empty = document.querySelector(".empty-state");
  const collections = [...document.querySelectorAll(".collection")].map(section => ({
    section,
    cards: [...section.querySelectorAll(".article-card")].map(card => ({
      card,
      text: card.textContent.toLowerCase(),
    })),
  }));

  function filter() {
    const terms = query.value.toLowerCase().trim().split(/\s+/);
    let total = 0;
    for (const { section, cards } of collections) {
      let visible = 0;
      for (const { card, text } of cards) {
        const match = (!topic.value || card.dataset.topic === topic.value)
          && terms.every(term => text.includes(term));
        card.hidden = !match;
        visible += Number(match);
      }
      section.hidden = visible === 0;
      total += visible;
    }
    count.textContent = total + (total === 1 ? " article" : " articles");
    empty.hidden = total !== 0;
  }

  query.addEventListener("input", filter);
  topic.addEventListener("change", filter);
  filters.hidden = false;
})();
