const changeButton = document.getElementById('changeButton');
const changeDiv = document.getElementsByClassName('box')
changeButton.addEventListener('click', (e) => {
    for (let i = 0; i < changeDiv.length; i++) {
        changeDiv[i].classList.toggle('active');
    }
    changeButton.classList.toggle('pressed')
})

const inputs = document.querySelectorAll('#inputSection input');
const outputs = document.querySelectorAll('#outputSection output');
const copyButton = document.getElementById('copyButton');
copyButton.addEventListener('click', (e) => {
    for (let i = 0; i < outputs.length; i++){
        outputs[i].textContent = inputs[i].value;
    }
})

const table= document.getElementById('table')
const addButton = document.getElementById('addButton');
addButton.addEventListener('click', (e) => {
  table.innerHTML += `<li>item ${table.childElementCount +1}</li>`;
})

const countOutputs = document.querySelectorAll('#countingSection output')
const countButton = document.getElementById('countButton')
countButton.addEventListener('click', ()=>{
    for (let i = 0; i < countOutputs.length; i++){
        countOutputs[i].textContent = document.querySelectorAll(countOutputs[i].id).length

    }
})