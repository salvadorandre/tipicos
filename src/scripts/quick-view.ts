type Product = {
  name: string; slug: string; price?: number; reference: boolean; includes: string[]; sizes: string[];
  image: { src: string; alt: string; credit?: { author: string; source: string; license: string; terms: string } };
};

document.addEventListener('astro:page-load', () => {
  const dialog = document.querySelector<HTMLDialogElement>('#quick-view');
  if (!dialog) return;
  let opener: HTMLElement | null = null;
  const image = dialog.querySelector<HTMLImageElement>('[data-quick-image]')!;
  const credit = dialog.querySelector<HTMLElement>('[data-quick-credit]')!;

  image.addEventListener('error', () => {
    if (image.getAttribute('src') !== '/images/textil-respaldo.svg') {
      image.src = '/images/textil-respaldo.svg';
      image.alt = 'Fotografía no disponible; motivo textil decorativo';
    }
  });
  dialog.addEventListener('click', event => {
    if (event.target === dialog || (event.target instanceof Element && event.target.closest('[data-quick-close]'))) dialog.close();
  });
  dialog.addEventListener('close', () => { if (opener?.isConnected) opener.focus(); });
  document.querySelectorAll<HTMLButtonElement>('[data-quick-view]').forEach(button => {
    button.addEventListener('click', () => {
      const p = JSON.parse(button.dataset.quickView || '{}') as Product;
      opener = button;
      dialog.querySelector<HTMLElement>('#quick-view-title')!.textContent = p.name;
      dialog.querySelector<HTMLElement>('[data-quick-reference]')!.hidden = !p.reference;
      const amount = p.price === undefined ? 'Precio por confirmar' : `Q ${new Intl.NumberFormat('es-GT', { minimumFractionDigits: 2 }).format(p.price)}`;
      dialog.querySelector<HTMLElement>('[data-quick-price]')!.textContent = p.reference ? `${amount} · importe ilustrativo` : amount;
      dialog.querySelector<HTMLElement>('[data-quick-sizes]')!.textContent = p.sizes.length ? `Tallas: ${p.sizes.join(' · ')}` : 'Consulta por tallas.';
      image.alt = p.image.alt; image.src = p.image.src;
      credit.replaceChildren();
      if (p.image.credit) {
        const source = document.createElement('a'); source.href = p.image.credit.source; source.textContent = `${p.image.credit.author} / Wikimedia Commons`; source.className = 'underline';
        const license = document.createElement('a'); license.href = p.image.credit.terms; license.textContent = p.image.credit.license; license.className = 'underline';
        credit.append('Foto: ', source, ' · ', license, ' · Encuadre adaptado');
      }
      const details = dialog.querySelector<HTMLDetailsElement>('[data-quick-pieces]')!;
      details.hidden = !p.includes.length; details.open = false;
      const list = details.querySelector('ul')!; list.replaceChildren(...p.includes.map(piece => { const li = document.createElement('li'); li.textContent = piece; return li; }));
      const message = p.reference ? `Hola, vi «${p.name}» como referencia. ¿Qué prendas similares ofrece Típicos Victoria's?` : `Hola, quisiera consultar la disponibilidad de «${p.name}».`;
      dialog.querySelector<HTMLAnchorElement>('[data-quick-whatsapp]')!.href = `https://wa.me/${dialog.dataset.whatsapp}?text=${encodeURIComponent(message)}`;
      dialog.querySelector<HTMLAnchorElement>('[data-quick-detail]')!.href = `/catalogo/${p.slug}`;
      if (!dialog.open) dialog.showModal();
      dialog.querySelector<HTMLButtonElement>('[data-quick-close]')!.focus();
    });
  });
  document.addEventListener('astro:before-swap', () => { if (dialog.open) dialog.close(); }, { once: true });
});
