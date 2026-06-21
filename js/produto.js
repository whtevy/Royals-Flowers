/*======================================
        ROYALS FLOWERS
          PRODUTO.JS
======================================*/

// Obtém o ID da URL
const params = new URLSearchParams(window.location.search);
const id = Number(params.get("id"));

// Procura o vestido
const vestido = vestidos.find(v => v.id === id);

// Elementos da página
const imgPrincipal = document.querySelector("#imagemPrincipal");
const miniaturas = document.querySelector(".miniaturas");

const nome = document.querySelector("#nomeProduto");
const preco = document.querySelector("#precoProduto");
const descricao = document.querySelector("#descricaoProduto");
const tecido = document.querySelector("#tecidoProduto");
const categoria = document.querySelector("#categoriaProduto");
const cor = document.querySelector("#corProduto");
const estoque = document.querySelector("#estoqueProduto");
const tamanhos = document.querySelector(".lista-tamanhos");

if(vestido){

    nome.innerHTML = vestido.nome;

    preco.innerHTML =
        "R$ " +
        vestido.preco
        .toFixed(2)
        .replace(".",",");

    descricao.innerHTML = vestido.descricao;

    tecido.innerHTML = vestido.tecido;

    categoria.innerHTML = vestido.categoria;

    cor.innerHTML = vestido.cor;

    estoque.innerHTML = vestido.estoque + " disponíveis";

    imgPrincipal.src = vestido.imagem;

    // Galeria
    vestido.imagens.forEach(imagem=>{

        miniaturas.innerHTML += `
        <img
            src="${imagem}"
            onclick="trocarImagem('${imagem}')"
        >
        `;

    });

    // Tamanhos
    vestido.tamanhos.forEach(tamanho=>{

        tamanhos.innerHTML += `

        <button
        class="tamanho">

            ${tamanho}

        </button>

        `;

    });

}

/*=========================
TROCA IMAGEM
=========================*/

function trocarImagem(imagem){

    imgPrincipal.src = imagem;

}

/*=========================
ZOOM
=========================*/

imgPrincipal.addEventListener("mousemove",(e)=>{

    const x = e.offsetX / imgPrincipal.offsetWidth *100;

    const y = e.offsetY / imgPrincipal.offsetHeight *100;

    imgPrincipal.style.transform="scale(1.6)";

    imgPrincipal.style.transformOrigin=`${x}% ${y}%`;

});

imgPrincipal.addEventListener("mouseleave",()=>{

    imgPrincipal.style.transform="scale(1)";

});

/*=========================
SELEÇÃO TAMANHO
=========================*/

document.addEventListener("click",(e)=>{

    if(e.target.classList.contains("tamanho")){

        document.querySelectorAll(".tamanho")

        .forEach(btn=>btn.classList.remove("ativo"));

        e.target.classList.add("ativo");

    }

});

/*=========================
ADICIONAR CARRINHO
=========================*/

function comprar(){

    let carrinho=

    JSON.parse(localStorage.getItem("carrinho"))||[];

    let item=carrinho.find(i=>i.id==vestido.id);

    if(item){

        item.quantidade++;

    }else{

        carrinho.push({

            id:vestido.id,

            quantidade:1

        });

    }

    localStorage.setItem(

        "carrinho",

        JSON.stringify(carrinho)

    );

    alert("Produto adicionado ao carrinho!");

}

/*=========================
FAVORITO
=========================*/

function favorito(){

    let favoritos=

    JSON.parse(localStorage.getItem("favoritos"))||[];

    if(!favoritos.includes(vestido.id))

        favoritos.push(vestido.id);

    localStorage.setItem(

        "favoritos",

        JSON.stringify(favoritos)

    );

    alert("Adicionado aos favoritos ❤️");

}

const vestidos = [
    {
        id: 1,
        slug: "imperial-red",
        nome: "Imperial Red",
        categoria: "Festa",
        cor: "Vermelho",
        preco: 599.90,
        descricao: "Vestido Imperial Red com camadas e detalhes dourados.",
        tecido: "Seda e renda",
        estoque: 5,
        imagem: "assets/img/vestidodiva.png",
        imagens: [
            "assets/img/vestidodiva.png",
            "assets/img/vestidodiva.png",
            "assets/img/vestidodiva.png"
        ],
        tamanhos: ["P","M","G"]
    },
    {
        id: 2,
        slug: "white-princess",
        nome: "White Princess",
        categoria: "Casamento",
        cor: "Branco",
        preco: 649.90,
        descricao: "Vestido White Princess com saia volumosa e bordados.",
        tecido: "Organza e renda",
        estoque: 3,
        imagem: "assets/img/noivasafada.png",
        imagens: [
            "assets/img/noivasafada.png",
            "assets/img/noivasafada.png"
        ],
        tamanhos: ["P","M","G","GG"]
    },
    {
        id: 3,
        slug: "black-red",
        nome: "Black Red",
        categoria: "Vestidos Longos",
        cor: "Preto/Vermelho",
        preco: 569.90,
        descricao: "Vestido Black Red elegante com fenda lateral.",
        tecido: "Veludo",
        estoque: 4,
        imagem: "assets/img/vermelhopose.png",
        imagens: [
            "assets/img/vermelhopose.png",
            "assets/img/vermelhopose.png"
        ],
        tamanhos: ["P","M","G"]
    },
    {
        id: 4,
        slug: "red-luxury",
        nome: "Red Luxury",
        categoria: "Festa",
        cor: "Vermelho",
        preco: 689.90,
        descricao: "Red Luxury com cauda e pedrarias sofisticadas.",
        tecido: "Tule e bordado",
        estoque: 2,
        imagem: "assets/img/vestidoblanco.png",
        imagens: [
            "assets/img/vestidoblanco.png",
            "assets/img/vestidoblanco.png"
        ],
        tamanhos: ["M","G"]
    }
];
