document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('year').textContent = new Date().getFullYear();


    const openBtn = document.getElementById('open-trailer');
    const modal = document.getElementById('modal');
    const closeBtn = document.getElementById('close-modal');
    const videoWrap = document.getElementById('video-wrap');


    openBtn.addEventListener('click', () => {
        const id = 'dQw4w9WgXcQ';
        videoWrap.innerHTML = `<iframe src="https://www.youtube.com/embed/${id}?autoplay=1" title="EAFC Trailer" allow="autoplay; encrypted-media" allowfullscreen></iframe>`;
        modal.setAttribute('aria-hidden', 'false');
    });


    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });


    function closeModal() {
        modal.setAttribute('aria-hidden', 'true');
        videoWrap.innerHTML = '';
    }

    document.querySelectorAll('nav a[href^="#"]').forEach(link => {
        link.addEventListener('click', e => {
            e.preventDefault();
            const target = document.querySelector(link.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

});