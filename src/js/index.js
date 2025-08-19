// Seleciona elementos principais
const botaoFiltrar = document.querySelector('.btn-filtrar');
const inputCategoria = document.querySelector('#categoria');
const inputPreco = document.querySelector('#preco');
const cartas = document.querySelectorAll('.carta');

// Função que aplica os filtros
function aplicarFiltros() {
  const categoriaSelecionada = inputCategoria.value.trim().toLowerCase();
  const precoMaximoSelecionado = parseFloat(inputPreco.value) || Infinity;

  cartas.forEach(carta => {
    const categoriaCarta = carta.dataset.categoria.toLowerCase();
    const precoCarta = parseFloat(carta.dataset.preco);

    const categoriaValida = !categoriaSelecionada || categoriaCarta === categoriaSelecionada;
    const precoValido = precoCarta <= precoMaximoSelecionado;

    if (categoriaValida && precoValido) {
      mostrarCarta(carta);
    } else {
      esconderCarta(carta);
    }
  });
}

// Funções auxiliares
function mostrarCarta(carta) {
  carta.classList.add('mostrar');
  carta.classList.remove('esconder');
}

function esconderCarta(carta) {
  carta.classList.add('esconder');
  carta.classList.remove('mostrar');
}

// Evento no botão
botaoFiltrar.addEventListener("click", aplicarFiltros);
