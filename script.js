document.addEventListener("DOMContentLoaded", function() {
    const grid = document.getElementById("rifa-grid");
    const modal = document.getElementById("modal");
    const modalCloseBtn = document.getElementById("modal-close-btn");
    const numeroSelecionadoSpan = document.getElementById("numero-selecionado");

    const TOTAL_NUMEROS = 200;
    
    // Pega a lista de números vendidos do arquivo JSON
    // (Vamos usar um fetch para carregar o JSON dinamicamente)
    fetch('rifa-status.json')
        .then(response => response.json())
        .then(data => {
            const numerosVendidos = data.numerosVendidos;
            gerarGrid(numerosVendidos);
        })
        .catch(error => {
            console.error('Erro ao carregar o JSON:', error);
            // Se der erro, gera o grid sem números vendidos
            gerarGrid([]);
        });


    function gerarGrid(numerosVendidos) {
        for (let i = 1; i <= TOTAL_NUMEROS; i++) {
            const numeroDiv = document.createElement("div");
            numeroDiv.classList.add("numero");

            // Formata o número para ter 2 ou 3 dígitos (ex: 01, 02, 120)
            numeroDiv.innerText = i.toString().padStart(2, '0'); 

            if (numerosVendidos.includes(i)) {
                // Se o número está na lista de "vendidos"
                numeroDiv.classList.add("vendido");
            } else {
                // Se o número está "disponível"
                numeroDiv.classList.add("disponivel");
                numeroDiv.addEventListener("click", function() {
                    abrirModal(i);
                });
            }
            grid.appendChild(numeroDiv);
        }
    }

    function abrirModal(numero) {
        numeroSelecionadoSpan.innerText = numero.toString().padStart(2, '0');
        modal.style.display = "block";
    }

    // Fecha o modal ao clicar no "X"
    modalCloseBtn.onclick = function() {
        modal.style.display = "none";
    }

    // Fecha o modal ao clicar fora dele
    window.onclick = function(event) {
        if (event.target == modal) {
            modal.style.display = "none";
        }
    }
});