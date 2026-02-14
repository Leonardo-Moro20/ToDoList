let anotacoes = []
let campo = document.getElementById('anotacao')
let lista = document.getElementById('lista')
let permitir = true
let botao = document.getElementById('enviar')


lista.addEventListener("click", (e) => {
    if (e.target.classList.contains("botaoitem")) {
        let itemlista = e.target.dataset.value
        anotacoes[itemlista].status = !anotacoes[itemlista].status
        mostrarLista()
    }
});

lista.addEventListener("click", (e) => {
    if (e.target.classList.contains("botaoExcluir")) {
        let itemlista = e.target.dataset.value
        anotacoes.splice(itemlista, 1)
        console.log(anotacoes, itemlista)
        mostrarLista()
    }
});

function enviar() {

    if (campo.value === '') {
        permitir = false,
            alert("MMIIIIIAAAAAUUUU")
    } else {
        permitir = true
        anotacoes.push({ mensagem: campo.value, status: false })
        mostrarLista()
        campo.value = ''
    }


}

function mostrarLista() {
    lista.innerHTML = "";
    anotacoes.forEach((item, key) => {
        let itemli = document.createElement("li")
        let botaoNovo = document.createElement('button')
        botaoNovo.textContent = "✓"
        botaoNovo.setAttribute('data-value', key)
        botaoNovo.className = 'botaoitem';
        if (item.status) itemli.classList.add("feito");

        let botaoExluir = document.createElement('button')
        botaoExluir.textContent = "x"
        botaoExluir.setAttribute('data-value', key)
        botaoExluir.className = 'botaoExcluir';
        itemli.append(item.mensagem, botaoNovo, botaoExluir);



        lista.appendChild(itemli);

    })
}

