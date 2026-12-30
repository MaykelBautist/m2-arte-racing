const GAME_URL = 'https://rally.m2arteracing.com';

const DPAD_SVG = `
  <svg viewBox="0 0 100 100" class="h-7 w-7 fill-current" aria-hidden="true">
    <path d="M40 12a8 8 0 0 1 8-8h4a8 8 0 0 1 8 8v19.5c0 2.1-.8 4.2-2.3 5.7l-4.9 4.9a4 4 0 0 1-5.6 0l-4.9-4.9A8 8 0 0 1 40 31.5V12Z" />
    <path d="M40 88a8 8 0 0 0 8 8h4a8 8 0 0 0 8-8V68.5c0-2.1-.8-4.2-2.3-5.7l-4.9-4.9a4 4 0 0 0-5.6 0l-4.9 4.9a8 8 0 0 0-2.3 5.7V88Z" />
    <path d="M12 40a8 8 0 0 0-8 8v4a8 8 0 0 0 8 8h19.5c2.1 0 4.2-.8 5.7-2.3l4.9-4.9a4 4 0 0 0 0-5.6l-4.9-4.9A8 8 0 0 0 31.5 40H12Z" />
    <path d="M88 40a8 8 0 0 1 8 8v4a8 8 0 0 1-8 8H68.5c-2.1 0-4.2-.8-5.7-2.3l-4.9-4.9a4 4 0 0 1 0-5.6l4.9-4.9a8 8 0 0 1 5.7-2.3H88Z" />
  </svg>
`;

export function initRallyButton() {
  if (document.getElementById('m2-rally-fab')) return;

  const btn = document.createElement('button');
  btn.id = 'm2-rally-fab';
  btn.type = 'button';
  btn.setAttribute('aria-label', 'Jugar al reto de rally de M2 Arte Racing');
  btn.style.cssText = [
    'background-color:#93000B',
    'color:#F8F7F4',
    'border:2px solid #775A00',
  ].join(';');
  btn.className =
    'fixed right-5 bottom-24 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full shadow-lg transition-transform duration-200 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00497F] focus-visible:ring-offset-2 sm:right-8 sm:bottom-28';
  btn.innerHTML = DPAD_SVG;

  let modal = null;

  const closeModal = () => {
    if (!modal) return;
    modal.remove();
    modal = null;
    document.removeEventListener('keydown', onKeyDown);
  };

  const onKeyDown = (e) => {
    if (e.key === 'Escape') closeModal();
  };

  btn.addEventListener('click', () => {
    if (modal) return;

    modal = document.createElement('div');
    modal.className = 'fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-2 sm:p-4';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', 'Rally Time-Trial');

    modal.innerHTML = `
      <div
        data-rally-dialog
        data-expanded="false"
        style="background-color:#121214;border:2px solid #93000B;width:min(100%,1120px);height:min(88dvh,820px);"
        class="relative flex flex-col overflow-hidden rounded-2xl shadow-2xl transition-all duration-200"
      >
        <div
          style="background-color:#93000B;border-bottom:1px solid #775A00;color:#F8F7F4;"
          class="flex shrink-0 items-center justify-between px-4 py-2.5 text-xs"
        >
          <span class="font-bold tracking-wider">M2 ARTE RACING · RALLY</span>
          <div class="flex items-center gap-2">
            <button
              type="button"
              data-expand-rally
              style="background-color:#00497F;color:#F8F7F4;border:1px solid #775A00;"
              class="rounded-md px-3 py-1 text-[11px] font-semibold hover:opacity-90"
            >Expandir</button>
            <button
              type="button"
              data-close-rally
              aria-label="Cerrar juego"
              style="background-color:#775A00;color:#F8F7F4;"
              class="inline-flex h-8 w-8 items-center justify-center rounded-full text-base font-bold hover:opacity-90"
            >×</button>
          </div>
        </div>
        <iframe
          src="${GAME_URL}"
          title="M2 Arte Racing Rally"
          class="h-full w-full flex-1 border-0"
          allow="autoplay; fullscreen"
        ></iframe>
      </div>
    `;

    const dialog = modal.querySelector('[data-rally-dialog]');
    const expandBtn = modal.querySelector('[data-expand-rally]');

    expandBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const expanded = dialog.dataset.expanded === 'true';
      const nextExpanded = !expanded;
      dialog.dataset.expanded = String(nextExpanded);

      if (nextExpanded) {
        modal.classList.remove('p-2', 'sm:p-4');
        modal.classList.add('p-0');
        dialog.style.width = '100vw';
        dialog.style.height = '100dvh';
        dialog.style.borderRadius = '0px';
        expandBtn.textContent = 'Compactar';
      } else {
        modal.classList.remove('p-0');
        modal.classList.add('p-2', 'sm:p-4');
        dialog.style.width = 'min(100%,1120px)';
        dialog.style.height = 'min(88dvh,820px)';
        dialog.style.borderRadius = '1rem';
        expandBtn.textContent = 'Expandir';
      }
    });

    modal.addEventListener('click', (e) => {
      if (e.target === modal || e.target.closest('[data-close-rally]')) {
        closeModal();
      }
    });

    document.addEventListener('keydown', onKeyDown);
    document.body.appendChild(modal);
  });

  document.body.appendChild(btn);
}