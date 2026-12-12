// Register
document.getElementById('registerForm').addEventListener('submit', (e) => {
    e.preventDefault();
   window.location.href = "index.html";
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
