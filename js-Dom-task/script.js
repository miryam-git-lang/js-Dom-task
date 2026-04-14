const btnToplama = document.querySelector('.Toplama button');

btnToplama.addEventListener('click', function () {
    const number1Field = document.getElementById('number1');
    const number2Field = document.getElementById('number2');
    const resultField = document.getElementById('result');

    const number1 = Number(number1Field.value);
    const number2 = Number(number2Field.value);

    resultField.value = number1 + number2;
});

const btnCixma = document.querySelector('.Cixma button');

btnCixma.addEventListener('click', function () {
    const number1Field = document.getElementById('number1');
    const number2Field = document.getElementById('number2');
    const resultField = document.getElementById('result');

    const number1 = Number(number1Field.value);
    const number2 = Number(number2Field.value);

    resultField.value = number1 - number2;
});

const btnVurma = document.querySelector('.Vurma button');

btnVurma.addEventListener('click', function () {
    const number1Field = document.getElementById('number1');
    const number2Field = document.getElementById('number2');
    const resultField = document.getElementById('result');

    const number1 = Number(number1Field.value);
    const number2 = Number(number2Field.value);

    resultField.value = number1 * number2;
});

const btnBolme = document.querySelector('.Bolme button');

btnBolme.addEventListener('click', function () {
    const number1Field = document.getElementById('number1');
    const number2Field = document.getElementById('number2');
    const resultField = document.getElementById('result');

    const number1 = Number(number1Field.value);
    const number2 = Number(number2Field.value);

    resultField.value = number1 / number2;

});
