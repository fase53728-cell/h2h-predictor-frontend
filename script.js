import { API_URL } from "./config.js";

// Carregar ligas ao abrir o site
async function carregarLigas() {
    try {
        const resposta = await fetch(`${API_URL}/ligas`);
        const ligas = await resposta.json();

        const select = document.getElementById("select-liga");
        select.innerHTML = "";

        ligas.forEach(liga => {
            const option = document.createElement("option");
            option.value = liga.id;
            option.textContent = liga.nome;
            select.appendChild(option);
        });
    } catch (err) {
        console.error("Erro ao carregar ligas:", err);
    }
}

// Carregar times ao escolher liga
async function carregarTimes() {
    const ligaId = document.getElementById("select-liga").value;

    try {
        const resposta = await fetch(`${API_URL}/times/${ligaId}`);
        const times = await resposta.json();

        const homeSelect = document.getElementById("select-casa");
        const awaySelect = document.getElementById("select-fora");

        homeSelect.innerHTML = "";
        awaySelect.innerHTML = "";

        times.forEach(time => {
            const op1 = document.createElement("option");
            op1.value = time.id;
            op1.textContent = time.nome;

            const op2 = op1.cloneNode(true);

            homeSelect.appendChild(op1);
            awaySelect.appendChild(op2);
        });
    } catch (err) {
        console.error("Erro ao carregar times:", err);
    }
}

// Executar H2H
async function analisarH2H() {
    const ligaId = document.getElementById("select-liga").value;
    const homeId = document.getElementById("select-casa").value;
    const awayId = document.getElementById("select-fora").value;

    try {
        const resposta = await fetch(
            `${API_URL}/analisar/${ligaId}/${homeId}/${awayId}`
        );

        const dados = await resposta.json();

        document.getElementById("resultado").innerHTML = `
            <h2>Resultado da Análise</h2>
            <pre>${JSON.stringify(dados, null, 2)}</pre>
        `;
    } catch (err) {
        console.error("Erro na análise H2H:", err);
        alert("Erro ao consultar API.");
    }
}

// Eventos
document.addEventListener("DOMContentLoaded", carregarLigas);
document.getElementById("select-liga").addEventListener("change", carregarTimes);
document.getElementById("btn-analisar").addEventListener("click", analisarH2H);
