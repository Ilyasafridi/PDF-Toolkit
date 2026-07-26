/* ======================= TOOL DEFINITIONS ======================= */
const CATS = [
  {id:'organize', label:'Organize'},
  {id:'convert',  label:'Convert'},
  {id:'edit',     label:'Edit & Mark'},
  {id:'security', label:'Security'},
  {id:'optimize', label:'Optimize'},
  {id:'ocr',      label:'OCR'},
  {id:'scan',     label:'Scan'},
];

const TOOLS = [
  {id:'merge', cat:'organize', name:'Merge PDF', tag:'Combine multiple PDFs into one file, in the order you choose.', phase:1, accept:'.pdf', multiple:true},
  {id:'split', cat:'organize', name:'Split PDF', tag:'Break a PDF into separate files — every page, a range, or odd/even.', phase:1, accept:'.pdf', multiple:false},
  {id:'rotate', cat:'organize', name:'Rotate PDF', tag:'Turn every page (or just some) the right way up.', phase:1, accept:'.pdf', multiple:false},
  {id:'delete-pages', cat:'organize', name:'Delete Pages', tag:'Remove the pages you don\u2019t need.', phase:2, accept:'.pdf', multiple:false},
  {id:'extract-pages', cat:'organize', name:'Extract Pages', tag:'Pull specific pages out into a brand new PDF.', phase:2, accept:'.pdf', multiple:false},
  {id:'reorder-pages', cat:'organize', name:'Reorder Pages', tag:'Drag pages into a new order.', phase:2, accept:'.pdf', multiple:false},

  {id:'img-to-pdf', cat:'convert', name:'Image to PDF', tag:'Turn JPGs or PNGs into a single PDF.', phase:1, accept:'image/*', multiple:true},
  {id:'pdf-to-img', cat:'convert', name:'PDF to Image', tag:'Export every page as a JPG or PNG.', phase:1, accept:'.pdf', multiple:false},
  {id:'word-to-pdf', cat:'convert', name:'Word to PDF', tag:'Convert a .docx into a PDF (text &amp; structure focused).', phase:2, accept:'.docx', multiple:false},
  {id:'pdf-to-word', cat:'convert', name:'PDF to Word', tag:'Extract PDF text into an editable .docx.', phase:2, accept:'.pdf', multiple:false},
  {id:'excel-to-pdf', cat:'convert', name:'Excel to PDF', tag:'Render every sheet as a clean PDF table.', phase:2, accept:'.xlsx,.xls,.csv', multiple:false},
  {id:'pdf-to-excel', cat:'convert', name:'PDF to Excel', tag:'Pull tabular text from a PDF into an .xlsx.', phase:2, accept:'.pdf', multiple:false},
  {id:'ppt-to-pdf', cat:'convert', name:'PowerPoint to PDF', tag:'Turn slide text into one PDF page per slide.', phase:2, accept:'.pptx', multiple:false},
  {id:'pdf-to-ppt', cat:'convert', name:'PDF to PowerPoint', tag:'Turn each PDF page into an image slide in a .pptx.', phase:2, accept:'.pdf', multiple:false},

  {id:'crop', cat:'edit', name:'Crop PDF', tag:'Trim the margins from every page.', phase:2, accept:'.pdf', multiple:false},
  {id:'watermark', cat:'edit', name:'Add Watermark', tag:'Stamp text diagonally across every page.', phase:3, accept:'.pdf', multiple:false},
  {id:'page-numbers', cat:'edit', name:'Add Page Numbers', tag:'Number every page automatically.', phase:3, accept:'.pdf', multiple:false},
  {id:'remove-watermark', cat:'edit', name:'Remove Watermark', tag:'Drag a box to cover an unwanted watermark or stamp.', phase:3, accept:'.pdf', multiple:false},
  {id:'sign', cat:'edit', name:'Sign PDF', tag:'Draw a signature and place it on any page.', phase:3, accept:'.pdf', multiple:false},
  {id:'edit-text', cat:'edit', name:'Edit Text', tag:'Add new text anywhere on a page.', phase:4, accept:'.pdf', multiple:false},
  {id:'fill-forms', cat:'edit', name:'Fill PDF Forms', tag:'Fill in a fillable PDF\u2019s form fields.', phase:4, accept:'.pdf', multiple:false},

  {id:'protect', cat:'security', name:'Protect PDF', tag:'Lock a file behind a password (app-native lock).', phase:3, accept:'.pdf', multiple:false},
  {id:'unlock', cat:'security', name:'Unlock PDF', tag:'Unlock a file that was protected in this app.', phase:3, accept:'.pdflock', multiple:false},

  {id:'compress', cat:'optimize', name:'Compress PDF', tag:'Optimize file structure to reduce size.', phase:1, accept:'.pdf', multiple:false},
  {id:'repair', cat:'optimize', name:'Repair PDF', tag:'Re-parse and rebuild a damaged PDF\u2019s structure.', phase:4, accept:'.pdf', multiple:false},

  {id:'ocr', cat:'ocr', name:'Image to Text (OCR)', tag:'Pull readable text out of a photo or scan.', phase:4, accept:'image/*', multiple:false},

  {id:'scan', cat:'scan', name:'Scan to PDF', tag:'Turn photos of paper documents into one PDF.', phase:4, accept:'image/*', multiple:true},
];
// Every tool is live in this build.
TOOLS.forEach(t => t.live = true);

/* ======================= RENDER HOME GRID ======================= */
let activeCat = 'all';
let searchQuery = '';

function renderTabs(){
  const tabs = document.getElementById('tabs');
  const all = [{id:'all', label:'All modules'}, ...CATS];
  tabs.innerHTML = all.map(c => `<button class="tab ${activeCat===c.id?'active':''}" data-cat="${c.id}">${c.label}</button>`).join('');
  tabs.querySelectorAll('.tab').forEach(t=>{
    t.addEventListener('click', ()=>{ activeCat = t.dataset.cat; renderTabs(); renderGrid(); });
  });
}

function renderGrid(){
  const wrap = document.getElementById('catBlocks');
  const q = searchQuery.trim().toLowerCase();
  const cats = activeCat==='all' ? CATS : CATS.filter(c=>c.id===activeCat);
  let anyMatch = false;

  wrap.innerHTML = cats.map(cat=>{
    let items = TOOLS.filter(t=>t.cat===cat.id);
    if(q) items = items.filter(t => t.name.toLowerCase().includes(q) || t.tag.toLowerCase().includes(q));
    if(!items.length) return '';
    anyMatch = true;
    return `<div class="cat-block">
      <div class="cat-label">${cat.label}</div>
      <div class="grid">
        ${items.map(t=>`
          <div class="card" data-tool="${t.id}">
            <div class="card-name">${t.name}</div>
            <div class="card-tag">${t.tag}</div>
            <span class="badge-live">● live</span>
            <span class="badge-phase">phase ${t.phase}</span>
          </div>
        `).join('')}
      </div>
    </div>`;
  }).join('');

  if(!anyMatch){
    wrap.innerHTML = `<div class="empty-state">No tools match "${searchQuery}". Try a different word, or <button id="clearSearchBtn" class="link-btn">clear the search</button>.</div>`;
    const clearBtn = document.getElementById('clearSearchBtn');
    if(clearBtn) clearBtn.addEventListener('click', ()=>{ searchQuery=''; document.getElementById('toolSearch').value=''; renderGrid(); });
  }

  wrap.querySelectorAll('.card').forEach(card=>{
    card.addEventListener('click', ()=>{
      const tool = TOOLS.find(t=>t.id===card.dataset.tool);
      openWorkspace(tool);
    });
  });
}
renderTabs();
renderGrid();

const toolSearchInput = document.getElementById('toolSearch');
let searchDebounce;
toolSearchInput.addEventListener('input', ()=>{
  clearTimeout(searchDebounce);
  searchDebounce = setTimeout(()=>{ searchQuery = toolSearchInput.value; renderGrid(); }, 150);
});

/* Hero stack animation on load */
setTimeout(()=>{ document.getElementById('heroStack').classList.add('merged'); }, 700);

/* ======================= WORKSPACE ENGINE ======================= */
let currentTool = null;
let uploadedFiles = [];
let pageCount = 0;
let workspaceState = {};

if (window.pdfjsLib) {
  pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
}

function fmtSize(bytes){
  if(bytes < 1024) return bytes + ' B';
  if(bytes < 1024*1024) return (bytes/1024).toFixed(1) + ' KB';
  return (bytes/1024/1024).toFixed(2) + ' MB';
}

function setStep(n){
  document.querySelectorAll('.ws-step').forEach(s=>{
    const step = parseInt(s.dataset.step,10);
    s.classList.toggle('active', step===n);
    s.classList.toggle('done', step<n);
  });
}

function openWorkspace(tool){
  currentTool = tool;
  uploadedFiles = [];
  pageCount = 0;
  workspaceState = {};
  document.getElementById('wsTitle').textContent = tool.name;
  document.getElementById('workspace').classList.add('open');
  document.getElementById('resultBox').classList.remove('show');
  document.getElementById('errorBox').classList.remove('show');
  document.getElementById('processRow').style.display = 'none';
  setStep(1);
  renderUploadArea();
  document.getElementById('settingsArea').innerHTML = '';
  document.getElementById('workspace').scrollIntoView({behavior:'smooth', block:'start'});
}

function closeWorkspace(){
  document.getElementById('workspace').classList.remove('open');
  currentTool = null;
}

function resetWorkspace(){
  if(currentTool) openWorkspace(currentTool);
}

function showError(msg){
  const box = document.getElementById('errorBox');
  box.textContent = msg;
  box.classList.add('show');
}

function renderUploadArea(){
  const area = document.getElementById('uploadArea');
  const multi = currentTool.multiple;
  area.innerHTML = `
    <div class="dropzone" id="dz">
      <div class="dz-title">Drop ${multi? 'files':'a file'} here, or click to browse</div>
      <div class="dz-sub">Accepts ${currentTool.accept}${multi? ' · multiple allowed':''}</div>
    </div>
    <input type="file" id="fileInput" accept="${currentTool.accept}" ${multi?'multiple':''}>
    <div class="file-list" id="fileList"></div>
  `;
  const dz = document.getElementById('dz');
  const input = document.getElementById('fileInput');
  dz.addEventListener('click', ()=>input.click());
  ['dragover','dragenter'].forEach(ev=>dz.addEventListener(ev, e=>{e.preventDefault(); dz.classList.add('drag');}));
  ['dragleave','drop'].forEach(ev=>dz.addEventListener(ev, e=>{e.preventDefault(); dz.classList.remove('drag');}));
  dz.addEventListener('drop', e=>{ handleFiles(e.dataTransfer.files); });
  input.addEventListener('change', e=>{ handleFiles(e.target.files); });
}

async function handleFiles(fileList){
  const files = Array.from(fileList);
  if(!files.length) return;
  uploadedFiles = currentTool.multiple ? [...uploadedFiles, ...files] : [files[0]];
  renderFileList();
  if(uploadedFiles.length){
    setStep(2);
    await renderSettings();
  }
}

function renderFileList(){
  const list = document.getElementById('fileList');
  list.innerHTML = uploadedFiles.map((f,i)=>`
    <div class="file-row">
      <span class="fname">${f.name}</span>
      <span class="fsize">${fmtSize(f.size)}</span>
      <button data-idx="${i}">remove</button>
    </div>
  `).join('');
  list.querySelectorAll('button').forEach(b=>{
    b.addEventListener('click', async ()=>{
      uploadedFiles.splice(parseInt(b.dataset.idx,10),1);
      renderFileList();
      if(uploadedFiles.length) await renderSettings();
      else { document.getElementById('settingsArea').innerHTML=''; document.getElementById('processRow').style.display='none'; setStep(1); }
    });
  });
}

async function getPageCount(file){
  try{
    const {PDFDocument} = PDFLib;
    const doc = await PDFDocument.load(await file.arrayBuffer());
    return doc.getPageCount();
  }catch(e){ return 0; }
}

function pageOptionsHtml(n){
  let out = '';
  for(let i=0;i<n;i++) out += `<option value="${i}">Page ${i+1}</option>`;
  return out;
}
function pageChipsHtml(n){
  let out = '';
  for(let i=0;i<n;i++) out += `<div class="chip" data-idx="${i}">Page ${i+1}</div>`;
  return out;
}
function reorderChipsHtml(n){
  let out = '';
  for(let i=0;i<n;i++) out += `<div class="chip" draggable="true" data-idx="${i}">Page ${i+1}</div>`;
  return out;
}

/* ---------------- Settings per tool ---------------- */
async function renderSettings(){
  const area = document.getElementById('settingsArea');
  area.innerHTML = '';
  const id = currentTool.id;

  if(['delete-pages','extract-pages','reorder-pages','rotate','sign','edit-text'].includes(id) && uploadedFiles[0]){
    pageCount = await getPageCount(uploadedFiles[0]);
  }

  let html = '<div class="settings-grid">';
  let formFields = null;

  if(id === 'merge'){
    html += `<div class="field"><label>Order</label><div class="hint">Files merge in the order listed above. Remove and re-add to reorder.</div></div>`;
  }
  else if(id === 'split'){
    html += `
      <div class="field"><label>Split mode</label>
        <div class="radio-row" id="splitMode">
          <div class="radio-pill active" data-v="every">Every page</div>
          <div class="radio-pill" data-v="range">By range</div>
          <div class="radio-pill" data-v="odd">Odd pages</div>
          <div class="radio-pill" data-v="even">Even pages</div>
        </div>
      </div>
      <div class="field" id="rangeField" style="display:none;">
        <label>Ranges (e.g. 1-3, 5-6)</label>
        <input type="text" id="rangeInput" placeholder="1-3, 5, 7-9">
      </div>`;
  }
  else if(id === 'rotate'){
    html += `
      <div class="field"><label>Rotate by</label>
        <div class="radio-row" id="rotateDeg">
          <div class="radio-pill active" data-v="90">90°</div>
          <div class="radio-pill" data-v="180">180°</div>
          <div class="radio-pill" data-v="270">270°</div>
        </div>
      </div>
      <div class="field"><label>Pages (click to select — none selected = all pages)</label>
        <div class="chip-grid" id="pageChips">${pageChipsHtml(pageCount)}</div>
      </div>`;
  }
  else if(id === 'delete-pages' || id === 'extract-pages'){
    html += `<div class="field"><label>${id==='delete-pages'?'Select pages to delete':'Select pages to keep'}</label>
      <div class="chip-grid" id="pageChips">${pageChipsHtml(pageCount)}</div>
      <div class="hint">Document has ${pageCount} page${pageCount===1?'':'s'}.</div></div>`;
  }
  else if(id === 'reorder-pages'){
    html += `<div class="field"><label>Drag to reorder</label>
      <div class="chip-grid" id="reorderChips">${reorderChipsHtml(pageCount)}</div>
      <div class="hint">Drag chips to set the new page order, then run.</div></div>`;
  }
  else if(id === 'crop'){
    html += `<div class="field"><label>Margin to trim: <span id="marginVal">36</span>pt</label>
      <input type="range" min="0" max="150" value="36" id="marginRange"></div>`;
  }
  else if(id === 'watermark'){
    html += `
      <div class="field"><label>Watermark text</label><input type="text" id="wmText" value="CONFIDENTIAL"></div>
      <div class="field"><label>Opacity: <span id="wmOpacityVal">0.3</span></label><input type="range" min="0.1" max="0.8" step="0.05" value="0.3" id="wmOpacity"></div>
      <div class="field"><label>Font size: <span id="wmSizeVal">48</span></label><input type="range" min="20" max="90" step="2" value="48" id="wmSize"></div>`;
  }
  else if(id === 'page-numbers'){
    html += `<div class="field"><label>Position</label>
      <div class="radio-row" id="numPos">
        <div class="radio-pill" data-v="bottom-left">Bottom left</div>
        <div class="radio-pill active" data-v="bottom-center">Bottom center</div>
        <div class="radio-pill" data-v="bottom-right">Bottom right</div>
      </div></div>`;
  }
  else if(id === 'remove-watermark'){
    html += `<div class="field"><label>Drag a box over the watermark to cover it</label>
      <div id="wmPreviewWrap" style="position:relative; display:inline-block; border:1px solid var(--grain-strong); max-width:100%;">
        <img id="wmPreviewImg" style="display:block; max-width:100%; height:auto;" alt="First page preview">
        <div id="wmSelectBox" style="position:absolute; border:2px dashed var(--stamp); background:rgba(178,58,46,0.15); display:none; pointer-events:none;"></div>
      </div>
      <div class="hint">Preview shows page 1. Click and drag to draw a box over the watermark.</div>
    </div>
    <div class="field"><label><input type="checkbox" id="wmApplyAll" checked style="width:auto; margin-right:6px;"> Apply the same box to every page</label></div>`;
  }
  else if(id === 'sign'){
    html += `
      <div class="field"><label>Draw your signature</label>
        <canvas id="sigPad" width="500" height="160" style="border:1px solid var(--grain-strong);border-radius:2px;background:#fff;touch-action:none;cursor:crosshair;width:100%;max-width:500px;height:160px;"></canvas>
        <div style="margin-top:8px;"><button type="button" class="btn btn-ghost" id="sigClear">Clear</button></div>
      </div>
      <div class="field"><label>Page</label><select id="signPage">${pageOptionsHtml(pageCount)}</select></div>
      <div class="field"><label>Position</label><div class="radio-row" id="signPos">
        <div class="radio-pill" data-v="bottom-left">Bottom left</div>
        <div class="radio-pill active" data-v="bottom-right">Bottom right</div>
        <div class="radio-pill" data-v="top-right">Top right</div>
        <div class="radio-pill" data-v="top-left">Top left</div>
      </div></div>
      <div class="field"><label>Size: <span id="sigSizeVal">160</span>pt wide</label><input type="range" min="80" max="300" value="160" id="sigSize"></div>`;
  }
  else if(id === 'edit-text'){
    html += `
      <div class="field"><label>Text to add</label><input type="text" id="editTextVal" placeholder="Type text to place on the page"></div>
      <div class="field"><label>Page</label><select id="editTextPage">${pageOptionsHtml(pageCount)}</select></div>
      <div class="field"><label>Horizontal position: <span id="editXVal">50</span>%</label><input type="range" min="0" max="100" value="50" id="editX"></div>
      <div class="field"><label>Vertical position: <span id="editYVal">50</span>%</label><input type="range" min="0" max="100" value="50" id="editY"></div>
      <div class="field"><label>Font size: <span id="editSizeVal">14</span></label><input type="range" min="8" max="48" value="14" id="editSize"></div>
      <div class="field"><label>Color</label><div class="radio-row" id="editColor">
        <div class="radio-pill active" data-v="ink">Ink</div><div class="radio-pill" data-v="stamp">Stamp red</div><div class="radio-pill" data-v="black">Black</div>
      </div></div>`;
  }
  else if(id === 'fill-forms'){
    try{
      const {PDFDocument} = PDFLib;
      const doc = await PDFDocument.load(await uploadedFiles[0].arrayBuffer());
      const form = doc.getForm();
      formFields = form.getFields().map(f=>({name:f.getName(), type:f.constructor.name}));
    }catch(e){ formFields = []; }
    if(!formFields.length){
      html += `<div class="field"><div class="hint">This PDF has no fillable form fields, or its fields couldn't be read.</div></div>`;
    } else {
      formFields.forEach(f=>{
        if(f.type === 'PDFCheckBox'){
          html += `<div class="field"><label><input type="checkbox" data-field="${f.name}" data-type="checkbox" style="width:auto; margin-right:6px;"> ${f.name}</label></div>`;
        } else {
          html += `<div class="field"><label>${f.name}</label><input type="text" data-field="${f.name}" data-type="text"></div>`;
        }
      });
    }
  }
  else if(id === 'protect'){
    html += `<div class="field"><label>Set a password</label><input type="password" id="lockPass"></div>
      <div class="field"><label>Confirm password</label><input type="password" id="lockPass2"></div>
      <div class="hint">Creates an app-locked <span style="font-family:var(--font-mono)">.pdflock</span> file (AES-256). Reopen it with the Unlock PDF tool using the same password. This isn't a native Acrobat password.</div>`;
  }
  else if(id === 'unlock'){
    html += `<div class="field"><label>Enter password</label><input type="password" id="unlockPass"></div>`;
  }
  else if(id === 'compress'){
    html += `<div class="field"><label>Optimization</label><div class="hint">Re-packs the PDF's internal structure (object streams) to shrink file size without quality loss. Deep image recompression needs a server pass.</div></div>`;
  }
  else if(id === 'repair'){
    html += `<div class="field"><label>Repair</label><div class="hint">Re-parses the file leniently and rebuilds a clean copy — fixes many structural issues that stop a PDF from opening.</div></div>`;
  }
  else if(id === 'img-to-pdf' || id === 'scan'){
    html += `
      <div class="field"><label>Page size</label>
        <div class="radio-row" id="pageSize">
          <div class="radio-pill active" data-v="fit">Fit to image</div>
          <div class="radio-pill" data-v="a4">A4</div>
          <div class="radio-pill" data-v="letter">Letter</div>
        </div>
      </div>
      <div class="field" id="orientField" style="display:none;"><label>Orientation</label>
        <div class="radio-row" id="orient">
          <div class="radio-pill active" data-v="portrait">Portrait</div>
          <div class="radio-pill" data-v="landscape">Landscape</div>
        </div>
      </div>`;
  }
  else if(id === 'pdf-to-img'){
    html += `
      <div class="field"><label>Output format</label>
        <div class="radio-row" id="imgFormat">
          <div class="radio-pill active" data-v="jpeg">JPG</div>
          <div class="radio-pill" data-v="png">PNG</div>
        </div>
      </div>
      <div class="field"><label>Resolution</label>
        <div class="radio-row" id="imgScale">
          <div class="radio-pill" data-v="1">Standard</div>
          <div class="radio-pill active" data-v="2">High</div>
          <div class="radio-pill" data-v="3">Maximum</div>
        </div>
      </div>`;
  }
  else if(id === 'word-to-pdf'){
    html += `<div class="field"><label>Convert</label><div class="hint">Text, headings and paragraph structure carry over. Images and complex layouts are simplified.</div></div>`;
  }
  else if(id === 'pdf-to-word'){
    html += `<div class="field"><label>Convert</label><div class="hint">Extracts readable text into a .docx you can edit. Original visual formatting isn't preserved.</div></div>`;
  }
  else if(id === 'excel-to-pdf'){
    html += `<div class="field"><label>Convert</label><div class="hint">Every sheet is rendered as a simple table, one sheet per set of PDF pages.</div></div>`;
  }
  else if(id === 'pdf-to-excel'){
    html += `<div class="field"><label>Convert</label><div class="hint">Best-effort text/table extraction based on text position. Complex tables may not align perfectly.</div></div>`;
  }
  else if(id === 'ppt-to-pdf'){
    html += `<div class="field"><label>Convert</label><div class="hint">Slide text becomes one PDF page per slide. Images and slide design are not preserved.</div></div>`;
  }
  else if(id === 'pdf-to-ppt'){
    html += `<div class="field"><label>Convert</label><div class="hint">Each PDF page becomes a full-slide image in a new .pptx.</div></div>`;
  }
  else if(id === 'ocr'){
    html += `<div class="field"><label>Language</label><div class="hint">English (more languages coming as this module matures).</div></div>`;
  }

  html += '</div>';
  area.innerHTML = html;
  wireSettingsInteractions(id);
  if(id === 'sign') wireSignaturePad();
  if(id === 'remove-watermark') renderWatermarkPreview();

  document.getElementById('processRow').style.display = 'flex';
  const runBtn = document.getElementById('runBtn');
  runBtn.textContent = 'Run ' + currentTool.name;
  runBtn.onclick = runCurrentTool;
}

function wireSettingsInteractions(id){
  document.querySelectorAll('.radio-row').forEach(row=>{
    row.querySelectorAll('.radio-pill').forEach(p=>{
      p.addEventListener('click', ()=>{
        row.querySelectorAll('.radio-pill').forEach(x=>x.classList.remove('active'));
        p.classList.add('active');
        if(row.id === 'splitMode'){
          document.getElementById('rangeField').style.display = p.dataset.v==='range' ? 'block':'none';
        }
        if(row.id === 'pageSize'){
          document.getElementById('orientField').style.display = p.dataset.v!=='fit' ? 'block':'none';
        }
      });
    });
  });

  document.querySelectorAll('#pageChips .chip').forEach(c=>{
    c.addEventListener('click', ()=> c.classList.toggle('selected'));
  });

  const marginRange = document.getElementById('marginRange');
  if(marginRange) marginRange.addEventListener('input', ()=>{ document.getElementById('marginVal').textContent = marginRange.value; });

  const wmOpacity = document.getElementById('wmOpacity');
  if(wmOpacity) wmOpacity.addEventListener('input', ()=>{ document.getElementById('wmOpacityVal').textContent = wmOpacity.value; });
  const wmSize = document.getElementById('wmSize');
  if(wmSize) wmSize.addEventListener('input', ()=>{ document.getElementById('wmSizeVal').textContent = wmSize.value; });

  const sigSize = document.getElementById('sigSize');
  if(sigSize) sigSize.addEventListener('input', ()=>{ document.getElementById('sigSizeVal').textContent = sigSize.value; });

  const editX = document.getElementById('editX');
  if(editX) editX.addEventListener('input', ()=>{ document.getElementById('editXVal').textContent = editX.value; });
  const editY = document.getElementById('editY');
  if(editY) editY.addEventListener('input', ()=>{ document.getElementById('editYVal').textContent = editY.value; });
  const editSize = document.getElementById('editSize');
  if(editSize) editSize.addEventListener('input', ()=>{ document.getElementById('editSizeVal').textContent = editSize.value; });

  const reorderWrap = document.getElementById('reorderChips');
  if(reorderWrap){
    let dragEl = null;
    reorderWrap.querySelectorAll('.chip').forEach(chip=>{
      chip.addEventListener('dragstart', ()=>{ dragEl = chip; chip.classList.add('dragging'); });
      chip.addEventListener('dragend', ()=>{ chip.classList.remove('dragging'); });
      chip.addEventListener('dragover', e=>{ e.preventDefault(); });
      chip.addEventListener('drop', e=>{
        e.preventDefault();
        if(dragEl && dragEl!==chip){
          const children = Array.from(reorderWrap.children);
          const from = children.indexOf(dragEl), to = children.indexOf(chip);
          if(from < to) chip.after(dragEl); else chip.before(dragEl);
        }
      });
    });
  }
}

function wireSignaturePad(){
  const canvas = document.getElementById('sigPad');
  if(!canvas) return;
  const ctx = canvas.getContext('2d');
  ctx.lineWidth = 2.5; ctx.lineCap = 'round'; ctx.strokeStyle = '#14213D';
  let drawing = false, last = null;
  function pos(e){
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {x:(clientX-rect.left)*(canvas.width/rect.width), y:(clientY-rect.top)*(canvas.height/rect.height)};
  }
  function start(e){ drawing = true; last = pos(e); e.preventDefault(); }
  function move(e){
    if(!drawing) return;
    const p = pos(e);
    ctx.beginPath(); ctx.moveTo(last.x,last.y); ctx.lineTo(p.x,p.y); ctx.stroke();
    last = p; e.preventDefault();
  }
  function end(){ drawing = false; }
  canvas.addEventListener('mousedown', start);
  canvas.addEventListener('mousemove', move);
  window.addEventListener('mouseup', end);
  canvas.addEventListener('touchstart', start, {passive:false});
  canvas.addEventListener('touchmove', move, {passive:false});
  canvas.addEventListener('touchend', end);
  const clearBtn = document.getElementById('sigClear');
  if(clearBtn) clearBtn.addEventListener('click', ()=>ctx.clearRect(0,0,canvas.width,canvas.height));
}

async function renderWatermarkPreview(){
  const img = document.getElementById('wmPreviewImg');
  if(!img || !uploadedFiles[0]) return;
  try{
    const buf = await uploadedFiles[0].arrayBuffer();
    const pdf = await pdfjsLib.getDocument({data:buf}).promise;
    const page = await pdf.getPage(1);
    const viewport = page.getViewport({scale:1.2});
    const canvas = document.createElement('canvas');
    canvas.width = viewport.width; canvas.height = viewport.height;
    await page.render({canvasContext:canvas.getContext('2d'), viewport}).promise;
    img.src = canvas.toDataURL('image/png');
    wireWatermarkSelection();
  }catch(e){ console.warn('preview failed', e); }
}

function wireWatermarkSelection(){
  const wrap = document.getElementById('wmPreviewWrap');
  const box = document.getElementById('wmSelectBox');
  if(!wrap || !box) return;
  let startX, startY, dragging = false;
  wrap.onmousedown = (e)=>{
    const rect = wrap.getBoundingClientRect();
    startX = e.clientX-rect.left; startY = e.clientY-rect.top;
    dragging = true; box.style.display = 'block';
    box.style.left = startX+'px'; box.style.top = startY+'px'; box.style.width='0px'; box.style.height='0px';
    e.preventDefault();
  };
  wrap.onmousemove = (e)=>{
    if(!dragging) return;
    const rect = wrap.getBoundingClientRect();
    const curX = e.clientX-rect.left, curY = e.clientY-rect.top;
    const x = Math.min(startX,curX), y = Math.min(startY,curY);
    const w = Math.abs(curX-startX), h = Math.abs(curY-startY);
    box.style.left = x+'px'; box.style.top = y+'px'; box.style.width = w+'px'; box.style.height = h+'px';
    workspaceState.wmRect = {x: x/rect.width, y: y/rect.height, w: w/rect.width, h: h/rect.height};
  };
  window.addEventListener('mouseup', ()=>{ dragging = false; });
}

/* ---------------- Read settings values ---------------- */
function readSelected(rowId){
  const el = document.querySelector(`#${rowId} .radio-pill.active`);
  return el ? el.dataset.v : null;
}
function readSelectedPages(){
  return Array.from(document.querySelectorAll('#pageChips .chip.selected')).map(c=>parseInt(c.dataset.idx,10));
}
function readReorder(){
  const wrap = document.getElementById('reorderChips');
  if(!wrap) return [];
  return Array.from(wrap.children).map(c=>parseInt(c.dataset.idx,10));
}

/* ---------------- Processing dispatch ---------------- */
async function runCurrentTool(){
  const id = currentTool.id;
  const spinner = document.getElementById('spinner');
  const statusText = document.getElementById('statusText');
  const runBtn = document.getElementById('runBtn');
  document.getElementById('errorBox').classList.remove('show');
  document.getElementById('resultBox').classList.remove('show');
  spinner.classList.add('on');
  runBtn.disabled = true;
  statusText.textContent = 'Working…';
  setStep(3);

  try{
    let result;
    if(id === 'merge'){
      if(uploadedFiles.length < 2) throw new Error('Add at least two PDF files to merge.');
      result = await toolMerge(uploadedFiles);
    }
    else if(id === 'split'){
      const mode = readSelected('splitMode') || 'every';
      const ranges = document.getElementById('rangeInput') ? document.getElementById('rangeInput').value : '';
      result = await toolSplit(uploadedFiles[0], {mode, ranges});
    }
    else if(id === 'rotate'){
      const degrees = parseInt(readSelected('rotateDeg') || '90', 10);
      const sel = readSelectedPages();
      result = await toolRotate(uploadedFiles[0], {degrees, pages: sel.length ? sel : 'all'});
    }
    else if(id === 'delete-pages'){
      const sel = readSelectedPages();
      if(!sel.length) throw new Error('Select at least one page to delete.');
      result = await toolDelete(uploadedFiles[0], {pages: sel});
    }
    else if(id === 'extract-pages'){
      const sel = readSelectedPages();
      if(!sel.length) throw new Error('Select at least one page to keep.');
      result = await toolExtract(uploadedFiles[0], {pages: sel});
    }
    else if(id === 'reorder-pages'){
      result = await toolReorder(uploadedFiles[0], {order: readReorder()});
    }
    else if(id === 'crop'){
      const margin = parseInt(document.getElementById('marginRange').value, 10);
      result = await toolCrop(uploadedFiles[0], {margin});
    }
    else if(id === 'watermark'){
      const text = document.getElementById('wmText').value || 'CONFIDENTIAL';
      const opacity = parseFloat(document.getElementById('wmOpacity').value);
      const size = parseInt(document.getElementById('wmSize').value, 10);
      result = await toolWatermark(uploadedFiles[0], {text, opacity, size});
    }
    else if(id === 'page-numbers'){
      const position = readSelected('numPos') || 'bottom-center';
      result = await toolPageNumbers(uploadedFiles[0], {position});
    }
    else if(id === 'remove-watermark'){
      const applyAll = document.getElementById('wmApplyAll').checked;
      result = await toolRemoveWatermark(uploadedFiles[0], {rect: workspaceState.wmRect, applyAll});
    }
    else if(id === 'sign'){
      const page = parseInt(document.getElementById('signPage').value, 10) || 0;
      const position = readSelected('signPos') || 'bottom-right';
      const size = parseInt(document.getElementById('sigSize').value, 10);
      result = await toolSign(uploadedFiles[0], {page, position, size});
    }
    else if(id === 'edit-text'){
      const text = document.getElementById('editTextVal').value;
      if(!text) throw new Error('Type some text to add.');
      const page = parseInt(document.getElementById('editTextPage').value, 10) || 0;
      const x = parseInt(document.getElementById('editX').value, 10);
      const y = parseInt(document.getElementById('editY').value, 10);
      const size = parseInt(document.getElementById('editSize').value, 10);
      const color = readSelected('editColor') || 'ink';
      result = await toolEditText(uploadedFiles[0], {text, page, x, y, size, color});
    }
    else if(id === 'fill-forms'){
      const inputs = document.querySelectorAll('[data-field]');
      const values = Array.from(inputs).map(inp=>({name:inp.dataset.field, type:inp.dataset.type, value: inp.dataset.type==='checkbox' ? inp.checked : inp.value}));
      result = await toolFillForms(uploadedFiles[0], {values});
    }
    else if(id === 'protect'){
      const password = document.getElementById('lockPass').value;
      const confirm = document.getElementById('lockPass2').value;
      result = await toolProtect(uploadedFiles[0], {password, confirm});
    }
    else if(id === 'unlock'){
      const password = document.getElementById('unlockPass').value;
      result = await toolUnlock(uploadedFiles[0], {password});
    }
    else if(id === 'compress'){
      result = await toolCompress(uploadedFiles[0]);
    }
    else if(id === 'repair'){
      result = await toolRepair(uploadedFiles[0]);
    }
    else if(id === 'img-to-pdf' || id === 'scan'){
      const pageSize = readSelected('pageSize') || 'fit';
      const orientation = readSelected('orient') || 'portrait';
      result = await toolImgToPdf(uploadedFiles, {pageSize, orientation});
    }
    else if(id === 'pdf-to-img'){
      const format = readSelected('imgFormat') || 'jpeg';
      const scale = parseInt(readSelected('imgScale') || '2', 10);
      statusText.textContent = 'Rendering pages…';
      result = await toolPdfToImg(uploadedFiles[0], {format, scale});
    }
    else if(id === 'word-to-pdf'){
      result = await toolWordToPdf(uploadedFiles[0]);
    }
    else if(id === 'pdf-to-word'){
      result = await toolPdfToWord(uploadedFiles[0]);
    }
    else if(id === 'excel-to-pdf'){
      result = await toolExcelToPdf(uploadedFiles[0]);
    }
    else if(id === 'pdf-to-excel'){
      result = await toolPdfToExcel(uploadedFiles[0]);
    }
    else if(id === 'ppt-to-pdf'){
      result = await toolPptToPdf(uploadedFiles[0]);
    }
    else if(id === 'pdf-to-ppt'){
      statusText.textContent = 'Rendering slides…';
      result = await toolPdfToPpt(uploadedFiles[0]);
    }
    else if(id === 'ocr'){
      result = await toolOcr(uploadedFiles[0], {}, (status, progress)=>{
        statusText.textContent = `${status} — ${Math.round((progress||0)*100)}%`;
      });
    }
    else{
      throw new Error('This module is not wired up yet.');
    }

    showResult(result);
    setStep(4);
    logToolEvent(id);
  }catch(err){
    console.error(err);
    showError(err.message || 'Something went wrong processing this file. Please try again.');
    setStep(2);
  }finally{
    spinner.classList.remove('on');
    runBtn.disabled = false;
    statusText.textContent = '';
  }
}

function showResult(result){
  const box = document.getElementById('resultBox');
  document.getElementById('resultName').textContent = result.name;
  document.getElementById('resultMeta').textContent = `${fmtSize(result.blob.size)}${result.note ? ' · ' + result.note : ''}`;
  const extra = document.getElementById('resultExtra');
  extra.innerHTML = '';
  if(result.preview){
    const ta = document.createElement('textarea');
    ta.readOnly = true;
    ta.value = result.preview;
    extra.appendChild(ta);
  }
  box.classList.add('show');
  const url = URL.createObjectURL(result.blob);
  const dlBtn = document.getElementById('downloadBtn');
  dlBtn.onclick = ()=>{
    const a = document.createElement('a');
    a.href = url; a.download = result.name;
    document.body.appendChild(a); a.click(); a.remove();
  };
}

/* ======================= TOOL IMPLEMENTATIONS ======================= */

/* -- Organize -- */
async function toolMerge(files){
  const {PDFDocument} = PDFLib;
  const out = await PDFDocument.create();
  for(const f of files){
    const src = await PDFDocument.load(await f.arrayBuffer());
    const pages = await out.copyPages(src, src.getPageIndices());
    pages.forEach(p=>out.addPage(p));
  }
  const bytes = await out.save();
  return {blob:new Blob([bytes],{type:'application/pdf'}), name:'merged.pdf'};
}

async function toolSplit(file, settings){
  const {PDFDocument} = PDFLib;
  const src = await PDFDocument.load(await file.arrayBuffer());
  const total = src.getPageCount();
  const zip = new JSZip();

  if(settings.mode === 'every'){
    for(let i=0;i<total;i++){
      const doc = await PDFDocument.create();
      const [p] = await doc.copyPages(src,[i]);
      doc.addPage(p);
      zip.file(`page-${i+1}.pdf`, await doc.save());
    }
  } else if(settings.mode === 'range'){
    const ranges = (settings.ranges||'').split(',').map(r=>r.trim()).filter(Boolean);
    if(!ranges.length) throw new Error('Enter at least one range, e.g. 1-3.');
    for(const r of ranges){
      const parts = r.split('-').map(n=>parseInt(n.trim(),10));
      let a = parts[0], b = isNaN(parts[1]) ? parts[0] : parts[1];
      a = Math.max(1,a); b = Math.min(total,b);
      const idx = []; for(let i=a;i<=b;i++) idx.push(i-1);
      const doc = await PDFDocument.create();
      const pages = await doc.copyPages(src, idx);
      pages.forEach(p=>doc.addPage(p));
      zip.file(`pages-${a}-${b}.pdf`, await doc.save());
    }
  } else {
    const idx = [];
    for(let i=0;i<total;i++){
      const pn = i+1;
      if((settings.mode==='odd' && pn%2===1) || (settings.mode==='even' && pn%2===0)) idx.push(i);
    }
    const doc = await PDFDocument.create();
    const pages = await doc.copyPages(src, idx);
    pages.forEach(p=>doc.addPage(p));
    zip.file(`${settings.mode}-pages.pdf`, await doc.save());
  }

  const blob = await zip.generateAsync({type:'blob'});
  return {blob, name:'split-pages.zip'};
}

async function toolRotate(file, settings){
  const {PDFDocument, degrees} = PDFLib;
  const doc = await PDFDocument.load(await file.arrayBuffer());
  const pages = doc.getPages();
  const targets = settings.pages === 'all' ? pages.map((_,i)=>i) : settings.pages;
  targets.forEach(i=>{
    const pg = pages[i];
    const newAngle = (pg.getRotation().angle + settings.degrees) % 360;
    pg.setRotation(degrees(newAngle));
  });
  const bytes = await doc.save();
  return {blob:new Blob([bytes],{type:'application/pdf'}), name:'rotated.pdf'};
}

async function toolDelete(file, settings){
  const {PDFDocument} = PDFLib;
  const doc = await PDFDocument.load(await file.arrayBuffer());
  const toDelete = [...settings.pages].sort((a,b)=>b-a);
  toDelete.forEach(i=>doc.removePage(i));
  const bytes = await doc.save();
  return {blob:new Blob([bytes],{type:'application/pdf'}), name:'deleted-pages.pdf'};
}

async function toolExtract(file, settings){
  const {PDFDocument} = PDFLib;
  const src = await PDFDocument.load(await file.arrayBuffer());
  const doc = await PDFDocument.create();
  const sorted = [...settings.pages].sort((a,b)=>a-b);
  const pages = await doc.copyPages(src, sorted);
  pages.forEach(p=>doc.addPage(p));
  const bytes = await doc.save();
  return {blob:new Blob([bytes],{type:'application/pdf'}), name:'extracted-pages.pdf'};
}

async function toolReorder(file, settings){
  const {PDFDocument} = PDFLib;
  const src = await PDFDocument.load(await file.arrayBuffer());
  const doc = await PDFDocument.create();
  const pages = await doc.copyPages(src, settings.order);
  pages.forEach(p=>doc.addPage(p));
  const bytes = await doc.save();
  return {blob:new Blob([bytes],{type:'application/pdf'}), name:'reordered.pdf'};
}

/* -- Edit & Mark -- */
async function toolCrop(file, settings){
  const {PDFDocument} = PDFLib;
  const doc = await PDFDocument.load(await file.arrayBuffer());
  doc.getPages().forEach(pg=>{
    const {width, height} = pg.getSize();
    const m = settings.margin;
    pg.setCropBox(m, m, Math.max(1,width-2*m), Math.max(1,height-2*m));
  });
  const bytes = await doc.save();
  return {blob:new Blob([bytes],{type:'application/pdf'}), name:'cropped.pdf'};
}

async function toolWatermark(file, settings){
  const {PDFDocument, rgb, degrees, StandardFonts} = PDFLib;
  const doc = await PDFDocument.load(await file.arrayBuffer());
  const font = await doc.embedFont(StandardFonts.HelveticaBold);
  doc.getPages().forEach(pg=>{
    const {width, height} = pg.getSize();
    const textWidth = font.widthOfTextAtSize(settings.text, settings.size);
    pg.drawText(settings.text, {
      x: width/2 - textWidth/2,
      y: height/2,
      size: settings.size,
      font,
      color: rgb(0.7, 0.16, 0.13),
      opacity: settings.opacity,
      rotate: degrees(45),
    });
  });
  const bytes = await doc.save();
  return {blob:new Blob([bytes],{type:'application/pdf'}), name:'watermarked.pdf'};
}

async function toolPageNumbers(file, settings){
  const {PDFDocument, StandardFonts, rgb} = PDFLib;
  const doc = await PDFDocument.load(await file.arrayBuffer());
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const pages = doc.getPages();
  pages.forEach((pg,i)=>{
    const {width} = pg.getSize();
    const label = `${i+1} / ${pages.length}`;
    const size = 10;
    const tw = font.widthOfTextAtSize(label, size);
    let x;
    if(settings.position === 'bottom-right') x = width - tw - 36;
    else if(settings.position === 'bottom-left') x = 36;
    else x = width/2 - tw/2;
    pg.drawText(label, {x, y:24, size, font, color:rgb(0.08,0.13,0.24)});
  });
  const bytes = await doc.save();
  return {blob:new Blob([bytes],{type:'application/pdf'}), name:'numbered.pdf'};
}

async function toolRemoveWatermark(file, settings){
  if(!settings.rect || settings.rect.w < 0.01 || settings.rect.h < 0.01){
    throw new Error('Drag a box over the watermark area first.');
  }
  const {PDFDocument, rgb} = PDFLib;
  const doc = await PDFDocument.load(await file.arrayBuffer());
  const pages = doc.getPages();
  const targets = settings.applyAll ? pages : [pages[0]];
  targets.forEach(page=>{
    const {width, height} = page.getSize();
    const rx = settings.rect.x*width, rw = settings.rect.w*width;
    const ryTop = settings.rect.y*height, rh = settings.rect.h*height;
    const y = height - ryTop - rh;
    page.drawRectangle({x:rx, y, width:rw, height:rh, color: rgb(1,1,1)});
  });
  const bytes = await doc.save();
  return {blob:new Blob([bytes],{type:'application/pdf'}), name:'watermark-covered.pdf', note: settings.applyAll ? 'Covered on every page.' : 'Covered on the first page.'};
}

function dataURLToBytes(dataUrl){
  const base64 = dataUrl.split(',')[1];
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for(let i=0;i<binary.length;i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

async function toolSign(file, settings){
  const canvas = document.getElementById('sigPad');
  const dataUrl = canvas.toDataURL('image/png');
  const pngBytes = dataURLToBytes(dataUrl);
  const {PDFDocument} = PDFLib;
  const doc = await PDFDocument.load(await file.arrayBuffer());
  const pages = doc.getPages();
  const pageIdx = Math.min(Math.max(settings.page,0), pages.length-1);
  const page = pages[pageIdx];
  const img = await doc.embedPng(pngBytes);
  const targetW = settings.size;
  const ratio = img.height/img.width;
  const targetH = targetW*ratio;
  const {width, height} = page.getSize();
  const margin = 36;
  let x, y;
  if(settings.position === 'bottom-right'){ x = width-targetW-margin; y = margin; }
  else if(settings.position === 'bottom-left'){ x = margin; y = margin; }
  else if(settings.position === 'top-right'){ x = width-targetW-margin; y = height-targetH-margin; }
  else { x = margin; y = height-targetH-margin; }
  page.drawImage(img, {x, y, width:targetW, height:targetH});
  const bytes = await doc.save();
  return {blob:new Blob([bytes],{type:'application/pdf'}), name:'signed.pdf'};
}

async function toolEditText(file, settings){
  const {PDFDocument, StandardFonts, rgb} = PDFLib;
  const doc = await PDFDocument.load(await file.arrayBuffer());
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const pages = doc.getPages();
  const page = pages[Math.min(settings.page, pages.length-1)];
  const {width, height} = page.getSize();
  const colors = {ink:rgb(0.08,0.13,0.24), stamp:rgb(0.7,0.16,0.13), black:rgb(0,0,0)};
  page.drawText(settings.text, {
    x: width*(settings.x/100),
    y: height*(1-settings.y/100),
    size: settings.size,
    font,
    color: colors[settings.color] || colors.ink
  });
  const bytes = await doc.save();
  return {blob:new Blob([bytes],{type:'application/pdf'}), name:'edited.pdf', note:"Adds new text at the chosen position — editing existing text in place isn't supported by client-side tools yet."};
}

async function toolFillForms(file, settings){
  const {PDFDocument} = PDFLib;
  const doc = await PDFDocument.load(await file.arrayBuffer());
  const form = doc.getForm();
  settings.values.forEach(v=>{
    try{
      const field = form.getField(v.name);
      if(v.type === 'checkbox'){ if(v.value) field.check(); else field.uncheck(); }
      else { field.setText(v.value || ''); }
    }catch(e){ console.warn('field fill failed', v.name, e); }
  });
  try{ form.updateFieldAppearances(); }catch(e){ /* ignore appearance issues */ }
  const bytes = await doc.save();
  return {blob:new Blob([bytes],{type:'application/pdf'}), name:'filled-form.pdf'};
}

/* -- Security (app-native lock, real AES-256-GCM via Web Crypto) -- */
async function toolProtect(file, settings){
  if(!settings.password || settings.password.length < 4) throw new Error('Choose a password with at least 4 characters.');
  if(settings.password !== settings.confirm) throw new Error('Passwords do not match.');
  const data = await file.arrayBuffer();
  const enc = new TextEncoder();
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const keyMaterial = await crypto.subtle.importKey('raw', enc.encode(settings.password), 'PBKDF2', false, ['deriveKey']);
  const key = await crypto.subtle.deriveKey(
    {name:'PBKDF2', salt, iterations:150000, hash:'SHA-256'},
    keyMaterial, {name:'AES-GCM', length:256}, false, ['encrypt']
  );
  const cipherBuf = await crypto.subtle.encrypt({name:'AES-GCM', iv}, key, data);
  const magic = enc.encode('PDFLOCKv1');
  const out = new Uint8Array(magic.length + salt.length + iv.length + cipherBuf.byteLength);
  out.set(magic, 0);
  out.set(salt, magic.length);
  out.set(iv, magic.length + salt.length);
  out.set(new Uint8Array(cipherBuf), magic.length + salt.length + iv.length);
  const baseName = file.name.replace(/\.pdf$/i, '') || 'document';
  return {
    blob: new Blob([out], {type:'application/octet-stream'}),
    name: baseName + '.pdflock',
    note: "Locked with this app's password (AES-256) — reopen with Unlock PDF using the same password."
  };
}

async function toolUnlock(file, settings){
  if(!settings.password) throw new Error('Enter the password used to lock this file.');
  const buf = new Uint8Array(await file.arrayBuffer());
  const dec = new TextDecoder();
  const magicLen = 9;
  const magic = dec.decode(buf.slice(0, magicLen));
  if(magic !== 'PDFLOCKv1') throw new Error("This doesn't look like a file locked by this app's Protect PDF tool.");
  const salt = buf.slice(magicLen, magicLen+16);
  const iv = buf.slice(magicLen+16, magicLen+16+12);
  const cipher = buf.slice(magicLen+16+12);
  const enc = new TextEncoder();
  const keyMaterial = await crypto.subtle.importKey('raw', enc.encode(settings.password), 'PBKDF2', false, ['deriveKey']);
  const key = await crypto.subtle.deriveKey(
    {name:'PBKDF2', salt, iterations:150000, hash:'SHA-256'},
    keyMaterial, {name:'AES-GCM', length:256}, false, ['decrypt']
  );
  let plainBuf;
  try{
    plainBuf = await crypto.subtle.decrypt({name:'AES-GCM', iv}, key, cipher);
  }catch(e){
    throw new Error('Incorrect password, or the file is corrupted.');
  }
  return {blob:new Blob([plainBuf],{type:'application/pdf'}), name:'unlocked.pdf'};
}

/* -- Optimize -- */
async function toolCompress(file){
  const {PDFDocument} = PDFLib;
  const doc = await PDFDocument.load(await file.arrayBuffer());
  const bytes = await doc.save({useObjectStreams:true});
  const ratio = ((1 - bytes.length/file.size) * 100).toFixed(1);
  return {
    blob:new Blob([bytes],{type:'application/pdf'}),
    name:'compressed.pdf',
    note: bytes.length < file.size ? `${ratio}% smaller` : 'structure optimized'
  };
}

async function toolRepair(file){
  const {PDFDocument} = PDFLib;
  let doc;
  try{
    doc = await PDFDocument.load(await file.arrayBuffer(), {ignoreEncryption:true, throwOnInvalidObject:false, updateMetadata:false});
  }catch(e){
    throw new Error('This file is too damaged to be repaired automatically.');
  }
  const bytes = await doc.save();
  return {blob:new Blob([bytes],{type:'application/pdf'}), name:'repaired.pdf', note:"Re-parsed and rebuilt the file's internal structure."};
}

/* -- Convert: images -- */
async function toolImgToPdf(files, settings){
  const {PDFDocument} = PDFLib;
  const doc = await PDFDocument.create();
  for(const f of files){
    const bytes = new Uint8Array(await f.arrayBuffer());
    let img;
    if(f.type.includes('png')) img = await doc.embedPng(bytes);
    else img = await doc.embedJpg(bytes);

    let pageW, pageH;
    if(settings.pageSize === 'fit'){
      pageW = img.width; pageH = img.height;
    } else {
      const base = settings.pageSize === 'letter' ? [612, 792] : [595.28, 841.89];
      pageW = base[0]; pageH = base[1];
      if(settings.orientation === 'landscape'){ [pageW, pageH] = [pageH, pageW]; }
    }
    const page = doc.addPage([pageW, pageH]);
    const scale = Math.min(pageW/img.width, pageH/img.height);
    const w = img.width*scale, h = img.height*scale;
    page.drawImage(img, {x:(pageW-w)/2, y:(pageH-h)/2, width:w, height:h});
  }
  const bytes = await doc.save();
  return {blob:new Blob([bytes],{type:'application/pdf'}), name: files.length>1 ? 'images-merged.pdf' : 'image.pdf'};
}

async function toolPdfToImg(file, settings){
  if(!window.pdfjsLib) throw new Error('The rendering engine failed to load — check your connection and try again.');
  const buf = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({data: buf}).promise;
  const zip = new JSZip();
  const n = pdf.numPages;
  const ext = settings.format === 'png' ? 'png' : 'jpg';
  const mime = settings.format === 'png' ? 'image/png' : 'image/jpeg';

  for(let i=1;i<=n;i++){
    const page = await pdf.getPage(i);
    const viewport = page.getViewport({scale: settings.scale || 2});
    const canvas = document.createElement('canvas');
    canvas.width = viewport.width; canvas.height = viewport.height;
    const ctx = canvas.getContext('2d');
    await page.render({canvasContext: ctx, viewport}).promise;
    const blob = await new Promise(res => canvas.toBlob(res, mime, 0.92));
    zip.file(`page-${i}.${ext}`, blob);
  }

  if(n === 1){
    const only = Object.values(zip.files)[0];
    const blob = await only.async('blob');
    return {blob, name:`page-1.${ext}`};
  }
  const blob = await zip.generateAsync({type:'blob'});
  return {blob, name:'pages.zip'};
}

/* -- Convert: Office documents -- */
async function toolWordToPdf(file){
  if(!window.mammoth) throw new Error('The Word-reading engine failed to load — check your connection and try again.');
  const arrayBuffer = await file.arrayBuffer();
  const {value: html} = await mammoth.convertToHtml({arrayBuffer});
  const div = document.createElement('div');
  div.innerHTML = html;
  let blocks = Array.from(div.querySelectorAll('p, h1, h2, h3, li'));

  const {PDFDocument, StandardFonts, rgb} = PDFLib;
  const doc = await PDFDocument.create();
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const boldFont = await doc.embedFont(StandardFonts.HelveticaBold);
  const pageW = 595.28, pageH = 841.89, margin = 50;
  let page = doc.addPage([pageW, pageH]);
  let y = pageH - margin;
  const maxWidth = pageW - margin*2;

  function wrap(text, useFont, size){
    const words = text.split(/\s+/);
    const lines = []; let line = '';
    words.forEach(w=>{
      const test = line ? line+' '+w : w;
      if(useFont.widthOfTextAtSize(test, size) > maxWidth){ lines.push(line); line = w; } else line = test;
    });
    if(line) lines.push(line);
    return lines;
  }
  function ensureSpace(lineHeight){
    if(y - lineHeight < margin){ page = doc.addPage([pageW, pageH]); y = pageH - margin; }
  }

  if(!blocks.length){
    const {value: rawText} = await mammoth.extractRawText({arrayBuffer});
    blocks = rawText.split(/\n+/).filter(Boolean).map(t=>{ const el=document.createElement('p'); el.textContent=t; return el; });
  }

  blocks.forEach(el=>{
    const text = el.textContent.trim();
    if(!text) return;
    const isHeading = /^H[1-3]$/.test(el.tagName);
    const useFont = isHeading ? boldFont : font;
    const size = el.tagName === 'H1' ? 20 : el.tagName === 'H2' ? 16 : el.tagName === 'H3' ? 14 : 11;
    wrap(text, useFont, size).forEach(line=>{
      ensureSpace(size+6);
      page.drawText(line, {x:margin, y, size, font:useFont, color:rgb(0.08,0.13,0.24)});
      y -= size+6;
    });
    y -= 6;
  });

  const bytes = await doc.save();
  return {blob:new Blob([bytes],{type:'application/pdf'}), name:'converted.pdf', note:'Text content converted; complex layouts and images are simplified.'};
}

function groupTextItemsIntoLines(items){
  const rows = {};
  items.forEach(it=>{
    const y = Math.round(it.transform[5]);
    if(!rows[y]) rows[y] = [];
    rows[y].push(it);
  });
  const ys = Object.keys(rows).map(Number).sort((a,b)=>b-a);
  return ys.map(y=>{
    const rowItems = rows[y].sort((a,b)=>a.transform[4]-b.transform[4]);
    return rowItems.map(it=>it.str).join(' ').replace(/\s+/g,' ').trim();
  }).filter(l=>l.length>0);
}

const DOCX_CONTENT_TYPES = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
<Default Extension="xml" ContentType="application/xml"/>
<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
</Types>`;
const DOCX_RELS = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`;

function xmlEscape(s){
  return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

async function toolPdfToWord(file){
  if(!window.pdfjsLib) throw new Error('The rendering engine failed to load — check your connection and try again.');
  const buf = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({data: buf}).promise;
  const paragraphs = [];
  for(let i=1;i<=pdf.numPages;i++){
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    groupTextItemsIntoLines(content.items).forEach(l=>paragraphs.push(l));
    paragraphs.push('');
  }
  const bodyXml = paragraphs.map(p=>`<w:p><w:r><w:t xml:space="preserve">${xmlEscape(p)}</w:t></w:r></w:p>`).join('');
  const documentXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>${bodyXml}<w:sectPr/></w:body></w:document>`;
  const zip = new JSZip();
  zip.file('[Content_Types].xml', DOCX_CONTENT_TYPES);
  zip.file('_rels/.rels', DOCX_RELS);
  zip.folder('word').file('document.xml', documentXml);
  const blob = await zip.generateAsync({type:'blob', mimeType:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'});
  return {blob, name:'converted.docx', note:'Plain text extracted; original visual formatting and images are not preserved.'};
}

function computeColWidths(rows, font){
  const numCols = Math.max(0, ...rows.map(r=>r.length));
  const widths = new Array(numCols).fill(60);
  rows.forEach(row=>row.forEach((cell,i)=>{
    const w = font.widthOfTextAtSize(String(cell==null?'':cell).slice(0,40), 9) + 14;
    if(w > widths[i]) widths[i] = Math.min(w, 200);
  }));
  return widths;
}

async function toolExcelToPdf(file){
  if(!window.XLSX) throw new Error('The spreadsheet engine failed to load — check your connection and try again.');
  const buf = await file.arrayBuffer();
  const wb = XLSX.read(buf, {type:'array'});
  const {PDFDocument, StandardFonts, rgb} = PDFLib;
  const doc = await PDFDocument.create();
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const boldFont = await doc.embedFont(StandardFonts.HelveticaBold);
  const pageW = 841.89, pageH = 595.28, margin = 36;

  wb.SheetNames.forEach(sheetName=>{
    const ws = wb.Sheets[sheetName];
    const rows = XLSX.utils.sheet_to_json(ws, {header:1, blankrows:false});
    let page = doc.addPage([pageW, pageH]);
    let y = pageH - margin;
    page.drawText(sheetName, {x:margin, y, size:14, font:boldFont, color:rgb(0.08,0.13,0.24)});
    y -= 24;
    const colWidths = computeColWidths(rows, font);
    rows.forEach(row=>{
      if(y < margin+16){ page = doc.addPage([pageW, pageH]); y = pageH - margin; }
      let x = margin;
      row.forEach((cell,ci)=>{
        const text = cell==null ? '' : String(cell);
        page.drawText(text.slice(0,40), {x, y, size:9, font, color:rgb(0.1,0.1,0.1)});
        x += colWidths[ci] || 80;
      });
      y -= 16;
    });
  });

  const bytes = await doc.save();
  return {blob:new Blob([bytes],{type:'application/pdf'}), name:'spreadsheet.pdf', note:'Each sheet rendered as a simple table.'};
}

function groupTextItemsIntoColumns(items){
  const rows = {};
  items.forEach(it=>{
    const y = Math.round(it.transform[5]);
    if(!rows[y]) rows[y] = [];
    rows[y].push(it);
  });
  const ys = Object.keys(rows).map(Number).sort((a,b)=>b-a);
  return ys.map(y=>{
    const rowItems = rows[y].sort((a,b)=>a.transform[4]-b.transform[4]);
    const cols = []; let curText = ''; let lastX = null;
    rowItems.forEach(it=>{
      const x = it.transform[4];
      if(lastX !== null && (x-lastX) > 18){ cols.push(curText.trim()); curText = ''; }
      curText += it.str + ' ';
      lastX = x + (it.width || 0);
    });
    if(curText.trim()) cols.push(curText.trim());
    return cols;
  }).filter(r=>r.length>0);
}

async function toolPdfToExcel(file){
  if(!window.XLSX) throw new Error('The spreadsheet engine failed to load — check your connection and try again.');
  const buf = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({data: buf}).promise;
  const allRows = [];
  for(let i=1;i<=pdf.numPages;i++){
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    groupTextItemsIntoColumns(content.items).forEach(r=>allRows.push(r));
    allRows.push([]);
  }
  const ws = XLSX.utils.aoa_to_sheet(allRows);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Extracted');
  const wbout = XLSX.write(wb, {type:'array', bookType:'xlsx'});
  return {blob:new Blob([wbout],{type:'application/octet-stream'}), name:'extracted.xlsx', note:'Best-effort text extraction — complex tables may not align perfectly.'};
}

function decodeXmlEntities(s){
  return s.replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&apos;/g,"'").replace(/&amp;/g,'&');
}
function wrapPlainText(text, font, size, maxWidth){
  const words = text.split(/\s+/); const lines = []; let line = '';
  words.forEach(w=>{
    const test = line ? line+' '+w : w;
    if(font.widthOfTextAtSize(test, size) > maxWidth){ lines.push(line); line = w; } else line = test;
  });
  if(line) lines.push(line);
  return lines;
}

async function toolPptToPdf(file){
  const buf = await file.arrayBuffer();
  const zip = await JSZip.loadAsync(buf);
  const slideFiles = Object.keys(zip.files)
    .filter(n=>/^ppt\/slides\/slide\d+\.xml$/.test(n))
    .sort((a,b)=>parseInt(a.match(/slide(\d+)/)[1],10) - parseInt(b.match(/slide(\d+)/)[1],10));
  if(!slideFiles.length) throw new Error('No slides were found in this file.');

  const {PDFDocument, StandardFonts, rgb} = PDFLib;
  const doc = await PDFDocument.create();
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const boldFont = await doc.embedFont(StandardFonts.HelveticaBold);
  const pageW = 792, pageH = 612;

  for(let i=0;i<slideFiles.length;i++){
    const xml = await zip.file(slideFiles[i]).async('text');
    const texts = Array.from(xml.matchAll(/<a:t>([^<]*)<\/a:t>/g)).map(m=>decodeXmlEntities(m[1]));
    const page = doc.addPage([pageW, pageH]);
    let y = pageH - 60;
    page.drawText(`Slide ${i+1}`, {x:50, y, size:12, font:boldFont, color:rgb(0.7,0.16,0.13)});
    y -= 30;
    texts.forEach((t, idx)=>{
      if(!t.trim() || y < 50) return;
      const size = idx === 0 ? 22 : 14;
      const useFont = idx === 0 ? boldFont : font;
      wrapPlainText(t, useFont, size, pageW-100).forEach(line=>{
        if(y < 50) return;
        page.drawText(line, {x:50, y, size, font:useFont, color:rgb(0.08,0.13,0.24)});
        y -= size+8;
      });
      y -= 6;
    });
  }

  const bytes = await doc.save();
  return {blob:new Blob([bytes],{type:'application/pdf'}), name:'slides.pdf', note:'Slide text rendered as PDF pages; images and slide design are not preserved.'};
}

/* Minimal but valid PPTX builder — one full-bleed image per slide */
const PPTX_THEME = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<a:theme xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" name="Toolkit">
<a:themeElements>
<a:clrScheme name="Toolkit"><a:dk1><a:sysClr val="windowText" lastClr="000000"/></a:dk1><a:lt1><a:sysClr val="window" lastClr="FFFFFF"/></a:lt1><a:dk2><a:srgbClr val="14213D"/></a:dk2><a:lt2><a:srgbClr val="F7F2E9"/></a:lt2><a:accent1><a:srgbClr val="B23A2E"/></a:accent1><a:accent2><a:srgbClr val="4C6B57"/></a:accent2><a:accent3><a:srgbClr val="C9BA92"/></a:accent3><a:accent4><a:srgbClr val="2A3B5C"/></a:accent4><a:accent5><a:srgbClr val="8E2A20"/></a:accent5><a:accent6><a:srgbClr val="6E6455"/></a:accent6><a:hlink><a:srgbClr val="B23A2E"/></a:hlink><a:folHlink><a:srgbClr val="4C6B57"/></a:folHlink></a:clrScheme>
<a:fontScheme name="Toolkit"><a:majorFont><a:latin typeface="Calibri"/></a:majorFont><a:minorFont><a:latin typeface="Calibri"/></a:minorFont></a:fontScheme>
<a:fmtScheme name="Toolkit"><a:fillStyleLst><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:fillStyleLst><a:lnStyleLst><a:ln w="6350"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln><a:ln w="12700"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln><a:ln w="19050"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln></a:lnStyleLst><a:effectStyleLst><a:effectStyle><a:effectLst/></a:effectStyle><a:effectStyle><a:effectLst/></a:effectStyle><a:effectStyle><a:effectLst/></a:effectStyle></a:effectStyleLst><a:bgFillStyleLst><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:bgFillStyleLst></a:fmtScheme>
</a:themeElements>
</a:theme>`;

const PPTX_SLIDE_MASTER = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:sldMaster xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main">
<p:cSld><p:spTree><p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr/></p:spTree></p:cSld>
<p:clrMap bg1="lt1" tx1="dk1" bg2="lt2" tx2="dk2" accent1="accent1" accent2="accent2" accent3="accent3" accent4="accent4" accent5="accent5" accent6="accent6" hlink="hlink" folHlink="folHlink"/>
<p:sldLayoutIdLst><p:sldLayoutId id="2147483649" r:id="rId1"/></p:sldLayoutIdLst>
</p:sldMaster>`;
const PPTX_SLIDE_MASTER_RELS = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideLayout" Target="../slideLayouts/slideLayout1.xml"/>
<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/theme" Target="../theme/theme1.xml"/>
</Relationships>`;
const PPTX_SLIDE_LAYOUT = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:sldLayout xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main" type="blank" preserve="1">
<p:cSld name="Blank"><p:spTree><p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr/></p:spTree></p:cSld>
<p:clrMapOvr><a:overrideClrMapping bg1="lt1" tx1="dk1" bg2="lt2" tx2="dk2" accent1="accent1" accent2="accent2" accent3="accent3" accent4="accent4" accent5="accent5" accent6="accent6" hlink="hlink" folHlink="folHlink"/></p:clrMapOvr>
</p:sldLayout>`;
const PPTX_SLIDE_LAYOUT_RELS = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideMaster" Target="../slideMasters/slideMaster1.xml"/>
</Relationships>`;

function pptxSlideXml(imgRelId){
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:sld xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main">
<p:cSld><p:spTree>
<p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr>
<p:grpSpPr/>
<p:pic>
<p:nvPicPr><p:cNvPr id="2" name="Page"/><p:cNvPicPr/><p:nvPr/></p:nvPicPr>
<p:blipFill><a:blip r:embed="${imgRelId}"/><a:stretch><a:fillRect/></a:stretch></p:blipFill>
<p:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="9144000" cy="6858000"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></p:spPr>
</p:pic>
</p:spTree></p:cSld>
</p:sld>`;
}
function pptxSlideRelsXml(imgFile){
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
<Relationship Id="rIdImg" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="../media/${imgFile}"/>
</Relationships>`;
}

async function toolPdfToPpt(file){
  if(!window.pdfjsLib) throw new Error('The rendering engine failed to load — check your connection and try again.');
  const buf = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({data: buf}).promise;
  const n = pdf.numPages;

  const zip = new JSZip();
  const slideOverrides = [];
  const presRelEntries = [];
  const sldIdEntries = [];

  for(let i=1;i<=n;i++){
    const page = await pdf.getPage(i);
    const viewport = page.getViewport({scale:2});
    const canvas = document.createElement('canvas');
    canvas.width = viewport.width; canvas.height = viewport.height;
    await page.render({canvasContext: canvas.getContext('2d'), viewport}).promise;
    const imgBlob = await new Promise(res=>canvas.toBlob(res,'image/png'));
    const imgBytes = new Uint8Array(await imgBlob.arrayBuffer());
    const imgName = `image${i}.png`;
    zip.folder('ppt/media').file(imgName, imgBytes);
    zip.folder('ppt/slides').file(`slide${i}.xml`, pptxSlideXml('rIdImg'));
    zip.folder('ppt/slides/_rels').file(`slide${i}.xml.rels`, pptxSlideRelsXml(imgName));
    slideOverrides.push(`<Override PartName="/ppt/slides/slide${i}.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slide+xml"/>`);
    const relId = `rId${i+1}`;
    presRelEntries.push(`<Relationship Id="${relId}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slide" Target="slides/slide${i}.xml"/>`);
    sldIdEntries.push(`<p:sldId id="${255+i}" r:id="${relId}"/>`);
  }

  zip.file('[Content_Types].xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
<Default Extension="xml" ContentType="application/xml"/>
<Default Extension="png" ContentType="image/png"/>
<Override PartName="/ppt/presentation.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.presentation.main+xml"/>
<Override PartName="/ppt/slideMasters/slideMaster1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideMaster+xml"/>
<Override PartName="/ppt/slideLayouts/slideLayout1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideLayout+xml"/>
<Override PartName="/ppt/theme/theme1.xml" ContentType="application/vnd.openxmlformats-officedocument.theme+xml"/>
${slideOverrides.join('\n')}
</Types>`);

  zip.file('_rels/.rels', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="ppt/presentation.xml"/>
</Relationships>`);

  zip.file('ppt/presentation.xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:presentation xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main">
<p:sldMasterIdLst><p:sldMasterId id="2147483648" r:id="rIdMaster"/></p:sldMasterIdLst>
<p:sldIdLst>${sldIdEntries.join('')}</p:sldIdLst>
<p:sldSz cx="9144000" cy="6858000"/>
<p:notesSz cx="6858000" cy="9144000"/>
</p:presentation>`);

  zip.file('ppt/_rels/presentation.xml.rels', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
<Relationship Id="rIdMaster" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideMaster" Target="slideMasters/slideMaster1.xml"/>
${presRelEntries.join('\n')}
</Relationships>`);

  zip.file('ppt/slideMasters/slideMaster1.xml', PPTX_SLIDE_MASTER);
  zip.file('ppt/slideMasters/_rels/slideMaster1.xml.rels', PPTX_SLIDE_MASTER_RELS);
  zip.file('ppt/slideLayouts/slideLayout1.xml', PPTX_SLIDE_LAYOUT);
  zip.file('ppt/slideLayouts/_rels/slideLayout1.xml.rels', PPTX_SLIDE_LAYOUT_RELS);
  zip.file('ppt/theme/theme1.xml', PPTX_THEME);

  const blob = await zip.generateAsync({type:'blob', mimeType:'application/vnd.openxmlformats-officedocument.presentationml.presentation'});
  return {blob, name:'from-pdf.pptx', note:'Each page becomes a full-slide image. This format is more complex — please verify it opens correctly in PowerPoint.'};
}

/* -- OCR -- */
async function toolOcr(file, settings, onProgress){
  if(!window.Tesseract) throw new Error('The OCR engine failed to load — check your connection and try again.');
  const {data:{text}} = await Tesseract.recognize(file, 'eng', {
    logger: m => { if(m.status && m.progress != null) onProgress(m.status, m.progress); }
  });
  const blob = new Blob([text], {type:'text/plain'});
  return {blob, name:'extracted-text.txt', preview: text || '(No text detected in this image.)'};
}

/* ======================= ANALYTICS (real, via Claude artifact storage) ======================= */
// Storage may be unavailable or a single write may fail (denied consent, offline,
// self-hosted outside Claude, etc). Try once per session; on any failure, stop
// trying for the rest of the session instead of retrying/erroring repeatedly.
let storageAvailable = !!window.storage;

async function logVisit(){
  if(!storageAvailable) return;
  try{
    let country = 'Unknown', city = '';
    try{
      const geo = await fetch('https://ipapi.co/json/').then(r=>r.json());
      country = geo.country_name || 'Unknown';
      city = geo.city || '';
    }catch(e){ /* offline, blocked, or self-hosted without CORS — skip geo, not fatal */ }
    const now = new Date();
    const record = {
      ts: now.getTime(),
      day: now.toISOString().slice(0,10),
      lang: navigator.language || 'unknown',
      tz: (Intl.DateTimeFormat().resolvedOptions().timeZone) || 'unknown',
      screen: `${screen.width}x${screen.height}`,
      referrer: document.referrer ? (new URL(document.referrer).hostname || 'direct') : 'direct',
      country, city
    };
    const key = `visit:${now.getTime()}-${Math.random().toString(36).slice(2,8)}`;
    await window.storage.set(key, JSON.stringify(record), true);
  }catch(e){
    storageAvailable = false; // don't keep retrying/erroring for the rest of this session
  }
}
async function logToolEvent(toolId){
  if(!storageAvailable) return;
  try{
    const now = Date.now();
    const key = `event:${now}-${Math.random().toString(36).slice(2,8)}`;
    await window.storage.set(key, JSON.stringify({ts:now, day:new Date(now).toISOString().slice(0,10), tool:toolId}), true);
  }catch(e){
    storageAvailable = false;
  }
}
logVisit();

/* ======================= ADMIN DASHBOARD ======================= */
const ADMIN_HASH = 'c517e586939c135a9b5b7fab20c238d042c79a178fce725bcdf44a9af4ba1015'; // sha256("toolkit-admin-2026") — change this, see documentation

async function sha256Hex(str){
  const enc = new TextEncoder().encode(str);
  const buf = await crypto.subtle.digest('SHA-256', enc);
  return Array.from(new Uint8Array(buf)).map(b=>b.toString(16).padStart(2,'0')).join('');
}

function openAdminGate(){
  document.getElementById('adminGateError').textContent = '';
  document.getElementById('adminPassInput').value = '';
  document.getElementById('adminGate').classList.add('open');
}
async function tryAdminLogin(){
  const val = document.getElementById('adminPassInput').value;
  const hash = await sha256Hex(val);
  if(hash === ADMIN_HASH){
    document.getElementById('adminGate').classList.remove('open');
    document.getElementById('adminPanel').classList.add('open');
    loadAdminData();
  } else {
    document.getElementById('adminGateError').textContent = 'Incorrect password.';
  }
}

document.getElementById('adminLink').addEventListener('click', (e)=>{ e.preventDefault(); openAdminGate(); });
document.getElementById('adminGateClose').addEventListener('click', ()=>{ document.getElementById('adminGate').classList.remove('open'); });
document.getElementById('adminLoginBtn').addEventListener('click', tryAdminLogin);
document.getElementById('adminPassInput').addEventListener('keydown', e=>{ if(e.key==='Enter') tryAdminLogin(); });
document.getElementById('adminCloseBtn').addEventListener('click', ()=>{ document.getElementById('adminPanel').classList.remove('open'); });
document.getElementById('adminRefreshBtn').addEventListener('click', loadAdminData);
window.addEventListener('load', ()=>{ if(location.hash === '#admin') openAdminGate(); });

async function loadAdminData(){
  const wrap = document.getElementById('adminBody');
  wrap.innerHTML = '<div class="admin-loading">Loading analytics…</div>';
  if(!window.storage || !storageAvailable){
    wrap.innerHTML = '<div class="admin-empty">Storage isn\u2019t available in this environment, so there\u2019s no analytics to show yet.<br><br>This dashboard reads real visit data when the app runs inside Claude\u2019s artifact runtime. If you deploy this file to your own domain, connect a real analytics backend instead — see the documentation for options.</div>';
    return;
  }
  try{
    const visitList = await window.storage.list('visit:', true);
    const eventList = await window.storage.list('event:', true);
    const visitKeys = (visitList && visitList.keys ? visitList.keys : []).sort().reverse().slice(0,1000);
    const eventKeys = (eventList && eventList.keys ? eventList.keys : []).sort().reverse().slice(0,1000);
    const visits = [];
    for(const k of visitKeys){
      try{ const r = await window.storage.get(k, true); if(r) visits.push(JSON.parse(r.value)); }catch(e){}
    }
    const events = [];
    for(const k of eventKeys){
      try{ const r = await window.storage.get(k, true); if(r) events.push(JSON.parse(r.value)); }catch(e){}
    }
    renderAdminDashboard(visits, events);
  }catch(e){
    console.error(e);
    wrap.innerHTML = '<div class="admin-empty">Couldn\u2019t load analytics right now. Try refreshing.</div>';
  }
}

function renderAdminDashboard(visits, events){
  const wrap = document.getElementById('adminBody');
  const today = new Date().toISOString().slice(0,10);
  const totalVisits = visits.length;
  const todayVisits = visits.filter(v=>v.day===today).length;

  const byCountry = {};
  visits.forEach(v=>{ const c = v.country || 'Unknown'; byCountry[c] = (byCountry[c]||0)+1; });
  const countryRows = Object.entries(byCountry).sort((a,b)=>b[1]-a[1]).slice(0,8);

  const byTool = {};
  events.forEach(e=>{ byTool[e.tool] = (byTool[e.tool]||0)+1; });
  const toolRows = Object.entries(byTool).sort((a,b)=>b[1]-a[1]).slice(0,8);

  const byDay = {};
  visits.forEach(v=>{ byDay[v.day] = (byDay[v.day]||0)+1; });
  const last14 = [...Array(14)].map((_,i)=>{
    const d = new Date(); d.setDate(d.getDate()-(13-i));
    const key = d.toISOString().slice(0,10);
    return {day:key.slice(5), count: byDay[key]||0};
  });
  const maxDay = Math.max(1, ...last14.map(d=>d.count));
  const recent = visits.slice(0,15);

  const bar = (label,count,max)=>`<div class="a-bar-row"><span class="a-bar-label">${label}</span><div class="a-bar-track"><div class="a-bar-fill" style="width:${max? (count/max*100):0}%"></div></div><span class="a-bar-count">${count}</span></div>`;

  wrap.innerHTML = `
    <div class="a-stats-grid">
      <div class="a-stat"><div class="a-stat-num">${totalVisits}</div><div class="a-stat-label">Total visits</div></div>
      <div class="a-stat"><div class="a-stat-num">${todayVisits}</div><div class="a-stat-label">Visits today</div></div>
      <div class="a-stat"><div class="a-stat-num">${Object.keys(byCountry).length}</div><div class="a-stat-label">Countries seen</div></div>
      <div class="a-stat"><div class="a-stat-num">${events.length}</div><div class="a-stat-label">Tools run</div></div>
    </div>
    <div class="a-panels">
      <div class="a-panel">
        <div class="a-panel-title">Visits — last 14 days</div>
        <div class="a-chart">${last14.map(d=>`<div class="a-col"><div class="a-col-bar" style="height:${(d.count/maxDay*100)||1}%"></div><div class="a-col-label">${d.day}</div></div>`).join('')}</div>
      </div>
      <div class="a-panel">
        <div class="a-panel-title">Where visitors come from</div>
        ${countryRows.length ? countryRows.map(([c,n])=>bar(c,n,countryRows[0][1])).join('') : '<div class="a-empty" style="color:#8892A8;font-size:12.5px;">No visits logged yet.</div>'}
      </div>
      <div class="a-panel">
        <div class="a-panel-title">Most used tools</div>
        ${toolRows.length ? toolRows.map(([t,n])=>bar(t,n,toolRows[0][1])).join('') : '<div class="a-empty" style="color:#8892A8;font-size:12.5px;">No tool runs logged yet.</div>'}
      </div>
      <div class="a-panel a-panel-wide">
        <div class="a-panel-title">Recent visits</div>
        <table class="a-table"><thead><tr><th>When</th><th>Country</th><th>Language</th><th>Referrer</th></tr></thead>
        <tbody>${recent.length ? recent.map(v=>`<tr><td>${new Date(v.ts).toLocaleString()}</td><td>${v.country||'Unknown'}</td><td>${v.lang||'—'}</td><td>${v.referrer||'direct'}</td></tr>`).join('') : '<tr><td colspan="4">No visits yet.</td></tr>'}</tbody></table>
      </div>
    </div>
    <div class="a-footnote">Tracks activity on this artifact within Claude — country is a best-effort lookup based on the visitor's IP via a public geolocation API, and is skipped automatically if unavailable. Deploying this file to your own domain? Swap this storage layer for a real analytics backend (e.g. your own logging API, Plausible, or Google Analytics) — see the documentation for details.</div>
  `;
}