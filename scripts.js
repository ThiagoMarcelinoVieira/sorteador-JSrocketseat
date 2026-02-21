"use strict"

// Capturando os elementos HTML
const form = document.querySelector("form")
const amount = document.getElementById("amount")
const min = document.getElementById("min")
const max = document.getElementById("max")
const setup = document.getElementById("setup-view")
const result = document.getElementById("result-view")

form.addEventListener ("submit", event => {
  event.preventDefault()
  console.log("Vai corinthians")
})