function sortear() {

    let quantInput = document.getElementById('quant').value;
    let num1input = document.getElementById('num1').value;
    let num2input = document.getElementById('num2').value;
    let res = []

    if (quantInput == "" || num1input == "" || num2input == "") {
        window.alert('Preencha todos os campos!')
        return;
    }

    let quant = Number(document.getElementById('quant').value);
    let num1 = Number(document.getElementById('num1').value);
    let num2 =Number(document.getElementById('num2').value);
    let sorteado;

    if (num1 >= num2) {
        window.alert('O valor inicial precisa ser inferior ao valor final!')
    } else if (quant > num2 - num1 + 1) {
        window.alert('A quantidade de números é maior do que o intervalo informado!')
    } else {

        while (res.length < quant) {
            sorteado = Math.floor(Math.random() * (num2 - num1 + 1)) + num1;
            if (res.indexOf(sorteado) == -1) {
                res.push(sorteado);
            }
        }
        let divRes = document.getElementById('res');
        divRes.innerHTML = res.join(' - ');
    }
}

function limpar() {
    let quant = document.getElementById('quant');
    let num1 = document.getElementById('num1');
    let num2 = document.getElementById('num2');
    let res = document.getElementById('res');

    quant.value = "";
    num1.value = "";
    num2.value = "";
    res.innerHTML = "";
}