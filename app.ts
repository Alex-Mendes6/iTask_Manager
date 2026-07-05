let listaTarefas: Tarefa[] = []; // variavel global da lista de tarefas

class Tarefa {
    id: number;
    titulo: string;
    descricao: string;
    data: string;
    concluida: boolean;

    constructor(tituloRecebido: string, descricaoRecebida: string) {
        this.titulo = tituloRecebido;
        this.descricao = descricaoRecebida;
        this.data = new Date().toLocaleString(); 
        this.concluida = false;
        this.id = Date.now() + Math.random();
    }

    adicionar(listaTarefas: Tarefa[]) {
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
        li.appendChild(label);

        const liPai = checkbox.parentElement as HTMLLIElement; // salvando o elemento pai do checkbox
        const labelFilho = liPai.querySelector('label') as HTMLLabelElement; // obtendo o label dentro do liPai

        // conferindo o estado atual da checkbox
        checkbox.checked = this.concluida;
        if (checkbox.checked) {
            labelFilho.style.textDecoration = 'line-through';
        }
        
        // atualizando o estado quando a checkbox e alterada
        checkbox.addEventListener('change', () => {
            this.concluida = checkbox.checked;
            if (this.concluida) {
                labelFilho.style.textDecoration = 'line-through';
            } else {
                labelFilho.style.textDecoration = '';
            }
            salvarTarefas(listaTarefas);
        });

        // criando um elemento botao para remover as tarefas
        const btnRemover = document.createElement('button');
        btnRemover.textContent = 'Remover';
        btnRemover.addEventListener('click', () => {
            removerTarefa(this.id); // função que remove pelo id
        });
        li.appendChild(btnRemover);

        return li;
    }   
}

// logica para adicionar uma tarefa usando os textos contidos nos inputs apos clicar no botao
const form = document.getElementById('meuForm') as HTMLFormElement;
form.addEventListener('submit', (evento) => {
    // impedindo a pagina de ser recarregada apos clicar no botao
    evento.preventDefault();

    if(!form.checkValidity()){
        return;
    }

    // criando a tarefa usando os elementos dos inputs e adicionando-a na lista
    const inputTitulo = document.getElementById('titulo') as HTMLInputElement;
    const inputDescricao = document.getElementById('descricao') as HTMLInputElement;
    const novaTarefa = new Tarefa(inputTitulo.value, inputDescricao.value);
    document.getElementById('tarefas')?.appendChild(novaTarefa.adicionar(listaTarefas));

    // salvando a nova tarefa no array global
    listaTarefas.push(novaTarefa);
    salvarTarefas(listaTarefas);

    // limpando os dois campos do form apos ele ser enviado
    const formTitulo = document.getElementById('titulo') as HTMLInputElement;
    const formDescricao = document.getElementById('descricao') as HTMLInputElement;
    formTitulo.value = '';
    formDescricao.value = '';
});

// funcoes que garantem a logica de persistencia das tarefas adicionadas
function carregarTarefa() {
    const dadosSalvos = JSON.parse(localStorage.getItem('tarefas') || '[]'); // verifica os dados salvos no localStorage
    return dadosSalvos.map((tarefa: any) => Object.assign(new Tarefa('', ''), tarefa)); // retornando o array de Tarefa
}

function salvarTarefas(listaTarefas: Tarefa[]) {
    localStorage.setItem("tarefas", JSON.stringify(listaTarefas)); // salvando o vetor tarefas no localStorage
}

function renderizar(listaTarefas: Tarefa[]) {
    const ul = document.getElementById('tarefas') as HTMLUListElement;
    ul.innerHTML = '';
    for (let i = 0; i < listaTarefas.length; i++) {
        const tarefa: Tarefa = listaTarefas[i];
        ul?.appendChild(tarefa.adicionar(listaTarefas)); // adicionando as tarefas salvas na lista
    }
}

listaTarefas = carregarTarefa(); // atualizando o vetor tarefas
renderizar(listaTarefas); // renderizando as tarefas

// funcao para remover uma tarefa da lista
function removerTarefa(id: number) {
    const index = listaTarefas.findIndex(tarefa => tarefa.id === id);
    if (index !== -1) {
        listaTarefas.splice(index, 1);
        salvarTarefas(listaTarefas);
        renderizar(listaTarefas);
    }
}