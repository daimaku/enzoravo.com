// Función para cargar páginas
function loadPage(url) {
    if (url === 'index_esp.html') {
        window.location.href = url;
        return;
    }
    
    fetch(url)
        .then(response => response.text())
        .then(html => {
            const parser = new DOMParser();
            const doc = parser.parseFromString(html, 'text/html');
            const newContent = doc.querySelector('.main-content');
            if (newContent) {
                document.querySelector('.main-content').innerHTML = newContent.innerHTML;
                // Reinicializar componentes necesarios
                initPortfolio();
                initTestimonials();
                initContactForm();
            }
        })
        .catch(error => console.error('Error loading page:', error));
} 