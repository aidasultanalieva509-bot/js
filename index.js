const nameInput = document.getElementById('name');
const destinationSelect = document.getElementById('destination');
const ticketsInput = document.getElementById('tickets');
const btn = document.getElementById('btn');
const status = document.getElementById('status');
const hello = document.getElementById('hello');

const resultContainer = document.createElement('div');
document.body.appendChild(resultContainer);
resultContainer.style.marginTop = '30px';

nameInput.addEventListener('input', function () {
    hello.textContent = "Привет, " + nameInput.value + "!";
});

btn.addEventListener("mouseover", function () {
    status.textContent = 'Вы готовы купить билет?';
    status.style.color = 'orange';
});

btn.addEventListener('dblclick', function () {
    status.textContent = 'Вы купили VIP-билет';
    status.style.color = '#BA55D3';
});

btn.addEventListener('click', function () {
    const name = nameInput.value.trim();
    const destination = destinationSelect.value;
    const tickets = parseInt(ticketsInput.value);

    if (!name || !destination || isNaN(tickets) || tickets <= 0) {
        alert('Пожалуйста, заполните все поля корректно!');
        status.textContent = 'Ошибка: не все поля заполнены';
        status.style.color = 'red';
        return;
    }

    status.textContent = `Вы купили ${tickets} билет(а/ов) в ${destination}`;
    status.style.color = 'green';

   const row = document.createElement('div');
row.classList.add('ticket-row'); 


    const nameCell = document.createElement('div');
    nameCell.textContent = `Имя: ${name}`;

    const destinationCell = document.createElement('div');
    destinationCell.textContent = `Направление: ${destination}`;

    const ticketsCell = document.createElement('div');
    ticketsCell.textContent = `Билетов: ${tickets}`;

    row.appendChild(nameCell);
    row.appendChild(destinationCell);
    row.appendChild(ticketsCell);

    resultContainer.appendChild(row);
});
