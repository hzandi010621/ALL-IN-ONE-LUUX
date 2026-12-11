(() => {
const decks = {"doodle": {"title": "두들라이브 미디어키트", "year": "2027", "pdf": "media-kit-doodle.pdf", "download": "2027_doodle Live_미디어키트.pdf", "pages": [{"src": "media-kit-doodle-01.jpg", "width": 1800, "height": 1013}, {"src": "media-kit-doodle-02.jpg", "width": 1800, "height": 1013}, {"src": "media-kit-doodle-03.jpg", "width": 1800, "height": 1013}, {"src": "media-kit-doodle-04.jpg", "width": 1800, "height": 1013}, {"src": "media-kit-doodle-05.jpg", "width": 1800, "height": 1013}, {"src": "media-kit-doodle-06.jpg", "width": 1800, "height": 1013}, {"src": "media-kit-doodle-07.jpg", "width": 1800, "height": 1013}, {"src": "media-kit-doodle-08.jpg", "width": 1800, "height": 1013}, {"src": "media-kit-doodle-09.jpg", "width": 1800, "height": 1013}, {"src": "media-kit-doodle-10.jpg", "width": 1800, "height": 1013}, {"src": "media-kit-doodle-11.jpg", "width": 1800, "height": 1013}, {"src": "media-kit-doodle-12.jpg", "width": 1800, "height": 1013}, {"src": "media-kit-doodle-13.jpg", "width": 1800, "height": 1013}, {"src": "media-kit-doodle-14.jpg", "width": 1800, "height": 1013}, {"src": "media-kit-doodle-15.jpg", "width": 1800, "height": 1013}, {"src": "media-kit-doodle-16.jpg", "width": 1800, "height": 1013}, {"src": "media-kit-doodle-17.jpg", "width": 1800, "height": 1013}, {"src": "media-kit-doodle-18.jpg", "width": 1800, "height": 1013}, {"src": "media-kit-doodle-19.jpg", "width": 1800, "height": 1013}, {"src": "media-kit-doodle-20.jpg", "width": 1800, "height": 1013}, {"src": "media-kit-doodle-21.jpg", "width": 1800, "height": 1013}, {"src": "media-kit-doodle-22.jpg", "width": 1800, "height": 1013}, {"src": "media-kit-doodle-23.jpg", "width": 1800, "height": 1013}, {"src": "media-kit-doodle-24.jpg", "width": 1800, "height": 1013}]}, "interactive": {"title": "룩스 인터랙티브 제안서", "year": "2026", "pdf": "media-kit-interactive.pdf", "download": "룩스인터랙티브_범용제안서_261207.pdf", "pages": [{"src": "media-kit-interactive-01.jpg", "width": 1800, "height": 1013}, {"src": "media-kit-interactive-02.jpg", "width": 1800, "height": 1013}, {"src": "media-kit-interactive-03.jpg", "width": 1800, "height": 1013}, {"src": "media-kit-interactive-04.jpg", "width": 1800, "height": 1013}, {"src": "media-kit-interactive-05.jpg", "width": 1800, "height": 1013}, {"src": "media-kit-interactive-06.jpg", "width": 1800, "height": 1013}, {"src": "media-kit-interactive-07.jpg", "width": 1800, "height": 1013}, {"src": "media-kit-interactive-08.jpg", "width": 1800, "height": 1013}, {"src": "media-kit-interactive-09.jpg", "width": 1800, "height": 1013}, {"src": "media-kit-interactive-10.jpg", "width": 1800, "height": 1013}, {"src": "media-kit-interactive-11.jpg", "width": 1800, "height": 1013}, {"src": "media-kit-interactive-12.jpg", "width": 1800, "height": 1013}, {"src": "media-kit-interactive-13.jpg", "width": 1800, "height": 1013}, {"src": "media-kit-interactive-14.jpg", "width": 1800, "height": 1013}, {"src": "media-kit-interactive-15.jpg", "width": 1800, "height": 1013}]}};
decks.interactive.pages[13].link = {"url": "https://www.instagram.com/reel/Df4g73KitWz/?utm_source=ig_web_copy_link&dmpr=NTc4MTIwNjQ2YQ==", "x": 6.082390944163005, "y": 17.43706597222222, "w": 7.891129652659099, "h": 3.7037037037037033};
const key = new URLSearchParams(location.search).get('kit');
const selected = decks[key];
document.querySelectorAll('[data-kit]').forEach(a => {
  if (a.dataset.kit === (selected ? key : 'basic')) a.setAttribute('aria-current','page');
});
if (!selected) return;
document.title = selected.title + ' | LUUX';
const label = document.querySelector('.toolbar .label');
label.replaceChildren(document.createTextNode(selected.title));
const year = document.createElement('strong'); year.textContent = selected.year; label.append(year);
const download = document.querySelector('.viewer-tools a[download]');
download.href = selected.pdf; download.download = selected.download;
const deck = document.getElementById('deck');
deck.replaceChildren(...selected.pages.map((p,i) => {
  const section = document.createElement('section'); section.className='page-wrap'; section.dataset.page=i+1;
  const number = document.createElement('div'); number.className='page-number'; number.textContent=String(i+1).padStart(2,'0');
  const img = document.createElement('img'); img.className='page-image'; img.src=p.src; img.width=p.width; img.height=p.height; img.alt=selected.title+' '+(i+1)+'페이지'; img.draggable=false; img.loading=i ? 'lazy' : 'eager';
  const frame=document.createElement('div');frame.className='kit-page-frame';frame.append(img);
  if(p.link){
    img.dataset.videoLink=p.link.url;
    const a=document.createElement('a');a.className='kit-video-hotspot';a.href=p.link.url;a.target='_blank';a.rel='noopener noreferrer';a.setAttribute('aria-label','레퍼런스 영상보기 (새 창)');
    Object.assign(a.style,{left:p.link.x+'%',top:p.link.y+'%',width:p.link.w+'%',height:p.link.h+'%'});frame.append(a);
    const action=document.createElement('a');action.className='tool-btn kit-video-action';action.href=p.link.url;action.target='_blank';action.rel='noopener noreferrer';action.textContent='영상보기 ↗';section.append(number,frame,action);
  }else section.append(number,frame);
  return section;
}));
})();
