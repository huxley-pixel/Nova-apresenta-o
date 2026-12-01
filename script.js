function changeSlide(slideId) {
    // 1. Gérer l'affichage des slides
    const slides = document.querySelectorAll('.slide');
    slides.forEach(slide => slide.classList.remove('active'));

    const selectedSlide = document.getElementById(slideId);
    if (selectedSlide) {
        selectedSlide.classList.add('active');
    }

    // 2. Gérer l'affichage des en-têtes
    const headerCapa = document.getElementById('header-capa');
    const headerContent = document.getElementById('header-content');
    const nextBtn = document.getElementById('next-btn');

    if (slideId === 'capa') {
        headerCapa.style.display = 'flex';
        headerContent.style.display = 'none';
    } else if (slideId === 'slide-fin') {
        headerCapa.style.display = 'none';
        headerContent.style.display = 'none'; 
    } else {
        headerCapa.style.display = 'none';
        headerContent.style.display = 'flex';
    }

    // Réinitialiser le bouton flottant
    if (slideId !== 'slide-fin') {
        nextBtn.style.display = 'flex';
        nextBtn.classList.remove('btn-explode');
    }

    // 3. Gérer l'allumage des boutons du menu
    const btnIntro = document.getElementById('nav-btn-intro');
    const btnProb = document.getElementById('nav-btn-prob');
    const btnRes = document.getElementById('nav-btn-res');
    const btnDisc = document.getElementById('nav-btn-disc');

    btnIntro.classList.remove('active');
    btnProb.classList.remove('active');
    btnRes.classList.remove('active');
    btnDisc.classList.remove('active');

    if (slideId === 'slide-intro') {
        btnIntro.classList.add('active');
    } else if (slideId === 'slide-prob' || slideId === 'slide-obj') {
        btnProb.classList.add('active');
    } 
    else if (slideId.startsWith('slide-colega') || slideId === 'slide-res1' || slideId === 'slide-res2' || slideId === 'slide-res3' || slideId === 'slide-res4' || slideId === 'slide-res5' || slideId === 'slide-res6' || slideId === 'slide-res7') {
        btnRes.classList.add('active');
    } 
    else if (slideId === 'slide-res8') {
        btnDisc.classList.add('active');
    }

    // 4. Explosion automatique sur le dernier slide
    if (slideId === 'slide-fin') {
        setTimeout(() => {
            if (document.getElementById('slide-fin').classList.contains('active')) {
                nextBtn.classList.add('btn-explode');
                createConfetti(nextBtn);
                
                setTimeout(() => {
                    nextBtn.style.display = 'none';
                }, 400);
            }
        }, 4500); 
    }
}

document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('header-content').style.display = 'none';
});

function handleNextBtn() {
    const slides = Array.from(document.querySelectorAll('.slide'));
    const currentSlide = document.querySelector('.slide.active');
    let currentIndex = slides.indexOf(currentSlide);
    const nextBtn = document.getElementById('next-btn');

    if (currentSlide.id === 'slide-fin') {
        nextBtn.classList.add('btn-explode');
        createConfetti(nextBtn);
        setTimeout(() => {
            nextBtn.style.display = 'none';
        }, 400);
    } 
    else if (currentIndex < slides.length - 1) {
        changeSlide(slides[currentIndex + 1].id);
    } else {
        changeSlide(slides[0].id);
    }
}

document.addEventListener('keydown', function(event) {
    const slides = Array.from(document.querySelectorAll('.slide'));
    const currentSlide = document.querySelector('.slide.active');
    let currentIndex = slides.indexOf(currentSlide);

    if (event.key === 'ArrowRight') {
        handleNextBtn();
    } 
    else if (event.key === 'ArrowLeft' && currentIndex > 0) {
        changeSlide(slides[currentIndex - 1].id);
    }
});

function createConfetti(element) {
    const colors = ['#7A1F2B', '#14213D', '#E7E3DC', '#ffffff'];
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti');
        
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = `${centerX}px`;
        confetti.style.top = `${centerY}px`;
        
        if (Math.random() > 0.5) {
            confetti.style.borderRadius = '50%';
        }

        const angle = Math.random() * Math.PI * 2;
        const velocity = 50 + Math.random() * 150;
        const tx = Math.cos(angle) * velocity;
        const ty = Math.sin(angle) * velocity - 50;

        confetti.animate([
            { transform: `translate(0, 0) rotate(0deg)`, opacity: 1 },
            { transform: `translate(${tx}px, ${ty}px) rotate(${Math.random() * 720}deg)`, opacity: 0 }
        ], {
            duration: 1000 + Math.random() * 1000,
            easing: 'cubic-bezier(0.25, 1, 0.5, 1)'
        });

        document.body.appendChild(confetti);

        setTimeout(() => {
            confetti.remove();
        }, 2500);
    }
}