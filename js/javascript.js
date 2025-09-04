



// Hamburger menu functionality
document.addEventListener('DOMContentLoaded', function() {
    const hamburgerMenu = document.getElementById('hamburger-menu');
    const navbarNav = document.querySelector('.navbar-nav');
    
    hamburgerMenu.addEventListener('click', function(e) {
        e.preventDefault();
        navbarNav.classList.toggle('active');
    });

    const navLinks = document.querySelectorAll('.navbar-nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navbarNav.classList.remove('active');
        });
    });
});



//klik di luar elemen 
const sb = document.querySelector ('#search-button');
const hm = document.querySelector ('#hamburger-menu');
const sc = document.querySelector ('#shopping-cart-button')

document.addEventListener('click', function (e){
if (!sb.contains(e.target) && !searchForm.contains(e.target)){
    searchForm.classList.remove('active');
}
if (!hm.contains(e.target) && !navbarNav.contains(e.target)){
    navbarNav.classList.remove('active');
}
if (!sc.contains(e.target) && !shopingcart.contains(e.target)){
    shopingcart.classList.remove('active');
}
});

