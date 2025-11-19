document.addEventListener('DOMContentLoaded', () => {

    let nome = document.getElementById("nome")
    let altura = document.getElementById("altura")
    let peso = document.getElementById("peso")
    let calculo = document.getElementById("calculo")
    let resultado = document.getElementById("resultado")

    console.log(calculo)

    calculo.addEventListener('click', () => {
        let imc = Number(peso.value / (altura.value * altura.value)).toFixed(2)
        console.log(imc)
        if(imc < 18.5) {
            resultado.innerText = nome.value + " Você está Abaixo do peso"
        } else if (imc > 18.5 && imc < 24.9  ) {
            resultado.innerText = "Peso normal"
        }else if (imc > 25.0 && imc < 29.9   ) {
            resultado.innerText = "Sobrepeso"    
        }else if (imc > 30.0 && imc < 34.9   ) {
            resultado.innerText = "Obesidade Grau I"
        }else if (imc > 35.0 && imc < 39.9   ) {
            resultado.innerText = "Obesidade Grau II"
        }else {
            resultado.innerText = "Obesidade Grau III(grave)"
        }
        resultado.classList.remove('none')
        
        // resultado.innerText = nome
    })


})

