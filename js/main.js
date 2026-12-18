const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
/* 1. Переключение темы */
try{const t=localStorage.getItem('theme');if(t)document.documentElement.dataset.theme=t}catch(e){}
$('#theme').addEventListener('click',()=>{const d=document.documentElement,n=d.dataset.theme==='dark'?'light':'dark';d.dataset.theme=n;try{localStorage.setItem('theme',n)}catch(e){}});
/* Мобильное меню */
$('#burger').addEventListener('click',e=>{const o=$('nav').classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',o)});
/* 2. Поиск и фильтр памяток */
const q=$('#q');if(q){let cat='all';const cards=$$('.svc');
 const run=()=>{const s=q.value.trim().toLowerCase();let n=0;cards.forEach(c=>{const ok=(cat==='all'||c.dataset.cat===cat)&&c.textContent.toLowerCase().includes(s);c.hidden=!ok;if(ok)n++});$('#empty').hidden=n>0};
 q.addEventListener('input',run);$$('.chip').forEach(b=>b.addEventListener('click',()=>{$$('.chip').forEach(x=>x.classList.remove('on'));b.classList.add('on');cat=b.dataset.cat;run()}))}
/* 3. Аккордеон */
$$('.acc button').forEach(b=>b.addEventListener('click',()=>{const a=b.parentElement,o=a.classList.toggle('open');b.setAttribute('aria-expanded',o)}));
/* Галерея + лайтбокс */
const lb=$('#lb');if(lb){$$('.gal button').forEach(b=>b.addEventListener('click',()=>{$('img',lb).src=$('img',b).src;$('p',lb).textContent=$('img',b).alt;lb.classList.add('on')}));
 lb.addEventListener('click',()=>lb.classList.remove('on'));document.addEventListener('keydown',e=>{if(e.key==='Escape')lb.classList.remove('on')})}
/* Форма обратной связи */
const f=$('#fb');if(f){f.addEventListener('submit',e=>{e.preventDefault();let ok=true;
 const chk=(id,bad,msg)=>{const el=$('#'+id),er=$('#e-'+id);const b=bad(el.value.trim());el.classList.toggle('bad',b);er.textContent=b?msg:'';if(b)ok=false};
 chk('name',v=>v.length<2,'Введите имя (минимум 2 символа)');
 chk('email',v=>!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),'Введите корректный e-mail, например ivan@mail.kz');
 chk('topic',v=>!v,'Выберите тему обращения');
 chk('msg',v=>v.length<10,'Опишите ситуацию подробнее (минимум 10 символов)');
 if(ok){f.reset();$('#done').hidden=false}else $('#done').hidden=true})}
