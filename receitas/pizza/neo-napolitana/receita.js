const formato = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 2 })
const count = document.querySelector('#count')
const minus = document.querySelector('#minus')
const plus = document.querySelector('#plus')
const total = [...document.querySelectorAll('.total [data-g]')]
  .reduce((sum, item) => sum + Number(item.dataset.g), 0)

const farinha = document.querySelector('#flour')
const menos = document.querySelector('#less')
const mais = document.querySelector('#more')
const medidas = [250, 350, 500, 750, 1000]
let gramasFarinha = 1000

function proporcao() {
  return gramasFarinha / 1000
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

function definirFarinha(gramas) {
  farinha.value = gramas
  menos.disabled = gramas === medidas[0]
  mais.disabled = gramas === medidas.at(-1)
  if (gramas !== gramasFarinha) {
    gramasFarinha = gramas
    count.value = Math.round(6 * proporcao())
  }
  atualizarReceita()
}

farinha.addEventListener('input', () => {
  if (farinha.validity.valid) definirFarinha(farinha.valueAsNumber)
})
function confirmarFarinha() {
  const valor = farinha.valueAsNumber
  definirFarinha(Number.isFinite(valor)
    ? Math.min(Number(farinha.max), Math.max(Number(farinha.min), Math.round(valor)))
    : gramasFarinha)
}
farinha.addEventListener('blur', confirmarFarinha)
farinha.addEventListener('keydown', event => {
  if (event.key === 'Enter') farinha.blur()
})
menos.addEventListener('click', () => definirFarinha(medidas.findLast(g => g < gramasFarinha)))
mais.addEventListener('click', () => definirFarinha(medidas.find(g => g > gramasFarinha)))
count.addEventListener('input', atualizarPeso)
count.addEventListener('change', () => {
  count.value = Math.min(Number(count.max), Math.max(1, Math.round(count.valueAsNumber || 1)))
  atualizarPeso()
})
minus.addEventListener('click', () => { count.stepDown(); atualizarPeso() })
plus.addEventListener('click', () => { count.stepUp(); atualizarPeso() })
window.addEventListener('pageshow', confirmarFarinha)
