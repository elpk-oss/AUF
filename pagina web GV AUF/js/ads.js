document.addEventListener('DOMContentLoaded', async function () {
  const adsContainer = document.getElementById('ads-list');
  if (!adsContainer) return;

  try {
    const response = await fetch('data/anuncios.json');
    if (!response.ok) {
      throw new Error('No se pudo cargar el archivo de anuncios.');
    }

    const ads = await response.json();
    if (!Array.isArray(ads) || ads.length === 0) {
      adsContainer.innerHTML = '<p>No hay anuncios disponibles por el momento.</p>';
      return;
    }

    adsContainer.innerHTML = ads.map(ad => `
      <article class="ad-card">
        <h3>${ad.title}</h3>
        <p>${ad.description}</p>
        ${ad.link ? `<a class="button secondary" href="${ad.link}">Ver más</a>` : ''}
      </article>
    `).join('');
  } catch (error) {
    adsContainer.innerHTML = `<p class="error">${error.message}</p>`;
  }
});
