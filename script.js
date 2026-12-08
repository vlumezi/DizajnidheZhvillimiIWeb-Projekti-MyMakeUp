// Register
document.getElementById('registerForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const mesazhi = document.getElementById('formMesazhi');
    mesazhi.textContent = 'Regjistrimi u krye me sukses!';
    mesazhi.style.color = '#8be28b';
    e.target.reset();
});
//login
