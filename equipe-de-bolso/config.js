// Configuração das páginas da Equipe de Bolso. Atualize só aqui.
window.EB = {
  agenda: "https://calendar.google.com/calendar/appointments/schedules/AcZssZ0fmfmvZzd9aHyi5dcp9gPyXD4xapbzndd15V5KtCYzaLHZp5lZ-QHK0L9xtVabDuAz1hBXBv9z?gv=true",          // link da página de agendamento do Google Agenda (embed). Vazio = mostra o aviso.
  suporteWhats: "5521968972623",    // número de suporte com DDI, só dígitos (ex.: 5521999999999). Vazio = esconde o botão.
  checkoutEquipe: "https://pay.hotmart.com/Y109040960I",  // link do checkout Hotmart da Equipe de Bolso
  checkoutConvite: "https://pay.hotmart.com/Y109040960I?off=7anbmbss&offDiscount=CONVITE",  // mesmo produto, cupom CONVITE 60,12% aplicado = R$ 997
  checkoutEditor: "https://pay.hotmart.com/A109041021L",  // link do checkout Hotmart do Editor de Bolso
  pixel: "3573911906123002"  // Pixel Equipe de Bolso (BM Cozinha da Vó). Vazio = sem pixel.
};
(function(){var c=window.EB;
 if(c.pixel){!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init',c.pixel);fbq('track','PageView');if(/\/obrigado/.test(location.pathname))fbq('track','Purchase',{value:/convite/.test(location.search)?997:2500,currency:'BRL'});}
 document.addEventListener('DOMContentLoaded',function(){
  var utm=location.search;
  document.querySelectorAll('[data-checkout]').forEach(function(a){var u=c[a.dataset.checkout];if(u){a.href=u+(utm?(u.indexOf('?')<0?utm:'&'+utm.slice(1)):'');}a.addEventListener('click',function(){if(window.fbq)fbq('track','InitiateCheckout',{value:a.dataset.checkout==='checkoutEditor'?1000:a.dataset.checkout==='checkoutConvite'?997:2500,currency:'BRL'});});});
  document.querySelectorAll('[data-suporte]').forEach(function(a){if(c.suporteWhats){a.href='https://wa.me/'+c.suporteWhats+'?text='+encodeURIComponent(a.dataset.suporte);a.hidden=false;}});
  var box=document.getElementById('agenda');if(box){if(c.agenda){box.innerHTML='<iframe src="'+c.agenda+'" title="Agenda da instalação" loading="lazy"></iframe>';box.hidden=false;}else{var av=document.getElementById('agenda-aviso');if(av)av.hidden=false;}}
 });
})();
