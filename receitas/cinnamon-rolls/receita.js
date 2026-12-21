const meia = document.querySelector('input[value="meia"]')
const campos = document.querySelectorAll('[data-half]')
for (const campo of campos) campo.dataset.full = campo.textContent

function atualizarPorcao() {
  for (const campo of campos) {
    campo.textContent = meia.checked ? campo.dataset.half : campo.dataset.full
  }
}

document.querySelector('fieldset').addEventListener('change', atualizarPorcao)
window.addEventListener('pageshow', atualizarPorcao)
