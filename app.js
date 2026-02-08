


function increment() {
    let counterValue = document.querySelector('.counter-value');
    let currentValue = parseInt(counterValue.textContent);
    counterValue.textContent = currentValue + 1;
}

function decrement() {
    let counterValue = document.querySelector('.counter-value');
    let currentValue = parseInt(counterValue.textContent);
    counterValue.textContent = currentValue - 1;
    if (currentValue <= 0) {
        counterValue.textContent = 0;
    }
}

function reset() {
    let counterValue = document.querySelector('.counter-value');
    counterValue.textContent = 0;
}

