// Register
document.getElementById('registerForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const mesazhi = document.getElementById('formMesazhi');
    mesazhi.textContent = 'Regjistrimi u krye me sukses!';
    mesazhi.style.color = '#8be28b';
    e.target.reset();
});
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