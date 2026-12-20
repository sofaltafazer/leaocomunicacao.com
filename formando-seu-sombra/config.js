// Configuração das páginas da formação Formando seu Sombra. Atualize só aqui.
window.FS = {
  checkout: "https://pay.hotmart.com/K109073898L",                   // link do checkout Hotmart da formação (produto 9338973). Vazio = o botão abre o WhatsApp.
  suporteWhats: "5521968972623",  // número de suporte com DDI, só dígitos
  agendaBrinde: "/equipe-de-bolso/agendar/",  // agenda da instalação da Equipe de Bolso (o brinde)
  pixel: ""                       // ID do pixel da Meta para a formação. Vazio = sem pixel.
};
(function(){var c=window.FS;
 if(c.pixel){!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init',c.pixel);fbq('track','PageView');if(/\/obrigado/.test(location.pathname))fbq('track','Purchase',{value:2987,currency:'BRL'});}
 document.addEventListener('DOMContentLoaded',function(){
  var utm=location.search;
  var wa=function(t){return 'https://wa.me/'+c.suporteWhats+'?text='+encodeURIComponent(t);};
  document.querySelectorAll('[data-checkout]').forEach(function(a){
   if(c.checkout){a.href=c.checkout+(utm?(c.checkout.indexOf('?')<0?utm:'&'+utm.slice(1)):'');}
   else if(c.suporteWhats){a.href=wa('Oi! Quero entrar na formação Formando seu Sombra.');a.target='_blank';}
   a.addEventListener('click',function(){if(window.fbq)fbq('track','InitiateCheckout',{value:2987,currency:'BRL'});});
  });
  document.querySelectorAll('[data-suporte]').forEach(function(a){if(c.suporteWhats){a.href=wa(a.dataset.suporte);a.hidden=false;}});
  document.querySelectorAll('[data-agenda]').forEach(function(a){a.href=c.agendaBrinde;});
 });
})();
