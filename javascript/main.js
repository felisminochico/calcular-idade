//Variáveis Globais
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

//Função para mostrar a mensagem do Sistema
function mostrarRespostaSistema(res){
    let c = 0;
    const intervalo = setInterval(function(){
        respostaSistema.innerHTML += res[c];
        c++;

        if(c == res.length){
            clearInterval(intervalo);
            botaoCalcular.disabled = false;
        }
    }, 30)
}

//Configuração de validação das caixas de entrada de dados do usuário
botaoCalcular.addEventListener("click", async function(){
    respostaSistema.innerHTML = `Resolvendo...`;
    return new Promise((resolve, reject) =>{
        if(nomeUsuario.value.length == 0){
            const vetorRespostas = ["Desculpe, não posso continuar sem digitares algo para o Nome. Por favor, digite alguma coisa.", "Sem um Nome digitado, fica difícil continuarmos. Tente digitar o que quiseres.", "Acho que você se esqueceu de digitar alguma coisa para o Nome, verifique pra prosseguirmos.", "Falta apenas tu digitares qualquer Nome pra darmos o próximo passo, vamos lá!", "Eu preciso que digites um Nome para que tudo possa correr como planejado, faça isso por mim, por favor!"];
            let resposta = `\u{274C} ` + vetorRespostas[Number(Math.floor(Math.random() * vetorRespostas.length))];
            nomeUsuario.focus()
            reject(resposta);

        }else if(((Number(selectDiaNasc.value) > diaAtual && Number(selectMesNasc.value) >= mesAtual) && (Number(selectAnoNasc.value) >= anoAtual)) || ((Number(selectDiaNasc.value) <= diaAtual && Number(selectMesNasc.value) > mesAtual) && (Number(selectAnoNasc.value) >= anoAtual))){
            const vetorRespostas = ["Impossível prosseguir, essa data é inválida. Por favor, verifique de novo os dados.", "Essa data não é pra alguém vivo, ainda não posso calcular o tempo que não existe.", "Peço que me dês uma data válida, porque essa não é válida pra o que existe ou existiu.", "Você deve fornecer uma data válida, pra que eu possa dar uma ótima continuidade no resultado.", "Acho que você se enganou em alguma parte, porque essa data é inválida.", "Por favor, tente novamente e digite uma data de nascimento válida."];
            let resposta = `\u{274C} ` + vetorRespostas[Number(Math.floor(Math.random() * vetorRespostas.length))];
            reject(resposta);

        }else if((Number(selectDiaNasc.value) <= diaAtual && Number(selectMesNasc.value) <= mesAtual) && (Number(selectAnoNasc.value) <= anoAtual)){
            let resultadoAno = anoAtual - Number(selectAnoNasc.value);
            let resultadoMes = mesAtual - Number(selectMesNasc.value);
            let resultadoDia = diaAtual - Number(selectDiaNasc.value);
            let sem = 0;
            for(let c = 1; c <= resultadoDia; c++){
                if(c % 7 == 0){
                    sem++;
                }
            }
            let diasRestSem = resultadoDia - (sem * 7);
            resolve({dia: resultadoDia, mes: resultadoMes, ano: resultadoAno, semana: sem, diasSem: diasRestSem});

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
            let sem = 0;
            for(let c = 1; c <= resultadoDia; c++){
                if(c % 7 == 0){
                    sem++;
                }
            }
            let diasRestSem = resultadoDia - (sem * 7);
            resolve({dia: resultadoDia, mes: resultadoMes, ano: resultadoAno, semana: sem, diasSem: diasRestSem});
            // resolve({dia: resultadoDia, mes: resultadoMes, ano: resultadoAno});

         }else if((Number(selectDiaNasc.value) > diaAtual && Number(selectMesNasc.value) < mesAtual) && (Number(selectAnoNasc.value) <= anoAtual)){
            let resultadoAno = anoAtual - Number(selectAnoNasc.value);
            let resultadoMes = (mesAtual - Number(selectMesNasc.value)) - 1;
            let resultadoDia;
            if(Number(selectDiaNasc.value) > Number(vetorDiasTotais[mesAtual - 1])){
                resultadoDia = diaAtual;
            }else if(Number(selectDiaNasc.value) <= Number(vetorDiasTotais[mesAtual - 1])){
                resultadoDia = (Number(vetorDiasTotais[mesAtual - 1]) - Number(selectDiaNasc.value)) + diaAtual;
            }
            let sem = 0;
            for(let c = 1; c <= resultadoDia; c++){
                if(c % 7 == 0){
                    sem++;
                }
            }
            let diasRestSem = resultadoDia - (sem * 7);
            resolve({dia: resultadoDia, mes: resultadoMes, ano: resultadoAno, semana: sem, diasSem: diasRestSem});
            // resolve({dia: resultadoDia, mes: resultadoMes, ano: resultadoAno});

        }else if((Number(selectDiaNasc.value) < diaAtual && Number(selectMesNasc.value) > mesAtual) && (Number(selectAnoNasc.value) < anoAtual)){
            let resultadoAno = (anoAtual - Number(selectAnoNasc.value)) - 1;
            let resultadoMes = 12 - (Number(selectMesNasc.value) - mesAtual);
            let resultadoDia = diaAtual - Number(selectDiaNasc.value);
            let sem = 0;
            for(let c = 1; c <= resultadoDia; c++){
                if(c % 7 == 0){
                    sem++;
                }
            }
            let diasRestSem = resultadoDia - (sem * 7);
            resolve({dia: resultadoDia, mes: resultadoMes, ano: resultadoAno, semana: sem, diasSem: diasRestSem});
            // resolve({dia: resultadoDia, mes: resultadoMes, ano: resultadoAno});
        }
    }).then((usuario) =>{
        botaoCalcular.disabled = true;
        respostaUsuario.innerHTML = ` <strong>${(nomeUsuario.value).trim()},</strong> ${String(selectDiaNasc.value).padStart(2, "0")}/${String(selectMesNasc.value).padStart(2, "0")}/${Number(selectAnoNasc.value)} \u{2705}`;
        respostaSistema.innerHTML = "";
        if((Number(selectDiaNasc.value) == diaAtual && Number(selectMesNasc.value) == mesAtual) && (Number(selectAnoNasc.value) < anoAtual)){
            const vetorRespostas = ["Hoje é um dia especial e de grande festa, porque alguém completou mais uma jornada na vida", "Devemos comemorar com tanta alegria, porque hoje alguém está brilhando", "Hoje há uma estrela na terra que está iluminando o mundo de alegria", "Muitas chuvas de alegria estão caindo hoje na terra, devido à alguem muito especial"];

            let resposta = `\u{2705} ${nomeUsuario.value} tem ${usuario.ano} ` + (usuario.ano <= 1 ? "ano" : "anos") + ` de idade. ${vetorRespostas[Number(Math.floor(Math.random() * vetorRespostas.length))]}. Feliz aniversário, ${(nomeUsuario.value).trim()} \u{1F973} \u{1F382}`;

            mostrarRespostaSistema(resposta);

        }else if((Number(selectDiaNasc.value) == diaAtual && Number(selectMesNasc.value) == mesAtual) && (Number(selectAnoNasc.value) == anoAtual)){
            const vetorRespostas = ["Uma nova pessoa acabou de chegar ao Mundo, hoje é um dia muito especial", "Uma nova estrela nasceu na terra pra mudar o futuro da humanidade", "Devemos receber com honra e alegria, porque hoje temos uma estrela brilhando na terra", "Um novo motivo de felicidade surgiu hoje e trouxe-nos muita alegria"];

            let resposta = `\u{2705}` + vetorRespostas[Number(Math.floor(Math.random() * vetorRespostas.length))] + `. Seja muito bem-vindo ao nosso mundo, ${(nomeUsuario.value).trim()}. \u{2764} \u{1F4E2}`;

            mostrarRespostaSistema(resposta);

        }else if(((Number(selectDiaNasc.value) < diaAtual || Number(selectDiaNasc.value) > diaAtual) && (Number(selectMesNasc.value) <= mesAtual || Number(selectMesNasc.value) > mesAtual))){
            if(Number(usuario.ano) < 1){
                if(Number(usuario.mes) < 1){
                    if(Number(usuario.semana) < 1){
                        let resposta = `\u{2705} ${nomeUsuario.value} está com apenas ${usuario.dia} ` + (Number(usuario.dia) <= 1 ? "dia" : "dias") + ` de idade. \u{1F60E}`;
                        mostrarRespostaSistema(resposta);
                    }else{
                        if(Number(usuario.diasSem) < 1){
                            let resposta = `\u{2705} ${nomeUsuario.value} está com apenas ${usuario.semana} ` + (Number(usuario.semana) <= 1 ? "semana" : "semanas") + ` de idade. \u{1F60E}`;
                            mostrarRespostaSistema(resposta);
                        }else{
                            let resposta = `\u{2705} ${nomeUsuario.value} está com apenas ${usuario.semana} ` + (Number(usuario.semana) <= 1 ? "semana" : "semanas") + ` e ${usuario.diasSem} ` + (Number(usuario.diasSem) <= 1 ? "dia" : "dias") + ` de idade. \u{1F60E}`;
                            mostrarRespostaSistema(resposta);
                        }
                    }
                }else{
                    if(Number(usuario.semana) < 1){
                        let resposta = `\u{2705} ${nomeUsuario.value} está com ${usuario.mes} ` + (Number(usuario.mes) <= 1 ? "mês" : "meses") + ` e ${usuario.dia} ` + (Number(usuario.dia) <= 1 ? "dia" : "dias") + ` de idade. \u{1F60E}`;
                        mostrarRespostaSistema(resposta);
                    }else{
                        if(Number(usuario.diasSem) < 1){
                            let resposta = `\u{2705} ${nomeUsuario.value} está com ${usuario.mes} ` + (Number(usuario.mes) <= 1 ? "mês" : "meses") + ` e ${usuario.semana} ` + (Number(usuario.semana) <= 1 ? "semana" : "semanas") + ` de idade. \u{1F60E}`;
                            mostrarRespostaSistema(resposta);
                        }else{
                            let resposta = `\u{2705} ${nomeUsuario.value} está com ${usuario.mes} ` + (Number(usuario.mes) <= 1 ? "mês" : "meses") + `, ${usuario.semana} ` + (Number(usuario.semana) <= 1 ? "semana" : "semanas") + ` e ${usuario.diasSem} ` + (Number(usuario.diasSem) <= 1 ? "dia" : "dias") + ` de idade. \u{1F60E}`;
                            mostrarRespostaSistema(resposta);
                        }
                    }
                }
            }else{
                if(Number(usuario.mes) < 1){
                    if(Number(usuario.semana) < 1){
                        let resposta = `\u{2705} ${nomeUsuario.value} está com ${usuario.ano} ` + (Number(usuario.ano) <= 1 ? "ano" : "anos") + ` e ${usuario.dia} ` + (Number(usuario.dia) <= 1 ? "dia" : "dias") + ` de idade. \u{1F60E}`;
                        mostrarRespostaSistema(resposta);
                    }else{
                        if(Number(usuario.diasSem) < 1){
                            let resposta = `\u{2705} ${nomeUsuario.value} está com ${usuario.ano} ` + (Number(usuario.ano) <= 1 ? "ano" : "anos") + ` e ${usuario.semana} ` + (Number(usuario.semana) <= 1 ? "semana" : "semanas") + ` de idade. \u{1F60E}`;
                            mostrarRespostaSistema(resposta);
                        }else{
                            let resposta = `\u{2705} ${nomeUsuario.value} está com ${usuario.ano} ` + (Number(usuario.ano) <= 1 ? "ano" : "anos") + `, ${usuario.semana} ` + (Number(usuario.semana) <= 1 ? "semana" : "semanas") + ` e ${usuario.diasSem} ` + (Number(usuario.diasSem) <= 1 ? "dia" : "dias") + ` de idade. \u{1F60E}`;
                            mostrarRespostaSistema(resposta);
                        }
                    }
                }else{
                    if(Number(usuario.semana) < 1){
                        let resposta = `\u{2705} ${nomeUsuario.value} está com ${usuario.ano} ` + (Number(usuario.ano) <= 1 ? "ano" : "anos") + `, ${usuario.mes} ` + (Number(usuario.mes) <= 1 ? "mês" : "meses") + ` e ${Number(usuario.dia)} ` + (Number(usuario.dia) <= 1 ? "dia" : "dias") + ` de idade. \u{1F60E}`;

                        mostrarRespostaSistema(resposta);
                    }else{
                        if(Number(usuario.diasSem) < 1){
                            let resposta = `\u{2705} ${nomeUsuario.value} está com ${usuario.ano} ` + (Number(usuario.ano) <= 1 ? "ano" : "anos") + `, ${usuario.mes} ` + (Number(usuario.mes) <= 1 ? "mês" : "meses") + ` e ${Number(usuario.semana)} ` + (Number(usuario.semana) <= 1 ? "semana" : "semanas") + ` de idade. \u{1F60E}`;
                            mostrarRespostaSistema(resposta);

                        }else{
                            let resposta = `\u{2705} ${nomeUsuario.value} está com ${usuario.ano} ` + (Number(usuario.ano) <= 1 ? "ano" : "anos") + `, ${usuario.mes} ` + (Number(usuario.mes) <= 1 ? "mês" : "meses") + `, ${Number(usuario.semana)} ` + (Number(usuario.semana) <= 1 ? "semana" : "semanas") + ` e ${usuario.diasSem} ` + (Number(usuario.diasSem) <= 1 ? "dia" : "dias") + ` de idade. \u{1F60E}`;
                            mostrarRespostaSistema(resposta);
                        }
                    }
                }
            }
        }else if((Number(selectDiaNasc.value) == diaAtual) && (Number(selectMesNasc.value) < mesAtual || Number(selectMesNasc.value) > mesAtual)){
            if(Number(usuario.ano) < 1){
                let resposta = `\u{2705} ${nomeUsuario.value} está com apenas ${usuario.mes} ` + (Number(usuario.mes) <= 1 ? "mês" : "meses") + ` de idade. \u{1F60E}`;
                mostrarRespostaSistema(resposta);
            }else{
                let resposta = `\u{2705} ${nomeUsuario.value} está com ${usuario.ano} ` + (Number(usuario.ano) <= 1 ? "ano" : "anos") + ` e ${usuario.mes} ` + (Number(usuario.mes) <= 1 ? "mês" : "meses") + ` de idade. \u{1F60E}`;
                mostrarRespostaSistema(resposta);
            }
        }
    }).catch((erro) =>{
        respostaSistema.innerHTML = "";
        respostaUsuario.innerHTML = "Sem dados digitados de momento. \u{26A0}";
        botaoCalcular.disabled = true;
        mostrarRespostaSistema(erro);
    })
});