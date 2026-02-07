// Particle animation
document.addEventListener('DOMContentLoaded', function() {
  const canvas = document.getElementById('particles');
  const ctx = canvas.getContext('2d');
  
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  
  const particles = [];
  const particleCount = 50;
  
  for (let i = 0; i < particleCount; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 3 + 1,
      speedX: (Math.random() - 0.5) * 0.5,
      speedY: (Math.random() - 0.5) * 0.5,
      color: `rgba(255, 0, 110, ${Math.random() * 0.5})`
    });
  }
  
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    particles.forEach(p => {
      p.x += p.speedX;
      p.y += p.speedY;
      
      if (p.x < 0 || p.x > canvas.width) p.speedX *= -1;
      if (p.y < 0 || p.y > canvas.height) p.speedY *= -1;
      
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.fill();
    });
    
    requestAnimationFrame(animate);
  }
  
  animate();
  
  window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });
});

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});

// Chart animations
function animateCharts() {
  const chartBars = document.querySelectorAll('.chart-bar');
  chartBars.forEach(bar => {
    bar.style.opacity = '0';
    bar.style.transform = 'translateX(-20px)';
  });
  
  chartBars.forEach((bar, index) => {
    setTimeout(() => {
      bar.style.opacity = '1';
      bar.style.transform = 'translateX(0)';
      bar.style.transition = 'all 0.6s ease';
    }, index * 200);
  });
}

// Intersection Observer for animations
const sections = document.querySelectorAll('.trends, .games');
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      if (entry.target.id === 'trends') {
        animateCharts();
      }
      sectionObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

sections.forEach(section => {
  sectionObserver.observe(section);
});
