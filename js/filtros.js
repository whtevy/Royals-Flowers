const catalogo =
    document.getElementById('catalogoProdutos');

const filtroCategoria =
    document.getElementById('filtroCategoria');

const filtroTamanho =
    document.getElementById('filtroTamanho');

const filtroCor =
    document.getElementById('filtroCor');

function criarCard(produto, index){

    return `

    <div class="produto-card">

        <div class="produto-imagem">

            <img
                src="${produto.img}"
                alt="${produto.nome}"
            >

        </div>

        <div class="produto-info">

            <h3>${produto.nome}</h3>

            <p>
                <strong>Categoria:</strong>
                ${produto.categoria}
            </p>

            <p>
                <strong>Tamanho:</strong>
                ${produto.tamanho}
            </p>

            <p>
                <strong>Cor:</strong>
                ${produto.cor}
            </p>

            <p>
                <strong>Tecido:</strong>
                ${produto.tecido}
            </p>

            <a
                href="produto.html?id=${index}"
                class="btn-produto"
            >
                Ver Mais
            </a>

        </div>

    </div>

    `;
}

function renderizarProdutos(lista){

    if(!catalogo) return;

    catalogo.innerHTML = '';

    if(lista.length === 0){

        catalogo.innerHTML = `
            <p class="sem-produtos">
                Nenhum vestido encontrado.
            </p>
        `;

        return;
    }

    lista.forEach((produto, index) => {

        catalogo.innerHTML += criarCard(
            produto,
            index
        );

    });

}

function filtrarProdutos(){

    const categoria =
        filtroCategoria
        ?
        filtroCategoria.value
        :
        'todos';

    const tamanho =
        filtroTamanho
        ?
        filtroTamanho.value
        :
        'todos';

    const cor =
        filtroCor
        ?
        filtroCor.value
        :
        'todos';

    const filtrados = produtos.filter(produto => {

        const categoriaMatch =
            categoria === 'todos' ||
            produto.categoria === categoria;

        const tamanhoMatch =
            tamanho === 'todos' ||
            produto.tamanho === tamanho;

        const corMatch =
            cor === 'todos' ||
            produto.cor === cor;

        return (
            categoriaMatch &&
            tamanhoMatch &&
            corMatch
        );

    });

    renderizarProdutos(filtrados);

}

if(filtroCategoria){

    filtroCategoria.addEventListener(
        'change',
        filtrarProdutos
    );

}

if(filtroTamanho){

    filtroTamanho.addEventListener(
        'change',
        filtrarProdutos
    );

}

if(filtroCor){

    filtroCor.addEventListener(
        'change',
        filtrarProdutos
    );

}

renderizarProdutos(produtos);