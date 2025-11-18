document.addEventListener('DOMContentLoaded', function() {
  const slidesWrapper = document.querySelector('.slides-wrapper');
  const slides = document.querySelectorAll('.slide');
  const prevBtn = document.querySelector('.prev');
  const nextBtn = document.querySelector('.next');
  const dots = document.querySelectorAll('.dot');
  let currentIndex = 0;
  const slideCount = slides.length;

  let timer = null;

  function showSlide(index) {
    // index循環
    if (index < 0) index = slideCount - 1;
    if (index >= slideCount) index = 0;
    slidesWrapper.style.transform = `translateX(-${index * 100}vw)`;
    currentIndex = index;
    // ドット更新
    dots.forEach((dot, idx) => {
      dot.classList.toggle('active', idx === currentIndex);
    });
  }

  // タイマー初期化→再セット
  function resetAutoSlide() {
    if (timer) clearInterval(timer);
    timer = setInterval(() => {
      showSlide(currentIndex + 1);
    }, 5000);
  }

  prevBtn.addEventListener('click', () => {
    showSlide(currentIndex - 1);
    resetAutoSlide();
  });
  nextBtn.addEventListener('click', () => {
    showSlide(currentIndex + 1);
    resetAutoSlide();
  });

  dots.forEach((dot, idx) => {
    dot.addEventListener('click', () => {
      showSlide(idx);
      resetAutoSlide();
    });
  });

  // 初期表示
  showSlide(0);
  resetAutoSlide();
});
