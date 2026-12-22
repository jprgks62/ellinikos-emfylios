(() => {
  const months = ['Ιαν','Φεβ','Μαρ','Απρ','Μάι','Ιουν','Ιουλ','Αυγ','Σεπ','Οκτ','Νοε','Δεκ'];
  const timeline = document.getElementById('timeline');
  const scroll = document.getElementById('scroll');
  const dialog = document.getElementById('notes');
  const frame = document.getElementById('note-frame');
  const datePattern = /^(\d{4})-(\d{2})-(\d{2})$/;
  function validDate(value) {
    const m = datePattern.exec(value || '');
    if (!m) return false;
    const y = +m[1], month = +m[2], day = +m[3];
    const d = new Date(Date.UTC(y, month - 1, day));
    return d.getUTCFullYear() === y && d.getUTCMonth() === month - 1 && d.getUTCDate() === day;
  }
  const events = EVENTS.filter(e => {
    const valid = validDate(e.date) && typeof e.title === 'string' && typeof e.notepad === 'string' && /^notepads\/[\w./-]+\.txt$/i.test(e.notepad) && !e.notepad.includes('..');
    if (!valid) console.warn('Παραλείφθηκε μη έγκυρο γεγονός:', e);
    return valid;
  }).sort((a,b) => a.date.localeCompare(b.date));
  const byMonth = new Map();
  events.forEach(e => { const k = e.date.slice(0,7); if (!byMonth.has(k)) byMonth.set(k,[]); byMonth.get(k).push(e); });
  function openNote(e) {
    document.getElementById('note-title').textContent = e.title;
    document.getElementById('note-date').textContent = e.date.split('-').reverse().join('/');
    frame.src = e.notepad;
    if (!dialog.open) dialog.showModal();
  }
  function eventButton(e) {
    const b = document.createElement('button'); b.type='button'; b.className='event';
    const day = document.createElement('span'); day.className='day'; day.textContent=e.date.slice(8,10);
    const title = document.createElement('span'); title.textContent=e.title;
    b.append(day,title); b.addEventListener('click',()=>openNote(e)); return b;
  }
  function addCell(key, label, id, special=false) {
    const cell = document.createElement('section'); cell.className='month'+(special?' special':''); if(id)cell.id=id;
    const heading=document.createElement('h3'); heading.textContent=label; cell.append(heading);
    const dot=document.createElement('div');dot.className='dot';cell.append(dot);
    const items=document.createElement('div');items.className='items';
    (byMonth.get(key)||[]).forEach(e=>items.append(eventButton(e)));
    cell.append(items); timeline.append(cell);
  }
  const before=events.filter(e=>e.date<'1946-01-01');
  const after=events.filter(e=>e.date>'1949-12-31');
  function addOutside(list,label) {
    const cell=document.createElement('section');cell.className='month special';
    const heading=document.createElement('h3');heading.textContent=label;cell.append(heading);
    const dot=document.createElement('div');dot.className='dot';cell.append(dot);
    const items=document.createElement('div');items.className='items';list.forEach(e=>items.append(eventButton(e)));cell.append(items);timeline.append(cell);
  }
  if(before.length)addOutside(before,'Πριν από το 1946');
  for(let year=1946;year<=1949;year++){
    for(let month=1;month<=12;month++){
      const key=`${year}-${String(month).padStart(2,'0')}`;
      addCell(key,`${months[month-1]} ${year}`,month===1?`year-${year}`:null);
    }
  }
  if(after.length)addOutside(after,'Μετά το 1949');
  document.getElementById('jump').addEventListener('change',e=>document.getElementById('year-'+e.target.value).scrollIntoView({behavior:'smooth',block:'nearest',inline:'start'}));
  document.getElementById('close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('close',()=>frame.removeAttribute('src'));
})();
