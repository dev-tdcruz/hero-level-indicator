let nick = "Dart.Tc"
let exp = 8930
let level = ""

if (exp <= 1000) {
    level = 'Ferro'
} else if (exp <= 2000) {
    level = 'Bronze'
} else if (exp <= 5000) {
    level = 'Prata'
} else if (exp <= 7000) {
    level = 'Ouro'
} else if (exp <= 8000) {
    level = "Platina"
} else if (exp <= 9000) {
    level = 'Ascendente'
} else if (exp <= 10000) {
    level = 'Imortal'
} else if (exp > 10000) {
    level = 'Radiante'
}

const message = "O Herói de nome " + nick + " está no nível de " + level // Try edit me

// Mostrar a saída no console
console.log(message)

// Atualizar h1 no HTML. Para fim de avaliação apenas do código js, essa linha está comentada. Para ver funcionanado na página, basta descomentar.
// document.querySelector('#header').innerHTML = message
