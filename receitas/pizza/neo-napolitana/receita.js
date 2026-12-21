const formato = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 2 })
const count = document.querySelector('#count')
const minus = document.querySelector('#minus')
const plus = document.querySelector('#plus')
const total = [...document.querySelectorAll('.total [data-g]')]
  .reduce((sum, item) => sum + Number(item.dataset.g), 0)

function proporcao() {
  return Number(document.querySelector('input[name="farinha"]:checked').value) / 1000
}

function atualizarPeso() {
  const massa = total * proporcao()
  // Limita o número de porções para que cada uma tenha pelo menos 1 g.
  count.max = Math.floor(massa)
  if (!count.validity.valid) return
  const pizzas = count.valueAsNumber
  const peso = formato.format(massa / pizzas)
  minus.disabled = pizzas === 1
  plus.disabled = pizzas === Number(count.max)
  document.querySelector('#weight').textContent = `${peso} g por massa`
  document.querySelector('#yield').textContent =
    `${pizzas} ${pizzas === 1 ? 'pizza' : 'pizzas'} de ${peso} g`
  document.querySelector('#divide').textContent = pizzas === 1
    ? `Forme uma única bola de aproximadamente ${peso} g.`
    : `Divida a massa em ${pizzas} partes iguais de aproximadamente ${peso} g cada e faça as bolas.`
}

function atualizarReceita() {
  const escala = proporcao()
  for (const item of document.querySelectorAll('[data-g]')) {
    const gramas = Number(item.dataset.g) * escala
    item.textContent = gramas === 1000 ? '1 kg'
      : formato.format(gramas) + ' g'
  }
  atualizarPeso()
}

document.querySelector('fieldset').addEventListener('change', () => {
  count.value = Math.round(6 * proporcao())
  atualizarReceita()
})
count.addEventListener('input', atualizarPeso)
count.addEventListener('change', () => {
  count.value = Math.min(Number(count.max), Math.max(1, Math.round(count.valueAsNumber || 1)))
  atualizarPeso()
})
minus.addEventListener('click', () => { count.stepDown(); atualizarPeso() })
plus.addEventListener('click', () => { count.stepUp(); atualizarPeso() })
window.addEventListener('pageshow', atualizarReceita)
