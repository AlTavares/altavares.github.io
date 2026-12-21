const formato = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 2 })
const count = document.querySelector('#count')
const minus = document.querySelector('#minus')
const plus = document.querySelector('#plus')
const secosEAzeite = [...document.querySelectorAll('.total [data-g]:not(#water)')]
  .reduce((sum, item) => sum + Number(item.dataset.g), 0)
const aguaPoolish = Number(document.querySelector('#poolish-water').dataset.g)
let gramasFarinha = 1000
let hidratacao = 60

function proporcao() {
  return gramasFarinha / 1000
}

function atualizarPeso() {
  const massa = (secosEAzeite + hidratacao * 10) * proporcao()
  // Limita o número de porções para que cada uma tenha pelo menos 1 g.
  count.max = Math.floor(massa)
  if (count.validity.rangeOverflow) count.value = count.max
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
  // Pesos de referência para 1 kg de farinha. O poolish mantém partes iguais de água e farinha.
  const agua = hidratacao * 10
  document.querySelector('#water').dataset.g = agua
  document.querySelector('#remaining-water').dataset.g = agua - aguaPoolish
  document.querySelector('#hydration-summary').textContent = hidratacao + '% de hidratação'
  for (const item of document.querySelectorAll('[data-g]')) {
    const gramas = Number(item.dataset.g) * escala
    item.textContent = gramas === 1000 ? '1 kg'
      : formato.format(gramas) + ' g'
  }
  atualizarPeso()
}

function configurarSeletor(id, opcoes, aplicar) {
  const campo = document.getElementById(id)
  const menos = campo.previousElementSibling
  const mais = campo.nextElementSibling
  let valor = Number(campo.defaultValue)

  function definir(novo) {
    valor = novo
    campo.value = valor
    menos.disabled = valor === opcoes[0]
    mais.disabled = valor === opcoes.at(-1)
    aplicar(valor)
    atualizarReceita()
  }

  function confirmar() {
    const n = campo.valueAsNumber
    definir(Number.isFinite(n)
      ? Math.min(Number(campo.max), Math.max(Number(campo.min), Math.round(n)))
      : valor)
  }

  campo.addEventListener('input', () => {
    if (campo.validity.valid) definir(campo.valueAsNumber)
  })
  campo.addEventListener('blur', confirmar)
  campo.addEventListener('keydown', event => {
    if (event.key === 'Enter') campo.blur()
  })
  menos.addEventListener('click', () => definir(opcoes.findLast(g => g < valor) ?? opcoes[0]))
  mais.addEventListener('click', () => definir(opcoes.find(g => g > valor) ?? opcoes.at(-1)))
  window.addEventListener('pageshow', confirmar)
}

configurarSeletor('flour', [250, 350, 500, 750, 1000], gramas => {
  if (gramas !== gramasFarinha) {
    gramasFarinha = gramas
    count.value = Math.round(6 * proporcao())
  }
})
configurarSeletor('hydration', [50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100], valor => {
  hidratacao = valor
})

count.addEventListener('input', atualizarPeso)
count.addEventListener('change', () => {
  count.value = Math.min(Number(count.max), Math.max(1, Math.round(count.valueAsNumber || 1)))
  atualizarPeso()
})
minus.addEventListener('click', () => { count.stepDown(); atualizarPeso() })
plus.addEventListener('click', () => { count.stepUp(); atualizarPeso() })
