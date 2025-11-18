// 1. 全ての .zoomable 画像にクリックイベントを付与
document.querySelectorAll('.zoomable').forEach(img => {
  img.addEventListener('click', function() {
    const modal = document.getElementById('img-modal');
    const modalImg = document.getElementById('img-modal-img');
    modalImg.src = this.src;
    modalImg.alt = this.alt || '';
    modal.classList.add('active');
  });
});

// 2. モーダルの×ボタンまたは背景クリックで閉じる
document.getElementById('img-modal-close').onclick = function() {
  document.getElementById('img-modal').classList.remove('active');
};
document.getElementById('img-modal').onclick = function(e) {
  if(e.target === this) {
    this.classList.remove('active');
  }
};
