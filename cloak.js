// Applique le titre et le logo enregistrés dès qu'une page s'ouvre
window.addEventListener('DOMContentLoaded', () => {
  const savedTitle = localStorage.getItem('cloakTitle');
  const savedIcon = localStorage.getItem('cloakIcon');

  if (savedTitle) {
    document.title = savedTitle;
  }

  if (savedIcon) {
    updateFavicon(savedIcon);
  }
});

// Fonction pour changer l'icône de l'onglet
function updateFavicon(url) {
  let link = document.querySelector("link[rel*='icon']");
  if (!link) {
    link = document.createElement('link');
    link.rel = 'icon';
    document.head.appendChild(link);
  }
  link.href = url;
}

// Fonction pour sauvegarder et appliquer un logo fixe
function setCloak(title, iconData) {
  if (title) {
    document.title = title;
    localStorage.setItem('cloakTitle', title);
  }
  if (iconData) {
    updateFavicon(iconData);
    localStorage.setItem('cloakIcon', iconData);
  }
}
