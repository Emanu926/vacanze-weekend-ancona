// ===== DATI ZONA ANCONA =====
// Solo dati trovati su fonti pubbliche (Gambero Rosso, italia.it, Touring Club, Comune di Ancona…).
// Dove un dato non è stato verificato (orari, cani, indirizzo) è dichiarato: meglio chiamare prima.

const GIORNI_NOMI = ['Domenica','Lunedì','Martedì','Mercoledì','Giovedì','Venerdì','Sabato'];
const GIORNI_BREVI = ['Dom','Lun','Mar','Mer','Gio','Ven','Sab'];

// Cosa vedere (passeggiata, a piedi dal centro e dal porto)
const DAVEDERE = [
    { nome: 'Passetto e Parco del Cardeto', luogo: 'Ancona', addr: 'Passetto Ancona', note: 'Il lungomare alto sul mare con la scalinata che scende alle grotte. Il Monumento ai Caduti ha un colonnato con vista molto ampia e un ascensore con terrazza.' },
    { nome: 'Cattedrale di San Ciriaco', luogo: 'Colle Guasco', addr: 'Cattedrale di San Ciriaco Ancona', note: 'In cima al colle, salita con tornanti ripidi. Dal porto al Duomo, passando dal Cardeto, è un giro a piedi di circa 3 ore con le soste. Cani in chiesa: da chiedere.' },
    { nome: 'Mole Vanvitelliana (Lazzaretto)', luogo: 'Porto', addr: 'Mole Vanvitelliana Ancona', note: 'Il Lazzaretto pentagonale sul mare. Dentro c\'è il Museo Omero.' },
    { nome: 'Arco Clementino', luogo: 'Porto', addr: 'Arco Clementino Ancona', note: 'Arco monumentale sul porto, da vedere insieme alla Mole.' },
    { nome: 'Portonovo e Parco del Conero', luogo: 'Riviera del Conero', addr: 'Portonovo Ancona', note: 'Baia con i ristoranti dei moscioli. Meglio in auto. Sentieri: regole per i cani da verificare.' },
    { nome: 'Numana e Sirolo (Riviera del Conero)', luogo: 'Parco del Conero', addr: 'Sirolo Numana', note: 'A sud di Ancona, in auto. Qui ci sono i ristoranti della Guida MICHELIN (vedi Ristoranti): Casa Rapisarda e In Riva a Numana, Lofficina a Sirolo.' },
    { nome: 'Mercato delle Erbe', luogo: 'Piazza delle Erbe', addr: 'Mercato delle Erbe Ancona', note: 'In ristrutturazione (fondi PNRR): non ho trovato orari attuali, da verificare sul posto.' },
];

const APERITIVI = [
    { nome: 'Caffè Giuliani',   luogo: 'Corso Garibaldi 3', addr: 'Caffè Giuliani Corso Garibaldi 3 Ancona', tel: '', note: 'Tavolini fuori su Piazza della Repubblica, con vista su mare e città' },
    { nome: 'Bar Torino',       luogo: 'Corso Garibaldi 49', addr: 'Bar Torino Corso Garibaldi 49 Ancona',   tel: '', note: 'Aperitivo all\'italiana, cocktail e cibo fatti in casa' },
    { nome: 'Liberty Cocktails Lounge', luogo: 'traversa di Corso Garibaldi', addr: 'Liberty Cocktails Lounge Ancona', tel: '', note: 'Cocktail, ostriche e champagne in stile Art Nouveau, con jazz di sottofondo' },
    { nome: 'Terrazza del Passetto (ascensore)', luogo: 'Monumento ai Caduti', addr: 'Monumento ai Caduti Passetto Ancona', tel: '', note: 'Consigliata dalla guida Lonely Planet per l\'aperitivo con vista (verificare se il locale è ancora aperto)' },
];

const RISTORANTI = [
    { nome: 'Trattoria alle Tredici Cannelle', luogo: 'Corso Mazzini 108', km: null, cani: false, tel: '071206012', addr: 'Trattoria alle Tredici Cannelle Corso Mazzini 108 Ancona', note: 'Stoccafisso all\'anconetana, scelto da Gambero Rosso. Chiuso la domenica.' },
    { nome: 'Trattoria da Nordio',   luogo: 'Via San Martino 25/A', km: null, cani: false, tel: '0712072391', addr: 'Trattoria da Nordio Via San Martino 25 Ancona', note: 'Stoccafisso "da manuale" (Gambero Rosso). Chiuso domenica; le fonti discordano sulla chiusura di martedì/giovedì sera: chiamare.' },
    { nome: 'Antica trattoria La Moretta', luogo: 'Piazza del Plebiscito 52', km: null, cani: false, tel: '071202317', addr: 'La Moretta Piazza del Plebiscito 52 Ancona', note: 'Cucina anconetana dal 1897, nel centro storico (la "Piazza del Papa")' },
    { nome: 'La Vecchia Pesca',      luogo: 'palafitta sul mare', km: null, cani: true,  tel: '', addr: 'La Vecchia Pesca Ancona', note: 'Ristorante su palafitta. Cani ammessi secondo Sluurpy: confermare per telefono.' },
    { nome: 'Vino e Cibo',           luogo: 'Ancona', km: null, cani: false, tel: '', addr: 'Vino e Cibo Ancona', note: 'Trattoria considerata da molti tra le migliori di Ancona (Gambero Rosso)' },
    { nome: 'Osteria La Bottega di Pinocchio', luogo: 'Ancona', km: null, cani: false, tel: '', addr: 'La Bottega di Pinocchio Ancona', note: 'Citata per i moscioli' },
];

// Guida MICHELIN (guide.michelin.com): schede lette il 04/12/2026. Orari = quelli scritti dalla Guida, da confermare per telefono.
// giorni = riassunto per il weekend 5-8 dicembre (Sab 5, Dom 6, Lun 7, Mar 8)
const MICHELIN = [
    { nome: 'Casa Rapisarda', stella: true, luogo: 'Numana', km: null, cani: false, tel: '0719696138', addr: 'Casa Rapisarda Via IV Novembre 35 Numana',
      note: '⭐ 1 Stella MICHELIN. Pesce e orto, cucina italiana contemporanea · €€€. Via IV Novembre 35. Il parcheggio non è vicino.',
      orari: 'Chiuso il mercoledì · 12:30–14:30 e 19:30–22:00', giorni: 'Sab ✓ · Dom ✓ · Lun ✓ · Mar ✓' },
    { nome: 'In Riva a Numana', luogo: 'Numana', km: null, cani: false, tel: '0719720971', addr: 'In Riva Via Flaminia 109 Numana',
      note: 'Cucina mediterranea contemporanea · €€€ · Via Flaminia 109 (Hotel Vista). Parcheggio.',
      orari: 'Chiuso il lunedì · mar/mer/ven/sab 19:45–22:15 · gio 19:45–21:15 · dom 12:00–14:30 e 19:45–22:15', giorni: 'Sab cena ✓ · Dom ✓ · Lun ✗ · Mar cena ✓' },
    { nome: 'Lofficina', luogo: 'Sirolo', km: null, cani: false, tel: '0719331628', addr: 'Lofficina Via Piave 11 Sirolo',
      note: 'Cucina creativa ispirata al mare · €€ · Via Piave 11. Terrazza con vista panoramica. Due menu degustazione (Iconico e Idee) e alla carta.',
      orari: 'Chiuso lunedì e martedì · mer/gio/ven 19:30–22:30 · sab/dom 12:30–14:30 e 19:30–22:30', giorni: 'Sab ✓ · Dom ✓ · Lun ✗ · Mar ✗' },
    { nome: 'Clandestino Susci Bar', luogo: 'Portonovo', km: null, cani: false, tel: '071801422', addr: 'Clandestino Susci Bar Baia di Portonovo',
      note: 'Di Moreno Cedroni, sulla baia · cucina creativa di pesce · €€€. La sera solo menu degustazione; a pranzo anche alla carta.',
      orari: 'Chiuso il martedì · lun/mer solo pranzo 12:15–14:00 · gio–dom 12:15–14:00 e 19:00–21:00', giorni: 'Sab ✓ · Dom ✓ · Lun pranzo · Mar ✗' },
    { nome: 'Sot\'Ajarchi', luogo: 'Ancona · Via Marconi 93', km: null, cani: true, tel: '071202441', addr: 'Sot\'Ajarchi Via Marconi 93 Ancona',
      note: 'Pesce e cucina marchigiana · €€ · moscioli, calamari alla griglia, zuppa di pesce su prenotazione (minimo 2 persone). Per la Guida: animali ammessi ovunque 🐾',
      orari: 'Chiuso la domenica · lun/mer/ven/sab 12:00–14:30 e 20:00–22:30 · mar e gio solo pranzo', giorni: 'Sab ✓ · Dom ✗ · Lun ✓ · Mar pranzo' },
    { nome: 'Ginevra', luogo: 'Ancona · Rupi di via XXIX Settembre 12', km: null, cani: false, tel: '0719715100', addr: 'Ginevra Rupi di via XXIX Settembre 12 Ancona',
      note: 'Mediterraneo contemporaneo · €€€ · al quarto piano dell\'hotel Seeport, roof garden con vista mare e parcheggio. Solo cena.',
      orari: 'Chiuso la domenica · lun–sab 19:30–22:30', giorni: 'Sab cena ✓ · Dom ✗ · Lun cena ✓ · Mar cena ✓' },
];

const SUPERMERCATI = [
    { nome: 'Supermercato vicino a te',  luogo: 'Ancona', note: 'Non ho verificato indirizzi: apre la ricerca su Maps', addr: 'supermercato vicino a me' },
];

const NEGOZI = [
    { cat: '🔎 Da cercare sul posto', nome: 'Pescheria',            luogo: 'Ancona', addr: 'pescheria vicino a me',            tel: '', note: 'Apre la ricerca su Maps (non ho trovato indirizzi verificati)' },
    { cat: '🔎 Da cercare sul posto', nome: 'Panificio / forno',    luogo: 'Ancona', addr: 'panificio vicino a me',            tel: '', note: 'Apre la ricerca su Maps' },
    { cat: '🔎 Da cercare sul posto', nome: 'Pasticceria',          luogo: 'Ancona', addr: 'pasticceria vicino a me',          tel: '', note: 'Apre la ricerca su Maps' },
    { cat: '🔎 Da cercare sul posto', nome: 'Macelleria',           luogo: 'Ancona', addr: 'macelleria vicino a me',           tel: '', note: 'Apre la ricerca su Maps' },
    { cat: '🔎 Da cercare sul posto', nome: 'Frutta e verdura',     luogo: 'Ancona', addr: 'frutta e verdura vicino a me',     tel: '', note: 'Apre la ricerca su Maps' },
    { cat: '🔎 Da cercare sul posto', nome: 'Negozio per animali',  luogo: 'Ancona', addr: 'negozio animali vicino a me',      tel: '', note: 'Per ciò che manca a Bibi' },
];

const MALTEMPO = [
    { cosa: 'Museo Archeologico Nazionale delle Marche', dove: 'Palazzo Ferretti, via Ferretti 6', note: 'Tel. 071 202602. Gli orari cambiano nel tempo: verificare prima di andare (spesso aperto nel pomeriggio).' },
    { cosa: 'Pinacoteca Civica "Podesti"',               dove: 'Ancona', note: 'Riaperta al pubblico. Ospita la Pala Gozzi di Tiziano. Orari non verificati.' },
    { cosa: 'Museo Omero (museo tattile)',               dove: 'Mole Vanvitelliana', note: 'Statale, a ingresso gratuito. Orari non verificati.' },
    { cosa: 'Museo Diocesano',                           dove: 'Ancona', note: 'Ingresso gratuito (rete museale MIRA). Orari non verificati.' },
    { cosa: 'Passeggiata sotto i portici e pranzo lungo', dove: 'Corso Garibaldi · Corso Mazzini', note: 'Se piove poco: aperitivo e trattoria invece del mare.' },
];

const REGOLE_CANE = [
    '🐾 Guinzaglio sempre nei luoghi pubblici; museruola a portata di mano',
    '💩 Raccogliere sempre le deiezioni',
    '🏖 Spiagge libere: non ho trovato la regola per Passetto, Portonovo e Mezzavalle. A ottobre la stagione balneare è finita, ma controllare i cartelli sul posto',
    '🍽 I ristoranti non sono obbligati ad accettare cani: chiedere sempre prima',
    '🏛 Chiese e musei: di norma no, da chiedere all\'ingresso',
    '🚑 Veterinario: vedi i contatti in Info. Non ho trovato un servizio h24 in città confermato',
];

// ===== HELPER LINKS =====
function mapsLink(query) {
    const url = 'https://maps.google.com/?q=' + encodeURIComponent(query);
    return `<a href="${url}" target="_blank" class="link-maps">🗺 Maps</a>`;
}
function telLink(num) {
    if (!num) return '';
    const clean = '+39' + num.replace(/[\s.]/g, '');
    return `<a href="tel:${clean}" class="link-tel">📞 ${num}</a>`;
}

// ===== INIT =====
function initZona() {
    renderZona();
    renderMaltempo();
    initZonaTabs();
    updateVedereWidget();
    updateRistorantiWidget();
    updateAperitiviWidget();
    updateMaltempoWidget();
}

// ===== WIDGET RISTORANTI =====
function updateRistorantiWidget() {
    const val = document.getElementById('dash-rist-val');
    const sub = document.getElementById('dash-rist-sub');
    if (!val) return;
    val.textContent = RISTORANTI.length + MICHELIN.length;
    if (sub) sub.textContent = MICHELIN.length + ' dalla Guida MICHELIN';
}

// ===== WIDGET APERITIVI =====
function updateAperitiviWidget() {
    const val = document.getElementById('dash-aper-val');
    if (!val) return;
    val.textContent = APERITIVI.length;
}

// ===== WIDGET MALTEMPO =====
function updateMaltempoWidget() {
    const val = document.getElementById('dash-maltempo-val');
    if (!val) return;
    val.textContent = MALTEMPO.length;
}

// ===== RENDER SEZIONE MALTEMPO =====
function renderMaltempo() {
    const el = document.getElementById('maltempo-list');
    if (!el) return;
    el.innerHTML = `<div class="zona-list">` +
        MALTEMPO.map(m => `<div class="zona-item">
            <div class="zi-nome">${m.cosa}</div>
            <div class="zi-luogo">📍 ${m.dove}</div>
            <div class="zi-note">${m.note}</div>
        </div>`).join('') +
    `</div>`;
}

// ===== NAVIGA A ZONA E ATTIVA IL TAB =====
function goToZona(tab) {
    goTo('zona');
    setZonaTab(tab);
}

function setZonaTab(tab) {
    document.querySelectorAll('.zona-tab').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
    document.querySelectorAll('.zona-panel').forEach(p => p.classList.toggle('active', p.id === 'zona-' + tab));
}

function initZonaTabs() {
    document.querySelectorAll('.zona-tab').forEach(btn => {
        btn.addEventListener('click', () => setZonaTab(btn.dataset.tab));
    });
}

// ===== WIDGET DASHBOARD — da vedere =====
function updateVedereWidget() {
    const el = document.getElementById('vedere-val');
    if (el) el.textContent = DAVEDERE.length;
}

// ===== RENDER SEZIONE ZONA =====
function renderZona() {
    // --- PANEL DA VEDERE ---
    const elM = document.getElementById('zona-vedere');
    if (elM) {
        let html = `<div class="zona-list">`;
        DAVEDERE.forEach(d => {
            html += `<div class="zona-item">
                <div class="zi-nome">${d.nome}</div>
                <div class="zi-luogo">📍 ${d.luogo} ${mapsLink(d.addr)}</div>
                <div class="zi-note">${d.note}</div>
            </div>`;
        });
        html += `</div>`;
        html += `<div class="section-title" style="margin-top:20px">🛍 Supermercati</div><div class="zona-list">`;
        SUPERMERCATI.forEach(sm => {
            html += `<div class="zona-item">
                <div class="zi-nome">${sm.nome} ${mapsLink(sm.addr)}</div>
                <div class="zi-note">${sm.luogo} · ${sm.note}</div>
            </div>`;
        });
        html += `</div>`;
        elM.innerHTML = html;
    }

    // --- PANEL APERITIVI ---
    const elA = document.getElementById('zona-aperitivi');
    if (elA) {
        let html = `<div class="zona-list">`;
        APERITIVI.forEach(a => {
            html += `<div class="zona-item">
                <div class="zi-nome">${a.nome}</div>
                <div class="zi-luogo">📍 ${a.luogo} ${mapsLink(a.addr)}</div>
                <div class="zi-note">${a.note}</div>
                ${a.tel ? `<div class="zi-links">${telLink(a.tel)}</div>` : ''}
            </div>`;
        });
        html += `</div>`;
        elA.innerHTML = html;
    }

    // --- PANEL NEGOZI ---
    const elN = document.getElementById('zona-negozi');
    if (elN) {
        const categorie = [...new Set(NEGOZI.map(n => n.cat))];
        let html = '';
        categorie.forEach(cat => {
            html += `<div class="section-title" style="margin-top:${html ? 20 : 0}px">${cat}</div><div class="zona-list">`;
            NEGOZI.filter(n => n.cat === cat).forEach(n => {
                html += `<div class="zona-item">
                    <div class="zi-nome">${n.nome}</div>
                    <div class="zi-luogo">📍 ${n.luogo} ${mapsLink(n.addr)}</div>
                    <div class="zi-note">${n.note}</div>
                    <div class="zi-links">${telLink(n.tel)}</div>
                </div>`;
            });
            html += `</div>`;
        });
        elN.innerHTML = html;
    }

    // --- PANEL RISTORANTI ---
    const elR = document.getElementById('zona-ristoranti');
    if (elR) {
        const renderList = (items) => items.map(r => {
            const kmTesto = r.km == null ? '' : (r.km === 0 ? 'qui' : r.km + ' km');
            const caniBadge = r.cani ? ' · <span class="badge-cani">🐾 cani ok</span>' : '';
            return `<div class="zona-item">
                <div class="zi-nome">${r.stella ? '⭐ ' : ''}${r.nome}</div>
                <div class="zi-luogo">📍 ${r.luogo}${kmTesto ? ' · ' + kmTesto : ''}${caniBadge} ${mapsLink(r.addr)}</div>
                <div class="zi-note">${r.note}</div>
                ${r.giorni ? `<div class="zi-note"><strong>${r.giorni}</strong></div>` : ''}
                ${r.orari ? `<div class="zi-note">🕐 ${r.orari}</div>` : ''}
                ${r.tel ? `<div class="zi-links">${telLink(r.tel)}</div>` : ''}
            </div>`;
        }).join('');

        const ristoranti = RISTORANTI.filter(r => !r.pizza);
        const pizzerie   = RISTORANTI.filter(r => r.pizza);

        let html = `<div class="section-title">⭐ Guida MICHELIN · Numana, Sirolo, Ancona</div>`;
        html += `<div class="zi-note" style="margin-bottom:8px">Weekend 5–8 dicembre: Sab 5 · Dom 6 · Lun 7 · Mar 8. Orari dalla Guida (<a href="https://guide.michelin.com/it/it/marche/numana/restaurants" target="_blank" class="link-maps">guide.michelin.com</a>): confermare per telefono, a dicembre possono cambiare.</div>`;
        html += `<div class="zona-list">${renderList(MICHELIN)}</div>`;
        html += `<div class="section-title" style="margin-top:20px">🍝 Cucina anconetana</div>`;
        html += `<div class="zona-list">${renderList(ristoranti)}</div>`;
        if (pizzerie.length) {
            html += `<div class="section-title" style="margin-top:20px">🍕 Pizzerie</div>`;
            html += `<div class="zona-list">${renderList(pizzerie)}</div>`;
        }
        html += `<div class="zi-note" style="margin-top:14px">ℹ️ Il badge 🐾 compare solo dove ho trovato una fonte; per gli altri chiedere prima.</div>`;
        elR.innerHTML = html;
    }
}

// ===== RENDER SEZIONE INFO — parte statica =====
function renderInfo() {
    const el = document.getElementById('info-static');
    if (!el) return;

    // Regole cane
    let html = `<div class="section-title" style="margin-top:20px">🐾 Regole per Bibi</div>
    <div class="zona-list">`;
    REGOLE_CANE.forEach(r => {
        html += `<div class="zi-regola">${r}</div>`;
    });
    html += `</div>`;

    el.innerHTML = html;
}
