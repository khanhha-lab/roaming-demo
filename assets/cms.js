/* Demo trình soạn thảo CMS trên trang bài viết – chỉ dùng để minh họa tính năng cần có.
   Bài hiển thị như khi đăng; bấm "Thử soạn như trên CMS" để sửa trực tiếp bằng thanh công cụ. */
document.addEventListener('DOMContentLoaded',()=>{
  const body=document.getElementById('artBody');if(!body)return;
  const bar=document.getElementById('cmsBar'),imgBar=document.getElementById('imgBar'),tgl=document.getElementById('cmsToggle');
  const pop=document.getElementById('cmsPop'),popLab=document.getElementById('popLab'),popIn=document.getElementById('popIn'),popChk=document.getElementById('popChk'),popChkW=document.getElementById('popChkW');
  const clean=el=>{const c=el.cloneNode(true);c.querySelectorAll('.hb,.pin').forEach(x=>x.remove());return c};
  const txt=h=>clean(h).textContent.replace(/\s+/g,' ').trim();
  const slug=t=>norm(t).replace(/[^a-z0-9 ]/g,'').trim().replace(/ +/g,'-').slice(0,60);

  /* Mục lục tự sinh từ H2 (cập nhật lại mỗi khi sửa bài) */
  function buildToc(){
    const hs=[...body.querySelectorAll('h2')];
    hs.forEach(h=>{if(!h.id)h.id=slug(txt(h))});
    const li=hs.map(h=>`<li><a href="#${h.id}">${txt(h)}</a></li>`).join('');
    const a=document.getElementById('tocList'),b=document.getElementById('tocSide');
    if(a)a.innerHTML=li;if(b)b.innerHTML=hs.map(h=>`<li><a href="#${h.id}">${txt(h)}</a></li>`).join('');
  }
  buildToc();

  /* Checklist: bấm mục → nhảy tới chỗ dùng định dạng + nháy sáng */
  document.querySelectorAll('.cc-list [data-go]').forEach(b=>b.addEventListener('click',()=>{
    if(b.dataset.go==='htmlpost'){if(!editing)setEdit(true);if(!document.getElementById('htmlOut'))run.html();document.getElementById('htmlOut').scrollIntoView({behavior:'smooth',block:'center'});return}
    const els=[...body.querySelectorAll('[data-cms]')].filter(e=>e.dataset.cms.split(' ').includes(b.dataset.go));
    if(!els.length)return;els[0].scrollIntoView({behavior:'smooth',block:'center'});
    els.forEach(e=>{e.classList.remove('cms-flash');void e.offsetWidth;e.classList.add('cms-flash')});
  }));

  /* ---------- Chế độ soạn ---------- */
  const original=body.innerHTML;let editing=false,savedRange=null,curImg=null;
  const lockWidgets=()=>body.querySelectorAll('.hb,.pin,.goi-tbl,.inline-pack,.vid').forEach(e=>{if(!e.matches('figcaption'))e.setAttribute('contenteditable','false')});
  function setEdit(on){
    editing=on;body.contentEditable=on?'true':'false';body.classList.toggle('editing',on);bar.hidden=!on;
    tgl.textContent=on?'✓ Xong – xem như bài đăng':'✎ Thử soạn như trên CMS';
    if(on){lockWidgets();body.focus()}else{imgBar.hidden=true;pop.hidden=true;buildToc()}
  }
  tgl.addEventListener('click',()=>setEdit(!editing));
  document.execCommand('styleWithCSS',false,true);

  const save=()=>{const s=getSelection();if(s.rangeCount&&body.contains(s.anchorNode))savedRange=s.getRangeAt(0).cloneRange()};
  const restore=()=>{if(!savedRange)return;const s=getSelection();s.removeAllRanges();s.addRange(savedRange)};
  body.addEventListener('keyup',save);body.addEventListener('mouseup',save);
  document.addEventListener('selectionchange',()=>{if(!editing)return;save();const c=cellAt();bar.classList.toggle('in-table',!!c)});

  function ask(label,val,withChk,cb){
    popLab.textContent=label;popIn.value=val||'';popChkW.hidden=!withChk;pop.hidden=false;popIn.focus();popIn.select();
    const done=ok=>{pop.hidden=true;document.getElementById('popOk').onclick=document.getElementById('popNo').onclick=popIn.onkeydown=null;restore();if(ok)cb(popIn.value.trim(),popChk.checked)};
    document.getElementById('popOk').onclick=()=>done(true);document.getElementById('popNo').onclick=()=>done(false);
    popIn.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();done(true)}if(e.key==='Escape')done(false)};
  }
  const cellAt=()=>{const n=getSelection().anchorNode;const el=n&&(n.nodeType===1?n:n.parentElement);return el&&body.contains(el)?el.closest('td,th'):null};
  const insertHTML=h=>document.execCommand('insertHTML',false,h);

  /* Lọc HTML trước khi đăng: bỏ script/style, thuộc tính on*, link javascript:, iframe không phải YouTube; đổi mã nhúng bảng gói thành khối tự sinh */
  function sanitize(src){let removed=0;const t=document.createElement('template');
    t.innerHTML=src.replace(/\[bang-goi-roaming nuoc="([a-z0-9-]+)"\]/g,(m,n)=>`<div class="goi-tbl" data-goicuoc data-nuoc="${n}" data-ten="${(COUNTRIES.find(c=>c.s===n)||{n:n}).n}"></div>`);
    t.content.querySelectorAll('script,style,object,embed,form,input,button').forEach(x=>{x.remove();removed++});
    t.content.querySelectorAll('iframe').forEach(x=>{if(!/^https:\/\/(www\.)?youtube(-nocookie)?\.com\/embed\//.test(x.getAttribute('src')||'')){x.remove();removed++}});
    t.content.querySelectorAll('*').forEach(el=>[...el.attributes].forEach(at=>{if(/^on/i.test(at.name)||(/^(href|src)$/i.test(at.name)&&/^\s*javascript:/i.test(at.value))){el.removeAttribute(at.name);removed++}}));
    t.content.querySelectorAll('a[href^="http"]').forEach(a=>{if(a.target==='_blank')a.rel='noopener'});
    const d=document.createElement('div');d.appendChild(t.content);return{html:d.innerHTML,removed};}

  const run={
    bold:()=>document.execCommand('bold'),italic:()=>document.execCommand('italic'),underline:()=>document.execCommand('underline'),
    insertUnorderedList:()=>document.execCommand('insertUnorderedList'),insertOrderedList:()=>document.execCommand('insertOrderedList'),
    justifyLeft:()=>document.execCommand('justifyLeft'),justifyCenter:()=>document.execCommand('justifyCenter'),justifyRight:()=>document.execCommand('justifyRight'),justifyFull:()=>document.execCommand('justifyFull'),
    quote:()=>document.execCommand('formatBlock',false,'BLOCKQUOTE'),
    unlink:()=>{const s=getSelection();if(s.isCollapsed){const a=s.anchorNode&&s.anchorNode.parentElement.closest('a');if(a){const r=document.createRange();r.selectNodeContents(a);s.removeAllRanges();s.addRange(r)}}document.execCommand('unlink')},
    link:()=>{const a=getSelection().anchorNode?.parentElement?.closest('a');ask('Đường dẫn (URL):',a?a.getAttribute('href'):'https://',true,(u,nt)=>{if(!u)return;
      if(a){a.href=u}else{if(getSelection().isCollapsed)insertHTML(`<a href="${u}">${u}</a>`);else document.execCommand('createLink',false,u)}
      const el=a||getSelection().anchorNode?.parentElement?.closest('a');
      body.querySelectorAll(`a[href="${CSS.escape(u)}"]`).forEach(x=>{if(nt){x.target='_blank';x.rel='noopener'}else{x.removeAttribute('target');x.removeAttribute('rel')}});})},
    image:()=>ask('Link ảnh (URL) – bản thật: tải ảnh lên thư viện:','assets/img/tu-cam-thanh-roaming-trung-quoc.jpg',false,u=>{if(u)insertHTML(`<figure class="fig fig-center" style="width:60%"><img src="${u}" alt="[Nhập alt ảnh]"><figcaption>Chú thích ảnh</figcaption></figure><p><br></p>`)}),
    video:()=>ask('Link YouTube hoặc file .mp4:','https://www.youtube.com/watch?v=',false,u=>{if(!u)return;const y=u.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);
      const m=y?`<iframe src="https://www.youtube-nocookie.com/embed/${y[1]}" title="Video" allowfullscreen loading="lazy"></iframe>`:`<video controls preload="metadata" src="${u}"></video>`;
      insertHTML(`<figure class="fig fig-center vid" contenteditable="false" style="width:100%">${m}<figcaption contenteditable="true">Chú thích video</figcaption></figure><p><br></p>`)}),
    table:()=>insertHTML(`<div class="tbl"><table class="t art-t"><tr><th>Tiêu đề 1</th><th>Tiêu đề 2</th><th>Tiêu đề 3</th></tr><tr><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr><tr><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr></table></div><p><br></p>`),
    rowAdd:()=>{const c=cellAt();if(!c)return;const tr=c.parentElement,n=tr.cloneNode(true);n.querySelectorAll('td,th').forEach(x=>{const d=document.createElement('td');d.innerHTML='&nbsp;';x.replaceWith(d)});tr.after(n)},
    rowDel:()=>{const c=cellAt();if(c&&c.closest('table').rows.length>1)c.parentElement.remove()},
    colAdd:()=>{const c=cellAt();if(!c)return;const i=c.cellIndex;[...c.closest('table').rows].forEach((r,k)=>{const d=document.createElement(k===0&&r.cells[0].tagName==='TH'?'th':'td');d.innerHTML='&nbsp;';r.cells[i].after(d)})},
    colDel:()=>{const c=cellAt();if(!c)return;const i=c.cellIndex,t=c.closest('table');if(t.rows[0].cells.length>1)[...t.rows].forEach(r=>r.cells[i]&&r.cells[i].remove())},
    removeFormat:()=>{document.execCommand('removeFormat');document.execCommand('unlink');
      const s=getSelection();if(s.rangeCount){const blk=(s.anchorNode.nodeType===1?s.anchorNode:s.anchorNode.parentElement).closest('p,li,h2,h3,h4,blockquote');
        if(blk){blk.removeAttribute('style');blk.querySelectorAll('[style]').forEach(x=>x.removeAttribute('style'));if(blk.matches('h2,h3,h4,blockquote'))document.execCommand('formatBlock',false,'P')}}},
    html:()=>{let w=document.getElementById('htmlOut');if(w){w.remove();return}
      const c=clean(body);c.querySelectorAll('[contenteditable]').forEach(x=>x.removeAttribute('contenteditable'));c.querySelectorAll('[data-cms]').forEach(x=>x.removeAttribute('data-cms'));c.querySelectorAll('.cms-flash,.img-on').forEach(x=>x.classList.remove('cms-flash','img-on'));
      c.querySelectorAll('.goi-tbl').forEach(x=>{x.replaceWith(document.createTextNode(`[bang-goi-roaming nuoc="${x.dataset.nuoc}"]`))});
      w=document.createElement('div');w.id='htmlOut';w.className='html-out';
      w.innerHTML='<b>Soạn / đăng bằng HTML</b> – sửa mã hoặc dán HTML có sẵn (VD từ file HTML khuôn bài) rồi bấm Áp dụng. Bảng gói cước giữ dạng mã nhúng, tự sinh khi hiển thị.<textarea spellcheck="false"></textarea><div class="ho-act"><button type="button" class="btn btn-red" data-h="apply">Áp dụng HTML vào bài</button><button type="button" class="btn btn-line" data-h="close">Đóng</button><span class="ho-msg"></span></div>';
      const ta=w.querySelector('textarea');ta.value=c.innerHTML.replace(/\n\s*\n/g,'\n').trim();bar.after(w);
      w.querySelector('[data-h="close"]').onclick=()=>w.remove();
      w.querySelector('[data-h="apply"]').onclick=()=>{const n=sanitize(ta.value);body.innerHTML=n.html;lockWidgets();document.querySelectorAll('[data-goicuoc]').forEach(renderGoiCuoc);buildToc();
        w.querySelector('.ho-msg').textContent='✓ Đã áp dụng'+(n.removed?` – đã gỡ ${n.removed} đoạn mã không an toàn (script, onclick, iframe lạ…)`:'');};},
    reset:()=>{body.innerHTML=original;lockWidgets();document.querySelectorAll('[data-goicuoc]').forEach(renderGoiCuoc);imgBar.hidden=true;buildToc()},
  };
  bar.addEventListener('mousedown',e=>{if(e.target.closest('button'))e.preventDefault()});
  bar.querySelectorAll('button[data-cmd]').forEach(b=>b.addEventListener('click',()=>{restore();run[b.dataset.cmd]();if(!['link','image','video'].includes(b.dataset.cmd))save();buildTocLater()}));
  bar.querySelectorAll('select').forEach(sel=>sel.addEventListener('change',()=>{restore();const v=sel.value;if(!v)return;
    if(sel.dataset.cmd==='size'){document.execCommand('fontSize',false,'7');body.querySelectorAll('font[size="7"],span[style*="xxx-large"]').forEach(f=>{const s=document.createElement('span');s.style.fontSize=v;s.innerHTML=f.innerHTML;f.replaceWith(s)})}
    else document.execCommand(sel.dataset.cmd,false,sel.dataset.cmd==='formatBlock'?v:v);
    if(sel.dataset.cmd!=='formatBlock')sel.value='';buildTocLater();body.focus()}));
  bar.querySelectorAll('input[type=color]').forEach(inp=>{inp.addEventListener('mousedown',save);inp.addEventListener('input',()=>{restore();document.execCommand(inp.dataset.cmd,false,inp.value)})});
  let tt;const buildTocLater=()=>{clearTimeout(tt);tt=setTimeout(buildToc,300)};body.addEventListener('input',buildTocLater);

  const placeBar=()=>{const r=curImg.getBoundingClientRect(),ar=body.closest('.art').getBoundingClientRect();imgBar.style.top=(r.top-ar.top-46)+'px';imgBar.style.left=Math.max(0,r.left-ar.left)+'px'};
  /* Sửa ảnh trực tiếp: bấm vào ảnh trong chế độ soạn */
  body.addEventListener('click',e=>{if(!editing)return;const img=e.target.closest('figure.fig:not(.vid) img');
    body.querySelectorAll('.img-on').forEach(x=>x.classList.remove('img-on'));
    if(!img){imgBar.hidden=true;curImg=null;return}
    curImg=img.closest('figure');curImg.classList.add('img-on');imgBar.hidden=false;placeBar();});
  imgBar.addEventListener('mousedown',e=>e.preventDefault());
  imgBar.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{if(!curImg)return;const img=curImg.querySelector('img');
    if(b.dataset.w)curImg.style.width=b.dataset.w;
    if(b.dataset.a){curImg.classList.remove('fig-left','fig-center','fig-right');curImg.classList.add('fig-'+b.dataset.a)}
    if(b.dataset.x==='alt')ask('Alt ảnh (mô tả cho Google):',img.alt,false,v=>img.alt=v);
    if(b.dataset.x==='src')ask('Link ảnh mới:',img.getAttribute('src'),false,v=>{if(v)img.src=v});
    if(b.dataset.x==='del'){curImg.remove();curImg=null;imgBar.hidden=true}
    if(curImg&&!b.dataset.x)placeBar();}));
});
