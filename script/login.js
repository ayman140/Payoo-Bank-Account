


document.getElementById("login-btn").addEventListener("click", function(event){
  event.preventDefault()
  const accountNumber = document.getElementById("account-number").value ;
  const accountPin = document.getElementById("account-pin").value ;
  const convertedPin = parseInt(accountPin);
  if(accountNumber.length===11){
     if(convertedPin===1234){
       window.location.href="./main.html"
     }
     else{
        alert('Wrong PIN . Right PIN is 1234')
     }
  }
  else{
    console.log('no valid account number ')
  }
})