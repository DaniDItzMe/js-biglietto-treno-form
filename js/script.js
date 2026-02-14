const costPerkm = 0.21;

const form = document.querySelector("form");
const kmField = document.getElementById("km-field");
const ageField = document.getElementById("age-field");
const kmDisplay = document.getElementById("km-display");
const ageDisplay = document.getElementById("age-display");
const priceDisplay = document.getElementById("price-display");

form.addEventListener("submit", (e)=>{

    e.preventDefault(); // a causa dell attributo novalidate l evento di submit viene triggerato lo stesso quindi ho fatto il controllo su km e age a mano
    const km = kmField.value;
    const age = ageField.value;

    if(km && age){

        kmDisplay.innerText = km;
        ageDisplay.innerText = age;
        priceDisplay.innerText = CalcTicketPrice(km, age);
        document.getElementById("info").classList.remove("d-none");
        document.getElementById("info").offsetHeight;
        document.getElementById("info").classList.add("show");

    }else{

        return;

    }

    
    

})

function CalcTicketPrice(km, age){

    let ticketPrice = costPerkm * km;

    if(age < 18){

        ticketPrice = ticketPrice - ((ticketPrice * 20) / 100);

    }else if(age > 65){

        ticketPrice = ticketPrice - ((ticketPrice * 40) / 100);


    }

    return ticketPrice.toFixed(2);

}
