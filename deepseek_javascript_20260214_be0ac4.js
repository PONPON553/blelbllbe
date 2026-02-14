// script.js
document.addEventListener('DOMContentLoaded', function() {
    const button = document.getElementById('actionButton');
    const message = document.getElementById('message');
    
    button.addEventListener('click', function() {
        message.textContent = 'Привіт! Ти натиснув кнопку о ' + new Date().toLocaleTimeString();
    });
});