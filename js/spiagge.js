// Mare e passeggiate · Ancona
// cani: true = ammessi (fonte indicata) · null = NON verificato, da controllare sul posto
// km: distanza non verificata, quindi non mostrata
const SPIAGGE = [
    {
        nome: 'Passetto',
        libera: true, cani: null, bar: null,
        note: 'Il mare di Ancona: si scende dalla scalinata che porta alle grotte. Sopra, il Parco del Passetto e il Parco del Cardeto, con il Monumento ai Caduti e il colonnato con vista aperta. Regola sui cani non trovata.',
        addr: 'Spiaggia del Passetto Ancona',
    },
    {
        nome: 'Portonovo',
        libera: null, cani: null, bar: true,
        note: 'Baia nel Parco del Conero, famosa per i moscioli (le cozze selvatiche). Ristoranti e chioschi sulla riviera. Regola sui cani non trovata.',
        addr: 'Baia di Portonovo Ancona',
    },
    {
        nome: 'Mezzavalle',
        libera: true, cani: null, bar: false,
        note: 'Si raggiunge solo a piedi per due sentieri piuttosto ripidi, oppure dal mare. Poco adatta se si va con il cane in braccio.',
        addr: 'Spiaggia di Mezzavalle Ancona',
    },
    {
        nome: 'Tropical Beach',
        libera: false, cani: true, bar: null,
        note: 'Stabilimento di Ancona dove, secondo Il Resto del Carlino, i cani sono ammessi. A ottobre verificare se è ancora aperto.',
        addr: 'Tropical Beach Ancona',
    },
];

function initSpiagge() {
    renderSpiagge();
    const val = document.getElementById('dash-spiagge-val');
    if (val) val.textContent = SPIAGGE.length;
}

function renderSpiagge() {
    const el = document.getElementById('spiagge-list');
    if (!el) return;

    el.innerHTML = SPIAGGE.map(s => {
        const caniTag  = s.cani === true
            ? '<span class="badge-cani">🐾 cani ok</span>'
            : s.cani === false
                ? '<span class="badge-nocani">🚫 no cani</span>'
                : '<span class="badge-attr">🐾 cani: da verificare</span>';
        const barTag   = s.bar ? '<span class="badge-bar">🍹 bar</span>' : '';
        const tipoTag  = s.libera === true ? '<span class="badge-libera">🆓 libera</span>'
                       : s.libera === false ? '<span class="badge-attr">💰 attrezzata</span>' : '';
        const mapsUrl  = 'https://maps.google.com/?q=' + encodeURIComponent(s.addr);
        return `<div class="spiaggia-card">
            <div class="sp-header">
                <div class="sp-nome">${s.nome}</div>
            </div>
            <div class="sp-badges">${tipoTag}${caniTag}${barTag}</div>
            <div class="sp-note">${s.note}</div>
            <div class="sp-links"><a href="${mapsUrl}" target="_blank" class="link-maps">🗺 Maps</a></div>
        </div>`;
    }).join('');
}
