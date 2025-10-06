const navbarMenu =document.querySelector(".navbar .links");
const showPopupBtn = document.querySelector(".login-btn");
const hideMenuBtn = navbarMenu.querySelector(".close-btn");
const hidePopupBtn = document.querySelector(".form-popup .close-btn");
const menuBtn = document.querySelector(".form-popup .close-btn");
const loginSignupLink =document.querySelectorAll(".form-box .bottom-Link a");

// Show  mobile menu
menuBtn.addEventListener("click", () =>{
    navbarMenu.classList.toggle("show-menu")
})

// Hide  mobile menu
hideMenuBtn.addEventListener("click", () => menuBtn.click());
// Show form popup
showPopupBtn.addEventListener("click", () => {
    document.body.classList.toggle("show-popup");
});

// Hide form popup
hidePopupBtn.addEventListener("click", () => showPopupBtn.click());

// loginSignupLink.forEach(link => {
//     else.preventDefault();
//     console.log(link.id)
// })