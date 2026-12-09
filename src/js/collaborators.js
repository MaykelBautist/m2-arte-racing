import { collaborators } from '../data/collaborators.js'

export function initCollaborators() {
  const grid = document.getElementById('collaborators-grid')
  if (!grid) return

  grid.innerHTML = collaborators
    .map((c, i) => {
      const hasLink = Boolean(c.url)

      // Con url: la tarjeta es un enlace. Sin url: queda como tarjeta normal
      const tag = hasLink ? 'a' : 'article'
      const linkAttrs = hasLink
        ? `href="${c.url}" target="_blank" rel="noopener noreferrer" aria-label="Visitar el sitio de ${c.name} (se abre en una pestaña nueva)"`
        : ''
      const linkClasses = hasLink
        ? 'group transition-all duration-300 hover:-translate-y-1 hover:border-light-primary hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2'
        : ''

      return `
      <${tag} ${linkAttrs} class="flex w-full flex-col gap-4 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-4 sm:w-80 ${linkClasses}">
        <div class="relative flex aspect-4/3 flex-col items-center justify-center gap-2 overflow-hidden rounded-md border ${c.image ? 'border-transparent' : 'border-dashed border-light-outline'} bg-light-surface-container-low p-4 text-center">
          <span class="material-symbols-outlined text-headline-md text-light-outline" aria-hidden="true">add_photo_alternate</span>
          <span class="font-mono text-label-sm text-light-on-surface-variant">IMAGEN COLABORADOR ${String(i + 1).padStart(2, '0')}</span>
          ${
            c.image
              ? `<img src="${c.image}" alt="Logo de ${c.name}" loading="lazy" onerror="this.remove()"
                   class="absolute inset-0 h-full w-full bg-light-surface-container-lowest object-contain p-6" />`
              : ''
          }
        </div>
        <div class="flex flex-col gap-1 px-1 text-center">
          <h3 class="font-title text-title-md text-light-on-surface">${c.name}</h3>
          <p class="font-body text-body-sm text-light-on-surface-variant">${c.role}</p>
          ${
            hasLink
              ? `<span class="mt-1 inline-flex items-center justify-center gap-1 font-label text-label-lg text-light-primary">
                   Visitar sitio
                   <span class="material-symbols-outlined text-title-md transition-transform group-hover:translate-x-0.5" aria-hidden="true">arrow_outward</span>
                 </span>`
              : ''
          }
        </div>
      </${tag}>`
    })
    .join('')
}