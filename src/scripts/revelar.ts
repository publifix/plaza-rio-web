/**
 * Fade + 16 px al entrar en viewport, 400 ms, una sola vez (SITIO.md, Movimiento).
 * Sin movimiento con prefers-reduced-motion. Lo que ya está visible al cargar no se anima.
 */
const reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const elementos = Array.from(document.querySelectorAll<HTMLElement>('[data-revelar]'));

if (reducido || !('IntersectionObserver' in window)) {
  elementos.forEach((el) => el.classList.add('revelado'));
} else {
  const alto = window.innerHeight;
  const observador = new IntersectionObserver(
    (entradas) => {
      for (const entrada of entradas) {
        if (entrada.isIntersecting) {
          entrada.target.classList.add('revelado');
          observador.unobserve(entrada.target);
        }
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );

  for (const el of elementos) {
    if (el.getBoundingClientRect().top < alto) {
      el.classList.add('revelado');
    } else {
      observador.observe(el);
    }
  }
}
