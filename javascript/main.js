const nomeUsuario = window.document.getElementById("nome");
const selectDiaNasc = window.document.getElementById("dia-nasc");
const selectMesNasc = window.document.getElementById("mes-nasc");
const selectAnoNasc = window.document.getElementById("ano-nasc");
const botaoCalcular = window.document.querySelector("section button");
const anoAtualRodape = window.document.getElementById("ano-atual");
const respostaUsuario = window.document.getElementById("usuario");
const respostaSistema = window.document.querySelector("#resultado-usuario span#sistema");
let diaAtual = Number(new Date().toLocaleString("pt-ao", {day: "numeric"}));
let mesAtual = Number(new Date().toLocaleString("pt-ao", {month: "numeric"}));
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
        if(nomeUsuario.value.length == 0){
            const vetorRespostas = ["Desculpe, não posso continuar sem digitares algo para o Nome. Por favor, digite alguma coisa.", "Sem um Nome digitado, fica difícil continuarmos. Tente digitar o que quiseres.", "Acho que você se esqueceu de digitar alguma coisa para o Nome, verifique pra prosseguirmos.", "Falta apenas tu digitares qualquer Nome pra darmos o próximo passo, vamos lá!", "Eu preciso que digites um Nome para que tudo possa correr como planejado, faça isso por mim, por favor!"];
            let resposta = vetorRespostas[Number(Math.floor(Math.random() * vetorRespostas.length))];
            nomeUsuario.focus()
            reject(resposta);

        }else if(((Number(selectDiaNasc.value) > diaAtual && Number(selectMesNasc.value) >= mesAtual) && (Number(selectAnoNasc.value) >= anoAtual)) || ((Number(selectDiaNasc.value) <= diaAtual && Number(selectMesNasc.value) > mesAtual) && (Number(selectAnoNasc.value) >= anoAtual))){
            const vetorRespostas = ["Impossível prosseguir, essa data é inválida. Por favor, verifique de novo os dados.", "Essa data não é pra alguém vivo, ainda não posso calcular o tempo que não existe.", "Peço que me dês uma data válida, porque essa não é válida pra o que existe ou existiu.", "Você deve fornecer uma data válida, pra que eu possa dar uma ótima continuidade no resultado.", "Acho que você se enganou em alguma parte, porque essa data é inválida.", "Por favor, tente novamente e digite uma data de nascimento válida."];
            let resposta = vetorRespostas[Number(Math.floor(Math.random() * vetorRespostas.length))];
            reject(resposta);

        }else if((Number(selectDiaNasc.value) <= diaAtual && Number(selectMesNasc.value) <= mesAtual) && (Number(selectAnoNasc.value) <= anoAtual)){
            let resultadoAno = anoAtual - Number(selectAnoNasc.value);
            let resultadoMes = mesAtual - Number(selectMesNasc.value);
            let resultadoDia = diaAtual - Number(selectDiaNasc.value);
            resolve({dia: resultadoDia, mes: resultadoMes, ano: resultadoAno});

         }else if((Number(selectDiaNasc.value) > diaAtual && Number(selectMesNasc.value) >= mesAtual) && (Number(selectAnoNasc.value) < anoAtual)){
            let resultadoAno = (anoAtual - Number(selectAnoNasc.value)) - 1
            let resultadoMes =  (12 - (Number(selectMesNasc.value) - mesAtual)) - 1
            let resultadoDia;
            if(mesAtual == 1){
                resultadoDia = (Number(vetorDiasTotais[12]) - Number(selectDiaNasc.value)) + diaAtual;
            }else{
                if(Number(selectDiaNasc.value) > Number(vetorDiasTotais[mesAtual - 1])){
                    resultadoDia = diaAtual;
                }else if(Number(selectDiaNasc.value) <= Number(vetorDiasTotais[mesAtual - 1])){
                    resultadoDia = (Number(vetorDiasTotais[mesAtual - 1]) - Number(selectDiaNasc.value)) + diaAtual;
                }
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

        }else if((Number(selectDiaNasc.value) < diaAtual && Number(selectMesNasc.value) > mesAtual) && (Number(selectAnoNasc.value) < anoAtual)){
            let resultadoAno = (anoAtual - Number(selectAnoNasc.value)) - 1;
            let resultadoMes = 12 - (Number(selectMesNasc.value) - mesAtual);
            let resultadoDia = diaAtual - Number(selectDiaNasc.value);
            resolve({dia: resultadoDia, mes: resultadoMes, ano: resultadoAno});
        }
    }).then((usuario) =>{
        respostaUsuario.innerHTML = `<strong>${(nomeUsuario.value).trim()},</strong> ${Number(selectDiaNasc.value)}/${Number(selectMesNasc.value)}/${Number(selectAnoNasc.value)}`;
        respostaSistema.innerHTML = `<strong>${nomeUsuario.value}</strong> tem ${usuario.ano} anos, ${usuario.mes} meses e ${usuario.dia} dias de idade`;
    }).catch((erro) =>{
        let c = 0;
        botaoCalcular.disabled = true;
        respostaSistema.innerHTML = "";
        const intervalo = setInterval(function(){
            respostaSistema.innerHTML += String(erro)[c];
            c++;

            if(c == erro.length){
                clearInterval(intervalo);
                botaoCalcular.disabled = false;
            }
        }, 35);
    })
})