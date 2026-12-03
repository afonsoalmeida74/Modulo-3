
// EX10 - Shopping Cart

// Produtos disponíveis
let produtos = [
    {
        id: 1,
        name: "Portátil",
        price: 750
    },
    {
        id: 2,
        name: "Rato",
        price: 25
    },
    {
        id: 3,
        name: "Teclado",
        price: 45
    }
];

// Recuperar carrinho do localStorage
let carrinho = JSON.parse(
    localStorage.getItem("carrinho")
) || [];

// Guardar carrinho
function guardarCarrinho() {
    localStorage.setItem(
        "carrinho",
        JSON.stringify(carrinho)
    );
}

// 1. Adicionar produto
function adicionarProduto(id) {

    let produto = produtos.find(function(p) {
        return p.id === id;
    });

    if (!produto) {
        return;
    }

    let existente = carrinho.find(function(p) {
        return p.id === id;
    });

    if (existente) {
        existente.quantidade++;
    } else {
        carrinho.push({
            id: produto.id,
            name: produto.name,
            price: produto.price,
            quantidade: 1
        });
    }

    guardarCarrinho();
    mostrarCarrinho();
}

// 2. Remover produto
function removerProduto(id) {

    carrinho = carrinho.filter(function(p) {
        return p.id !== id;
    });

    guardarCarrinho();
    mostrarCarrinho();
}

// 3. Alterar quantidade
function alterarQuantidade(id, quantidade) {

    let produto = carrinho.find(function(p) {
        return p.id === id;
    });

    if (!produto) {
        return;
    }

    if (quantidade <= 0) {
        removerProduto(id);
        return;
    }

    produto.quantidade = quantidade;

    guardarCarrinho();
    mostrarCarrinho();
}

// 4. Calcular quantidade total de produtos
function calcularQuantidade() {

    let quantidade = 0;

    for (let i = 0; i < carrinho.length; i++) {
        quantidade += carrinho[i].quantidade;
    }

    return quantidade;
}

// 5. Calcular preço total
function calcularTotal() {

    let total = 0;

    for (let i = 0; i < carrinho.length; i++) {
        total += carrinho[i].price *
                 carrinho[i].quantidade;
    }

    return total;
}

// 6. Mostrar carrinho
function mostrarCarrinho() {

    let elementoCarrinho =
        document.getElementById("carrinho");

    elementoCarrinho.innerHTML = "";

    for (let i = 0; i < carrinho.length; i++) {

        let produto = carrinho[i];

        let div = document.createElement("div");

        let nome = document.createElement("p");

        nome.textContent =
            produto.name + " - " +
            produto.price + "€";

        let quantidade = document.createElement("p");

        quantidade.textContent =
            "Quantidade: " + produto.quantidade;

        // Botão aumentar
        let aumentar = document.createElement("button");

        aumentar.textContent = "+";

        aumentar.onclick = function() {
            alterarQuantidade(
                produto.id,
                produto.quantidade + 1
            );
        };

        // Botão diminuir
        let diminuir = document.createElement("button");

        diminuir.textContent = "-";

        diminuir.onclick = function() {
            alterarQuantidade(
                produto.id,
                produto.quantidade - 1
            );
        };

        // Botão remover
        let remover = document.createElement("button");

        remover.textContent = "Remover";

        remover.onclick = function() {
            removerProduto(produto.id);
        };

        div.appendChild(nome);
        div.appendChild(quantidade);
        div.appendChild(aumentar);
        div.appendChild(diminuir);
        div.appendChild(remover);

        elementoCarrinho.appendChild(div);
    }

    // Atualizar quantidade total
    document.getElementById("quantidade").textContent =
        "Quantidade: " + calcularQuantidade();

    // Atualizar preço total
    document.getElementById("total").textContent =
        "Total: " + calcularTotal() + "€";
}

// Mostrar carrinho inicial
mostrarCarrinho();
