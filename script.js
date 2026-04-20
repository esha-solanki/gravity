document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('particles');
    for(let i=0; i<20; i++) {
        let div = document.createElement('div');
        div.className = 'particle';
        div.style.width = div.style.height = (Math.random()*8+4)+'px';
        div.style.left = (Math.random()*100)+'vw';
        div.style.animation = `particle-up ${Math.random()*10+10}s linear ${Math.random()*10}s infinite`;
        container.appendChild(div);
    }

    window.addEventListener('scroll', () => {
        let y = window.scrollY;
        document.querySelectorAll('[data-parallax]').forEach(el => el.style.transform = `translateY(${y*0.3}px)`);
        document.querySelectorAll('[data-parallax-reverse]').forEach(el => el.style.transform = `translateY(${-y*0.15}px)`);
    });

    const observer = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if(e.isIntersecting) e.target.classList.add('visible');
        });
    }, {threshold: 0.1});
    
    document.querySelectorAll('.scroll-fade').forEach(el => observer.observe(el));
});
