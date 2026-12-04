// ===== CARBURANTE — Weekend Ancona =====
// Dati MIMIT (API community): media self-service lungo il tragitto Castronno → Ancona
// e media nella zona di Ancona, per decidere dove fare il pieno.

// Tragitto: Castronno → Milano → Piacenza → Parma → Bologna → Forlì → Rimini → Pesaro → Ancona
const IT_WAYPOINTS = [
    [45.77, 8.87],   // Castronno (VA)
    [45.46, 9.19],   // Milano
    [45.05, 9.70],   // Piacenza
    [44.80, 10.33],  // Parma
    [44.49, 11.34],  // Bologna
    [44.22, 12.04],  // Forlì
    [44.06, 12.57],  // Rimini
    [43.91, 12.91],  // Pesaro
];
const IT_API_BASE = 'https://prezzi-carburante.onrender.com/api/distributori';

// Zona Ancona: Falconara · centro · sud (Camerano)
const AN_WAYPOINTS = [
    [43.63, 13.40],  // Falconara
    [43.617, 13.517],// Ancona centro
    [43.52, 13.55],  // Camerano / Ancona sud
];

async function fetchFuelPrices() {
    const [anG, anB, itG, itB] = await Promise.allSettled([
        fetchItalyFuel('gasolio', AN_WAYPOINTS),
        fetchItalyFuel('benzina', AN_WAYPOINTS),
        fetchItalyFuel('gasolio', IT_WAYPOINTS),
        fetchItalyFuel('benzina', IT_WAYPOINTS)
    ]);

    const anData = (anG.status === 'fulfilled' && anB.status === 'fulfilled')
        ? { gazole: anG.value, sp95: anB.value } : null;
    const itData = (itG.status === 'fulfilled' && itB.status === 'fulfilled')
        ? { gazole: itG.value, sp95: itB.value } : null;

    renderFuelPage(anData, itData);
    renderFuelWidget(anData);
}

// ===== FETCH ITALIA =====
async function fetchItalyFuel(tipo, waypoints) {
    const results = await Promise.allSettled(
        waypoints.map(([lat, lon]) =>
            fetch(`${IT_API_BASE}?latitude=${lat}&longitude=${lon}&distance=15&fuel=${tipo}&results=10`)
                .then(r => r.json())
        )
    );
    const prezzi = results
        .filter(r => r.status === 'fulfilled')
        .flatMap(r => r.value.filter(s => s.self && s.prezzo > 1).map(s => s.prezzo));
    return avg(prezzi);
}

// ===== WIDGET DASHBOARD =====
function renderFuelWidget(fr) {
    const el  = document.getElementById('dash-fuel-val');
    const sub = document.getElementById('dash-fuel-sub');
    if (!el) return;
    if (!fr?.gazole) { el.textContent = '—'; if (sub) sub.textContent = 'non disponibile'; return; }
    el.textContent = '€ ' + fr.gazole.toFixed(3);
    if (sub) sub.textContent = 'gasolio ad Ancona';
}

// ===== PAGINA INFO =====
function renderFuelPage(fr, it) {
    // fr = dati Ancona, it = dati tragitto (nomi dei campi mantenuti dal codice originale)
    const el = document.getElementById('fuel-section');
    if (!el) return;

    if (!fr && !it) {
        el.innerHTML = `<div class="fuel-error">
            ⚠️ Prezzi non disponibili. Verifica la connessione.<br><br>
            <button class="fuel-refresh" onclick="fetchFuelPrices()">🔄 Riprova</button>
        </div>`;
        return;
    }

    const now = new Date().toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' });

    const rows = [
        { label: 'Gasolio', it: it?.gazole, fr: fr?.gazole },
        { label: 'Benzina', it: it?.sp95,   fr: fr?.sp95   },
    ];

    let html = `<div class="fuel-grid">
        <div class="fuel-header"></div>
        <div class="fuel-header">🛣 Tragitto</div>
        <div class="fuel-header">📍 Ancona</div>`;

    rows.forEach(row => {
        const itVal = row.it ? '€ ' + row.it.toFixed(3) : '—';
        const frVal = row.fr ? '€ ' + row.fr.toFixed(3) : '—';
        const diff  = (row.it && row.fr) ? row.fr - row.it : null;
        let badge = '';
        if (diff !== null) {
            if (diff > 0.01)       badge = '<span class="fuel-badge it">pieno lungo la strada 👍</span>';
            else if (diff < -0.01) badge = '<span class="fuel-badge fr">pieno ad Ancona</span>';
            else                   badge = '<span class="fuel-badge eq">equivalenti</span>';
        }
        html += `
            <div class="fuel-row-label">${row.label}${badge}</div>
            <div class="fuel-row-val ${diff !== null && diff > 0 ? 'best' : ''}">${itVal}</div>
            <div class="fuel-row-val ${diff !== null && diff < 0 ? 'best' : ''}">${frVal}</div>`;
    });

    html += `</div>
        <div class="fuel-note">Tragitto: media self-service (Castronno→Milano→Piacenza→Parma→Bologna→Forlì→Rimini→Pesaro) · Ancona: media zona Falconara–Ancona–Camerano · ${now}</div>
        <button class="fuel-refresh" onclick="fetchFuelPrices()">🔄 Aggiorna</button>
        <a href="https://maps.google.com/?q=stazione+di+servizio+vicino+a+me" target="_blank" class="fuel-maps-btn">🗺 Trova distributore vicino</a>`;

    el.innerHTML = html;
}

// ===== UTILITY =====
function avg(arr) {
    const v = (arr || []).filter(x => x > 0.5 && x < 5);
    return v.length ? v.reduce((a, b) => a + b, 0) / v.length : null;
}
