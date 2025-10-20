const form = document.getElementById('qr-form');
const qrImage = document.getElementById('qr-image');
const qrUrlP = document.getElementById('qr-url');
const saveBtn = document.getElementById('save-btn');
const messages = document.getElementById('messages');
const qrListEl = document.getElementById('qr-list');
const refreshBtn = document.getElementById('refresh');

let lastGenerated = null;

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const text = document.getElementById('text').value.trim();
  const size = document.getElementById('size').value;
  if(!text){ showMessage('Ingresa texto o URL'); return; }
  showMessage('Generando QR...')
  // Use Google Chart API for quick QR generation (no library needed)
  const url = `https://chart.googleapis.com/chart?cht=qr&chs=${size}x${size}&chl=${encodeURIComponent(text)}`;
  qrImage.src = url;
  qrUrlP.textContent = url;
  lastGenerated = { text, size, url, createdAt: new Date().toISOString() };
  saveBtn.classList.remove('hidden');
  showMessage('QR generado (preview). Puedes guardarlo o descargar la imagen con botón derecho.');
});

saveBtn.addEventListener('click', async () => {
  if(!lastGenerated) return;
  showMessage('Guardando QR (simulado)...');
  try {
    const res = await fetch('/.netlify/functions/save-qr', {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify(lastGenerated)
    });
    const data = await res.json();
    if(data.success){
      showMessage('QR guardado (en memoria del servidor).');
      loadList();
    } else {
      showMessage('Error al guardar: ' + (data.error || 'desconocido'));
    }
  } catch(err){
    showMessage('Error en la petición: ' + err.message);
  }
});

async function loadList(){
  showMessage('Cargando lista de QRs...');
  try{
    const res = await fetch('/.netlify/functions/get-qr-list');
    const data = await res.json();
    if(Array.isArray(data)){
      renderList(data);
      showMessage('Lista cargada.');
    } else {
      showMessage('Respuesta inesperada del servidor.');
    }
  }catch(err){
    showMessage('No se pudo cargar la lista: ' + err.message);
  }
}

function renderList(arr){
  qrListEl.innerHTML = '';
  if(arr.length === 0){ qrListEl.innerHTML = '<li>No hay QRs guardados.</li>'; return; }
  arr.slice().reverse().forEach(item => {
    const li = document.createElement('li');
    const img = document.createElement('img');
    img.src = item.url;
    img.width = 80;
    img.height = 80;
    img.alt = item.text;
    const meta = document.createElement('div');
    meta.innerHTML = `<strong>${item.text}</strong><br/><span class="small">${new Date(item.createdAt).toLocaleString()}</span>`;
    const download = document.createElement('a');
    download.href = item.url;
    download.download = 'qr.png';
    download.textContent = ' Descargar ';
    li.appendChild(img);
    li.appendChild(meta);
    li.appendChild(download);
    qrListEl.appendChild(li);
  });
}

function showMessage(txt){
  messages.textContent = txt;
}

refreshBtn.addEventListener('click', loadList);

// initial load
loadList();
