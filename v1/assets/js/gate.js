// Gate de acceso. Compara el SHA-256 de lo que escribe el usuario con un hash fijo.
// ⚠️ El repo es público: esto es una barrera de cortesía, no seguridad.
// Nunca escribir la contraseña en texto plano. Para cambiarla, pegar aquí solo el hash:
//   printf '%s' 'LA_CONTRASEÑA' | shasum -a 256
(function(){
  var PWD_SHA256 = 'b51c26c529617548e98d5e1335a47589367bca5ef10718223f073fc470daf76b';
  var SK = 'aw_lab_auth';

  // SHA-256 in pure JS: crypto.subtle only exists on HTTPS/localhost,
  // and the site is also reachable over plain HTTP.
  function sha256Fallback(str){
    var bytes = unescape(encodeURIComponent(str)), K = [], H = [], i, j;
    function rr(x,n){return (x>>>n)|(x<<(32-n))}
    for(var c=2,n=0;n<64;c++){
      for(j=2;j*j<=c;j++){if(c%j===0)break}
      if(j*j>c){ if(n<8)H[n]=(Math.pow(c,1/2)*4294967296)|0; K[n++]=(Math.pow(c,1/3)*4294967296)|0; }
    }
    var l = bytes.length, words = [];
    for(i=0;i<l;i++) words[i>>2] |= bytes.charCodeAt(i) << ((3-i%4)*8);
    words[l>>2] |= 0x80 << ((3-l%4)*8);
    var nw = ((l+8)>>6)*16+16; words[nw-1] = l*8;
    for(i=0;i<nw;i++) words[i] = words[i]|0;
    for(i=0;i<nw;i+=16){
      var w = words.slice(i,i+16), a=H[0],b=H[1],cc=H[2],d=H[3],e=H[4],f=H[5],g=H[6],h=H[7];
      for(j=0;j<64;j++){
        if(j>=16){var w15=w[j-15],w2=w[j-2];w[j]=(w[j-16]+(rr(w15,7)^rr(w15,18)^(w15>>>3))+w[j-7]+(rr(w2,17)^rr(w2,19)^(w2>>>10)))|0}
        var t1=(h+(rr(e,6)^rr(e,11)^rr(e,25))+((e&f)^(~e&g))+K[j]+w[j])|0;
        var t2=((rr(a,2)^rr(a,13)^rr(a,22))+((a&b)^(a&cc)^(b&cc)))|0;
        h=g;g=f;f=e;e=(d+t1)|0;d=cc;cc=b;b=a;a=(t1+t2)|0;
      }
      H=[(H[0]+a)|0,(H[1]+b)|0,(H[2]+cc)|0,(H[3]+d)|0,(H[4]+e)|0,(H[5]+f)|0,(H[6]+g)|0,(H[7]+h)|0];
    }
    return H.map(function(x){return ('00000000'+(x>>>0).toString(16)).slice(-8)}).join('');
  }

  function sha256Hex(str){
    if(window.crypto && crypto.subtle && window.TextEncoder){
      return crypto.subtle.digest('SHA-256', new TextEncoder().encode(str)).then(function(buf){
        return Array.prototype.map.call(new Uint8Array(buf), function(b){return ('0'+b.toString(16)).slice(-2)}).join('');
      });
    }
    return Promise.resolve(sha256Fallback(str));
  }

  function unlock(){
    document.getElementById('gate').style.display = 'none';
    document.getElementById('content').style.display = 'block';
  }

  function check(){
    var input = document.getElementById('pwd');
    sha256Hex(input.value).then(function(hex){
      if(hex === PWD_SHA256){
        try { sessionStorage.setItem(SK,'1'); } catch(e) {}
        unlock();
      } else {
        document.getElementById('pwd-err').textContent = (window.__i18n && window.__i18n.t) ? window.__i18n.t('landing.gate_err') : 'Contraseña incorrecta.';
        input.value = '';
        input.focus();
      }
    });
  }

  try { if(sessionStorage.getItem(SK) === '1') unlock(); } catch(e) {}

  document.getElementById('btn-enter').addEventListener('click', check);
  document.getElementById('pwd').addEventListener('keydown', function(e){
    if(e.key === 'Enter') check();
    if(e.key !== 'Enter') document.getElementById('pwd-err').textContent = '';
  });
})();
