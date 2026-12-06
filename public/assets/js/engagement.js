document.addEventListener("DOMContentLoaded", () => {
  const finder = document.querySelector('[data-plan-finder]');
  if (finder) {
    const plans = JSON.parse(finder.querySelector('[data-finder-plans]').textContent);
    const volume = finder.querySelector('[data-finder-volume]');
    const support = finder.querySelector('[data-finder-support]');
    const status = finder.querySelector('[data-finder-recommendation]');
    const link = finder.querySelector('[data-finder-link]');
    const update = () => {
      const knownVolume = volume.value !== '' && volume.value !== 'unknown';
      if (!volume.value) {
        status.textContent = 'Select a transaction range to start.';
        link.hidden = true;
        return;
      }
      const plan = knownVolume ? plans[Math.max(Number(volume.value), support.selectedIndex)] : undefined;
      const query = new URLSearchParams({ audience: 'businesses', support: support.value, volume: volume.selectedOptions[0].dataset.volumeLabel });
      if (plan) query.set('plan', plan.slug);
      status.textContent = plan
        ? `${plan.name}, from USD ${plan.price}/month. We’ll confirm the scope in your quote.`
        : 'Request a tailored quote so we can assess your workload.';
      link.textContent = plan ? 'Request this plan' : 'Request a tailored quote';
      link.href = '/request-a-quote?' + query;
      link.hidden = false;
    };
    volume.addEventListener('change', update);
    support.addEventListener('change', update);
    finder.hidden = false;
    update();
  }

  const summary = document.querySelector('[data-quote-summary]');
  const form = document.querySelector('form[data-enquiry]');
  if (!summary || !form) return;
  const volume = form.elements.namedItem('estimated_workload');
  const plan = form.elements.namedItem('plan');
  const service = form.elements.namedItem('service');
  const support = form.elements.namedItem('support');
  const selectedFields = [plan, service, volume, support];
  const query = new URLSearchParams(location.search);
  for (const [select, key] of [[volume, 'volume'], [support, 'support']]) {
    const value = query.get(key);
    if (Array.from(select.options).some(option => option.value === value)) select.value = value;
  }
  const updateSummary = () => {
    const selected = selectedFields.filter(select => select.value).map(select => select.selectedOptions[0].textContent);
    summary.textContent = selected.length ? 'Selected for your quote · ' + selected.join(' · ') : '';
    summary.hidden = !selected.length;
  };
  selectedFields.forEach(select => select.addEventListener('change', updateSummary));
  form.addEventListener('reset', () => requestAnimationFrame(updateSummary));
  updateSummary();
});
