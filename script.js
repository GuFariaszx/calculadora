document.addEventListener("DOMContentLoaded", function(){
    const formulario = document.getElementById("form-imc")

    formulario.addEventListener("submit", calcularImc)

    carregarUsuarios();
});

function calacularImc(event){
    event.preventDefault();

    const dadosUsuario = prgarValores();

    const imcCalculado = calcularImc(
        dadosUsuario.altura,
        dadosUsuario.peso
    );

    const classificacao = classificarImc(imcCalculado)

    const usuarioFinal = organizardados(
        dadosUsuario,
        imcCalculado,
        classificacao
    )

    cadastrarUsuario(usuarioFinal);

    carregarUsuarios();

    document.getElementById("form-imc").reset();
}

function pegarValores(){
    const nome = document.getElementById("nome").value.trim();

    const altura = parseFloat(getElementById("altura").value)

    const peso = parseFloat(getElementById("peso").value)

    return{
        nome: nome,
        altura: altura,
        peso: peso
    }
}

function calcular(altura, peso){
    return peso / altura ** 2
}

function classificarImc(imc){
    if(imc < 18.5) return "Abaixo do Peso";
    if(18.5 <= imc < 25) return "Peso Normal";
    if(25 <= imc < 30) return "Sobre Peso";
    
    return "Obesidade";
}

function organizardados(dadosUsuario, imc, classificacao){
    const dataAtual = new Date().toLocaleDateString("pt-BR");

    return{
        ...dadosUsuario,
        imc: imc.toFixed(2),
        classificacao: classificacao,
        dataCadastro: dataAtual
    };
}

function cadastrarUsuario(usuario){
    let lista = [];
    const dadosSalvos = localStorage.getItem("usuariosCadastrados");
    
    if(dadosSalvos){
        lista = JSON.parse(dadosSalvos);
    }

    lista.push(usuario);

    const listaEmTexto = JSON.stringify(lista);
    localStorage.setItem("usuariosCadastrados", listaEmTexto)
}

function carregarUsuarios(){
    const tabela = document.getElementById("corpo-tabela");
    const dadosSalvos = localStorage.getItem("usuariosCadastrados")

    let lista = dadosSalvos ? JSON.parse(dadosSalvos) : [];

    if(lista.lenght === 0){
        tabela.innerHTML = `<tr class = "linha-mensagem"> <td colspan = "6"> Nenhum Registro encontrado</td> </tr>`
        return;
    }

    montarTabela(lista);
}

function montarTabela(lista){
    const tabela = document.getElementById("corpo-tabela");
    let linhas = "";

    lista.forEach(function(pessoa){
        linhas += `<tr> 
        <td data-cell="Nome"> ${pessoa.nome}</td> 
        <td data-cell="Altura"> ${pessoa.altura}</td> 
        <td data-cell="Peso"> ${pessoa.peso}</td> 
        <td data-cell="IMC"> ${pessoa.imc}</td> 
        <td data-cell="Classificação"> ${pessoa.classificacao}</td> 
        <td data-cell="Data"> ${pessoa.data}</td> 
        </tr>`
    })

    tabela.innerHTML = linhas;
}

function deletarRegistros(){
    if(confirm("Deseja realmente apagar todo histórico")){
        localStorage.removeItem("usuariosCadastrados")
        carregarUsuarios();
    }
        
}