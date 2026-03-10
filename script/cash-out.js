 document.getElementById('cash-out-btn').addEventListener("click",function(event){
 event.preventDefault();
 const pin = document.getElementById("cashout-pin").value ;
 const convertedPin = parseInt(pin);
 const amount  = document.getElementById("amount").value;
 const cashoutAmount = parseInt(amount);
 const mainBalance = document.getElementById('main-balance').innerText;
 const convertedMainBalance = parseFloat(mainBalance);
 if(convertedPin === 1234){
    const sum = convertedMainBalance - cashoutAmount ;
    document.getElementById('main-balance').innerText = sum;

 }
 else{
    console.log('Wrong PIN')
 }
 })








 