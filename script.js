const menuBtn=document.getElementById('menuBtn');
const nav=document.getElementById('nav');
menuBtn.addEventListener('click',()=>nav.classList.toggle('open'));
document.querySelectorAll('nav a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
const titles={image:['Text to Image','Describe an image you want to create.'], 'image-video':['Image to Video','Add an image and describe the motion you want.'],video:['Text to Video','Describe the scene you want to turn into a video.']};
document.querySelectorAll('[data-tool]').forEach(btn=>btn.addEventListener('click',()=>{
  const t=titles[btn.dataset.tool];
  document.getElementById('workspaceTitle').textContent=t[0];
  document.getElementById('workspaceDesc').textContent=t[1];
  document.getElementById('prompt').placeholder=t[1];
  document.getElementById('workspace').scrollIntoView({behavior:'smooth'});
}));
const fileInput=document.getElementById('fileInput');
fileInput.addEventListener('change',()=>{document.getElementById('fileName').textContent=fileInput.files[0]?.name||'No image selected';});
document.getElementById('generateBtn').addEventListener('click',()=>{
  const prompt=document.getElementById('prompt').value.trim();
  const preview=document.getElementById('preview');
  if(!prompt){document.getElementById('notice').textContent='Please write a prompt first.';return;}
  document.getElementById('notice').textContent='Your prompt is ready. Real AI generation is not connected yet.';
  preview.innerHTML='<span>✦</span><p><strong>Project prepared!</strong><br>'+escapeHtml(prompt)+'</p>';
});
function escapeHtml(s){return s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
