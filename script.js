const caixaInput = document.getElementById("inputTemperatura")
const celToFah = document.getElementById("celToFah")
const fahToCel = document.getElementById("fahToCel")
const button = document.getElementById("button")
const resultado = document.getElementById("resultado")

button.addEventListener("click", exibir)

function verificarMC() {
    if (celToFah.checked) {
        return "ctf"
    }
    else if (fahToCel.checked) {
        return "ftc"
    }
    else { // Se não checar nada
        window.alert("Selecione o método de conversão!")
    }
}

function converter() {
    if (verificarMC() == "ctf") {
        let tc = caixaInput.value
        let tf = ((9 * (tc)) + 160) / 5
        return tf
    }
    else if (verificarMC() == "ftc") {
        let tf = caixaInput.value
        let tc = (5 * (tf - 32)) / 9
        return tc
    }

}
function exibir() {
    resultado.textContent = converter().toFixed(0)
}
