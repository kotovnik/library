let burgerClick = document.querySelector('.humburger-menu');
let navMenu = document.querySelector('.nav-menu');
let navMenuLink = navMenu.querySelectorAll(".header-li__a");

// клик на бургер
burgerClick.addEventListener('click', function() {
	burgerClick.classList.toggle('active');
	navMenu.classList.toggle('open');
    document.body.classList.toggle("hidden");
});

// клик на ссылку в меню
navMenuLink.forEach(function (link) {
    link.addEventListener("click", function () {
        burgerClick.classList.toggle('active');
	    navMenu.classList.toggle('open');
        document.body.classList.toggle("hidden");
    });
});

// клик мимо меню (другая область и исключение)
document.addEventListener("click", function (link) {
    if (!link.target.classList.contains('humburger-menu') && !link.target.classList.contains('humburger-span') && !link.target.closest('header-ul')) {
    burgerClick.classList.remove('active');
	navMenu.classList.remove('open');
    document.body.classList.remove("hidden");
    };
});
