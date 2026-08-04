const allCells = document.querySelectorAll('.cell, .dcell, .lcell');

  allCells.forEach(cell => {
    cell.addEventListener('mousemove', e => {
      const r = cell.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width  - 0.5;
      const y = (e.clientY - r.top)  / r.height - 0.5;
      cell.style.transform = `perspective(700px) rotateX(${(-y*7).toFixed(2)}deg) rotateY(${(x*7).toFixed(2)}deg) scale(1.025)`;
      cell.style.zIndex = '10';
      cell.style.transition = 'transform 0.07s ease';
      cell.style.boxShadow = `${(-x*14).toFixed(1)}px ${(-y*14).toFixed(1)}px 32px rgba(0,0,0,0.20)`;
    });
    cell.addEventListener('mouseleave', () => {
      cell.style.transform = 'perspective(700px) rotateX(0deg) rotateY(0deg) scale(1)';
      cell.style.zIndex = '';
      cell.style.transition = 'transform 0.55s cubic-bezier(0.34,1.56,0.64,1)';
      cell.style.boxShadow = 'none';
    });
  });

  // Spotlight on photo cells
  document.querySelectorAll('.cell').forEach(cell => {
    const spot = document.createElement('div');
    spot.style.cssText = 'position:absolute;inset:0;pointer-events:none;z-index:5;opacity:0;transition:opacity 0.3s;';
    cell.appendChild(spot);
    cell.addEventListener('mousemove', e => {
      const r = cell.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width * 100).toFixed(1);
      const y = ((e.clientY - r.top)  / r.height * 100).toFixed(1);
      spot.style.background = `radial-gradient(circle 130px at ${x}% ${y}%, rgba(255,255,255,0.09) 0%, transparent 70%)`;
      spot.style.opacity = '1';
    });
    cell.addEventListener('mouseleave', () => { spot.style.opacity = '0'; });
  });