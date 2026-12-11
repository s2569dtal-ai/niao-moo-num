// เอฟเฟกต์ค่อยๆ ปรากฏ และแตะ LINE ID ด้านบนเพื่อคัดลอก
document.addEventListener('DOMContentLoaded', () => {
  const items = document.querySelectorAll('.head, .poster figure, .order');
  items.forEach((el, i) => {
    el.classList.add('reveal');
    setTimeout(() => el.classList.add('show'), 150 + i * 150);
  });

  const id = document.querySelector('.lineid');
  if (id) {
    id.style.cursor = 'pointer';
    id.title = 'แตะเพื่อคัดลอก LINE ID';
    id.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText('liangdtal');
        const t = document.createElement('div');
        t.className = 'copied';
        t.textContent = 'คัดลอก LINE ID แล้ว';
        document.body.appendChild(t);
        setTimeout(() => t.remove(), 1800);
      } catch (e) {}
    });
  }
});
