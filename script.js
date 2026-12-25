const neige = document.getElementById('neige');
for (let i = 0; i < 50; i++) {
 const flocon = document.createElement('span');
 flocon.textContent = '❄';
 flocon.className = 'flocon';
 flocon.style.left = Math.random()*100+'%';
 flocon.style.fontSize = 8+Math.random()*15+'px';
 flocon.style.animationDuration = 4+Math.random()*6+'s';
 flocon.style.animationDelay = -Math.random()*10+'s';
 flocon.style.opacity = .3+Math.random()*.7;
 neige.appendChild(flocon);
}
const cadeau = document.getElementById('cadeau');
const surprise = document.getElementById('surprise');
cadeau.addEventListener('click', () => {
 surprise.hidden = !surprise.hidden;
 cadeau.setAttribute('aria-expanded', String(!surprise.hidden));
 cadeau.textContent = surprise.hidden ? '🎁 Ouvrir mon cadeau' : '❤️ Refermer mon cadeau';
});

const musique = document.getElementById('musique');
const son = document.getElementById('son');
let choixMusique = false;
musique.volume = 0.45;
function actualiserSon() {
 son.textContent = musique.paused ? '🎵 Activer la musique' : '🔇 Couper la musique';
 son.setAttribute('aria-pressed', String(!musique.paused));
}
musique.addEventListener('play', actualiserSon);
musique.addEventListener('pause', actualiserSon);
son.addEventListener('click', () => {
 choixMusique = true;
 if (musique.paused) musique.play().catch(() => { son.textContent = '🎵 Réessayer la musique'; });
 else musique.pause();
});
cadeau.addEventListener('click', () => {
 if (!choixMusique && !surprise.hidden) musique.play().catch(() => {});
});
