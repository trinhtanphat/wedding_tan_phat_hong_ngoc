/* One active audio source: film playback pauses invitation background music. */
(()=>{
  'use strict';
  const video=document.getElementById('weddingFilm');
  const background=document.getElementById('audio');
  const musicButton=document.getElementById('music');
  const status=document.getElementById('filmStatus');
  if(!video)return;
  video.addEventListener('play',()=>{
    if(background && !background.paused){background.pause();musicButton?.setAttribute('aria-pressed','false');}
    if(status)status.textContent='';
  });
  background?.addEventListener('play',()=>{
    if(!video.paused)video.pause();
  });
  video.addEventListener('error',()=>{
    if(status)status.textContent='Không tải được video. Vui lòng chọn “Mở video riêng” bên dưới.';
  });
})();
