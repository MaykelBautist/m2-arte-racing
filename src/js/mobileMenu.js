export function initMobileMenu() {
  const btn = document.getElementById('menu-btn')
  const menu = document.getElementById('mobile-menu')
  if (!btn || !menu) return

  const icon = btn.querySelector('.material-symbols-outlined')

  const setOpen = (open) => {
    menu.classList.toggle('hidden', !open)
    btn.setAttribute('aria-expanded', String(open))
    btn.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú')
    icon.textContent = open ? 'close' : 'menu'
  }

  btn.addEventListener('click', () => setOpen(menu.classList.contains('hidden')))

  // Al tocar un enlace, el menú se cierra
  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false))
  })
}