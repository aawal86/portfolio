(()=> {
 const photo=document.querySelector('.fixed-header .brand .profile-photo');
 if(!photo || document.getElementById('aawal-network-status'))return;
 const dot=document.createElement('span');
 dot.id='aawal-network-status';
 dot.setAttribute('role','status');
 dot.setAttribute('aria-live','polite');
 dot.setAttribute('aria-label','Network status');
 dot.title='Network status';
 Object.assign(dot.style,{
  display:'inline-block',width:'10px',height:'10px',minWidth:'10px',
  marginLeft:'-5px',alignSelf:'center',borderRadius:'50%',
  border:'1px solid #ffffff',boxShadow:'0 0 0 1px #0002',
  verticalAlign:'middle',transform:'translateY(3px)',flexShrink:'0',transition:'background-color .2s ease'
 });
 function paint(){
  const online=navigator.onLine;
  dot.style.backgroundColor=online?'#16a34a':'#dc2626';
  dot.setAttribute('aria-label',online?'Connected':'Offline');
  dot.title=online?'Connected':'Offline';
 }
 photo.insertAdjacentElement('afterend',dot);
 window.addEventListener('online',paint);
 window.addEventListener('offline',paint);
 paint();
 const printStyle=document.createElement('style');
 printStyle.id='aawal-network-status-print-style';
 printStyle.textContent='@media print { #aawal-network-status { display:none !important; } }';
 (document.head||document.documentElement).appendChild(printStyle);
})();