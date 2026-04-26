const heroImg = document.querySelector('.hero');
let animando = false;
function updateHero() {
    let scrollY = window.scrollY;
    let maxScroll = 400;
    let progreso = Math.min(scrollY / maxScroll, 1);
    let escala = 1 + progreso * 2;
    let opacidad = 1 - progreso;
    heroImg.style.transform = `scale(${escala})`;
    heroImg.style.opacity = opacidad;
    animando = false;
}

window.addEventListener('scroll', () => {
    if (!animando) {
        animando = true;
        requestAnimationFrame(updateHero);
    }

});