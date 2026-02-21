"use strict"

// Capturando os elementos HTML
const form = document.querySelector("form")
const amount = document.getElementById("amount")
const min = document.getElementById("min")
const max = document.getElementById("max")
const noRepeat = document.getElementById("no-repeat")

const setupView = document.getElementById("setup-view")
const resultView = document.getElementById("result-view")
const numbersGrid = document.getElementById("numbers-grid")
const btnRestart = document.getElementById("btn-restart")

// Função para gerar um número aleatório entre min e max (inclusos)
function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

form.addEventListener("submit", (event) => {
  event.preventDefault()

  // Convertendo valores para números
  const amountVal = Number(amount.value)
  const minVal = Number(min.value)
  const maxVal = Number(max.value)

  // Validação básica
  if (minVal >= maxVal) {
    alert("O valor inicial deve ser menor que o valor final!")
    return
  }

  const results = []

  if (noRepeat.checked) {
    // Lógica para NÃO repetir números
    const rangeSize = maxVal - minVal + 1
    if (amountVal > rangeSize) {
      alert("A quantidade de números é maior que o intervalo disponível sem repetições!")
      return
    }

    const uniqueNumbers = new Set()
    while (uniqueNumbers.size < amountVal) {
      uniqueNumbers.add(getRandomInt(minVal, maxVal))
    }
    results.push(...uniqueNumbers)
  } else {
    // Lógica permitindo repetição
    for (let i = 0; i < amountVal; i++) {
      results.push(getRandomInt(minVal, maxVal))
    }
  }

  // Limpar resultados anteriores e renderizar novos
  numbersGrid.innerHTML = ""
  results.forEach(num => {
    const block = document.createElement("div")
    block.classList.add("number-block")
    block.textContent = num
    numbersGrid.appendChild(block)
  })

  // Trocar de tela
  setupView.classList.add("hidden")
  resultView.classList.remove("hidden")
})

// Botão para voltar e sortear novamente
btnRestart.addEventListener("click", () => {
  resultView.classList.add("hidden")
  setupView.classList.remove("hidden")
})