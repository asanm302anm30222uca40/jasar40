var sidenav = document.querySelector(".side-navbar")


function showNavbar() {

    sidenav.style.display = "block"
}

function cancelbar() {

    sidenav.style.display = "none"
}



//selecting login-btn btn 


var button = document.querySelector(".btn")
function submit() {
    alert("ThankYou for Shopping")
}

//selecting usrename password login button error message

const loginButton = document.querySelector(".login-button")
const username = document.getElementById("username")
const password = document.getElementById("password")
const error = document.querySelector(".error")

// Username must have uppercase + lowercase
const correctUsername = "admin";

// Password must have uppercase + lowercase + number + special symbol
const correctPassword = "1234";
loginButton.addEventListener("click", function(event){
    event.preventDefault();
    if (username.value ===correctUsername && password.value ===correctPassword) 
        {
         error.style.display = "none";
       
       alert("Your Login Successfully");
        setTimeout(() => {
            window.location.href = "home.html";
     }, 800 )
       
       
    } else {

        error.style.display = "block";
        error.innerText = "Invalid Username or password"
       
    }
});


