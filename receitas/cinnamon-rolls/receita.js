const meia = document.querySelector('input[value="meia"]')
const campos = document.querySelectorAll('[data-half]')
for (const campo of campos) campo.dataset.full = campo.textContent

function atualizarPorcao() {
  for (const campo of campos) {
    campo.textContent = meia.checked ? campo.dataset.half : campo.dataset.full
  }
}

function atualizarCobertura() {
  const opcao = document.querySelector('input[name="cobertura"]:checked').value
  const sem = opcao === 'sem'
  const queijo = opcao === 'mascarpone' ? 'Mascarpone' : 'Cream cheese'
  document.querySelector('#servir').hidden = !sem
  document.querySelector('#ingredientes-cobertura').hidden = sem
  document.querySelector('#preparo-cobertura').hidden = sem
  document.querySelector('#queijo').textContent = queijo
  document.querySelector('#tipo-queijo').textContent = queijo.toLowerCase()
  document.querySelector('#misturar-cream').hidden = opcao !== 'cream'
  document.querySelector('#misturar-mascarpone').hidden = opcao !== 'mascarpone'
}

function atualizarReceita() {
  atualizarPorcao()
  atualizarCobertura()
}

document.querySelector('aside').addEventListener('change', atualizarReceita)
window.addEventListener('pageshow', atualizarReceita)
