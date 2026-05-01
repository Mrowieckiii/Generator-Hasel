const suwak = document.getElementById('range')
const dlugoscSuwaka = document.getElementById('length-range')
const btn = document.getElementById('generate-btn')
const display = document.getElementById('pass-display');

const chk1 = document.getElementById('checkbox1')
const chk2 = document.getElementById('checkbox2')

const btnCopy = document.getElementById('copy-btn')
const messageCopy = document.getElementById('copy-msg')

const litery ="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
const Cyfry = "0123456789"
const symbole = "!@#$%^&*()_+"

//let hasloGlobalne = "";




btnCopy.addEventListener('click', function(){
    const stolenDisplay = display.textContent;
    navigator.clipboard.writeText(stolenDisplay)
    messageCopy.style.display = "inline";
})

btn.addEventListener('click',function(){
    let wartosc = suwak.value;
    let pulaZnakow = litery;


    if(chk1.checked === true){
      pulaZnakow = pulaZnakow + Cyfry;
    }

    if(chk2.checked === true){
        pulaZnakow = pulaZnakow + symbole; 
    }

   let haslo = "";
   for(let i = 0;  i<suwak.value; i++) {
      let index = Math.floor(Math.random() * pulaZnakow.length);

      let wylosowanaLitera = pulaZnakow[index];

      haslo = haslo + wylosowanaLitera;
   }
   display.textContent = haslo;

   if(suwak.value < 10){
    display.style.color = "red";
   } else if(suwak.value <= 18 ){
    display.style.color = "orange";

   } else{
    display.style.color = "green";
   }


})

suwak.addEventListener('input', function(){
    dlugoscSuwaka.textContent = suwak.value;

})