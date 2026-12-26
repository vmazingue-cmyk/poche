// La page se garde dans le téléphone pour s'ouvrir sans réseau. Elle seule : jamais une note ni un nom (voir sw.js).
if ('serviceWorker' in navigator && window.isSecureContext) navigator.serviceWorker.register(document.currentScript.src.replace('demarrer.js', 'sw.js')).catch(() => {});
