(function(){
  function qs(sel, ctx){ return (ctx||document).querySelector(sel); }
  function qsa(sel, ctx){ return Array.from((ctx||document).querySelectorAll(sel)); }

  // Auto-submit filters when user presses Enter in any filter input with data-autosubmit="1"
  qsa('[data-autosubmit="1"]').forEach(function(el){
    el.addEventListener('keydown', function(ev){
      if(ev.key === 'Enter'){
        var form = el.closest('form');
        if(form){ form.submit(); }
      }
    });
  });

  // Documento list: click selects and loads into iframe
  qsa('[data-doc-link]').forEach(function(a){
    a.addEventListener('click', function(ev){
      ev.preventDefault();
      var url = a.getAttribute('href');
      var iframe = qs('#pdfFrame');
      if(iframe){ iframe.setAttribute('src', url); }
      qsa('.doc-item').forEach(function(it){ it.classList.remove('active'); });
      var wrap = a.closest('.doc-item');
      if(wrap){ wrap.classList.add('active'); }
    });
  });

  // Botón "Ver aquí" (no navega): carga el documento en el visor
  qsa('[data-doc-url]').forEach(function(btn){
    btn.addEventListener('click', function(ev){
      ev.preventDefault();
      var url = btn.getAttribute('data-doc-url');
      var iframe = qs('#pdfFrame');
      if(iframe && url){ iframe.setAttribute('src', url); }
      qsa('.doc-item').forEach(function(it){ it.classList.remove('active'); });
      var wrap = btn.closest('.doc-item');
      if(wrap){ wrap.classList.add('active'); }
    });
  });

  // Fullscreen del visor
  var btnFs = qs('#btnFullscreen');
  if(btnFs){
    btnFs.addEventListener('click', function(){
      var iframe = qs('#pdfFrame');
      var modalFrame = qs('#pdfFrameModal');
      var modalEl = document.getElementById('pdfModal');
      if(!modalEl){ return; }
      if(modalFrame && iframe){ modalFrame.src = iframe.getAttribute('src') || 'about:blank'; }
      var m = bootstrap.Modal.getOrCreateInstance(modalEl);
      m.show();
    });
  }

  // Limpia src al cerrar el modal (evita cache/scroll viejo)
  var modalEl = document.getElementById('pdfModal');
  if(modalEl){
    modalEl.addEventListener('hidden.bs.modal', function(){
      var modalFrame = qs('#pdfFrameModal');
      if(modalFrame){ modalFrame.src = 'about:blank'; }
    });
  }

  // Optional: if iframe has no src, try first doc link
  window.addEventListener('load', function(){
    var iframe = qs('#pdfFrame');
    if(iframe && !iframe.getAttribute('src')){
      var first = qs('[data-doc-link]');
      if(first){ first.click(); }
    }
  });

  // HC sidebar toggle (ficha) - persists in localStorage
  function setSidebarHidden(hidden){
    try{ localStorage.setItem('hc_sidebar_hidden', hidden ? '1' : '0'); }catch(e){}
    document.body.classList.toggle('sidebar-hidden', !!hidden);
  }

  window.addEventListener('load', function(){
    var btn = qs('#btnToggleSidebar');
    if(!btn) return;

    // restore
    var hidden = false;
    try{ hidden = localStorage.getItem('hc_sidebar_hidden') === '1'; }catch(e){}
    setSidebarHidden(hidden);

    btn.addEventListener('click', function(){
      setSidebarHidden(!document.body.classList.contains('sidebar-hidden'));
    });
  });

})();
