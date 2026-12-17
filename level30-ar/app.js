const $ = id => document.getElementById(id);
const players = [
  { key: 'mario', name: 'MARIO', type: 'CONSOLE CLASSIC', file: './assets/mario.glb', iosFile: './assets/mario.usdz', clips: [['Cheer_with_Both_Hands','Jubeln'],['Checkout_Gesture','Geste'],['Walking','Gehen'],['Running','Laufen']] },
  { key: 'doodle', name: 'DOODLE JUMP', type: 'MOBILE GAME', file: './assets/doodle.glb?v=2', iosFile: './assets/doodle.usdz', clips: [['Big_Wave_Hello','Winken'],['Idle','Idle'],['Idle_10','Idle 10'],['Idle_12','Idle 12'],['Idle_4','Idle 4'],['Idle_5','Idle 5'],['Running','Laufen'],['Walking','Gehen']] },
  { key: 'uno', name: 'UNO', type: 'CARD GAME', file: './assets/uno.glb?v=2', iosFile: './assets/uno.usdz', clips: [['Wave_One_Hand','Winken'],['Idle','Idle'],['Running','Laufen'],['Walking','Gehen']] }
];
const viewer = $('avatar');
let index = 0, clipIndex = 0, stream = null, cameraRequest = 0;
let ready = false, loadTimer = 0, libraryReady = false, arBusy = false, cameraPending = false;
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function notice(message, error = false) {
  $('notice').textContent = message;
  $('notice').dataset.error = String(error);
}
function stageStatus(message, error = false, retry = false) {
  $('stageStatus').hidden = !message;
  $('stageStatus').classList.toggle('error', error);
  $('stageText').textContent = message || '';
  $('retry').hidden = !retry;
}
function updateButtons() {
  $('prev').disabled = $('next').disabled = arBusy;
  document.querySelectorAll('.dot').forEach(b => b.disabled = arBusy);
  $('animationButton').disabled = !ready || arBusy;
  $('arButton').disabled = !ready || arBusy;
  $('cameraToggle').disabled = cameraPending || arBusy;
  $('home').disabled = arBusy;
}
function setMode(mode) {
  document.body.dataset.mode = mode;
  $('modeTag').textContent = mode === 'camera' ? 'LIVE CAMERA / PREVIEW' : '3D VIEW';
  $('cameraToggle').textContent = mode === 'camera' ? 'Kamera aus' : 'Kamera an';
  $('cameraToggle').setAttribute('aria-pressed', String(mode === 'camera'));
}
function stopCamera() {
  cameraRequest++;
  cameraPending = false;
  if (stream) stream.getTracks().forEach(t => t.stop());
  stream = null;
  $('camera').srcObject = null;
  setMode('studio');
  updateButtons();
}
async function startCamera() {
  if (cameraPending || stream) return;
  const request = ++cameraRequest;
  cameraPending = true;
  updateButtons();
  notice('Kamerazugriff erlauben, um den Player im Live-Bild zu sehen.');
  let candidate;
  try {
    if (!window.isSecureContext || !navigator.mediaDevices?.getUserMedia) throw new Error('HTTPS_REQUIRED');
    candidate = await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'},width:{ideal:1280},height:{ideal:720}},audio:false});
    if (request !== cameraRequest) { candidate.getTracks().forEach(t => t.stop()); return; }
    stream = candidate;
    $('camera').srcObject = stream;
    await $('camera').play();
    if (request !== cameraRequest) return;
    setMode('camera');
    notice('Kamera-Vorschau: Zum festen Platzieren im Raum auf PLACE IN YOUR ROOM tippen.');
  } catch (error) {
    if (candidate) candidate.getTracks().forEach(t => t.stop());
    if (request !== cameraRequest) return;
    stopCamera();
    const reason = error.message === 'HTTPS_REQUIRED' ? 'Kamera braucht HTTPS oder localhost.' : error.name === 'NotAllowedError' ? 'Kamera nicht erlaubt. Du kannst sie in den Browser-Einstellungen freigeben.' : 'Kamera nicht verfügbar.';
    notice(reason + ' Die 3D-Auswahl funktioniert trotzdem.', true);
  } finally {
    if (request === cameraRequest) { cameraPending = false; updateButtons(); }
  }
}
function renderLabels() {
  const p = players[index];
  document.body.dataset.player = p.key;
  $('playerName').textContent = p.name;
  $('playerType').textContent = p.type;
  $('counter').textContent = `PLAYER ${String(index + 1).padStart(2,'0')} / 03`;
  $('animationLabel').textContent = p.clips[clipIndex][1];
  viewer.setAttribute('alt', `${p.name} als 3D-Avatar`);
  document.querySelectorAll('.dot').forEach((b,i) => {b.classList.toggle('active',i===index);b.setAttribute('aria-pressed',String(i===index));});
}
function beginLoad() {
  ready = false;
  clearTimeout(loadTimer);
  stageStatus('Player wird geladen...');
  updateButtons();
  loadTimer = setTimeout(() => { if (!ready) stageStatus('Das Laden dauert länger. Internetverbindung prüfen.',true,true); }, 45000);
}
function selectPlayer(next, force = false) {
  if (arBusy) return;
  const newIndex = (next + players.length) % players.length;
  if (newIndex === index && !force) return;
  index = newIndex;
  clipIndex = 0;
  renderLabels();
  beginLoad();
  const p = players[index];
  viewer.setAttribute('ios-src', p.iosFile);
  viewer.setAttribute('animation-name', p.clips[0][0]);
  if (force && viewer.getAttribute('src') === p.file) {
    viewer.setAttribute('src', p.file + (p.file.includes('?') ? '&' : '?') + 'retry=' + Date.now());
  } else viewer.setAttribute('src', p.file);
  if (!libraryReady) stageStatus('3D-Bibliothek wird geladen...');
}
function applyClip() {
  const p = players[index];
  const [name, label] = p.clips[clipIndex];
  const available = viewer.availableAnimations || [];
  if (!available.includes(name)) { notice('Animation ist in diesem Modell nicht verfügbar.',true); return; }
  viewer.animationName = name;
  viewer.currentTime = 0;
  if (!reducedMotion) viewer.play();
  else viewer.pause();
  $('animationLabel').textContent = label;
}
function onLoaded() {
  clearTimeout(loadTimer);
  ready = true;
  stageStatus('');
  applyClip();
  updateButtons();
}
viewer.addEventListener('load', onLoaded);
viewer.addEventListener('progress', e => {
  if (!ready && !$('stageStatus').classList.contains('error')) {
    const progress = Math.round((e.detail?.totalProgress || 0)*100);
    $('stageText').textContent = `Player wird geladen... ${progress}%`;
  }
});
viewer.addEventListener('error', () => {
  clearTimeout(loadTimer);
  ready = false;
  stageStatus('Player konnte nicht geladen werden. Internet und Dateien prüfen.',true,true);
  updateButtons();
});
$('retry').addEventListener('click', () => {
  if (!libraryReady) { location.reload(); return; }
  selectPlayer(index,true);
});
$('prev').addEventListener('click', () => selectPlayer(index-1));
$('next').addEventListener('click', () => selectPlayer(index+1));
document.querySelectorAll('.dot').forEach(b => b.addEventListener('click', () => selectPlayer(Number(b.dataset.index))));
$('animationButton').addEventListener('click', () => {
  if (!ready || arBusy) return;
  clipIndex = (clipIndex + 1) % players[index].clips.length;
  applyClip();
  if (reducedMotion) viewer.play();
});
function enterGame(withCamera) {
  $('welcome').hidden = true;
  $('game').hidden = false;
  if (libraryReady && viewer.loaded) onLoaded();
  if (withCamera) startCamera();
}
$('start').addEventListener('click', () => enterGame(true));
$('skipCamera').addEventListener('click', () => enterGame(false));
$('cameraToggle').addEventListener('click', () => {
  if (stream) { stopCamera(); notice('3D-Ansicht. Du kannst die Kamera jederzeit wieder einschalten.'); }
  else startCamera();
});
$('home').addEventListener('click', () => {
  stopCamera();
  $('game').hidden = true;
  $('welcome').hidden = false;
});
let arTimeout = 0, arSession = false;
function releaseAR() { clearTimeout(arTimeout); arBusy = false; arSession = false; updateButtons(); }
$('arButton').addEventListener('click', () => {
  if (!ready || arBusy) return;
  if (!viewer.canActivateAR) {
    notice('Raum-AR ist auf diesem Gerät oder Browser nicht verfügbar. Bitte Safari (iPhone) oder Chrome (Android) auf einem AR-fähigen Smartphone nutzen.',true);
    return;
  }
  stopCamera(); // release rear camera before the AR viewer takes over
  arBusy = true;
  updateButtons();
  notice('AR startet. Bewege dein Smartphone langsam und platziere den Player auf dem Boden.');
  // Call directly from the click: iOS and Android may require user activation.
  try {
    const result = viewer.activateAR();
    Promise.resolve(result).catch(() => {releaseAR();notice('AR konnte nicht gestartet werden. Bitte erneut versuchen.',true);});
  } catch (e) { releaseAR(); notice('AR konnte nicht gestartet werden.',true); return; }
  // External AR viewers do not reliably emit ar-status on every device.
  if (arBusy && !arSession) arTimeout = setTimeout(releaseAR, 12000);
});
viewer.addEventListener('ar-status', e => {
  const status = e.detail?.status;
  if (status === 'failed') { releaseAR(); notice('AR konnte nicht gestartet werden. Die 3D-Auswahl bleibt verfügbar.',true); }
  if (status === 'session-started') { clearTimeout(arTimeout); arBusy = true; arSession = true; updateButtons(); }
  if (status === 'not-presenting') { releaseAR(); notice('Zurück in der Auswahl. Kamera bei Bedarf wieder einschalten.'); }
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden && (stream || cameraPending)) stopCamera();
  if (!document.hidden && arBusy && !arSession) releaseAR();
});
window.addEventListener('pagehide', stopCamera);
window.addEventListener('pageshow', () => { if (arBusy) releaseAR(); });
window.addEventListener('keydown', e => {
  if ($('game').hidden || e.target.closest?.('button,model-viewer,input,textarea')) return;
  if (e.key === 'ArrowLeft') selectPlayer(index-1);
  if (e.key === 'ArrowRight') selectPlayer(index+1);
});
renderLabels();
if (reducedMotion) viewer.removeAttribute('autoplay');
beginLoad();
customElements.whenDefined('model-viewer').then(() => {
  libraryReady = true;
  $('welcomeError').hidden = true;
  if (!ready) stageStatus('Player wird geladen...');
  if (viewer.loaded) onLoaded();
});
setTimeout(() => {
  if (!libraryReady) {
    clearTimeout(loadTimer);
    stageStatus('3D-Bibliothek nicht erreichbar. Internetverbindung prüfen.',true,true);
    $('welcomeError').textContent = 'Die 3D-Bibliothek ist noch nicht erreichbar. Bitte Internetverbindung prüfen.';
    $('welcomeError').hidden = false;
  }
}, 18000);
