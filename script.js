// Floating particles
const particlesContainer = document.getElementById('particles');
for (let i = 0; i < 22; i++) {
  const particle = document.createElement('div');
  particle.classList.add('particle');
  particle.style.left = Math.random() * 100 + 'vw';
  particle.style.animationDuration = (9 + Math.random() * 9) + 's';
  particle.style.animationDelay = Math.random() * 7 + 's';
  particle.style.width = particle.style.height = (3 + Math.random() * 4) + 'px';
  particlesContainer.appendChild(particle);
}

// Rising hearts
const heartsContainer = document.getElementById('hearts');
for (let i = 0; i < 14; i++) {
  const heart = document.createElement('div');
  heart.classList.add('heart');
  heart.innerHTML = '♥';
  heart.style.left = Math.random() * 100 + '%';
  heart.style.animationDuration = (6 + Math.random() * 5) + 's';
  heart.style.animationDelay = Math.random() * 7 + 's';
  heart.style.fontSize = (11 + Math.random() * 12) + 'px';
  heartsContainer.appendChild(heart);
}