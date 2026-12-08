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
  // TODO: persist choice on production domain (preview host disallows web storage)
  if(c&&!seen){c.classList.add('show');
    c.querySelectorAll('button').forEach(function(b){b.addEventListener('click',function(){window.__noiseAck=b.dataset.v||'1';c.classList.remove('show');});});}
})();
