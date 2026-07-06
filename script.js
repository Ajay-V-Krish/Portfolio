  const certificateLightbox = document.getElementById('certificateLightbox');
  const closeCertificateLightbox = document.getElementById('closeCertificateLightbox');
  const openCertificateLightbox = document.getElementById('openCertificateLightbox');

  const openLightbox = () => {
    if (!certificateLightbox) return;
    certificateLightbox.classList.add('active');
    certificateLightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    if (!certificateLightbox) return;
    certificateLightbox.classList.remove('active');
    certificateLightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  if (certificateLightbox) {
    if (openCertificateLightbox) {
      openCertificateLightbox.addEventListener('click', openLightbox);
    }

    if (closeCertificateLightbox) {
      closeCertificateLightbox.addEventListener('click', closeLightbox);
    }

    certificateLightbox.addEventListener('click', (event) => {
      if (event.target === certificateLightbox) closeLightbox();
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && certificateLightbox.classList.contains('active')) {
        closeLightbox();
      }
    });
  }

  // Photo upload
  document.getElementById('photoInput').addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function(ev) {
      const container = document.getElementById('photoContainer');
      container.innerHTML = '';
      const img = document.createElement('img');
      img.src = ev.target.result;
      img.style.cssText = 'width:100%;height:100%;object-fit:cover;display:block;';
      container.appendChild(img);
      const changeLabel = document.createElement('label');
      changeLabel.style.cssText = 'position:absolute;bottom:12px;right:12px;background:rgba(10,14,26,0.8);color:var(--gold);font-size:0.7rem;letter-spacing:0.1em;text-transform:uppercase;padding:0.4rem 0.8rem;cursor:pointer;border:1px solid rgba(201,168,76,0.3);';
      changeLabel.textContent = 'Change Photo';
      const newInput = document.createElement('input');
      newInput.type = 'file'; newInput.accept = 'image/*';
      newInput.style.display = 'none';
      newInput.addEventListener('change', function(ev2) {
        document.getElementById('photoInput').dispatchEvent(new Event('change'));
      });
      changeLabel.appendChild(newInput);
      container.style.position = 'relative';
      container.appendChild(changeLabel);
      newInput.addEventListener('change', function(e2) {
        const f2 = e2.target.files[0];
        if (!f2) return;
        const r2 = new FileReader();
        r2.onload = function(ev2) { img.src = ev2.target.result; };
        r2.readAsDataURL(f2);
      });
    };
    reader.readAsDataURL(file);
  });

  // Form handler
  function handleFormSubmit() {
    const status = document.getElementById('formStatus');
    status.style.display = 'block';
    status.style.background = 'rgba(201,168,76,0.1)';
    status.style.color = 'var(--gold)';
    status.style.border = '1px solid rgba(201,168,76,0.3)';
    status.textContent = '✦ Thank you! Your message has been sent. I\'ll be in touch shortly.';
    setTimeout(() => { status.style.display = 'none'; }, 5000);
  }

  // Scroll-reveal animation
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.skill-category, .project-card, .edu-card, .cert-item, .timeline-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });

  // Fade edit hint after 4s
  setTimeout(() => {
    const hint = document.querySelector('.edit-hint');
    hint.style.transition = 'opacity 1s';
    hint.style.opacity = '0';
    setTimeout(() => hint.remove(), 1000);
  }, 4000);