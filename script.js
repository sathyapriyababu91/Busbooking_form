const seats = document.querySelectorAll(".seat");
const seatDisplay = document.getElementById("selectedSeat");

seats.forEach(function(seat){

    seat.addEventListener("click", function(){

        seats.forEach(function(s){
            s.classList.remove("selected");
        });

        seat.classList.add("selected");

        seatDisplay.innerText = seat.innerText;

        document.getElementById("seat-error").innerText = "";

    });

});

const form = document.getElementById("bookingForm")

form.addEventListener("submit", function(e){

    e.preventDefault();

    const formcity = document.getElementById("formcity").value;
    const tocity = document.getElementById("tocity").value;
    const date = document.getElementById("date").value;
    const name = document.getElementById("name").value;
    const age = document.getElementById("age").value;
    const phone = document.getElementById("phone").value;
    const email = document.getElementById("email").value;
    const seat = document.getElementById("selectedSeat").innerText;
    const boarding = document.getElementById("boarding").value;

    const citypattern = /^[A-Za-z]{3,}$/;
    const namepattern = /^[A-Za-z ]{3,}$/;
    const datepattern = /^\d{4}-\d{2}-\d{2}$/;
    const agepattern = /^[0-9]{1-2}$/;
    const phonepattern = /^[0-9]{10}$/;
    const emailpattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z]+\.[a-zA-Z]{2,}$/;
    

    if(!citypattern.test(formcity)){
        document.getElementById("form-error").innerText = "Invalied City Name";
    return;
}else{
    document.getElementById("form-error").innerText = "";
}

if(!citypattern.test(tocity)){
    document.getElementById("to-error").innerText = "Invalid destination city";
    return;
}else{
    document.getElementById("to-error").innerText = "";
}

if(!datepattern.test (date)){
    document.getElementById("date-error").innerText = "Date must be in formet YYYY-MM-DD";
    return;
}else{
    document.getElementById("date-error").innerText = "";
}

if(!namepattern.test(name)){
    document.getElementById("name-error").innerText = "Invailed user name";
    return;
}else{
    document.getElementById("name-error").innerText = "";
}

if(age < 1 || age > 100){
    document.getElementById("age-error").innerText = "Invailed Age type";
    return;
}else{
    document.getElementById("age-error").innerText = "";
}
if(!phonepattern.test(phone)){
    document.getElementById("Mobile-error").innerText = "Mobile number must be 10 digits";
    return;
}else{
    document.getElementById("Mobile-error").innerText = "";
}
if(!emailpattern.test(email)){
    document.getElementById("email-error").innerText = "Invailed email";
    return;
}else{
    document.getElementById("email-error").innerText = "";
}
if(seat === "None"){
    document.getElementById("seat-error").innerText = "Please select a seat";
    return;
}else{
    document.getElementById("seat-error").innerText = "";
}

localStorage.setItem("fromCity", formcity);
localStorage.setItem("toCity", tocity);
localStorage.setItem("passengerName", name);
localStorage.setItem("seat", seat);
localStorage.setItem("price", "750");

alert("Booking Successful");


window.location.href = "success.html";
})

