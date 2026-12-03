
// EX09 - Dynamic Table

// Array de objetos
let pessoas = [
    { id: 1, nome: "João", idade: 20 },
    { id: 2, nome: "Maria", idade: 22 },
    { id: 3, nome: "Pedro", idade: 19 }
];

// Elemento da tabela
let tabela = document.getElementById("tabela");

// Criar tabela dinamicamente
function mostrarTabela() {

    tabela.innerHTML = "";

    for (let i = 0; i < pessoas.length; i++) {

        let pessoa = pessoas[i];

        // Criar linha
        let linha = document.createElement("tr");

        // Criar células
        let colunaNome = document.createElement("td");
        let colunaIdade = document.createElement("td");
        let colunaAcoes = document.createElement("td");

        colunaNome.textContent = pessoa.nome;
        colunaIdade.textContent = pessoa.idade;

        // Botão atualizar
        let botaoEditar = document.createElement("button");

        botaoEditar.textContent = "Editar";

        botaoEditar.onclick = function() {
            atualizarPessoa(pessoa.id);
        };

        // Botão remover
        let botaoRemover = document.createElement("button");

        botaoRemover.textContent = "Remover";

        botaoRemover.onclick = function() {
            removerPessoa(pessoa.id);
        };

        // Adicionar botões
        colunaAcoes.appendChild(botaoEditar);
        colunaAcoes.appendChild(botaoRemover);

        // Adicionar células à linha
        linha.appendChild(colunaNome);
        linha.appendChild(colunaIdade);
        linha.appendChild(colunaAcoes);

        // Adicionar linha à tabela
        tabela.appendChild(linha);
    }
}

// Adicionar pessoa
function adicionarPessoa() {

    let nome = document.getElementById("nome").value;
    let idade = Number(document.getElementById("idade").value);

    if (nome.trim() === "" || idade <= 0) {
        alert("Preenche os dados corretamente!");
        return;
    }

    let novaPessoa = {
        id: Date.now(),
        nome: nome,
        idade: idade
    };

    pessoas.push(novaPessoa);

    mostrarTabela();

    document.getElementById("nome").value = "";
    document.getElementById("idade").value = "";
}

// Remover pessoa
function removerPessoa(id) {

    pessoas = pessoas.filter(function(pessoa) {
        return pessoa.id !== id;
    });

    mostrarTabela();
}

// Atualizar pessoa
function atualizarPessoa(id) {

    let pessoa = pessoas.find(function(p) {
        return p.id === id;
    });

    let novoNome = prompt("Novo nome:", pessoa.nome);
    let novaIdade = prompt("Nova idade:", pessoa.idade);

    if (novoNome === null || novaIdade === null) {
        return;
    }

    if (novoNome.trim() === "" || Number(novaIdade) <= 0) {
        alert("Dados inválidos!");
        return;
    }

    pessoa.nome = novoNome;
    pessoa.idade = Number(novaIdade);

    mostrarTabela();
}

// Mostrar tabela inicial
mostrarTabela();
