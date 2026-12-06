let tarefas = JSON.parse(localStorage.getItem("kanbanEstadoOperacional")) || [];
let tarefaEditando = null;
let afazer = document.getElementById("afazer");
let andamento = document.getElementById("andamento");
let concluidas = document.getElementById("concluidas");

let quantidadeAfazer = document.getElementById("quantidadeAfazer");
let quantidadeAndamento = document.getElementById("quantidadeAndamento");
let quantidadeConcluidas = document.getElementById("quantidadeConcluidas");

let formulario = document.getElementById("formulario");
let grafico = new Chart(document.getElementById("graficoKanban"), {
    type: "pie",
    data: {
        labels: ["A fazer", "Em andamento", "Concluídas"],
        datasets: [{
            data: [0, 0, 0],
            backgroundColor: ["#93c5fd", "#3b82f6", "#1e3a8a"]
        }]
    }
});

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    let registroTarefaKanban = {
        id: Date.now(),
        titulo: document.getElementById("titulo").value,
        descricao: document.getElementById("descricao").value,
        prioridade: document.getElementById("prioridade").value,
        prazo: document.getElementById("prazo").value,
        situacao: "a fazer"
    };

    tarefas.push(registroTarefaKanban);
    localStorage.setItem("kanbanEstadoOperacional", JSON.stringify(tarefas));
    mostrarTarefas();
    formulario.reset();
});

function mostrarTarefas() {

    afazer.innerHTML = "";
    andamento.innerHTML = "";
    concluidas.innerHTML = "";
    let quantitativoSituacoes = {
    afazer: 0,
    andamento: 0,
    concluidas: 0
};



    for (let i = 0; i < tarefas.length; i++) {

        let tarefa = tarefas[i];
        let cartao = document.createElement("div");
        if (tarefa.situacao == "a fazer") {
    quantitativoSituacoes.afazer++;
}
else if (tarefa.situacao == "em andamento") {
    quantitativoSituacoes.andamento++;
}
else {
    quantitativoSituacoes.concluidas++;
}

        cartao.innerHTML = "<h3>" + tarefa.titulo + "</h3>" +
            "<p>" + tarefa.descricao + "</p>" +
            "<p>Prioridade: " + tarefa.prioridade + "</p>" +
            "<p>Prazo: " + tarefa.prazo + "</p>";

        cartao.classList.add("cartao");

        let botaoexcluir = document.createElement("button");
        botaoexcluir.innerText = "Excluir";

        botaoexcluir.addEventListener("click", function() {
            if (confirm("Deseja excluir esta tarefa?")) {
                tarefas.splice(i, 1);
                localStorage.setItem("kanbanEstadoOperacional", JSON.stringify(tarefas));
                mostrarTarefas();
            }
        });

        cartao.appendChild(botaoexcluir);
        let botaoEditar = document.createElement("button");
        botaoEditar.innerText = "Editar";

        botaoEditar.addEventListener("click", function() {
        tarefaEditando = tarefa.id;
    document.getElementById("titulo").value = tarefa.titulo;
    document.getElementById("descricao").value = tarefa.descricao;
    document.getElementById("prioridade").value = tarefa.prioridade;
    document.getElementById("prazo").value = tarefa.prazo;
});
cartao.appendChild(botaoEditar);
        
       let botaoMover = document.createElement("button");

        botaoMover.innerText = "Mover tarefa";

       botaoMover.addEventListener("click", function() {

    if (tarefa.situacao == "a fazer") {
        tarefa.situacao = "em andamento";
    }
    else if (tarefa.situacao == "em andamento") {
        tarefa.situacao = "concluida";
    }
    else {
        tarefa.situacao = "a fazer";
    }
    localStorage.setItem("kanbanEstadoOperacional", JSON.stringify(tarefas));
    mostrarTarefas();
});

cartao.appendChild(botaoMover);

        if (tarefa.situacao == "a fazer") {
            afazer.appendChild(cartao);
        }
        else if (tarefa.situacao == "em andamento") {
            andamento.appendChild(cartao);
        }
        else {
            concluidas.appendChild(cartao);
        }
    }
    quantidadeAfazer.innerText = quantitativoSituacoes.afazer;
    quantidadeAndamento.innerText = quantitativoSituacoes.andamento;
    quantidadeConcluidas.innerText = quantitativoSituacoes.concluidas;
    grafico.data.datasets[0].data = [
    quantitativoSituacoes.afazer,
    quantitativoSituacoes.andamento,
    quantitativoSituacoes.concluidas
];

grafico.update();
}
mostrarTarefas();