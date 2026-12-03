
// EX08 - Product Objects

// Criar coleção de produtos
let produtos = [
    {
        name: "Portátil",
        price: 750,
        category: "Informática",
        available: true
    },
    {
        name: "Rato",
        price: 25,
        category: "Acessórios",
        available: true
    },
    {
        name: "Teclado",
        price: 45,
        category: "Acessórios",
        available: false
    },
    {
        name: "Monitor",
        price: 200,
        category: "Informática",
        available: true
    },
    {
        name: "Impressora",
        price: 120,
        category: "Informática",
        available: false
    }
];

// 1. Pesquisar produto pelo nome
function pesquisarProduto(nome) {
    return produtos.filter(function(produto) {
        return produto.name.toLowerCase().includes(nome.toLowerCase());
    });
}

// 2. Filtrar produtos por categoria
function filtrarCategoria(categoria) {
    return produtos.filter(function(produto) {
        return produto.category === categoria;
    });
}

// 3. Filtrar produtos disponíveis
function produtosDisponiveis() {
    return produtos.filter(function(produto) {
        return produto.available === true;
    });
}

// 4. Ordenar produtos por preço crescente
function ordenarPorPreco() {
    return [...produtos].sort(function(a, b) {
        return a.price - b.price;
    });
}

// 5. Ordenar produtos por preço decrescente
function ordenarPorPrecoDecrescente() {
    return [...produtos].sort(function(a, b) {
        return b.price - a.price;
    });
}

// Apresentar todos os produtos
console.log("=== TODOS OS PRODUTOS ===");
console.log(produtos);

// Pesquisar
console.log("=== PESQUISA ===");
console.log(pesquisarProduto("rato"));

// Filtrar categoria
console.log("=== INFORMÁTICA ===");
console.log(filtrarCategoria("Informática"));

// Produtos disponíveis
console.log("=== DISPONÍVEIS ===");
console.log(produtosDisponiveis());

// Ordenar por preço
console.log("=== PREÇO CRESCENTE ===");
console.log(ordenarPorPreco());

// Ordenar por preço decrescente
console.log("=== PREÇO DECRESCENTE ===");
console.log(ordenarPorPrecoDecrescente());
