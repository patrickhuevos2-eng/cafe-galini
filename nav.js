const navToggle = document.querySelector('.nav-toggle');
const navigation = document.querySelector('.navigation');

if (navToggle && navigation) {
    navToggle.addEventListener('click', () => {
        const isOpen = navigation.classList.toggle('open');
        navToggle.setAttribute('aria-expanded', String(isOpen));
    });
}
