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
    document.getElementById("emriProduktit").innerHTML = emri;
    document.getElementById("pershkrimiProduktit").innerHTML = pershkrimi;
    document.getElementById("cmimiProduktit").innerHTML = cmimi;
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