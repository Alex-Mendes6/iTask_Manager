"use strict";
class Tarefa {
    titulo;
    descricao;
    data;
    constructor(tituloRecebido, descricaoRecebida) {
        this.titulo = tituloRecebido;
        this.descricao = descricaoRecebida;
        this.data = new Date();
    }
}
const btn = document.getElementById('btnAdicionar');
btn.addEventListener('click', (event) => {
    alert('Clicou!');
});
