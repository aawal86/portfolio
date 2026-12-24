(()=> {
 const location=document.querySelector('.fixed-header .identity small');
 if(!location || document.getElementById('aawal-network-status'))return;
 const dot=document.createElement('span');
 dot.id='aawal-network-status';
 dot.setAttribute('role','status');
 dot.setAttribute('aria-live','polite');
 dot.setAttribute('aria-label','Network status');
 dot.title='Network status';
 Object.assign(dot.style,{
  display:'inline-block',width:'10px',height:'10px',minWidth:'10px',
  marginRight:'6px',verticalAlign:'middle',borderRadius:'50%',
  border:'1px solid #ffffff',boxShadow:'0 0 0 1px #0002',
  verticalAlign:'middle',flexShrink:'0',transition:'background-color .2s ease'
 });
 function paint(){
  const online=navigator.onLine;
  dot.style.backgroundColor=online?'#16a34a':'#dc2626';
  dot.setAttribute('aria-label',online?'Connected':'Offline');
  dot.title=online?'Connected':'Offline';
 }
 location.insertAdjacentElement('afterbegin',dot);
 window.addEventListener('online',paint);
 window.addEventListener('offline',paint);
 paint();
 const printStyle=document.createElement('style');
 printStyle.id='aawal-network-status-print-style';
 printStyle.textContent='@media print { #aawal-network-status { display:none !important; } }';
 (document.head||document.documentElement).appendChild(printStyle);
})();