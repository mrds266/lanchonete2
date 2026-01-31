let contador = 1

document.querySelector("#bola1").checked = true

setInterval (function(){
    proxima();
},5000)

function proxima(){
    contador = contador + 1
    if(contador > 2){
        contador = 1

    }
    document.querySelector("#bola"+contador).checked = true
}


//----------------------------------------------------------------------------------------------------------



let sanduiches = document.querySelector("#sanduiches")

let valor  = 0
valor = parseInt (valor)

sanduiches.addEventListener("change",comer)

function comer(){

    let escolhar = sanduiches.value


    if(escolhar == "Sanduiche1"){
        valor = 0
        valor = valor+ 25
    }

    if(escolhar == "Sanduiche2"){
        valor = 0
        valor = valor+ 30
    }


    if(escolhar == "Sanduiche3"){
        valor = 0
        valor = valor+ 40
    }

    if(escolhar == "Sanduiche4"){
        valor = 0
        valor = valor+ 45
    }

    if(escolhar == "Sanduiche5"){
        valor = 0
        valor = valor+ 50
    }

    if(escolhar == "Sanduiche6"){
        valor = 0
        valor = valor+ 55
    }

    document.querySelector("#resposta").innerHTML = `O valor do sanduiche ê ${valor}`

}