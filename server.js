const express = require('express');
const app = express();

const PORT = 3000;

// Função que calcula o reajuste salarial
function calcularReajuste(idade, sexo, salario, anosEmpresa) {

    let reajuste = 0;
    let desconto = 0;
    let acrescimo = 0;

    // Faixa etária 18-39
    if (idade >= 18 && idade <= 39) {
        if (sexo === 'M') {
            reajuste = 0.10;
            desconto = 10;
            acrescimo = 17;
        } else {
            reajuste = 0.08;
            desconto = 11;
            acrescimo = 16;
        }
    }

    // Faixa etária 40-69
    else if (idade >= 40 && idade <= 69) {
        if (sexo === 'M') {
            reajuste = 0.08;
            desconto = 5;
            acrescimo = 15;
        } else {
            reajuste = 0.10;
            desconto = 7;
            acrescimo = 14;
        }
    }

    // Faixa etária 70-99
    else if (idade >= 70 && idade <= 99) {
        if (sexo === 'M') {
            reajuste = 0.15;
            desconto = 15;
            acrescimo = 13;
        } else {
            reajuste = 0.17;
            desconto = 17;
            acrescimo = 12;
        }
    }

    let novoSalario = salario + (salario * reajuste);

    if (anosEmpresa <= 10) {
        novoSalario -= desconto;
    } else {
        novoSalario += acrescimo;
    }

    return novoSalario;
}

// Rota principal
app.get('/', (req, res) => {

    const { idade, sexo, salario_base, anoContratacao, matricula } = req.query;

    if (!idade || !sexo || !salario_base || !anoContratacao || !matricula) {
        return res.send(`
            <h1>Calculadora de Reajuste Salarial</h1>
            <p>Informe os dados na URL:</p>
            <p>
            http://localhost:3000/?idade=25&sexo=M&salario_base=2000&anoContratacao=2015&matricula=1
            </p>
        `);
    }

    const idadeNum = parseInt(idade);
    const salario = parseFloat(salario_base);
    const ano = parseInt(anoContratacao);
    const mat = parseInt(matricula);
    const anoAtual = new Date().getFullYear();

    if (
        idadeNum <= 16 ||
        isNaN(salario) ||
        ano <= 1960 ||
        mat <= 0 ||
        (sexo !== 'M' && sexo !== 'F')
    ) {
        return res.send(`<h1>Erro: Dados inválidos!</h1>`);
    }

    const anosEmpresa = anoAtual - ano;

    const novoSalario = calcularReajuste(
        idadeNum,
        sexo,
        salario,
        anosEmpresa
    );

    res.send(`
        <h1>Dados do Funcionário</h1>
        <p><b>Idade:</b> ${idadeNum}</p>
        <p><b>Sexo:</b> ${sexo}</p>
        <p><b>Salário Base:</b> R$ ${salario.toFixed(2)}</p>
        <p><b>Ano de Contratação:</b> ${ano}</p>
        <p><b>Matrícula:</b> ${mat}</p>

        <h2 style="color:green">
            Novo Salário: R$ ${novoSalario.toFixed(2)}
        </h2>
    `);
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});