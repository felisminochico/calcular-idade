const nomeUsuario = window.document.getElementById("nome");
const selectDiaNasc = window.document.getElementById("dia-nasc");
const selectMesNasc = window.document.getElementById("mes-nasc");
const selectAnoNasc = window.document.getElementById("ano-nasc");
const botaoCalcular = window.document.querySelector("section button");
const anoAtualRodape = window.document.getElementById("ano-atual");
const respostaSistema = window.document.querySelector("#resultado-usuario span");
let diaAtual = Number(new Date().toLocaleString("pt-ao", {day: "numeric"}));
let mesAtual = 11//Number(new Date().toLocaleString("pt-ao", {month: "numeric"}));
let anoAtual = Number(new Date().toLocaleString("pt-ao", {year: "numeric"}));
const fev = anoAtual % 4 == 0 ? 29 : 28;
const vetorMeses = [undefined, "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
const vetorDiasTotais = [undefined, 31, fev, 31, 30, 31, 30, 31, 30, 30, 31, 30, 31];

//Configuração do ano atual do Rodapé
anoAtualRodape.innerHTML = anoAtual;

// //Configuração do dia atual, mês atual e o ano atual nas caixas de entradas de dados do usuário
selectDiaNasc.innerHTML  = "";
const verificacaoGeral = function(dia, mes, ano){
    selectDiaNasc.innerHTML = "";
    if(((mes === 1 || mes === 3) || (mes === 5 || mes === 7)) || ((mes === 10 || mes === 12))){
        for(let c = 1; c <= 31; c++){
            const option = window.document.createElement("option");
            option.value = c;
            option.innerText = c;
            selectDiaNasc.appendChild(option);
        }
    }else if(((mes === 4 || mes === 6) || (mes === 8 || mes === 9)) || ((mes == 11))){
        for(let c = 1; c <= 30; c++){
            const option = window.document.createElement("option");
            option.innerText = c;
            option.value = c;
            selectDiaNasc.appendChild(option);
        }
    }else if(mes === 2 && ano % 4 == 0){
        for(let c = 1; c <= 29; c++){
            const option = window.document.createElement("option");
            option.value = c;
            option.innerText = c;
            selectDiaNasc.appendChild(option);
        }
    }else if(mes === 2 && ano % 4 !== 0){
        for(let c = 1; c <= 28; c++){
            const option = window.document.createElement("option");
            option.value = c;
            option.innerText = c;
            selectDiaNasc.appendChild(option);
        }
    }
}
verificacaoGeral(diaAtual, mesAtual, anoAtual);
selectDiaNasc.value = diaAtual;

selectAnoNasc.removeChild(selectAnoNasc[0])
for(let c = anoAtual; c >= (anoAtual - 100); c--){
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
selectMesNasc.value = mesAtual;

//Evento de mudança de mês e ano do usuário
selectMesNasc.addEventListener("change", function(){
    verificacaoGeral(Number(selectDiaNasc.value), Number(selectMesNasc.value), Number(selectAnoNasc.value));
});

selectAnoNasc.addEventListener("change", function(){
    verificacaoGeral(Number(selectDiaNasc.value), Number(selectMesNasc.value), Number(selectAnoNasc.value));
})

//Configuração de validação das caixas de entrada de dados do usuário
botaoCalcular.addEventListener("click", async function(){
    respostaSistema.innerHTML = `Resolvendo...`;
    return new Promise((resolve, reject) =>{
        if(nomeUsuario.value.length <= 3){
            reject(`Preecha o Campo Nome`);

        }else if((Number(selectDiaNasc.value) > diaAtual && Number(selectMesNasc.value) >= mesAtual) && (Number(selectAnoNasc.value) >= anoAtual)){
            reject(`Data de Nascimento inválido`);

        }else if((Number(selectDiaNasc.value) <= diaAtual && Number(selectMesNasc.value) <= mesAtual) && (Number(selectAnoNasc.value) <= anoAtual)){
            let resultadoAno = anoAtual - Number(selectAnoNasc.value);
            let resultadoMes = mesAtual - Number(selectMesNasc.value);
            let resultadoDia = diaAtual - Number(selectDiaNasc.value);
            resolve({dia: resultadoDia, mes: resultadoMes, ano: resultadoAno});

         }else if((Number(selectDiaNasc.value) > diaAtual && Number(selectMesNasc.value) >= mesAtual) && (Number(selectAnoNasc.value) < anoAtual)){
            let resultadoAno = (anoAtual - Number(selectAnoNasc.value)) - 1
            let resultadoMes =  (12 - (Number(selectMesNasc.value) - mesAtual)) - 1
            let resultadoDia;
            if(Number(selectDiaNasc.value) > Number(vetorDiasTotais[mesAtual - 1])){
                resultadoDia = diaAtual;
            }else if(Number(selectDiaNasc.value) <= Number(vetorDiasTotais[mesAtual - 1])){
                resultadoDia = (Number(vetorDiasTotais[mesAtual - 1]) - Number(selectDiaNasc.value)) + diaAtual;
            }
            resolve({dia: resultadoDia, mes: resultadoMes, ano: resultadoAno});

         }else if((Number(selectDiaNasc.value) > diaAtual && Number(selectMesNasc.value) < mesAtual) && (Number(selectAnoNasc.value) <= anoAtual)){
            let resultadoAno = anoAtual - Number(selectAnoNasc.value);
            let resultadoMes = (mesAtual - Number(selectMesNasc.value)) - 1;
            let resultadoDia;
            if(Number(selectDiaNasc.value) > Number(vetorDiasTotais[mesAtual - 1])){
                resultadoDia = diaAtual;
            }else if(Number(selectDiaNasc.value) <= Number(vetorDiasTotais[mesAtual - 1])){
                resultadoDia = (Number(vetorDiasTotais[mesAtual - 1]) - Number(selectDiaNasc.value)) + diaAtual;
            }
            resolve({dia: resultadoDia, mes: resultadoMes, ano: resultadoAno});

        //}else if((Number(selectDiaNasc.value) > diaAtual && Number(selectMesNasc.value) > mesAtual) && (Number(selectAnoNasc.value) < anoAtual)){
        //     let resultadoAno = (anoAtual - Number(selectAnoNasc.value)) - 1;
        //     let resultadoMes = ()
        //     let resultadoDia = "igual";
        //     resolve({dia: resultadoDia, mes: resultadoMes, ano: resultadoAno});

        // }else if((Number(selectDiaNasc.value) == diaAtual && Number(selectMesNasc.value) == mesAtual) && (Number(selectAnoNasc.value) == anoAtual)){
        //     resolve({dia: "igual", mes: "igual", ano: "igual"});

        // }else if((Number(selectDiaNasc.value) < diaAtual && Number(selectMesNasc.value) == mesAtual) && (Number(selectAnoNasc.value) == anoAtual)){
        //     let resultadoDia = diaAtual - Number(selectDiaNasc.value);
        //     resolve({dia: resultadoDia, mes: "igual", ano: "igual"});

        // }else if((Number(selectDiaNasc.value) < diaAtual && Number(selectMesNasc.value) <= mesAtual)){

        }
    }).then((usuario) =>{
        respostaSistema.innerHTML = `<strong>${nomeUsuario.value}</strong> tem ${usuario.ano} anos, ${usuario.mes} meses e ${usuario.dia} dias de idade`;
    }).catch((erro) =>{
        respostaSistema.innerHTML = `<span style="color: red;">${erro}</span>`;
    })
})