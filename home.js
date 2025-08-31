const transactionData =[]


// console.log('connected')
document.getElementById("add-money").addEventListener('click', function(event){

    event.preventDefault();
    // console.log('btn-connected')

    const bank = document.getElementById('bank').value
    const accountNumber = document.getElementById('account-number').value
    const addAmount = parseInt(document.getElementById('add-amount').value)
    const pinNumber = parseInt(document.getElementById('pin-number').value)

    // console.log(bank , accountNumber , addAmount , pinNumber)
    const availableBalance = parseInt(document.getElementById('available-balance').innerText)

    if(addAmount<=0){
        alert('Invalid amount')
        return;
    }

    // console.log(availableBalance)
    if(accountNumber.length <11 || accountNumber.length >11){
        alert('Please provide valid account number')
        return;

    }

    const validPin = 1234 
    if(pinNumber != validPin){
        alert('Please enter a valid pin')
        return;

    }




    // hmm

    const newAvailableBalance = addAmount +  availableBalance
    document.getElementById('available-balance').innerText = newAvailableBalance ;

    const data = {
        name: "Add Money" ,
        Date: new Date().toLocaleTimeString()
        
    }
    transactionData.push(data)
    console.log(data)


})


// toggling



document.getElementById('add-button').addEventListener('click', function(){
    document.getElementById('cash-out-parent').style.display = 'none'
    document.getElementById('add-money-parent').style.display='block'
    document.getElementById('transfer-money-parent').style.display='none'
    document.getElementById('transactions-parent').style.display='none'
})

document.getElementById('cash-out-button').addEventListener('click', function(){
    document.getElementById('cash-out-parent').style.display = 'block'
    document.getElementById('add-money-parent').style.display='none'
    document.getElementById('transfer-money-parent').style.display='none'
    document.getElementById('transactions-parent').style.display='none'


    const data = {
        name: "Cash Out" ,
        Date: new Date().toLocaleTimeString()
        
    }
    transactionData.push(data)
})


// transfer money

document.getElementById("transfer-btn").addEventListener('click', function(){
    
    
    document.getElementById('cash-out-parent').style.display = 'none'
    document.getElementById('add-money-parent').style.display='none'
    document.getElementById('transfer-money-parent').style.display='block'
    document.getElementById('transactions-parent').style.display='none'
    console.log('transfer-btn')

    const data = {
        name: "Transfer Money" ,
        Date: new Date().toLocaleTimeString()
        
    }
    transactionData.push(data)

    


})

document.getElementById("transactions-btn").addEventListener('click', function(e){
    e.preventDefault();
    document.getElementById('transfer-money-parent').style.display='none'
    document.getElementById('cash-out-parent').style.display = 'none'
    document.getElementById('add-money-parent').style.display='none'
    document.getElementById('transactions-parent').style.display='block'


    const data = {
        name: "Transactions" ,
        Date: new Date().toLocaleTimeString()
        
    }
    transactionData.push(data)
    

    


})

// cash-out
document.getElementById('withdraw-button').addEventListener('click', function(e){
    e.preventDefault();

    const amount = parseInt(document.getElementById('withdraw-ammount').value)
    const availableBalance = parseInt(document.getElementById('available-balance').innerText)
    const agentNumber = document.getElementById('agent-number').value
    const pinNumber2 =document.getElementById('pin').value

    if(amount<=0 || amount>availableBalance){
        alert('Invalid amount')
        return;
    }


    // 
    if(agentNumber.length <11 || agentNumber.length >11){
        alert('Please provide valid agent number')
        return;

    }

    const pinNumber3 = 1234 
    if(pinNumber2 != pinNumber3){
        alert('Please enter a valid pin')
        return;

    }

    // 
    const newBalance = availableBalance - amount ;
    document.getElementById('available-balance').innerText = newBalance;

})


document.getElementById('transactions-btn').addEventListener('click', function(){
    // console.log(transactionData)
    const transactionContainer = document.getElementById('transaction-container')
    transactionContainer.innerHTML =""

    for(const data of transactionData){
        const div = document.createElement("div")
        div.innerHTML = `

        <div  class=" flex justify-between items-center border-2 border-[#0808081a] bg-white rounded-xl p-3 mt-3"> 
            <div class="flex items-center ">
                <div >
                    
                    <img class="border-2 border-[#0808081a] p-3 rounded-full bg-[#edf0f5e7]" src="./assets/wallet1.png" alt="">
                </div>
                <div class=" ml-[8px]">
                    
                        <h1>${data.name}</h1>
                    <p>${data.Date}</p>
                    
                    
                </div>

            </div>

              <i class="fa-solid fa-ellipsis-vertical"></i>

            </div>

        
        
        `

        transactionContainer.appendChild(div)
        

    }

})








    



