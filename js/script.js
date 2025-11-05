/* Interatividade mínima: hamburger, dropdown, toast, modal, validação simples */
document.addEventListener('DOMContentLoaded', function(){

  /* HAMBURGER */
  const ham = document.querySelector('.hamburger');
  const mobilePanel = document.querySelector('.mobile-panel');
  ham && ham.addEventListener('click', () => {
    mobilePanel.classList.toggle('open');
    ham.classList.toggle('open');
  });

  /* DROPDOWN (nav) -> click to open */
  document.querySelectorAll('.nav .has-sub').forEach(item=>{
    item.addEventListener('click', (e)=>{
      // toggle .open, allow keyboard
      item.classList.toggle('open');
    });
  });

  /* Close dropdown if clicked outside */
  document.addEventListener('click', (e)=>{
    document.querySelectorAll('.nav .has-sub.open').forEach(openItem=>{
      if(!openItem.contains(e.target)) openItem.classList.remove('open');
    });
  });

  /* Simple toast example */
  window.showToast = function(msg, timeout=3500){
    let wrapper = document.querySelector('.toasts');
    if(!wrapper){
      wrapper = document.createElement('div');
      wrapper.className = 'toasts';
      document.body.appendChild(wrapper);
    }
    const t = document.createElement('div');
    t.className = 'toast';
    t.innerText = msg;
    wrapper.appendChild(t);
    setTimeout(()=> {
      t.style.opacity = 0;
      setTimeout(()=> t.remove(), 400);
    }, timeout);
  };

  /* Modal open/close helpers */
  window.openModal = function(html){
    let backdrop = document.querySelector('.modal-backdrop');
    if(!backdrop){
      backdrop = document.createElement('div');
      backdrop.className = 'modal-backdrop';
      backdrop.innerHTML = `<div class="modal" role="dialog" aria-modal="true">${html}<div style="text-align:right;margin-top:12px"><button id="modalClose" class="btn ghost">Fechar</button></div></div>`;
      document.body.appendChild(backdrop);
      backdrop.addEventListener('click',(e)=>{ if(e.target===backdrop) backdrop.classList.remove('open'); });
    } else {
      backdrop.querySelector('.modal').innerHTML = html;
    }
    backdrop.classList.add('open');
    const close = document.getElementById('modalClose');
    close && close.addEventListener('click', ()=> backdrop.classList.remove('open'));
  };

  /* Form validation visual: HTML5 constraint + classes */
  document.querySelectorAll('form').forEach(form=>{
    form.addEventListener('submit', (e)=>{
      if(!form.checkValidity()){
        e.preventDefault();
        // highlight invalid fields
        form.querySelectorAll('input,select,textarea').forEach(inp=>{
          if(!inp.checkValidity()){
            inp.classList.add('invalid');
            inp.classList.remove('valid');
          } else {
            inp.classList.remove('invalid');
            inp.classList.add('valid');
          }
        });
        showToast('Por favor corrija os campos em destaque', 4000);
      } else {
        // allow submission or show a success toast (dev)
        e.preventDefault();
        showToast('Formulário válido - pronto para enviar!', 2500);
      }
    });

    // remove invalid class on input
    form.querySelectorAll('input,select,textarea').forEach(inp=>{
      inp.addEventListener('input', ()=> {
        if(inp.checkValidity()){ inp.classList.remove('invalid'); inp.classList.add('valid'); }
        else { inp.classList.remove('valid'); }
      });
    });
  });

});
