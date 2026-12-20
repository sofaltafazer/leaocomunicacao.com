// Configuração da página do Roteirista de Bolso. Atualize só aqui.
window.RB = {
  checkout: "",                    // link do checkout Hotmart do Roteirista de Bolso. Vazio = o botão abre o WhatsApp.
  preco: 47,                       // valor usado no pixel
  suporteWhats: "5521968972623",   // número de suporte com DDI, só dígitos
  pixel: ""                        // ID do pixel da Meta. Vazio = sem pixel.
};
(function(){var c=window.RB;
 if(c.pixel){!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init',c.pixel);fbq('track','PageView');}
 document.addEventListener('DOMContentLoaded',function(){
  var utm=location.search;
  var wa=function(t){return 'https://wa.me/'+c.suporteWhats+'?text='+encodeURIComponent(t);};
  document.querySelectorAll('[data-checkout]').forEach(function(a){
   if(c.checkout){a.href=c.checkout+(utm?(c.checkout.indexOf('?')<0?utm:'&'+utm.slice(1)):'');}
   else{a.href=wa('Oi! Quero o Roteirista de Bolso.');a.target='_blank';}
   a.addEventListener('click',function(){if(window.fbq)fbq('track','InitiateCheckout',{value:c.preco,currency:'BRL'});});
  });
  document.querySelectorAll('[data-suporte]').forEach(function(a){a.href=wa(a.dataset.suporte);});
 });
})();
