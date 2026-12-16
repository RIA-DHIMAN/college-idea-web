(function () {
  const batchSize = 8;
  const hiddenClass = 'ub-load-more-hidden';

  function setupGrid(grid) {
    if (grid.dataset.loadMoreReady === 'true') return;
    grid.dataset.loadMoreReady = 'true';
    let visibleCount = batchSize;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'ub-load-more-button';
    button.textContent = 'Load more';
    button.setAttribute('aria-controls', grid.id);
    button.hidden = true;
    grid.insertAdjacentElement('afterend', button);

    function update(reset = false) {
      const cards = Array.from(grid.children).filter((card) => card.nodeType === 1);
      if (reset) visibleCount = batchSize;
      cards.forEach((card, index) => card.classList.toggle(hiddenClass, index >= visibleCount));
      const remaining = Math.max(0, cards.length - visibleCount);
      button.hidden = remaining === 0;
      button.textContent = remaining ? `Load more (${remaining})` : 'Load more';
    }

    button.addEventListener('click', () => {
      visibleCount += batchSize;
      update();
    });

    const observer = new MutationObserver(() => update(true));
    observer.observe(grid, { childList: true });
    update(true);
  }

  function init() {
    document.querySelectorAll('[data-load-more-grid]').forEach(setupGrid);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();