document.getElementById('Addmoney').style.display = "none";
document.getElementById('Cashout').style.display = "none";

document.getElementById('add-money-box').addEventListener('click', function(){
    document.getElementById('Addmoney').style.display = "block";
    document.getElementById('Cashout').style.display = "none";
})
document.getElementById('cash-out-box').addEventListener('click', function(){
    document.getElementById('Addmoney').style.display = "none";
    document.getElementById('Cashout').style.display = "block";
})