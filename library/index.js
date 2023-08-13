let burgerClick = document.querySelector('.humburger-menu');
let navMenu = document.querySelector('.nav-menu');

burgerClick.addEventListener('click', function(){
	burgerClick.classList.toggle('active');
	navMenu.classList.toggle('open');
})