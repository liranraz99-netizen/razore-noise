(function(){
  var t=document.querySelector('.navtoggle'),n=document.getElementById('mainnav');
  if(t&&n){t.addEventListener('click',function(){var o=n.classList.toggle('open');t.setAttribute('aria-expanded',o?'true':'false');});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&n.classList.contains('open')){n.classList.remove('open');t.setAttribute('aria-expanded','false');t.focus();}});}
  // TODO backend: forms currently do not submit anywhere; success state only.
  document.querySelectorAll('form.form').forEach(function(f){
    f.addEventListener('submit',function(e){e.preventDefault();
      if(!f.checkValidity()){f.reportValidity();return;}
      var ok=f.parentNode.querySelector('.form-success');f.hidden=true;if(ok){ok.classList.add('show');ok.setAttribute('tabindex','-1');ok.focus();}
    });
  });
  // cookie notice (no trackers installed)
  var c=document.querySelector('.cookie'),k='noise_cookie_ack',seen=false;
  try{seen=!!window.localStorage.getItem(k);}catch(e){}
  if(c&&!seen){c.classList.add('show');
    c.querySelectorAll('button').forEach(function(b){b.addEventListener('click',function(){try{localStorage.setItem(k,b.dataset.v||'1');}catch(e){}c.classList.remove('show');});});}
})();
