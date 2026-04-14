// Elementos UI Mobile-First
const apertureInput = document.getElementById('aperture');
const shutterInput = document.getElementById('shutter');
const isoInput = document.getElementById('iso');

const apertureVal = document.getElementById('aperture-val');
const shutterVal = document.getElementById('shutter-val');
const isoVal = document.getElementById('iso-val');

const photoResult = document.getElementById('photo-result');
const meterNeedle = document.querySelector('.meter-needle');
const shutterBtn = document.getElementById('trigger-shutter');
const flashOverlay = document.getElementById('flash-overlay');

// 2D Aperture Elements
const apertureVisual = document.getElementById('aperture-visual');

// Lógica EV e Atualização Visual Simples
function updateRefinedSimulation() {
    const fStop = parseFloat(apertureInput.value);
    const shutterSpeed = parseInt(shutterInput.value);
    const iso = parseInt(isoInput.value);

    // Update Text Badges
    apertureVal.textContent = `f/${fStop}`;
    shutterVal.textContent = `1/${shutterSpeed}s`;
    isoVal.textContent = iso;

    // Matemática Exposição
    const apertureDiff = Math.log2(2.8 / fStop) * 2; 
    const shutterDiff = Math.log2(250 / shutterSpeed); 
    const isoDiff = Math.log2(iso / 400); 

    const totalExposureDiff = apertureDiff + shutterDiff + isoDiff;

    // Fotômetro - Needle Animation
    let meterPercentage = 50 + (totalExposureDiff * 25);
    meterPercentage = Math.max(0, Math.min(100, meterPercentage)); 
    meterNeedle.style.left = `${meterPercentage}%`;

    // 1. Brilho Físico
    const brightness = Math.pow(2, totalExposureDiff * 0.5); 
    
    // 2. Profundidade de Campo (Desfoque)
    const blurAmount = Math.max(0, (5 - fStop)) * 1.5;

    // 3. Ruído 
    const noiseContrast = 1 + (iso > 800 ? (iso - 800) / 8000 : 0);
    // Add gray scale for super high iso to fake noise loss
    const desaturation = iso > 1600 ? (iso - 1600) / 10000 : 0;

    photoResult.style.filter = `brightness(${brightness}) blur(${blurAmount}px) contrast(${noiseContrast}) grayscale(${desaturation})`;

    // 4. Diafragma 2D Icon Simulation
    // f/1.4 = Grande abertura no ícone visual
    // f/22 = Buraquinho muito pequeno
    // Ajustar o Scale ou border-thickness 
    // Usaremos scale do buraco "preto" para fechar/abrir. 1 = fechado, 0.2 = aberto
    const apertureScale = 0.2 + ((fStop - 1.4) / (22 - 1.4)) * 0.8;
    apertureVisual.style.transform = `scale(${apertureScale})`;
}

// Listeners responsivos
// Usar também oninput e onchange para evitar travamentos no mobile (scroll wheel)
const inputs = [apertureInput, shutterInput, isoInput];
inputs.forEach(input => {
    input.addEventListener('input', updateRefinedSimulation);
    // Para aparelhos iOS antigos que reagem melhor no touchmove
    input.addEventListener('touchmove', updateRefinedSimulation); 
});

// Botão de Fotografia Sensacional Full Screen Flash
shutterBtn.addEventListener('click', () => {
    // Vibrate device if possible (Mobile feature!)
    if (navigator.vibrate) navigator.vibrate([50, 50, 50]);
    
    flashOverlay.classList.remove('flash-trigger');
    void flashOverlay.offsetWidth; // force reflow
    flashOverlay.classList.add('flash-trigger');
});

// Init on load
window.addEventListener('DOMContentLoaded', updateRefinedSimulation);


