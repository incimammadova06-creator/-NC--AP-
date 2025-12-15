let rub1 = document.querySelector('.rub1');
let usd2 = document.querySelector('.usd2');
let a = document.querySelector('.a');

let buttons = document.querySelectorAll('.buttons1 .a');

buttons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        buttons.forEach(b => b.style.backgroundColor = "");
        rub1.style.backgroundColor = "white";
        rub1.style.color = "#e5e5e5";
        e.target.style.backgroundColor = "#833AE0";
    });
});
let buttons2 = document.querySelectorAll('.buttons2 .c');

buttons2.forEach(btn => {
    btn.addEventListener('click', (e) => {
        buttons2.forEach(b => b.style.backgroundColor = "");
        usd2.style.backgroundColor = "white";
        usd2.style.color = "#e5e5e5";
        e.target.style.backgroundColor = "#833AE0";
    });
});


let from="RUB"
let to="USD"
let input1 = document.querySelectorAll(".input1")[0];
let input2 = document.querySelectorAll(".input1")[1];
let duyme1=document.querySelectorAll(".buttons1 button")
let duyme2=document.querySelectorAll(".buttons2 button")
duyme1.forEach(button=>{
    button.addEventListener('click', ()=>{
        from=button.innerText;
        hesabla();
    });
});
duyme2.forEach(button=>{
    button.addEventListener('click', ()=>{
        to=button.innerText;
        hesabla();
    });
});
input1.addEventListener("input", () => {
    input1.value = input1.value.replace(".", ",");
});
input1.addEventListener('input', hesabla);
// input2.addEventListener('input', hesabla);

function hesabla() {
    // let internet=document.getElementById("internet")
    // if(!navigator.onLine){
    //     internet.style.display="block";
     
    //     return;
    // }
    // else{
    //     internet.style.display="none";
    // }
    let pul=Number(input1.value)
    
if(!pul){
    input2.value=""
    return;
}
if(from===to){
    input2.value=pul;
    return;
}
let acar = "a815db1341c591551c133f5e7089990c";

fetch(`https://api.currencylayer.com/live?access_key=${acar}&currencies=${from},${to}`)
.then(r => r.json())
.then(data => {
    let fromRate = from === "USD" ? 1 : data.quotes["USD" + from];
    let toRate   = to === "USD" ? 1 : data.quotes["USD" + to];

    let result = (pul / fromRate) * toRate;
    input2.value = result.toFixed(5);
})
};

