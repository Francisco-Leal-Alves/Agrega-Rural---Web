document.addEventListener('DOMContentLoaded', () => {
    
    // Injeta o Header
    fetch('/components/header.html')
        .then(res => res.text())
        .then(html => {
            document.getElementById('header-placeholder').innerHTML = html;
        });

    // Injeta as opções de Menu
    fetch('/components/menuoptions.html')
        .then(res => res.text())
        .then(html => {
            document.getElementById('menuOptions').innerHTML = html;
        });

});