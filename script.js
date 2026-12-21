const openCard=document.getElementById('openCard');
const greeting=document.getElementById('greeting');
const letter=document.getElementById('letter');
const videoSection=document.getElementById('video');
function reveal(section){section.classList.remove('hidden');setTimeout(()=>section.scrollIntoView({behavior:'smooth',block:'start'}),50)}
openCard.addEventListener('click',()=>reveal(greeting));
document.getElementById('toLetter').addEventListener('click',()=>reveal(letter));
document.getElementById('toVideo').addEventListener('click',()=>reveal(videoSection));
document.getElementById('backTop').addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));

const music=document.getElementById('bgMusic');
const musicToggle=document.getElementById('musicToggle');
const musicLabel=document.getElementById('musicLabel');
let musicAvailable=true;
musicToggle.addEventListener('click',async()=>{
  if(!music.paused){music.pause();musicLabel.textContent='music on';return;}
  try{await music.play();musicLabel.textContent='music off';}
  catch(e){musicLabel.textContent='add your music';musicToggle.title='Tambahkan file MP3 ke assets/music/background.mp3';}
});
