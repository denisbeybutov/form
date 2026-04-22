// переменные
const firstNameSel = document.querySelector('#first-name');
const lastNameSel = document.querySelector('#last-name');
const emailSel = document.querySelector('#email');
const generalSel = document.querySelector('#general');
const supportSel = document.querySelector('#support');
const messageSel = document.querySelector('#message');
const checkboxSel = document.querySelector('#checkbox');

const form = document.querySelector('#form');
const submit = document.querySelector('#form__submit');
const data = {
    firstName: '',
    lastName: '',
    email: '',
    queryType: 0,
    message: '',
    checkbox: false
}

// функции
function saveFirstName(event){
    console.log(event.target.value);
    data.firstName = event.target.value;
}
function saveLastName(event) {
    console.log(event.target.value);
    data.lastName = event.target.value;
}

function saveEmail(event){
    console.log(event.target.value);
    data.email = event.target.value;
}

function saveQueryTypeGeneral(event){
    console.log(event.target.id, '1')
    data.queryType = 1;
    
}
function saveQueryTypeSupport(event){
    console.log(event.target.id,'2')
    data.queryType = 2;
}

function saveMessage(event) {
    console.log(event.target.value);
    data.message = event.target.value;
}

function saveCheckbox(event){
    console.log(event.target.checked);
    data.checkbox = event.target.checked;
}

function outputData(){
    
    console.log(data);
}

function cancelSendData(event){
    event.preventDefault();
    console.log('отмена отправки формы')
}
// программа

form.addEventListener('submit', cancelSendData);

firstNameSel.addEventListener('change', saveFirstName);
lastNameSel.addEventListener('change', saveLastName);
emailSel.addEventListener('change', saveEmail);
generalSel.addEventListener('change', saveQueryTypeGeneral);
supportSel.addEventListener('change', saveQueryTypeSupport);
messageSel.addEventListener('change', saveMessage);
checkboxSel.addEventListener('change', saveCheckbox);

submit.addEventListener('click', outputData);