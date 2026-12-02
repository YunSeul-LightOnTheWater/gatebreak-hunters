// 언어: ?lang=ko|en|ja|zh → 저장된 선택 → 기기 언어 순
(function(){
  var L=['ko','en','ja','zh'];
  function pick(){
    var q=new URLSearchParams(location.search).get('lang');if(L.indexOf(q)>=0)return q;
    try{var s=localStorage.getItem('gb_lang');if(L.indexOf(s)>=0)return s;}catch(e){}
    var n=(navigator.language||'en').toLowerCase();
    if(n.indexOf('ko')==0)return'ko';if(n.indexOf('ja')==0)return'ja';if(n.indexOf('zh')==0)return'zh';return'en';
  }
  function set(l){document.documentElement.setAttribute('data-lang',l);document.documentElement.lang={ko:'ko',en:'en',ja:'ja',zh:'zh-Hant'}[l];
    document.querySelectorAll('.langs button').forEach(function(b){b.classList.toggle('on',b.dataset.set==l)});
    document.querySelectorAll('a[data-keep]').forEach(function(a){a.href=a.getAttribute('data-keep')+'?lang='+l});
    try{localStorage.setItem('gb_lang',l)}catch(e){}}
  document.addEventListener('DOMContentLoaded',function(){
    document.querySelectorAll('.langs button').forEach(function(b){b.onclick=function(){set(b.dataset.set)}});set(pick());});
})();
