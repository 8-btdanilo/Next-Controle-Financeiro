//Criar Listas.
let valores = []
let tipos = []
let desc = []
//Ao carregar a pagina, mostra nosso saldo atual.
window.onload = () => atualizarSaldo()

//Atualizar tabela.
function atualizarTabela(){
    //Pegar o valor da tabela.
    const tabela = document.getElementById("tabelaBody")
    tabela.innerHTML = ""

    //Percorrer todos os itens salvos e criar uma linha para cada.
    for(let i = 0; i<valores.length; i++){
        tabela.innerHTML +=  `
        <tr>
            <td>${valores[i]}</td>
            <td>${tipos[i]}</td>
            <td>${desc[i]}</td>
            <td><button onclick = "removerItem(${i})">remover Item</button></td>
            </tr>
        `
    }
    atualizarSaldo()

}
function atualizarSaldo(){
    let saldo = 0

    //Para cada item, soma se for receita e subtrai se for despesa.
    for(let i = 0; i < valores.length; i++){
        if(tipos[i] === "receita"){
            saldo += valores[i]
        }
        else{
            saldo -= valores[i]
        }
    }
    //Mostrar nosso saldo
    const box = document.getElementById("saldoBox")
    box.textContent = `Saldo: R$ ${saldo.toFixed(2)}`
    //Cor verde para positivo, e vermelho para negativo.
    box.style.color = saldo >= 0 ?"#7CFC7C" : "#ff4C4C"
}
function salvarItem(){
    const inputValor = document.getElementById("valorInput").value
    const inputDesc = document.getElementById("descricaoInput").value
    const inputTipo = document.getElementById("tipoInput").value
    if(inputValor == "" || inputDesc == "" ){
        alert ("Campo vazio, por gentileza digite um valor.")
        return
    }
    valores.push(Number(inputValor))
    tipos.push(inputTipo)
    desc.push(inputDesc)

    atualizarTabela();
    inputValor.value = ""
    inputDesc.value = ""
    inputTipo.value = ""
}
function removerItem(index){
    valores.splice(index, 1);
    tipos.splice(index, 1);
    desc.splice(index, 1);
    atualizarTabela()
}