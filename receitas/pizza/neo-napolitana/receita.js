const format = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 2 })
function atualizar() {
  const divisor = Number(document.querySelector('input:checked').value)
  for (const item of document.querySelectorAll('[data-g]')) {
    const gramas = Number(item.dataset.g) / divisor
    item.textContent = gramas === 1000 ? '1 kg' : format.format(gramas) + ' g'
  }
  const bolas = Math.ceil(8 / divisor)
  const peso = Math.round(1662 / divisor / bolas)
  document.getElementById('yield').textContent = divisor === 3
    ? '2⅔ pizzas padrão ou 3 de ≈ 185 g'
    : `${bolas} pizzas de ≈ ${peso} g`
  document.getElementById('divide').textContent =
    `Divida a massa em ${bolas} partes iguais de aproximadamente ${peso} g cada e faça as bolas.`
}
document.querySelector('fieldset').addEventListener('change', atualizar)
window.addEventListener('pageshow', atualizar)
