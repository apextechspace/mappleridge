if($('#grid')){
 const photos=[
 ['lounge','The living room','homes'],['art','Painting with watercolours','activities'],['bedroom','A bedroom of your own','homes'],['kitchen','Around the kitchen table','homes'],['baking','Baking together','activities'],['garden','The garden','homes'],['meadow','A run in the fresh air','activities']
 ];
 const viewer=document.createElement('dialog');
 viewer.className='viewer';viewer.setAttribute('aria-label','Photograph viewer');
 viewer.innerHTML='<button class="close" aria-label="Close photograph">×</button><img alt=""><div class="row"><button aria-label="Previous photograph">←</button><output aria-live="polite"></output><button aria-label="Next photograph">→</button></div>';
 document.body.append(viewer);
 let visible=[],index=0;
 function show(i){
 index=(i+visible.length)%visible.length;
 const [file,title]=visible[index],img=viewer.querySelector('img');
 img.src='/'+file+'.webp';img.alt=title;viewer.querySelector('output').textContent=title+' · '+(index+1)+' / '+visible.length;
 if(!viewer.open)viewer.showModal()
 }
 const [closePhoto,prev,next]=viewer.querySelectorAll('button');
 closePhoto.onclick=()=>viewer.close();prev.onclick=()=>show(index-1);next.onclick=()=>show(index+1);
 viewer.onkeydown=e=>{if(e.key==='ArrowLeft')prev.click();if(e.key==='ArrowRight')next.click()};
 viewer.onclick=e=>{if(e.target===viewer)viewer.close()};
 const filters=document.querySelectorAll('[data-view]');
 function render(){
 let view=filters.length?new URLSearchParams(location.search).get('view'):'homes';
 if(!['homes','activities'].includes(view))view='all';
 visible=photos.filter(p=>view==='all'||view===p[2]);
 filters.forEach(b=>b.setAttribute('aria-pressed',b.dataset.view===view));
 $('#grid').replaceChildren(...visible.map(([file,title],i)=>{
 const b=document.createElement('button');b.innerHTML='<img alt="" loading="lazy" src="/'+file+'.webp"><span>'+title+'</span>';b.onclick=()=>show(i);return b
 }))
 }
 filters.forEach(b=>b.onclick=()=>{history.pushState(null,'','?view='+b.dataset.view);render()});window.addEventListener('popstate',render);render()
}
if($('#grid')){
 const box=document.querySelector('.viewer');
 let startX;
 box.addEventListener('touchstart',e=>{startX=e.touches[0].clientX},{passive:true});
 box.addEventListener('touchend',e=>{
 const diff=e.changedTouches[0].clientX-startX;
 if(Math.abs(diff)>60)box.querySelector(diff<0?'[aria-label="Next photograph"]':'[aria-label="Previous photograph"]').click()
 },{passive:true})
}
