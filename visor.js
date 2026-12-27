// Visor de láminas compartido por los catálogos. Se abre con visor.abrir(lista, i); cada ítem: {src, texto, pedir?}
{
  const d = document.createElement('dialog');
  d.className = 'visor';
  d.setAttribute('aria-label', 'Lámina ampliada');
  d.innerHTML = '<p></p><img alt=""><div><button type="button" aria-label="Anterior">‹</button><button type="button" aria-label="Siguiente">›</button><a target="_blank" rel="noopener">Quiero este</a><button type="button">Cerrar</button></div>';
  document.body.append(d);
  const [ant, sig, cerrar] = d.querySelectorAll('button'), img = d.querySelector('img'), a = d.querySelector('a');
  let lista = [], i = 0;
  const ver = n => {
    i = (n + lista.length) % lista.length;
    const l = lista[i];
    img.src = l.src; img.alt = l.texto; d.querySelector('p').textContent = l.texto;
    a.hidden = !l.pedir; if (l.pedir) a.href = l.pedir;
  };
  ant.onclick = () => ver(i - 1);
  sig.onclick = () => ver(i + 1);
  cerrar.onclick = () => d.close();
  d.addEventListener('click', e => { if (e.target === d) d.close(); });
  d.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') ver(i - 1); if (e.key === 'ArrowRight') ver(i + 1); });
  window.visor = { abrir(l, n) { lista = l; ver(n); d.showModal(); } };
}
