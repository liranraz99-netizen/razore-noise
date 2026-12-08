(function(){
  var t=document.querySelector('.navtoggle'),n=document.getElementById('mainnav');
  if(t&&n){t.addEventListener('click',function(){var o=n.classList.toggle('open');t.setAttribute('aria-expanded',o?'true':'false');});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&n.classList.contains('open')){n.classList.remove('open');t.setAttribute('aria-expanded','false');t.focus();}});}
  // שליחת טופס פנייה דרך FormSubmit. הודעת הצלחה מוצגת רק אם השרת אישר את הקבלה.
  var FS_URL='https://formsubmit.co/ajax/Liran@razore.co.il';
  function leadForm(f,showOk){
    var err=f.querySelector('.form-err');
    f.addEventListener('submit',function(e){e.preventDefault();
      if(!f.checkValidity()){f.reportValidity();return;}
      var hp=f.querySelector('[name="_honey"]');if(hp&&hp.value){return;}
      var data={};new FormData(f).forEach(function(v,k){if(k!=='_honey'&&v!==''){data[k]=v;}});
      data._subject='ליד חדש – רעש ואקוסטיקה';data._cc='info@razore.co.il';data._template='table';data._captcha='false';data._honey='';data['עמוד']=location.href;
      var b=f.querySelector('button[type="submit"]');if(b){b.disabled=true;b.setAttribute('aria-busy','true');}
      if(err){err.hidden=true;}
      fetch(FS_URL,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(data)})
        .then(function(r){if(!r.ok){throw new Error('HTTP '+r.status);}return r.json().catch(function(){return {};});})
        .then(function(j){if(j&&(j.success===false||j.success==='false')){throw new Error(j.message||'rejected');}if(b){b.removeAttribute('aria-busy');}showOk(f);})
        .catch(function(){if(b){b.disabled=false;b.removeAttribute('aria-busy');}if(err){err.hidden=false;err.focus();}});
    });
  }
  document.querySelectorAll('form.form').forEach(function(f){leadForm(f,function(f){
    var ok=f.parentNode.querySelector('.form-success');f.hidden=true;if(ok){ok.classList.add('show');ok.setAttribute('tabindex','-1');ok.focus();}});});
  // cookie notice (no trackers installed)
  var c=document.querySelector('.cookie'),k='noise_cookie_ack',seen=false;
  // TODO: persist choice on production domain (preview host disallows web storage)
  if(c&&!seen){c.classList.add('show');
    c.querySelectorAll('button').forEach(function(b){b.addEventListener('click',function(){window.__noiseAck=b.dataset.v||'1';c.classList.remove('show');});});}
})();
