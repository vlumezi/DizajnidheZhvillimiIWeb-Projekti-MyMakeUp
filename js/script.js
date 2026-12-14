// Register
const registerForm = document.getElementById('registerForm');

if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        window.location.href = "index.html";
    });
}

function hapProdukt(event, emri, pershkrimi, cmimi, foto) {
    event.preventDefault();

    document.getElementById("produkti").style.display = "flex";
    document.getElementById("emriProduktit").textContent = emri;
    document.getElementById("pershkrimiProduktit").textContent = pershkrimi;
    document.getElementById("cmimiProduktit").textContent = cmimi;
    document.getElementById("fotoProduktit").src = foto;
}

function mbyllProdukt() {
    document.getElementById("produkti").style.display = "none";
}

// Klientet
document.addEventListener('DOMContentLoaded', () => {
    const klientetCards = document.querySelector('.container-klientet .cards');

    if (klientetCards) {
        [...klientetCards.children].forEach(card => {
            const kopje = card.cloneNode(true);
            kopje.setAttribute('aria-hidden', 'true');
            klientetCards.appendChild(kopje);
        });
    }
});

//Loading
window.addEventListener('load', () => {
    const loadingScreen = document.getElementById('loading-screen');
    if (loadingScreen) {
        setTimeout(() => {
            loadingScreen.style.opacity = '0';
            setTimeout(() => {
                loadingScreen.style.display = 'none';
            }, 300);
        }, 200);
    }
});
//oferta 

let numriOfertes = 0;

function ndryshoOferta(drejtimi) {
    let ofertat = document.querySelectorAll(".oferta");

    if (ofertat.length == 0) return;

    ofertat[numriOfertes].classList.remove("active");

    numriOfertes += drejtimi;

    if (numriOfertes >= ofertat.length) {
        numriOfertes = 0;
    }

    if (numriOfertes < 0) {
        numriOfertes = ofertat.length - 1;
    }

    ofertat[numriOfertes].classList.add("active");
}

//Shigjeta
const toTopButton = document.querySelector('.to-top');
if (toTopButton) {
    toTopButton.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}   