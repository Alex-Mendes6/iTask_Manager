class Tarefa {
    titulo: string;
    descricao: string;
    data: string;

    constructor(tituloRecebido: string, descricaoRecebida: string) {
        this.titulo = tituloRecebido;
        this.descricao = descricaoRecebida;
        this.data = new Date().toLocaleString(); 
    }

    adicionar() {
        // criando a estutura basica do elemento 'checkbox'
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.id = Date();

        // criando um 'label' para facil identificacao do elemento 'checkbox'
        const label = document.createElement('label');
        label.htmlFor = checkbox.id;
        label.innerHTML = `<strong>${this.titulo}</strong>: ${this.descricao} (${this.data})`;

        // adicionando os elementos 'checkbox' e 'label' em um elemento 'li'
        const li = document.createElement('li');
        
        li.appendChild(checkbox);
        checkbox.addEventListener('change', () => {
            const liPai = checkbox.parentElement as HTMLLIElement;
            if (checkbox.checked == true) {
                liPai.style.textDecoration = 'line-through';
            } else if (checkbox.checked == false) {
                liPai.style.textDecoration = '';
            }
        });

        li.appendChild(label);

        return li;
    }   
}

// logica para adicionar uma tarefa usando os textos contidos nos inputs apos clicar no botao
const btn = document.getElementById('botao') as HTMLButtonElement;
btn.addEventListener('click', (event: MouseEvent) => {
    const inputTitulo = document.getElementById('titulo') as HTMLInputElement;
    const inputDescricao = document.getElementById('descricao') as HTMLInputElement;
    const novaTarefa = new Tarefa(inputTitulo.value, inputDescricao.value);
    document.getElementById('tarefas')?.appendChild(novaTarefa.adicionar());
});

const form = document.getElementById('meuForm') as HTMLFormElement;
form.addEventListener('submit', (evento) => {
    // impedindo a pagina de ser recarregada apos clicar no botao
    evento.preventDefault();

    // limpando os dois campos do form apos ele ser enviado
    const formTitulo = document.getElementById('titulo') as HTMLInputElement;
    const formDescricao = document.getElementById('descricao') as HTMLInputElement;
    formTitulo.value = '';
    formDescricao.value = '';
    console.log('Valores após limpeza:', formTitulo.value, formDescricao.value);
});
