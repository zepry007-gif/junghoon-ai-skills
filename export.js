// Export only the public example already rendered in the gallery.
function galleryDeck(Presentation){
 const ppt=new Presentation();
 ppt.layout='LAYOUT_WIDE';
 ppt.author='김정훈';
 ppt.title='공기청정기 렌탈 상담 신청 확대안 · 예시';
 for(let i=0;i<findProject('pitch')[6];i++){
  const dom=new DOMParser().parseFromString(report('pitch',i),'text/html');
  const page=ppt.addSlide();
  page.background={color:i?'FAFAFF':'34219A'};
  const add=(el,x,y,w,h,size,color,bold=true)=>page.addText(el.textContent,{x,y,w,h,fontFace:'맑은 고딕',fontSize:size,margin:0,bold,color,align:'left',valign:'middle',lang:'ko-KR',fit:'shrink'});
  add(dom.querySelector('small'),.85,.6,11.5,.34,15,i?'6040EB':'DDD8FF');
  add(dom.querySelector('h3'),.85,1.1,11.6,1.1,i?34:40,i?'181A2E':'FFFFFF');
  if(!i){
   add(dom.querySelector('p'),.85,2.42,11.5,.6,23,'F4F2FF',false);
   add(dom.querySelector('.bigNum'),.85,3.2,11.5,2.1,92,'AAFFCA');
   add(dom.querySelector('p:last-child'),.85,6.34,11.5,.5,17,'DDD8FF',false);
  }else{
   dom.querySelectorAll('dl>div').forEach((row,j)=>{
    const y=2.56+j*1.12;
    add(row.querySelector('dt'),.85,y,2.12,1,18,'6040EB');
    add(row.querySelector('dd'),3.12,y,9.35,1,18,'242740',false);
   });
  }
 }
 return ppt;
}
async function exportGallery(button){
 button.disabled=true;
 try{
  if(!window.PptxGenJS)await new Promise((resolve,reject)=>{
   const s=document.createElement('script');s.src='vendor/pptxgen.bundle.js';s.onload=resolve;s.onerror=reject;document.head.append(s);
  });
  await galleryDeck(window.PptxGenJS).writeFile({fileName:'A-Air-rental-sample.pptx'});
 }catch{button.textContent='다운로드 다시 시도'}finally{button.disabled=false}
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-ppt]');
 if(b)exportGallery(b);
});
