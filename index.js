/* =====================================
        SMART BANK ATM PRO
        JAVASCRIPT PART 3
===================================== */


// LOAD DATA

let atm = {

    screen:"welcome",

    pin: localStorage.getItem("atmPin") || "1234",

    input:"",

    balance:
    Number(localStorage.getItem("balance")) || 25000,

    language:"en",

    attempts:3,

    cardInserted:false,

    transactions:
    JSON.parse(localStorage.getItem("transactions")) || []

};





// START

document.addEventListener("DOMContentLoaded",()=>{

    updateBalance();

});







// ===============================
// SCREEN CONTROL
// ===============================


function show(page){


    document
    .querySelectorAll(".screen-page")
    .forEach(x=>{

        x.classList.add("hidden");

    });



    let screen =
    document.getElementById("scr-"+page);


    if(screen){

        screen.classList.remove("hidden");

        atm.screen=page;

    }

}








// ===============================
// CARD INSERT
// ===============================


function insertCard(){


    if(atm.cardInserted)
    return;


    atm.cardInserted=true;


    document
    .getElementById("cardSlot")
    .style.color="#00ff00";


    setTimeout(()=>{


        show("lang");


    },800);


}









// ===============================
// LANGUAGE
// ===============================



function setLang(lang){


    atm.language=lang;


    show("pin");


    resetPin();


}









// ===============================
// KEYPAD
// ===============================


function keyPress(num){



    if(atm.screen!="pin")
    return;



    if(atm.input.length<4){


        atm.input+=num;


        updatePin();


    }


}






function updatePin(){


    let dots =
    document.querySelectorAll(".pin-digit");



    dots.forEach((d,i)=>{


        if(i < atm.input.length)

        d.innerHTML="●";


        else

        d.innerHTML="_";


    });


}







function resetPin(){


    atm.input="";

    updatePin();


}






// ENTER


function keyEnter(){


    if(atm.screen!="pin")
    return;



    if(atm.input==atm.pin){



        atm.attempts=3;


        addTransaction(
        "PIN Login",
        0
        );


        show("menu");



    }

    else{


        atm.attempts--;


        document
        .getElementById("attempts")
        .innerHTML=

        "Wrong PIN Attempts Left: "
        +atm.attempts;



        resetPin();



        if(atm.attempts<=0){


            alert(
            "Card Blocked"
            );


            exitATM();


        }

    }


}







function keyClear(){

    resetPin();

}








function keyCancel(){


    if(
    atm.screen=="balance" ||
    atm.screen=="withdraw" ||
    atm.screen=="statement" ||
    atm.screen=="pinchange"
    )

    {


        show("menu");


    }

    else{


        exitATM();


    }


}









// ===============================
// MENU FUNCTIONS
// ===============================



function showBalance(){


    show("balance");


    document
    .getElementById("balShow")
    .innerHTML =
    atm.balance.toLocaleString();



    document
    .getElementById("balTime")
    .innerHTML =
    new Date()
    .toLocaleTimeString();


    addTransaction(
    "Balance Inquiry",
    0
    );


}








// WITHDRAW


function showWithdraw(){

    show("withdraw");

}





function doWithdraw(amount){



    if(amount>atm.balance){


        alert(
        "Insufficient Balance"
        );

        return;


    }



    show("process");



    setTimeout(()=>{


        atm.balance-=amount;


        saveData();



        addTransaction(
        "Withdraw",
        -amount
        );



        document
        .getElementById("cashNotes")
        .classList
        .remove("hidden");



        setTimeout(()=>{


            alert(
            "Please collect cash\nRs "
            +amount
            );


            showBalance();



            document
            .getElementById("cashNotes")
            .classList
            .add("hidden");



        },1500);



    },2000);



}







function customAmount(){


    let amount =
    prompt(
    "Enter Amount"
    );



    amount =
    Number(amount);



    if(
    amount>0 &&
    amount%500==0
    )


    doWithdraw(amount);


    else

    alert(
    "Amount must be multiple of 500"
    );


}









// ===============================
// DEPOSIT
// ===============================



function showDeposit(){


    let amount =
    Number(
    prompt(
    "Enter Deposit Amount"
    )
    );



    if(amount>0){


        atm.balance+=amount;


        saveData();



        addTransaction(
        "Deposit",
        amount
        );



        alert(
        "Deposit Successful"
        );



    }


}









// ===============================
// PIN CHANGE
// ===============================



function showPinChange(){


    show("pinchange");


}




function changePin(){


    let newPin =
    document
    .getElementById("newPin")
    .value;



    if(newPin.length==4){


        atm.pin=newPin;


        localStorage
        .setItem(
        "atmPin",
        newPin
        );


        alert(
        "PIN Changed"
        );


        show("menu");


    }

    else{


        alert(
        "Enter 4 Digit PIN"
        );

    }


}









// ===============================
// MINI STATEMENT
// ===============================


function showMiniStatement(){


    show("statement");


    let box =
    document
    .getElementById("statementList");



    box.innerHTML="";



    atm.transactions
    .slice(0,5)
    .forEach(t=>{


        box.innerHTML +=

        `
        <p>
        ${t.type}
        :
        Rs ${t.amount}
        <br>
        ${t.date}
        </p>
        <hr>
        `;


    });



}









// ===============================
// TRANSACTION SAVE
// ===============================



function addTransaction(type,amount){


    atm.transactions.unshift({

        type:type,

        amount:amount,

        date:
        new Date()
        .toLocaleString()

    });



    localStorage
    .setItem(
    "transactions",
    JSON.stringify(atm.transactions)
    );


}








function saveData(){


    localStorage
    .setItem(
    "balance",
    atm.balance
    );


}







function updateBalance(){


    let b =
    document.getElementById("balShow");


    if(b)

    b.innerHTML =
    atm.balance.toLocaleString();


}









// ===============================
// EXIT
// ===============================



function exitATM(){


    atm.cardInserted=false;

    atm.input="";


    resetPin();


    show("welcome");



    document
    .getElementById("cardSlot")
    .style.color="#7cb342";



}