// переменные
const firstNameSel = document.querySelector('#first-name');
const lastNameSel = document.querySelector('#last-name');
const emailSel = document.querySelector('#email');
const generalSel = document.querySelector('#general');
const supportSel = document.querySelector('#support');
const messageSel = document.querySelector('#message');
const checkboxSel = document.querySelector('#checkbox');
const queryError = document.querySelector('.query-type__error');
const formError = document.querySelector('.form__error');

const form = document.querySelector('#form');
const submit = document.querySelector('#form__submit');
const modal = document.querySelector('#modal');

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
    // console.log(event.target.value);
    data.firstName = event.target.value;
}
function saveLastName(event) {
    // console.log(event.target.value);
    data.lastName = event.target.value;
}

function saveEmail(event){
    // console.log(event.target.value);
    data.email = event.target.value;
}

function saveQueryTypeGeneral(event){
    // console.log(event.target.id, '1')
    data.queryType = 1;
    
}
function saveQueryTypeSupport(event){
    // console.log(event.target.id,'2')
    data.queryType = 2;
}

function saveMessage(event) {
    // console.log(event.target.value);
    data.message = event.target.value;
}

function saveCheckbox(event){
    // console.log(event.target.checked);
    data.checkbox = event.target.checked;
}

function sendData(){
    this.blur();
    let flag = false;
    
    if(data.firstName === '' ||
       data.firstName.length < 5 ||
       data.firstName.length > 30 ||
       /['@#$%&*()_+=]/.test(data.firstName)
    ) {
        
        firstNameSel.classList.add('input-error');
        firstNameSel.nextElementSibling.classList.remove('hidden');   
        flag = true;    
    } 

    if(data.lastName === '' ||
       data.lastName.length < 5 ||
       data.lastName.length > 30 ||
       /['@#$%&*()_+=]/.test(data.lastName)
    ){
        
        lastNameSel.classList.add('input-error');
        lastNameSel.nextElementSibling.classList.remove('hidden');  
        flag = true;
    }

    if(data.email === '' ||
       data.email.length < 5 ||
       data.email.length > 30 ||
       /['#$%&*()_+=]/.test(data.email)
    ){
        
        emailSel.classList.add('input-error');
        emailSel.nextElementSibling.classList.remove('hidden');  
        flag = true;
    }

    if(data.queryType === 0 ){
         
        queryError.classList.remove('hidden');  
        flag = true;
    }
    if(data.message === '' ||
       data.message.length < 5 ||
       data.message.length > 30 ||
       /['@#$%&*()_+=]/.test(data.message)
    ){
        
        messageSel.classList.add('input-error');
        messageSel.parentElement.nextElementSibling.classList.remove('hidden');  
        flag = true;
    }

    if(data.checkbox === false){
        
        checkboxSel.classList.add('input-error');
        checkboxSel.parentElement.nextElementSibling.classList.remove('hidden');  
        flag = true;
    }

    if(flag === true) {        
        formError.classList.remove('hidden');
    } else {
        console.log(data);
        modal.classList.add('active');
        setTimeout(()=>modal.classList.remove('active'), 5000)
        firstNameSel.value = '';
        lastNameSel.value = '';
        emailSel.value = '';
        messageSel.value = '';
        checkboxSel.checked = false;
        generalSel.checked = false;
        supportSel.checked = false;
    } 
    
}

function cancelSendData(event){
    event.preventDefault();
    
}

function resetErrorField(event) {
    const currentElement = event.target;
    formError.classList.add('hidden');
    if(currentElement === firstNameSel || 
    currentElement === lastNameSel ||
    currentElement == emailSel
    ) {
        currentElement.classList.remove('input-error')
        currentElement.nextElementSibling.classList.add('hidden'); 
    }
    if(currentElement === generalSel ||
       currentElement === supportSel
    ) {
        queryError.classList.add('hidden');  
    }
    if(currentElement === messageSel) {
        currentElement.classList.remove('input-error');
        currentElement.parentElement.nextElementSibling.classList.add('hidden');  
    }
    if(currentElement === checkboxSel) {
        currentElement.classList.remove('input-error');
        checkboxSel.parentElement.nextElementSibling.classList.add('hidden');  
    }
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

form.addEventListener('input', resetErrorField)

submit.addEventListener('click', sendData);