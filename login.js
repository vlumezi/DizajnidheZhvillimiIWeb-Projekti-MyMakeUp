// Login
document.getElementById('loginForm').addEventListener('submit', (e) => {
    e.preventDefault();

    const mesazhi = document.getElementById('formMesazhi');

    mesazhi.textContent = 'Hyrja u krye me sukses!';
    mesazhi.style.color = '#8be28b';

    e.target.reset();
});