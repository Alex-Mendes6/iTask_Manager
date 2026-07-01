class Tarefa {
    titulo: string;
    descricao: string;
    data: Date;

    constructor(tituloRecebido: string, descricaoRecebida: string) {
        this.titulo = tituloRecebido;
        this.descricao = descricaoRecebida;
        this.data = new Date(); 
    }
}

const btn = document.getElementById('btnAdicionar') as HTMLInputElement;
btn.addEventListener('click', (event: MouseEvent) => {
    alert('Clicou!');
});