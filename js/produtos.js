/*======================================
        ROYALS FLOWERS
          PRODUTOS.JS
=======================================*/

// Support both `.products-grid` and `.grid` selectors used across pages
const grid = document.querySelector(".products-grid") || document.querySelector('.grid');

const inputPesquisa = document.querySelector("#pesquisa");

const filtroCategoria = document.querySelector("#categoria");

const filtroCor = document.querySelector("#cor");

const filtroPreco = document.querySelector("#ordenar");

/*============================
CARREGAR PRODUTOS
=============================*/

function carregarProdutos(lista){

    if(!grid) return;

    grid.innerHTML="";

    if(lista.length===0){

        grid.innerHTML=`
            <div class="sem-produtos">
                <h2>Nenhum vestido encontrado.</h2>
            </div>
        `;

        return;
    }

    lista.forEach(produto=>{

        grid.innerHTML+=`

        <article class="product-card">

            <div class="product-image">

                <img src="${produto.imagem}" alt="${produto.nome}">

                <button
                class="favorite"
                onclick="favoritar(${produto.id})">

                    ♥

                </button>

            </div>

            <div class="product-info">

                <span>

                    ${produto.categoria}

                </span>

                <h3>

                    ${produto.nome}

                </h3>

                <p>

                    ${produto.descricao}

                </p>

                <strong>

                    R$ ${produto.preco.toFixed(2).replace(".",",")}

                </strong>

                <div class="product-buttons">

                    <a href="produto.html?id=${produto.id}">
                        Ver detalhes
                    </a>

                    <button onclick="adicionarCarrinho(${produto.id})">

                        Comprar

                    </button>

                </div>

            </div>

        </article>

        `;

    });

}

carregarProdutos(vestidos);

/*============================
PESQUISA
=============================*/

function pesquisar(){

    let texto=inputPesquisa.value.toLowerCase();

    let resultado=vestidos.filter(produto=>{

        return produto.nome.toLowerCase().includes(texto)

        ||

        produto.categoria.toLowerCase().includes(texto)

        ||

        produto.cor.toLowerCase().includes(texto);

    });

    carregarProdutos(resultado);

}

if(inputPesquisa){

inputPesquisa.addEventListener("keyup",pesquisar);

}

/*============================
FILTRO CATEGORIA
=============================*/

function filtrarCategoria(){

    let valor=filtroCategoria.value;

    if(valor==="todos"){

        carregarProdutos(vestidos);

        return;

    }

    let lista=vestidos.filter(item=>item.categoria===valor);

    carregarProdutos(lista);

}

if(filtroCategoria){

filtroCategoria.addEventListener("change",filtrarCategoria);

}

/*============================
FILTRO COR
=============================*/

function filtrarCor(){

    let valor=filtroCor.value;

    if(valor==="todos"){

        carregarProdutos(vestidos);

        return;

    }

    let lista=vestidos.filter(item=>item.cor===valor);

    carregarProdutos(lista);

}

if(filtroCor){

filtroCor.addEventListener("change",filtrarCor);

}

/*============================
ORDENAR
=============================*/

function ordenar(){

    let lista=[...vestidos];

    switch(filtroPreco.value){

        case "menor":

            lista.sort((a,b)=>a.preco-b.preco);

        break;

        case "maior":

            lista.sort((a,b)=>b.preco-a.preco);

        break;

        case "nome":

            lista.sort((a,b)=>a.nome.localeCompare(b.nome));

        break;

    }

    carregarProdutos(lista);

}

if(filtroPreco){

filtroPreco.addEventListener("change",ordenar);

}

/*============================
FAVORITOS
=============================*/

function favoritar(id){

    let favoritos=

    JSON.parse(localStorage.getItem("favoritos"))||[];

    if(!favoritos.includes(id)){

        favoritos.push(id);

    }

    localStorage.setItem(

        "favoritos",

        JSON.stringify(favoritos)

    );

    alert("Vestido adicionado aos favoritos ❤️");

}

/*============================
CARRINHO
=============================*/

function adicionarCarrinho(id){

    let carrinho=

    JSON.parse(localStorage.getItem("carrinho"))||[];

    let item=carrinho.find(produto=>produto.id===id);

    if(item){

        item.quantidade++;

    }else{

        carrinho.push({

            id:id,

            quantidade:1

        });

    }

    localStorage.setItem(

        "carrinho",

        JSON.stringify(carrinho)

    );

    mostrarToast();

}

/*============================
TOAST
=============================*/

function mostrarToast(){

    let toast=document.createElement("div");

    toast.className="toast";

    toast.innerHTML="✔ Produto adicionado ao carrinho";

    document.body.appendChild(toast);

    setTimeout(()=>{

        toast.classList.add("show");

    },50);

    setTimeout(()=>{

        toast.classList.remove("show");

    },2500);

    setTimeout(()=>{

        toast.remove();

    },3000);

}

const botoes = document.querySelectorAll(".sizes button");

botoes.forEach(botao=>{

    botao.addEventListener("click",()=>{

        botoes.forEach(b=>b.classList.remove("active"));

        botao.classList.add("active");

    });

});