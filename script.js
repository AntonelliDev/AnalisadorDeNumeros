let valores = []; //Aqui declaramos o array vazio pois ele deve ser reiniciado a cada vez que a função for chamada
const numeros = document.querySelector('.inputnumero');
const select = document.querySelector('.selectnumeros');
const res = document.querySelector('.textoabaixo');

function adicionarnumeros() {
    const num = Number(numeros.value);
    if (num < 1 || num > 100 || numeros.value.length == 0) {
        alert(`Número inválido ou fora do intervalo (1 a 100).`);
    } else if (valores.indexOf(num) != -1) {
        alert(`Número já adicionado.`);
    } else {
        if (valores.length === 0) {
        select.innerHTML = ''; //Limpa o select na primeira adição
    }
        numeros.value = ''; //Limpa o campo de entrada após adicionar o número
        valores.push(num); //Adiciona o número ao array
        let item = document.createElement('option'); //Cria um novo elemento option
        item.text = `Valor ${num} adicionado.`;
        select.appendChild(item); //Adiciona o item ao select
    }
}

function finalizar() {
    if (valores.length == 0) {
        alert(`Adicione pelo menos um número antes de finalizar`)
    } else {

        let total = valores.length;
        let maior = valores[0];
        let menor = valores[0];
        let soma = 0
        let media = 0
        for (let pos in valores) {
            soma += valores[pos]
            if (valores[pos] > maior)
                maior = valores[pos] //Ele vai ler UM POR UM e ver qual é maior e jogar na let
            if (valores[pos] < menor)
                menor = valores[pos] //Ele vai ler UM POR UM e ver qual é maior e jogar na let
        }
        select.innerHTML = '';

        let vazio = document.createElement('option') //cria um option que mostra outro texto
        vazio.text = 'Digite mais números!!!'
        select.appendChild(vazio);

        media = soma / total
        res.innerHTML = `Ao todo, temos ${valores.length} valores cadstrados
        <p>O maior valor definido foi ${maior} 
        <p>O menor valor definido foi ${menor} 
        <p>A soma dos valores é ${soma}
        <p>A média dos valores é ${media.toFixed(2).replace('.', ',')}`;
    }
}