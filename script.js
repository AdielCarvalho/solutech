const input = document.querySelector("#buscarID");
const btnPost = document.querySelector("#btn1");
const btnBuscarTodos = document.querySelector("#btnBuscar");
const resultado= document.querySelector('#resultado');
const criarTitulo = document.querySelector('#titulo');
const criarConteudo = document.querySelector("#conteudo")
const btnCriarPost = document.querySelector('#criar');
const novoID = document.querySelector('#novoID');
const novoTitulo = document.querySelector('#novoTitulo');
const btnAtualizar = document.querySelector('#atualizar');
const apagar = document.querySelector("#deletarPost");
const btnDeletar = document.querySelector("#btnDeletar");

btnPost.addEventListener('click', pesquisarID );
btnBuscarTodos.addEventListener('click', buscarTodosPosts);
btnCriarPost.addEventListener('click', novoPost);
btnAtualizar.addEventListener('click', atualizarPost)
btnDeletar.addEventListener('click', deletarPost)


//Função para a questão 0
function pesquisarID(){
    const pesquisa = input.value.toLowerCase().trim();
    
    if(pesquisa ===""){
        console.log("Resultado inválido")
        resultado.innerHTML = "Digite um ID"
    }


   fetch(`https://jsonplaceholder.typicode.com/posts/${pesquisa}`)
        .then((resposta) => resposta.json())
        .then((dados) =>{
    resultado.innerHTML = `
    <h2> ID: ${dados.id}</h2>
    <h2> Título: ${dados.title}</h2>
    
    `
  } );
   
}

//Função para a questçao 1
function buscarTodosPosts(){
    fetch(`https://jsonplaceholder.typicode.com/posts/`)
        .then((resposta) => resposta.json())
        .then((dados) =>{
    resultado.innerHTML = JSON.stringify(dados);//stringify converte arquivos JSON para texto
       
    
});

}

function novoPost(){
  fetch(`https://jsonplaceholder.typicode.com/posts`, {
  method: 'POST',
  body: JSON.stringify({
    title: criarTitulo.value,
    body: criarConteudo.value,
    userId: 1,
  }),
  headers: {
    'Content-type': 'application/json; charset=UTF-8',
  },
})
  .then((resposta) => resposta.json())
  .then((dados) => {
    resultado.innerHTML = `
    <h2>Título: ${dados.title} </h2>
    <h2>Conteúdo: ${dados.body} </h2>
    `
  });

}

function atualizarPost(){
    const id = novoID.value;
    const titulo = novoTitulo.value;

    if(id === "" || titulo === ""){
        resultado.innerHTML = "Preencha todos os campos!";
        return;
    }

  fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
  method: 'PATCH',
  body: JSON.stringify({
    id: id,
    title: titulo,
  }),
  headers: {
    'Content-type': 'application/json; charset=UTF-8',
  },
})
.then((response) => response.json())
.then((dados) => {
  resultado.innerHTML = `
  <p><strong>Post atualizado com sucesso</strong></p>
  <h2>ID: ${dados.id} </h2>
  <h2>Título: ${dados.title} </h2>
  `
  
  
});
}

function deletarPost(){
  console.log(apagar.value)
  fetch(`https://jsonplaceholder.typicode.com/posts/${apagar.value}`, {
    method: 'DELETE',
  })
  .then((response) => console.log(response))


  resultado.innerHTML = `<h2>Post Deletado com sucesso</h2>`
}


