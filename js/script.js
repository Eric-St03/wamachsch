/* Wa machsch? Abschnitte: 1 Daten, 2 Seite, 3 Diagramme */

/* ========== 1 Daten ========== */

/* Datenabruf: live aus der API, bei einem Ausfall aus dem gespeicherten Stand (SNAPSHOT). */
const API = 'https://im3.esabusev.myhostpoint.ch/etl/unload.php?';

async function lade(query, key) {
    try {
        const antwort = await fetch(API + query, { signal: AbortSignal.timeout(8000) });
        if (!antwort.ok) throw new Error(antwort.status);
        const daten = await antwort.json();
        if (!daten.length) throw new Error('leere Antwort');
        return daten;
    } catch (fehler) {
        console.error(key, fehler);
        return SNAPSHOT[key];
    }
}

/* Gespeicherter Stand aus etl/data für API-Ausfälle, wird nicht automatisch aktualisiert */
const SNAPSHOT = {
    learners: [
        { year: '2010', training_type: 'vocational', swiss: 190658, foreigners: 36088 },
        { year: '2011', training_type: 'vocational', swiss: 189382, foreigners: 38667 },
        { year: '2012', training_type: 'vocational', swiss: 184370, foreigners: 37774 },
        { year: '2013', training_type: 'vocational', swiss: 188910, foreigners: 40738 },
        { year: '2014', training_type: 'vocational', swiss: 187021, foreigners: 42094 },
        { year: '2015', training_type: 'vocational', swiss: 185832, foreigners: 43528 },
        { year: '2016', training_type: 'vocational', swiss: 182172, foreigners: 44551 },
        { year: '2017', training_type: 'vocational', swiss: 179251, foreigners: 45451 },
        { year: '2018', training_type: 'vocational', swiss: 176422, foreigners: 46583 },
        { year: '2019', training_type: 'vocational', swiss: 172018, foreigners: 47867 },
        { year: '2020', training_type: 'vocational', swiss: 168682, foreigners: 49055 },
        { year: '2021', training_type: 'vocational', swiss: 165376, foreigners: 50196 },
        { year: '2022', training_type: 'vocational', swiss: 164115, foreigners: 51469 },
        { year: '2023', training_type: 'vocational', swiss: 161703, foreigners: 51285 },
        { year: '2024', training_type: 'vocational', swiss: 162377, foreigners: 52214 },
        { year: '2025', training_type: 'vocational', swiss: 163243, foreigners: 53805 },
        { year: '2010', training_type: 'generalEducation', swiss: 74461, foreigners: 11721 },
        { year: '2011', training_type: 'generalEducation', swiss: 75594, foreigners: 16317 },
        { year: '2012', training_type: 'generalEducation', swiss: 74852, foreigners: 15684 },
        { year: '2013', training_type: 'generalEducation', swiss: 76582, foreigners: 17121 },
        { year: '2014', training_type: 'generalEducation', swiss: 76869, foreigners: 18295 },
        { year: '2015', training_type: 'generalEducation', swiss: 77484, foreigners: 19029 },
        { year: '2016', training_type: 'generalEducation', swiss: 77112, foreigners: 19649 },
        { year: '2017', training_type: 'generalEducation', swiss: 78376, foreigners: 19779 },
        { year: '2018', training_type: 'generalEducation', swiss: 78908, foreigners: 20454 },
        { year: '2019', training_type: 'generalEducation', swiss: 78910, foreigners: 20910 },
        { year: '2020', training_type: 'generalEducation', swiss: 79660, foreigners: 21354 },
        { year: '2021', training_type: 'generalEducation', swiss: 81732, foreigners: 22647 },
        { year: '2022', training_type: 'generalEducation', swiss: 82733, foreigners: 23458 },
        { year: '2023', training_type: 'generalEducation', swiss: 83288, foreigners: 24660 },
        { year: '2024', training_type: 'generalEducation', swiss: 84204, foreigners: 25576 },
        { year: '2025', training_type: 'generalEducation', swiss: 84966, foreigners: 26838 },
    ],
    canton: [
        { year: '2010', training_type: 'vocational', geneva: 8626, bern: 33695, grisons: 5853 },
        { year: '2011', training_type: 'vocational', geneva: 8924, bern: 32162, grisons: 6039 },
        { year: '2012', training_type: 'vocational', geneva: 9310, bern: 33080, grisons: 5796 },
        { year: '2013', training_type: 'vocational', geneva: 9279, bern: 32328, grisons: 5669 },
        { year: '2014', training_type: 'vocational', geneva: 8931, bern: 32573, grisons: 5544 },
        { year: '2015', training_type: 'vocational', geneva: 8876, bern: 32643, grisons: 5389 },
        { year: '2016', training_type: 'vocational', geneva: 9054, bern: 32040, grisons: 5386 },
        { year: '2017', training_type: 'vocational', geneva: 9175, bern: 31646, grisons: 5364 },
        { year: '2018', training_type: 'vocational', geneva: 9215, bern: 31289, grisons: 5329 },
        { year: '2019', training_type: 'vocational', geneva: 9072, bern: 30790, grisons: 5205 },
        { year: '2020', training_type: 'vocational', geneva: 9026, bern: 30187, grisons: 5173 },
        { year: '2021', training_type: 'vocational', geneva: 8959, bern: 29879, grisons: 5057 },
        { year: '2022', training_type: 'vocational', geneva: 9050, bern: 29521, grisons: 5008 },
        { year: '2023', training_type: 'vocational', geneva: 8910, bern: 28931, grisons: 4851 },
        { year: '2024', training_type: 'vocational', geneva: 9007, bern: 28889, grisons: 4885 },
        { year: '2025', training_type: 'vocational', geneva: 9204, bern: 29127, grisons: 4908 },
        { year: '2010', training_type: 'generalEducation', geneva: 13324, bern: 7500, grisons: 1839 },
        { year: '2011', training_type: 'generalEducation', geneva: 13864, bern: 7343, grisons: 1878 },
        { year: '2012', training_type: 'generalEducation', geneva: 14330, bern: 7268, grisons: 1767 },
        { year: '2013', training_type: 'generalEducation', geneva: 14584, bern: 7580, grisons: 1712 },
        { year: '2014', training_type: 'generalEducation', geneva: 14785, bern: 7648, grisons: 1598 },
        { year: '2015', training_type: 'generalEducation', geneva: 15213, bern: 7643, grisons: 1611 },
        { year: '2016', training_type: 'generalEducation', geneva: 15102, bern: 7499, grisons: 1631 },
        { year: '2017', training_type: 'generalEducation', geneva: 15267, bern: 7562, grisons: 1615 },
        { year: '2018', training_type: 'generalEducation', geneva: 15291, bern: 7455, grisons: 1636 },
        { year: '2019', training_type: 'generalEducation', geneva: 15505, bern: 7579, grisons: 1605 },
        { year: '2020', training_type: 'generalEducation', geneva: 15765, bern: 7548, grisons: 1577 },
        { year: '2021', training_type: 'generalEducation', geneva: 16171, bern: 7870, grisons: 1617 },
        { year: '2022', training_type: 'generalEducation', geneva: 16150, bern: 8061, grisons: 1588 },
        { year: '2023', training_type: 'generalEducation', geneva: 16317, bern: 8326, grisons: 1589 },
        { year: '2024', training_type: 'generalEducation', geneva: 16357, bern: 8679, grisons: 1589 },
        { year: '2025', training_type: 'generalEducation', geneva: 16717, bern: 8910, grisons: 1569 },
    ],
    industry: [
        { year: '2010', office_work: 12432, materials: 1882, social_work: 2561, construction: 7477 },
        { year: '2011', office_work: 13293, materials: 1920, social_work: 2723, construction: 7759 },
        { year: '2012', office_work: 13146, materials: 2014, social_work: 3327, construction: 7344 },
        { year: '2013', office_work: 14808, materials: 1923, social_work: 3668, construction: 7360 },
        { year: '2014', office_work: 15065, materials: 1884, social_work: 3939, construction: 6960 },
        { year: '2015', office_work: 14848, materials: 1826, social_work: 4098, construction: 6860 },
        { year: '2016', office_work: 14780, materials: 1873, social_work: 4448, construction: 6728 },
        { year: '2017', office_work: 14276, materials: 1783, social_work: 4700, construction: 6465 },
        { year: '2018', office_work: 13527, materials: 1748, social_work: 4881, construction: 6542 },
        { year: '2019', office_work: 13290, materials: 1781, social_work: 4951, construction: 6511 },
        { year: '2020', office_work: 13244, materials: 1774, social_work: 5102, construction: 6424 },
        { year: '2021', office_work: 12651, materials: 1756, social_work: 5353, construction: 6285 },
        { year: '2022', office_work: 12648, materials: 1650, social_work: 5330, construction: 6030 },
        { year: '2023', office_work: 13082, materials: 1708, social_work: 5688, construction: 5821 },
        { year: '2024', office_work: 13056, materials: 1636, social_work: 6057, construction: 6246 },
        { year: '2025', office_work: 12876, materials: 1668, social_work: 6045, construction: 6478 },
    ],
    pop: [
        { year: '2010', total: 7870134, swiss: 5772668, foreigners: 2097466 },
        { year: '2011', total: 7954662, swiss: 5796238, foreigners: 2158424 },
        { year: '2012', total: 8039060, swiss: 5820615, foreigners: 2218445 },
        { year: '2013', total: 8139631, swiss: 5850071, foreigners: 2289560 },
        { year: '2014', total: 8237666, swiss: 5882829, foreigners: 2354837 },
        { year: '2015', total: 8327126, swiss: 5910732, foreigners: 2416394 },
        { year: '2016', total: 8419550, swiss: 5939518, foreigners: 2480032 },
        { year: '2017', total: 8484130, swiss: 5965062, foreigners: 2519068 },
        { year: '2018', total: 8544527, swiss: 5991111, foreigners: 2553416 },
        { year: '2019', total: 8606033, swiss: 6015994, foreigners: 2590039 },
        { year: '2020', total: 8670300, swiss: 6039868, foreigners: 2630432 },
        { year: '2021', total: 8738791, swiss: 6066351, foreigners: 2672440 },
        { year: '2022', total: 8815385, swiss: 6081451, foreigners: 2733934 },
        { year: '2023', total: 8962258, swiss: 6096384, foreigners: 2865874 },
        { year: '2024', total: 9051029, swiss: 6111865, foreigners: 2939164 },
        { year: '2025', total: 9127125, swiss: 6127765, foreigners: 2999360 },
    ],
    popz: [
        { year: '2025', swiss_reference_scenario: 6606902, foreigners_reference_scenario: 2503349 },
        { year: '2026', swiss_reference_scenario: 6637237, foreigners_reference_scenario: 2545900 },
        { year: '2027', swiss_reference_scenario: 6666678, foreigners_reference_scenario: 2588378 },
        { year: '2028', swiss_reference_scenario: 6694979, foreigners_reference_scenario: 2630792 },
        { year: '2029', swiss_reference_scenario: 6721935, foreigners_reference_scenario: 2673120 },
        { year: '2030', swiss_reference_scenario: 6747508, foreigners_reference_scenario: 2715377 },
        { year: '2031', swiss_reference_scenario: 6771610, foreigners_reference_scenario: 2757576 },
        { year: '2032', swiss_reference_scenario: 6794142, foreigners_reference_scenario: 2797220 },
        { year: '2033', swiss_reference_scenario: 6815181, foreigners_reference_scenario: 2834260 },
    ],
    lehr: [
        { year: '2023', reference_scenario: 74595, high_scenario: 75420, low_scenario: 73781 },
        { year: '2024', reference_scenario: 76760, high_scenario: 77932, low_scenario: 75598 },
        { year: '2025', reference_scenario: 78672, high_scenario: 80285, low_scenario: 77065 },
        { year: '2026', reference_scenario: 79994, high_scenario: 82193, low_scenario: 77801 },
        { year: '2027', reference_scenario: 80664, high_scenario: 83011, low_scenario: 78315 },
        { year: '2028', reference_scenario: 81139, high_scenario: 83527, low_scenario: 78761 },
        { year: '2029', reference_scenario: 82009, high_scenario: 84789, low_scenario: 79240 },
        { year: '2030', reference_scenario: 82892, high_scenario: 85883, low_scenario: 79906 },
        { year: '2031', reference_scenario: 83581, high_scenario: 86707, low_scenario: 80448 },
        { year: '2032', reference_scenario: 84189, high_scenario: 87468, low_scenario: 80914 },
        { year: '2033', reference_scenario: 84700, high_scenario: 88118, low_scenario: 81281 },
    ],
};

/* ========== 2 Seite ========== */

const $ = (selektor) => document.querySelector(selektor);
const $$ = (selektor) => document.querySelectorAll(selektor);

document.documentElement.classList.add('js');

/* Einstieg: 100 Punkte, zuerst Lehre (violett), dann Allgemeinbildung (blau) */
$('#schwarm').innerHTML = Array.from(
    { length: 100 },
    (_, i) => `<i style="transition-delay:${i * 9}ms,0s,0s"></i>`,
).join('');

let lernende = SNAPSHOT.learners;
let wahl;

function zeigeAntwort() {
    if (!wahl) return;

    const jahr = Math.max(...lernende.map((r) => +r.year));
    const anzahl = (typ) => +lernende.find((r) => +r.year === jahr && r.training_type === typ).swiss;
    const allgemein = anzahl('generalEducation');
    const schule = Math.round((100 * allgemein) / (allgemein + anzahl('vocational')));
    const lehre = 100 - schule;
    const schuljahr = `${jahr - 1}/${String(jahr).slice(2)}`;

    $$('#schwarm i').forEach((punkt, i) => {
        const istLehre = i < lehre;
        punkt.className = istLehre ? 'l' : 's';
        punkt.classList.toggle('blass', wahl !== 'offen' && istLehre !== (wahl === 'lehre'));
    });

    const texte = {
        lehre: [
            `${lehre} von 100`,
            `Schweizer Lernenden machten im Schuljahr ${schuljahr} eine Lehre (violette Punkte).`,
        ],
        schule: [
            `${schule} von 100`,
            `Schweizer Lernenden waren im Schuljahr ${schuljahr} in der Allgemeinbildung, z. B. am Gymi (blaue Quadrate).`,
        ],
        offen: [
            `${lehre} : ${schule}`,
            `Lehre (violett) zu Allgemeinbildung (blau) bei Schweizer Lernenden im Schuljahr ${schuljahr}.`,
        ],
    };
    $('#zeit').textContent = `Gegenwart: Schuljahr ${schuljahr}`;
    [$('#zahl').textContent, $('#satz').textContent] = texte[wahl];
}

$$('.wahl button').forEach((knopf) => {
    knopf.setAttribute('aria-pressed', false);
    knopf.onclick = () => {
        $$('.wahl button').forEach((k) => k.setAttribute('aria-pressed', k === knopf));
        wahl = knopf.value;
        zeigeAntwort();
    };
});

lade('learners=true', 'learners').then((daten) => {
    lernende = daten;
    zeigeAntwort();
});

/* Screens und Diagramme bauen sich erst auf, wenn sie sichtbar sind */
const sicht = new IntersectionObserver(
    (eintraege) =>
        eintraege
            .filter((e) => e.isIntersecting)
            .forEach((e) => {
                e.target.classList.add('da');
                sicht.unobserve(e.target);
            }),
    { threshold: 0.25 },
);
$$('.screen').forEach((screen) => sicht.observe(screen));

/* Fortschrittsbalken, aktives Kapitel und Pfeil zum Start */
addEventListener(
    'scroll',
    () => {
        const fortschritt = scrollY / (document.documentElement.scrollHeight - innerHeight);
        $('#fortschritt').style.transform = `scaleX(${fortschritt})`;

        let kapitel = '';
        $$('.titel').forEach((t) => {
            if (t.getBoundingClientRect().top < innerHeight / 2) kapitel = t.id;
        });
        $$('nav a').forEach((a) => a.classList.toggle('on', a.hash === `#${kapitel}`));

        $('#zumstart').classList.toggle('zeigen', scrollY > innerHeight * 0.6);
    },
    { passive: true },
);

/* ========== 3 Diagramme (Farben: css/style.css) ========== */

const S1 = 'var(--serie-1)',
    S2 = 'var(--serie-2)',
    S3 = 'var(--serie-3)',
    S4 = 'var(--serie-4)';
const zahl = (v) => Math.round(v).toLocaleString('de-CH');
const prozent = (v) => v.toLocaleString('de-CH', { maximumFractionDigits: 1 }) + ' %';
const mio = (v) =>
    (v / 1e6).toLocaleString('de-CH', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + ' Mio.';

const reihe = (name, farbe, d, key) => ({ name, farbe, werte: d.map((r) => +r[key]) });
const art = (d, t) => d.filter((r) => r.training_type === t);
const anteil = (d, key) =>
    art(d, 'generalEducation').map((g, i) => (100 * g[key]) / (+g[key] + +art(d, 'vocational')[i][key]));

function geruest(el, titel, jahre) {
    el.innerHTML = `<h4>${titel}</h4><div class="werte"></div><div class="plot"></div>`;
    return { werte: el.querySelector('.werte'), plot: el.querySelector('.plot'), jahre };
}
const legende = (c, i, serien, format) => {
    c.werte.innerHTML =
        `<b class="jahr">${c.jahre[i]}</b>` +
        serien
            .map(
                (s) =>
                    `<span><i class="${s.strich || ''} ${s.muster || ''}" style="color:${s.farbe}"></i>${s.name}<b>${format(s.werte[i])}</b></span>`,
            )
            .join('');
};
// Spalten bzw. Säulen: Maus, Finger oder Tastatur wählen das Jahr
function waehlbar(box, waehle) {
    box.querySelectorAll('button').forEach(
        (b, i) => (b.onpointerenter = b.onclick = b.onfocus = () => waehle(i)),
    );
}

function linien(el, titel, jahre, serien, format, abNull = true) {
    serien.forEach((s, n) => {
        s.strich = 'strich';
        s.muster = n > 1 ? 'gestrichelt' : '';
    });
    const c = geruest(el, titel, jahre);
    const alle = serien.flatMap((s) => s.werte);
    // runde Achsenwerte
    const unten = abNull ? 0 : Math.min(...alle);
    const roh = (Math.max(...alle) - unten) / 4 || 1,
        basis = 10 ** Math.floor(Math.log10(roh));
    const schritt = [1, 2, 2.5, 5, 10].find((f) => f * basis >= roh) * basis;
    const min = Math.floor(unten / schritt) * schritt,
        max = Math.ceil(Math.max(...alle) / schritt) * schritt;
    const marken = Array.from({ length: Math.round((max - min) / schritt) + 1 }, (_, i) => min + i * schritt);
    const x = (i) => 2 + (i / (jahre.length - 1)) * 96,
        y = (v) => 100 - ((v - min) / (max - min)) * 100;
    c.plot.innerHTML = `<div class="skala">${marken.map((v) => `<span style="top:${y(v)}%">${format(v)}</span>`).join('')}</div>
<div class="feld"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${serien
        .map((s) => {
            const d = s.werte.map((v, i) => `${i ? 'L' : 'M'}${x(i)} ${y(v)}`).join('');
            return `<path class="linie ${s.muster || ''}" d="${d}" style="stroke:${s.farbe}"/>`;
        })
        .join(
            '',
        )}</svg><i class="marke"></i>${serien.map((s) => `<i class="punkt" style="background:${s.farbe}"></i>`).join('')}
<div class="wahljahr">${jahre.map((j) => `<button aria-label="Werte ${j}"></button>`).join('')}</div></div>
<div class="achse"><span>${jahre[0]}</span><span>${jahre.at(-1)}</span></div>`;
    const feld = c.plot.querySelector('.feld');
    const waehle = (i) => {
        legende(c, i, serien, format);
        feld.querySelector('.marke').style.left = x(i) + '%';
        feld.querySelectorAll('.punkt').forEach((p, n) => {
            p.style.left = x(i) + '%';
            p.style.top = y(serien[n].werte[i]) + '%';
        });
    };
    waehlbar(feld.querySelector('.wahljahr'), waehle);
    waehle(jahre.length - 1);
}

function saeulen(el, titel, jahre, serien, format) {
    const c = geruest(el, titel, jahre);
    const summe = (i) => serien.reduce((a, s) => a + s.werte[i], 0);
    const max = Math.max(...jahre.map((_, i) => summe(i)));
    c.plot.innerHTML = `<div class="saeulen">${jahre
        .map(
            (j, i) => `<button aria-label="Werte ${j}">
<span class="stapel" style="transition-delay:${i * 90}ms">${[...serien]
                .reverse()
                .map((s) => `<i style="height:${(s.werte[i] / max) * 100}%;background:${s.farbe}"></i>`)
                .join('')}</span><small>${j}</small></button>`,
        )
        .join('')}</div>`;
    const knoepfe = c.plot.querySelectorAll('button');
    const waehle = (i) => {
        legende(c, i, serien, format);
        c.werte.insertAdjacentHTML('beforeend', `<span>Total<b>${format(summe(i))}</b></span>`);
        knoepfe.forEach((k, n) => k.classList.toggle('aktiv', n === i));
    };
    waehlbar(c.plot, waehle);
    waehle(jahre.length - 1);
}

function kantone(el, titel, d) {
    const jahre = art(d, 'vocational').map((r) => r.year);
    const serien = [
        ['Genf', 'geneva'],
        ['Bern', 'bern'],
        ['Graubünden', 'grisons'],
    ].map(([name, k]) => ({ name, werte: anteil(d, k).map((v) => 100 - v) }));
    const c = geruest(el, titel, jahre);
    c.werte.innerHTML = `<span><i style="color:${S1}"></i>Berufsbildung</span><span><i style="color:${S4}"></i>Allgemeinbildung</span>`;
    const wahl = jahre.map((j, i) => [j, i]).filter((_, i) => i % 3 === 0);
    c.plot.innerHTML =
        serien
            .map(
                (s) =>
                    `<div class="kanton"><strong>${s.name}</strong><div class="teil"><i></i><em></em></div></div>`,
            )
            .join('') +
        `<div class="jahre">${wahl.map(([j, i]) => `<button data-i="${i}">${j}</button>`).join('')}</div>`;
    const waehle = (i) => {
        c.plot.querySelectorAll('.teil').forEach((t, n) => {
            const v = Math.round(serien[n].werte[i]);
            t.firstChild.style.width = v + '%';
            t.firstChild.textContent = v + ' %';
            t.lastChild.textContent = 100 - v + ' %';
        });
        c.plot.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', +b.dataset.i === i));
    };
    c.plot.querySelectorAll('button').forEach((b) => (b.onclick = () => waehle(+b.dataset.i)));
    waehle(jahre.length - 1);
}

const el = (id) => document.getElementById(id);
const jahre = (d) => d.map((r) => r.year);
lade('learners=true&canton[]=geneva&canton[]=grisons&canton[]=bern', 'canton').then((d) =>
    kantone(el('chartLearnersByCanton'), 'Anteil Berufsbildung in % im Vergleich zu Allgemeinbildung', d),
);
lade(
    'new_apprenticeships_by_industry=true&industry[]=office_work&industry[]=materials&industry[]=social_work&industry[]=construction',
    'industry',
).then((d) =>
    linien(
        el('chartNewApprenticeshipsByIndustry'),
        'Abgeschlossene Lehrverträge nach Branchen',
        jahre(d),
        [
            reihe('Büro', S1, d, 'office_work'),
            reihe('Bau', S2, d, 'construction'),
            reihe('Sozialarbeit', S3, d, 'social_work'),
            reihe('Werkstoffe', S4, d, 'materials'),
        ],
        zahl,
    ),
);
lade('population_by_birthplace=true', 'pop').then((d) => {
    const w = d.filter((_, i) => i % 3 === 0);
    saeulen(
        el('chartPopulationByBirthplace'),
        'Wohnbevölkerung der Schweiz',
        jahre(w),
        [reihe('Schweizer:innen', S1, w, 'swiss'), reihe('Ausländisch', S2, w, 'foreigners')],
        mio,
    );
});
lade('learners=true', 'learners').then((d) =>
    linien(
        el('chartGeneralEducationVsVocational'),
        'Wahl für Allgemeinbildung in %',
        jahre(art(d, 'generalEducation')),
        [
            { name: 'Schweizer:innen', farbe: S1, werte: anteil(d, 'swiss') },
            { name: 'Zuwanderer:innen', farbe: S2, werte: anteil(d, 'foreigners') },
        ],
        prozent,
        false,
    ),
);
lade('future_population_by_birthplace=true&scenario[]=reference', 'popz').then((d) => {
    const w = d.filter((_, i) => i % 2 === 0);
    saeulen(
        el('chartPopulationPrognosis'),
        'Bevölkerungsprognose (Referenzszenario)',
        jahre(w),
        [
            reihe('Schweizer:innen', S1, w, 'swiss_reference_scenario'),
            reihe('Ausländisch', S2, w, 'foreigners_reference_scenario'),
        ],
        mio,
    );
});
lade('future_new_apprenticeships=true', 'lehr').then((d) =>
    linien(
        el('chartFutureNewApprenticeships'),
        'Prognose Lehrantritte',
        jahre(d),
        [
            reihe('Hoch', S1, d, 'high_scenario'),
            reihe('Referenz', S2, d, 'reference_scenario'),
            reihe('Tief', S3, d, 'low_scenario'),
        ],
        zahl,
        false,
    ),
);
