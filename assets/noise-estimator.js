(function(){
  var f=document.getElementById('ne-form'),o=document.getElementById('ne-out');
  if(!f||!o)return;
  function v(id){return parseFloat(document.getElementById(id).value);}
  function calc(){
    var l=v('ne-l1'),r1=v('ne-r1'),r2=v('ne-r2'),n=v('ne-n');
    if(!(l>0&&r1>0&&r2>0&&n>=1)||r2<r1){o.textContent='בדקו את הנתונים. המרחק לשכן צריך להיות גדול מהמרחק של נתון היצרן.';return;}
    var x=l-20*Math.log10(r2/r1)+10*Math.log10(n)+v('ne-ref')-v('ne-bar');
    var msg='הערכה מחוץ לחלון: כ־'+Math.round(x)+' dB(A). ';
    if(x>40)msg+='גבוה מ־40, ערך הלילה לאזור מגורים. כדאי לשנות את התכנון או לבדוק לעומק.';
    else if(x>35)msg+='קרוב לערך הלילה (40). טון בולט או החזרים נוספים עלולים לשנות את התמונה.';
    else msg+='נמוך מערך הלילה (40) בהערכה זו. זה אינו אישור לעמידה בתקנות.';
    o.textContent=msg;
  }
  f.addEventListener('input',calc);f.addEventListener('change',calc);
  f.addEventListener('submit',function(e){e.preventDefault();calc();});
  calc();
})();
