document.getElementById('add-money').addEventListener('click', function(event){
    event.preventDefault();
    const ammountNumber = document.getElementById('ammount-number').value;
    const convertedAmmount = parseFloat(ammountNumber);
    const pin = document.getElementById('account-pin').value;
    const convertedPin = parseFloat(pin);
    const mainBalance = document.getElementById('main-balance').innerText;
    const convertedMainBalance = parseFloat(mainBalance);
    if(convertedPin===1234){
         const sum = convertedMainBalance + convertedAmmount ;
         document.getElementById('main-balance').innerText = sum ;
    }
    else{
        console.log('incorrect PIN number')
    }
})