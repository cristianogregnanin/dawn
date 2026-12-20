if (!window.guidedActivitySelectionBound) {
  window.guidedActivitySelectionBound = true;

  document.addEventListener('change', ({ target }) => {
    const editionSelect = document.querySelector('#my-next_dates[name="contact[edition]"]');
    if (!editionSelect) return;

    if (target.matches('[data-guided-edition-choice]')) {
      const option = Array.from(editionSelect.options).find(({ value }) => value.startsWith(`${target.value} — `));
      if (option) editionSelect.value = option.value;
    } else if (target === editionSelect) {
      document.querySelectorAll('[data-guided-edition-choice]').forEach((choice) => {
        choice.checked = editionSelect.value.startsWith(`${choice.value} — `);
      });
    }
  });
}
