const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
(function animateMarquee() {
  const rows = document.querySelectorAll('.horizontal-scrolling-items');
  if (!rows.length) return;
  if (!('animate' in Element.prototype)) return; // very old browser: stays put, still readable
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const PIXELS_PER_SECOND = 130;

  function start() {
    rows.forEach(row => {
      const oneCopyWidth = row.scrollWidth / 2; // content is duplicated exactly once, for the seamless loop
      const duration = (oneCopyWidth / PIXELS_PER_SECOND) * 1000;
      row.animate(
        [{ transform: 'translateX(0)' }, { transform: 'translateX(-50%)' }],
        { duration, iterations: Infinity, easing: 'linear' }
      );
    });
  }

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(start, start);
  } else {
    start();
  }
})();

let showingDialekt = false;
    const morphWord = document.getElementById('morphWord');
    const mwMorph = document.querySelector('.mw-morph');
    const mwHoch = document.querySelector('.mw-hoch');
    const mwDialekt = document.querySelector('.mw-dialekt');
    let wHoch = 0, wDialekt = 0;

    // Measure each vowel's natural width so the slot can animate between them,
    // letting "N" and "bel" slide together as the spelling changes.
    function measure() {
      // offsetWidth ignores the CSS transform (scale) so we get the true text width
      wHoch = mwHoch.offsetWidth;
      wDialekt = mwDialekt.offsetWidth;
      mwMorph.style.width = (showingDialekt ? wDialekt : wHoch) + 'px';
    }

    function setWord(toDialekt) {
      showingDialekt = toDialekt;
      morphWord.classList.toggle('dialekt', toDialekt);
      mwMorph.style.width = (toDialekt ? wDialekt : wHoch) + 'px';
    }

    function toggleWord() {
      setWord(!showingDialekt);
    }

    measure();
    // Re-measure once the web font has loaded (widths change with the real font)
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(measure);
    }

    
window.addEventListener('resize',measure)
let delay
const lessonObserver=new IntersectionObserver(([entry])=>{
 clearTimeout(delay)
 if(entry.isIntersecting)delay=setTimeout(()=>setWord(true),1500)
},{threshold:.6})
if(!reduced)lessonObserver.observe(morphWord)
morphWord.addEventListener('click',()=>{clearTimeout(delay);lessonObserver.disconnect();toggleWord()})
// Initialize every slideshow independently
document.querySelectorAll('.slideshow-container').forEach(container => {
  const rail   = container.querySelector('.slides-rail');
  if (!rail) return;
  const slides = rail.querySelectorAll('.mySlides');
  const total  = slides.length;
  if (total === 0) return; // e.g. the About page's single plain <img>, nothing to swipe/play

  let   idx    = 0;
  let   startX = null;
  let   isNearViewport = false;

  // Only the active slide's video should ever be actually playing — the
  // others stay paused (preload="metadata" keeps them cheap) until the user
  // swipes to them.
  function syncVideos() {
    slides.forEach((slide, i) => {
      const video = slide.querySelector('video');
      if (!video) return;
      if (i === idx && isNearViewport) {
        if (!reduced && video.paused) video.play().catch(()=>{});
      } else {
        video.pause();
      }
    });
  }

  function goTo(n) {
    idx = (n + total) % total;
    rail.style.transform = `translateX(-${idx * 100}%)`;
    slides.forEach((slide,i)=>slide.setAttribute('aria-hidden',i!==idx))
    syncVideos();
  }
  goTo(0)
  function togglePlayback(){
    const v=slides[idx].querySelector('video')
    if(v.paused)v.play().catch(()=>{})
    else v.pause()
  }
  container.addEventListener('keydown',e=>{
    if(e.key==='ArrowRight')goTo(idx+1)
    else if(e.key==='ArrowLeft')goTo(idx-1)
    else if(e.target===container && (e.key===' '||e.key==='Enter'))togglePlayback()
    else return
    e.preventDefault()
  })
  rail.addEventListener('pointercancel',()=>{startX=null})

  const prevBtn = container.querySelector('.prev');
  const nextBtn = container.querySelector('.next');
  if (prevBtn) prevBtn.addEventListener('click', () => goTo(idx - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => goTo(idx + 1));

  // Touch / drag swipe. A tap (as opposed to a swipe) also acts as a manual
  // play button: some mobile browsers (iOS in particular, depending on Low
  // Power Mode or its Settings > Safari > Auto-Play setting) refuse
  // programmatic autoplay outright no matter how "ready" the video is — but
  // every browser always allows play() from a direct tap/click, so this is
  // the fallback that guarantees the video is reachable on any phone.
  rail.addEventListener('pointerdown', e => { startX = e.clientX; rail.setPointerCapture(e.pointerId); });
  rail.addEventListener('pointerup',   e => {
    if (startX === null) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 40) {
      goTo(dx < 0 ? idx + 1 : idx - 1);
    } else {
      togglePlayback();
    }
    startX = null;
  });

  // Only fetch/play video once the slideshow scrolls near the viewport
  // (with a little runway so it's ready by the time it's actually visible),
  // and pause again once it scrolls away to free up bandwidth/CPU for
  // whatever the visitor is looking at now.
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      isNearViewport = entry.intersectionRatio >= .35;
      syncVideos();
    });
  }, { threshold: .35 });
  observer.observe(container);
});

const observer=new IntersectionObserver(entries=>{
 for(const entry of entries){
 const {target:v,isIntersecting}=entry
 if(!isIntersecting||entry.intersectionRatio<.51)v.pause()
 else if(!reduced&&v.muted&&!v.dataset.manual)v.play().catch(()=>{})
 }
},{threshold:.51})
document.querySelectorAll('video').forEach(v=>{
 if(v.closest(".mySlides"))return
 observer.observe(v)
 function toggleFilm(){
   v.dataset.manual=1
   if(v.paused)v.play().catch(()=>{})
   else v.pause()
 }
 v.onclick=toggleFilm
 v.onkeydown=e=>{
   if(e.key===' '||e.key==='Enter'){e.preventDefault();toggleFilm()}
 }
 v.onvolumechange=()=>{if(!v.muted)document.querySelectorAll('video').forEach(other=>{if(v!==other)other.muted=true})}
})
const canvas=document.querySelector('#bird')
// Centre the animation over the visible buttons, including wrapped rows.
const controls=document.querySelector('#actions')
const buttons=[...controls.querySelectorAll('button')]
const alignBird=new ResizeObserver(()=>{
 const row=controls.getBoundingClientRect()
 const end=Math.max(...buttons.map(button=>button.getBoundingClientRect().right))
 canvas.parentElement.style.translate=((end-row.right)/2)+'px'
})
alignBird.observe(controls)
buttons.forEach(button=>alignBird.observe(button))
const stage=canvas.parentElement
const pose=document.querySelector('#bird-pose')
let bird, mood, timer, selected='neutral'
controls.addEventListener('click',event=>{
 const button=event.target.closest('button[data-action]')
 if(!button)return
 selected=button.dataset.action
 buttons.forEach(b=>b.setAttribute('aria-pressed',b===button))
 pose.src='uni-basel-assets/images/birdie/bird-'+selected+'.webp'
 if(!mood)return
 clearTimeout(timer)
 mood.value='neutral'
 timer=setTimeout(()=>mood.value=selected,130)
})

// Keep the matching exported pose visible until Rive actually draws a frame.
function checkFrame(){
 const ctx=canvas.getContext('2d')
 if(!ctx||!canvas.width||!canvas.height)return false
 const sample=ctx.getImageData(Math.floor(canvas.width/2),Math.floor(canvas.height/2),1,1)
 return sample.data[3]>0
}
function resizeBird(){
 stage.classList.remove('ready')
 bird.resizeDrawingSurfaceToCanvas()
 let attempts=0
 function reveal(){
   if(checkFrame())stage.classList.add('ready')
   else if(++attempts<120)requestAnimationFrame(reveal)
 }
 requestAnimationFrame(reveal)
}
if(window.rive){
 rive.RuntimeLoader.setWasmUrl(new URL('uni-basel-assets/rive/rive.wasm?v=23',location.href).href)
 rive.RuntimeLoader.setWasmFallbackUrl(new URL('uni-basel-assets/rive/rive_fallback.wasm?v=23',location.href).href)
 bird=new rive.Rive({src:'uni-basel-assets/rive/birdie.riv?v=23',canvas,autoBind:true,autoplay:true,stateMachine:'State Machine 1',onLoad(){
   let model=bird.viewModelInstance
   if(!model?.enum('mood')){
     const vm=bird.viewModelByName('Birdie')
     model=vm?.defaultInstance() || vm?.instanceByIndex(0)
     if(model)bird.bindViewModelInstance(model)
   }
   mood=model?.enum('mood')
   if(!mood)return
   mood.value=selected
   new ResizeObserver(resizeBird).observe(stage)
   new IntersectionObserver(entries=>{
     if(entries[0].isIntersecting)resizeBird()
   }).observe(stage)
   window.addEventListener('pageshow',resizeBird)
 },onLoadError(){stage.classList.remove('ready')}})
}

// Optional layout inspection for the owner. The regular URL has no guides.
if(new URLSearchParams(location.search).get('grid')==='1'){
  const guides=document.createElement('div')
  guides.className='grid-guides'
  guides.setAttribute('aria-hidden','true')
  for(let i=0;i<12;i++)guides.append(document.createElement('span'))
  document.body.append(guides)
}
