
const targets = document.querySelectorAll(
  ".fade-up, .fade-right, .fade-left"
);

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.15
});

targets.forEach((target) => {
  observer.observe(target);
});

const nav = document.querySelector('.nav');
const btn = document.querySelector('.menu-btn');

// ハンバーガーメニューを開閉
btn.addEventListener('click', () => {
  nav.classList.toggle('open');
  btn.classList.toggle('open');
});

// リンクをクリックしたらメニューを閉じる
const navLinks = document.querySelectorAll('.nav a');

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    btn.classList.remove('open');
  });
});
