/* Calcul du coût réel d'un don.
   Les taux (66 %, 75 %, 60 %) viennent du texte « Modalité du don » du site. */
{
  const eur = n => new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', minimumFractionDigits: n % 1 ? 2 : 0 }).format(n);
  const f = document.querySelector('[data-don]');
  const m = document.getElementById('montant');
  const calc = () => {
    const v = Math.max(0, Math.min(1e6, parseFloat(m.value) || 0));
    const t = +f.querySelector('[name=impot]:checked').value;
    const net = Math.round(v * (100 - t)) / 100;
    f.querySelectorAll('[data-net]').forEach(e => e.textContent = eur(net));
    f.querySelectorAll('[data-red]').forEach(e => e.textContent = eur(Math.round((v - net) * 100) / 100));
    f.style.setProperty('--t', t);
    f.querySelectorAll('[data-v]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.v === v));
  };
  f.addEventListener('input', calc);
  f.addEventListener('submit', e => e.preventDefault());
  f.querySelectorAll('[data-v]').forEach(b => b.addEventListener('click', () => { m.value = b.dataset.v; calc(); }));
  calc();
}
