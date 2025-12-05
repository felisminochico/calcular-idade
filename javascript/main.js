const nomeUsuario = window.document.getElementById("nome");
const selectDiaNasc = window.document.getElementById("dia-nasc");
const selectMesNasc = window.document.getElementById("mes-nasc");
const selectAnoNasc = window.document.getElementById("ano-nasc");
const botaoCalcular = window.document.querySelector("section button");
const anoAtualRodape = window.document.getElementById("ano-atual");
let diaAtual = Number(new Date().toLocaleString("pt-ao", {day: "numeric"}));
let mesAtual = Number(new Date().toLocaleString("pt-ao", {month: "numeric"}));
let anoAtual = Number(new Date().toLocaleString("pt-ao", {year: "numeric"}));
const vetorMeses = [undefined, "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];

//Configuração do ano atual do Rodapé
anoAtualRodape.innerHTML = anoAtual;

//Configuração do dia atual, mês atual e o ano atual nas caixas de entradas de dados do usuário
if(((mesAtual === 1 || mesAtual === 3) || (mesAtual === 5 || mesAtual === 7)) || ((mesAtual === 8 || mesAtual === 10) || (mesAtual === 12))){
    selectDiaNasc.removeChild(selectDiaNasc[0])
    for(let c = 1; c <= 31; c++){
        const option = window.document.createElement("option");
        option.value = c;
        option.innerText = c;
        selectDiaNasc.appendChild(option);
    }   
}else if((mesAtual === 4 || mesAtual === 6) || (mesAtual === 9 || mesAtual === 11)){
    selectDiaNasc[0].innerHTML = "Outros meses";
    for(let c = 1; c <= 30; c++){
        const option = window.document.createElement("option");
        option.innerText = c;
        option.value = c;
        selectDiaNasc.appendChild(option);
    }
}else if(mesAtual === 2 && anoAtual % 4 == 0){
    selectDiaNasc[0].innerHTML = "Fevereiro - Ano Bissexto";
    for(let c = 1; c <= 29; c++){
        const option = window.document.createElement("option");
        option.value = c;
        option.innerText = c;
        selectDiaNasc.appendChild(option);
    }
}else if(mesAtual === 2 && anoAtual % 4 !== 0){
    selectDiaNasc[0].innerHTML = "Fevereiro - Ano Normal";
    for(let c = 1; c <= 28; c++){
        const option = window.document.createElement("option");
        option.value = c;
        option.innerText = c;
        selectDiaNasc.appendChild(option);
    }
}

selectAnoNasc.removeChild(selectAnoNasc[0])
for(let c = anoAtual; c >= 1925; c--){
    const option = window.document.createElement("option");
    option.value = c;
    option.innerText = c;
    selectAnoNasc.appendChild(option);
}

selectMesNasc.removeChild(selectMesNasc[0])
for(let c = 1; c < vetorMeses.length; c++){
    const option = window.document.createElement("option");
    option.value = c;
    option.innerText = vetorMeses[c];
    selectMesNasc.appendChild(option);
}

selectMesNasc.addEventListener("change", function(){
    
})

//Configuração de validação das caixas de entrada de dados do usuário
botaoCalcular.addEventListener("click", function(){
    console.log("Dia escolhido: ", selectDiaNasc.value);
    console.log("Mês escolhido: ", selectMesNasc.value);
    console.log("Ano escolhido: ", selectAnoNasc.value);
})

console.log(selectDiaNasc)
let opcoesDias = [];
for(let c = 1; c <= 12; c++){
    const option = window.document.createElement("option");
    option.value = c
    option.innerText = c;
    opcoesDias[c] = option;
}

console.log(opcoesDias[1].innerHTML)