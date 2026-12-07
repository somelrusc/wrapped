/* =========================================================
   2026 WRAPPED · MOLINS DE REI — MOTOR INTERACTIU I DATA
   ========================================================= */

let userProfile = {
    name: "",
    realAge: 22,
    month: "",
    barri: "",
    vibe: "",
    mobility: "",
    centreFreq: 4,
    festaHabit: "",
    nightHabit: "",
    petPeeve: "",
    milestone: "",
    interests: []
};

let currentShareCardStyle = 1;
let computedStoryData = {};

/* ---------------------------------------------------------
   0. SINTETITZADOR AMBIENTAL SUAU (WEB AUDIO API OPCIONAL)
   --------------------------------------------------------- */
let ambientAudioCtx = null;
let ambientMasterGain = null;
let ambientInterval = null;
let isAmbientPlaying = false;

function toggleAmbientAudio() {
    const btn = document.getElementById('audio-toggle-btn');
    if (isAmbientPlaying) {
        if (ambientMasterGain && ambientAudioCtx) {
            ambientMasterGain.gain.setTargetAtTime(0.0001, ambientAudioCtx.currentTime, 0.4);
        }
        clearInterval(ambientInterval);
        isAmbientPlaying = false;
        if (btn) btn.innerHTML = '<i class="fa-solid fa-volume-xmark"></i> Ambient';
        return;
    }

    try {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (!ambientAudioCtx) {
            ambientAudioCtx = new AudioContext();
            ambientMasterGain = ambientAudioCtx.createGain();
            ambientMasterGain.gain.value = 0.001;
            ambientMasterGain.connect(ambientAudioCtx.destination);
        }
        if (ambientAudioCtx.state === 'suspended') {
            ambientAudioCtx.resume();
        }

        isAmbientPlaying = true;
        if (btn) btn.innerHTML = '<i class="fa-solid fa-wave-square"></i> So activat';
        ambientMasterGain.gain.setTargetAtTime(0.06, ambientAudioCtx.currentTime, 0.8);

        const chords = [
            [174.61, 220.00, 261.63, 329.63], // Fmaj7
            [146.83, 220.00, 261.63, 329.63], // Dm9
            [130.81, 196.00, 246.94, 293.66], // Cmaj9
            [164.81, 196.00, 246.94, 329.63]  // Em7
        ];
        let chordIdx = 0;

        const playPadChord = () => {
            if (!isAmbientPlaying || !ambientAudioCtx) return;
            const now = ambientAudioCtx.currentTime;
            const freqs = chords[chordIdx % chords.length];
            chordIdx++;

            freqs.forEach(freq => {
                const osc = ambientAudioCtx.createOscillator();
                const filter = ambientAudioCtx.createBiquadFilter();
                const noteGain = ambientAudioCtx.createGain();

                osc.type = 'sine';
                osc.frequency.setValueAtTime(freq, now);

                filter.type = 'lowpass';
                filter.frequency.setValueAtTime(650, now);

                noteGain.gain.setValueAtTime(0.0001, now);
                noteGain.gain.linearRampToValueAtTime(0.22, now + 1.4);
                noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 5.2);

                osc.connect(filter);
                filter.connect(noteGain);
                noteGain.connect(ambientMasterGain);

                osc.start(now);
                osc.stop(now + 5.4);
            });
        };

        playPadChord();
        ambientInterval = setInterval(playPadChord, 4600);
    } catch (e) {
        console.warn("Àudio ambiental no disponible al navegador:", e);
    }
}

/* ---------------------------------------------------------
   1. GESTIÓ DEL FORMULARI DE 6 PASSOS
   --------------------------------------------------------- */
document.querySelectorAll('.month-chip').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.month-chip').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        userProfile.month = btn.dataset.month;
    });
});

document.querySelectorAll('#barri-group .select-chip').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('#barri-group .select-chip').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        userProfile.barri = btn.dataset.val;
    });
});

document.querySelectorAll('#vibe-group .select-chip').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('#vibe-group .select-chip').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        userProfile.vibe = btn.dataset.val;
    });
});

document.querySelectorAll('#mobility-group .select-chip').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('#mobility-group .select-chip').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        userProfile.mobility = btn.dataset.val;
    });
});

document.querySelectorAll('#freq-group .select-chip').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('#freq-group .select-chip').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        userProfile.centreFreq = parseInt(btn.dataset.val, 10);
    });
});

document.querySelectorAll('#festa-habit-group .select-chip').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('#festa-habit-group .select-chip').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        userProfile.festaHabit = btn.dataset.val;
    });
});

document.querySelectorAll('#night-habit-group .select-chip').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('#night-habit-group .select-chip').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        userProfile.nightHabit = btn.dataset.val;
    });
});

document.querySelectorAll('#peeve-group .select-chip').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('#peeve-group .select-chip').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        userProfile.petPeeve = btn.dataset.val;
    });
});

document.querySelectorAll('#milestone-group .select-chip').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('#milestone-group .select-chip').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        userProfile.milestone = btn.dataset.val;
    });
});

document.querySelectorAll('#interest-group .interest-tile').forEach(tile => {
    tile.addEventListener('click', () => {
        const val = tile.dataset.val;
        const idx = userProfile.interests.indexOf(val);
        if (idx > -1) {
            userProfile.interests.splice(idx, 1);
            tile.classList.remove('selected');
        } else {
            if (userProfile.interests.length >= 3) {
                const first = userProfile.interests.shift();
                document.querySelector(`#interest-group .interest-tile[data-val="${first}"]`).classList.remove('selected');
            }
            userProfile.interests.push(val);
            tile.classList.add('selected');
        }
        updateInterestRankBadges();
    });
});

function updateInterestRankBadges() {
    document.querySelectorAll('#interest-group .interest-tile').forEach(tile => {
        const existingBadge = tile.querySelector('.tile-rank-badge');
        if (existingBadge) existingBadge.remove();

        const idx = userProfile.interests.indexOf(tile.dataset.val);
        if (idx > -1) {
            const badge = document.createElement('span');
            badge.className = 'tile-rank-badge';
            badge.textContent = `#${idx + 1}`;
            tile.appendChild(badge);
        }
    });
}

function nextFormStep(stepNumber) {
    if (stepNumber === 2) {
        const nameVal = document.getElementById('userName').value.trim();
        if (!nameVal) {
            shakeElement(document.getElementById('userName'));
            return;
        }
        const ageInput = document.getElementById('userRealAge');
        const parsedAge = ageInput ? parseInt(ageInput.value, 10) : 22;
        if (!parsedAge || parsedAge < 8 || parsedAge > 110) {
            shakeElement(ageInput);
            return;
        }
        if (!userProfile.month) {
            shakeElement(document.getElementById('month-grid'));
            return;
        }
        userProfile.name = nameVal;
        userProfile.realAge = parsedAge;
    }

    if (stepNumber === 3) {
        if (!userProfile.barri) {
            shakeElement(document.getElementById('barri-group'));
            return;
        }
        if (!userProfile.vibe) {
            shakeElement(document.getElementById('vibe-group'));
            return;
        }
    }

    if (stepNumber === 4) {
        if (!userProfile.mobility) {
            shakeElement(document.getElementById('mobility-group'));
            return;
        }
        if (!document.querySelector('#freq-group .select-chip.selected')) {
            shakeElement(document.getElementById('freq-group'));
            return;
        }
    }

    if (stepNumber === 5) {
        if (!userProfile.festaHabit) {
            shakeElement(document.getElementById('festa-habit-group'));
            return;
        }
        if (!userProfile.nightHabit) {
            shakeElement(document.getElementById('night-habit-group'));
            return;
        }
    }

    if (stepNumber === 6) {
        if (!userProfile.petPeeve) {
            shakeElement(document.getElementById('peeve-group'));
            return;
        }
        if (!userProfile.milestone) {
            shakeElement(document.getElementById('milestone-group'));
            return;
        }
    }

    document.querySelectorAll('.form-step').forEach(s => s.classList.remove('active'));
    document.getElementById(`form-step-${stepNumber}`).classList.add('active');

    document.querySelectorAll('.step-dot').forEach(dot => {
        dot.classList.toggle('active', parseInt(dot.dataset.step, 10) <= stepNumber);
    });
}

function shakeElement(el) {
    if (!el) return;
    el.animate([
        { transform: 'translateX(0)' },
        { transform: 'translateX(-8px)' },
        { transform: 'translateX(8px)' },
        { transform: 'translateX(0)' }
    ], { duration: 280 });
}

document.getElementById('start-btn').addEventListener('click', () => {
    if (userProfile.interests.length === 0) {
        shakeElement(document.getElementById('interest-group'));
        return;
    }

    document.getElementById('intro-screen').classList.add('hidden');
    document.getElementById('wrapped-hud').classList.remove('hidden');
    document.getElementById('side-dots').classList.remove('hidden');
    document.getElementById('hud-username').textContent = `${userProfile.name} · ${userProfile.barri}`;
    document.body.style.overflow = 'auto';

    buildFullWrappedExperience();
});

/* ---------------------------------------------------------
   2. PROCESSAMENT D'INTEL·LIGÈNCIA DE DADES (SENSE REPETICIONS)
   --------------------------------------------------------- */
function getZoneContext(barri) {
    const zoneProfiles = {
        "El Centre / Plaça de l'Església": {
            keywords: ["CAMELL", "ESGLÉSIA", "TERRASSES", "ZONA BLAVA", "CRIDA", "PREGONERA", "CANDELERA"],
            habitat: "A primera fila de la Plaça de l'Església amb una canya a la mà",
            zoneNote: "Vius al quilòmetre zero de totes les festes, terrasses i debats de zona blava."
        },
        "El Canal": {
            keywords: ["CANAL", "APARCAMENT", "ZONA BLAVA", "PLACES", "CANDELERA"],
            habitat: "Controlant si queda algun lloc lliure a l'aparcament del Canal",
            zoneNote: "El teu barri ha estat protagonista directe pels canvis d'aparcament d'aquest 2026."
        },
        "La Granja": {
            keywords: ["GRANJA", "GRAVERA", "MIQUEL TORT", "VEÏNAL", "ATLETISME"],
            habitat: "Passejant per La Granja entre l'associació veïnal i les noves voreres",
            zoneNote: "El renaixement veïnal de La Granja i la transformació de la Gravera et toquen de ple."
        },
        "Pont de la Cadena": {
            keywords: ["PONT DE LA CADENA", "POLIESPORTIU", "TOUR", "GRAVERA", "B-23"],
            habitat: "Creuant el Pont de la Cadena cap al nou poliesportiu o seguint el Tour",
            zoneNote: "El nou poliesportiu de 4,1M€ i el pas del Tour han posat el teu barri al mapa."
        },
        "Les Conserves": {
            keywords: ["AMETLLER", "MIQUEL TORT", "ZONA BLAVA", "ZBE", "OBRES"],
            habitat: "Esquivant obres i carregant bosses entre Les Conserves i el Centre",
            zoneNote: "Entre noves obertures comercials i obres properes, has viscut la transformació urbana."
        },
        "Bonavista": {
            keywords: ["BALMES", "PENIESCALADA", "ECLIPSI", "ARBRAT", "ESCOLA"],
            habitat: "Pujant cap a Bonavista amb vistes privilegiades de tot el poble",
            zoneNote: "Des de la part alta has vist el poble (i fins i tot l'eclipsi) amb perspectiva única."
        },
        "La Rierada": {
            keywords: ["COLLSEROLA", "PESTA PORCINA", "BOSC", "TOUR", "AÏLLATS"],
            habitat: "Vigilant els cartells de bosc tancat a l'entrada de La Rierada",
            zoneNote: "El tancament de Collserola per la pesta porcina ha marcat el teu dia a dia a la riera."
        },
        "Vallpineda": {
            keywords: ["COLLSEROLA", "PESTA PORCINA", "BOSC", "ECLIPSI", "TOUR"],
            habitat: "Connectat amb la natura de Vallpineda malgrat les restriccions forestals",
            zoneNote: "Com a veí de muntanya, la crisi de la pesta porcina a Collserola t'ha afectat de primera mà."
        },
        "Sant Bartomeu de la Quadra": {
            keywords: ["COLLSEROLA", "PESTA PORCINA", "SANTA CREU", "TOUR", "BOSC"],
            habitat: "Resistint a Sant Bartomeu de la Quadra entre camins tallats i aire pur",
            zoneNote: "El canvi de ruta del Tour a Santa Creu i el tancament del bosc han marcat el teu any."
        },
        "Can Graner": {
            keywords: ["COLLSEROLA", "PESTA PORCINA", "BOSC", "ARBRAT", "ECLIPSI"],
            habitat: "Mirant Molins des de Can Graner amb calma i zero soroll",
            zoneNote: "Vius a la frontera verda on el bosc i el poble s'han hagut d'aïllar aquest 2026."
        },
        "El Palau": {
            keywords: ["GÒTICA", "CAMELL", "TERROR", "CANDELERA", "POESIA"],
            habitat: "Fent vida cultural entre el Palau, la Sala Gòtica i la Fira",
            zoneNote: "El teu entorn respira història, teatre i totes les grans cites culturals de la vila."
        },
        "L'Estació / Terraplè": {
            keywords: ["RODALIES", "TREN", "COURE", "ZBE", "AUTOBÚS"],
            habitat: "Mirant els panells de Rodalies R4 al Terraplè amb resignació",
            zoneNote: "Les incidències de Rodalies i la nova ZBE són el pa de cada dia a la teva zona."
        },
        "Les Guardioles / Riera Bonet": {
            keywords: ["RAMON LLULL", "ZONA BLAVA", "IBI", "CANDELERA"],
            habitat: "Recorrent els carrers de les Guardioles",
            zoneNote: "Vivint en un barri en desenvolupament"
        },
        "El Pla / Polígon": {
            keywords: ["B-23", "VAGA", "AMETLLER", "ZBE", "AIGUA"],
            habitat: "Entrant i sortint per El Pla esquivant talls de la B-23 i trànsit",
            zoneNote: "Els talls de circulació i la Zona de Baixes Emissions toquen de ple la teva ruta."
        },
        "Collserola / Santa Creu": {
            keywords: ["COLLSEROLA", "SANTA CREU", "PESTA PORCINA", "TOUR", "BOSC"],
            habitat: "Envoltat de pins a Collserola / Santa Creu d'Olorda",
            zoneNote: "La pesta porcina i la modificació del recorregut del Tour han passat per casa teva."
        }
    };
    return zoneProfiles[barri] || zoneProfiles["El Centre / Plaça de l'Església"];
}

function scoreEventsForUser(allEvents) {
    const catLabels = {
        cultura: "Cultura & Festes",
        societat: "Gent & Societat",
        urbanisme: "Obres & Urbanisme",
        esports: "Esports & Glòria",
        successos: "Successos & Tensió"
    };

    const zoneInfo = getZoneContext(userProfile.barri);

    return allEvents.map((ev, index) => {
        let score = 0;
        let reasons = [];
        const fullText = `${ev.title} ${ev.subtitle}`.toUpperCase();

        // 1. Puntuació per ordre de preferència dels 3 interessos
        const rankIdx = userProfile.interests.indexOf(ev.category);
        if (rankIdx === 0) {
            score += 48;
            reasons.push(`És el teu tema #1 (${catLabels[ev.category]})`);
        } else if (rankIdx === 1) {
            score += 32;
            reasons.push(`Encaixa amb el teu 2n tema (${catLabels[ev.category]})`);
        } else if (rankIdx === 2) {
            score += 20;
            reasons.push(`Forma part dels teus interessos (${catLabels[ev.category]})`);
        }

        // 2. Puntuació per la zona del poble triada
        const zoneHit = zoneInfo.keywords.some(kw => fullText.includes(kw));
        if (zoneHit) {
            score += 28;
            reasons.push(`Connecta amb la teva zona (${userProfile.barri})`);
        }

        // 3. Puntuació per les respostes detallades
        if (userProfile.petPeeve === 'zonablava' && (fullText.includes("ZONA BLAVA") || fullText.includes("PLACES") || fullText.includes("APARCAMENT"))) {
            score += 60;
            reasons.push("Vas dir que la Zona Blava és el que més et crema del 2026");
        }
        if (userProfile.petPeeve === 'obres' && (fullText.includes("MIQUEL TORT") || fullText.includes("RAMON LLULL") || fullText.includes("ESVORANC") || fullText.includes("OBRES"))) {
            score += 60;
            reasons.push("Vas marcar les obres i rases als carrers com el teu malson");
        }
        if (userProfile.petPeeve === 'pesta' && (fullText.includes("PESTA PORCINA") || fullText.includes("COLLSEROLA") || fullText.includes("BOSC"))) {
            score += 60;
            reasons.push("Vas destacar el tancament de Collserola per la pesta porcina");
        }
        if (userProfile.petPeeve === 'rodalies' && (fullText.includes("RODALIES") || fullText.includes("ZBE") || fullText.includes("B-23"))) {
            score += 60;
            reasons.push("Vas assenyalar els retards de tren i la mobilitat com el teu límit");
        }
        if (userProfile.petPeeve === 'economia' && (fullText.includes("IBI") || fullText.includes("VAGA") || fullText.includes("EUROS"))) {
            score += 60;
            reasons.push("Vas apuntar la pujada de l'IBI i el cost de la vida com el més greu");
        }

        // Fita viscuda (milestone)
        if (userProfile.milestone === 'tour' && fullText.includes("TOUR")) {
            score += 55;
            reasons.push("Vas viure el pas del Tour de França com la teva gran fita");
        }
        if (userProfile.milestone === 'ascensos' && (fullText.includes("ASCENS") || fullText.includes("DIVISIÓ") || fullText.includes("CAMPION"))) {
            score += 55;
            reasons.push("Vas vibrar amb els ascensos històrics dels clubs molinencs");
        }
        if (userProfile.milestone === 'camell45' && (fullText.includes("CAMELL") || fullText.includes("TERROR") || fullText.includes("FOC"))) {
            score += 55;
            reasons.push("Vas triar els 45 anys del Camell i el Terror Molins com la teva fita");
        }
        if (userProfile.milestone === 'once27k' && (fullText.includes("ONCE") || fullText.includes("27.000") || fullText.includes("HABITANTS"))) {
            score += 55;
            reasons.push("Vas flipar amb els 4M€ de l'ONCE i els 27.000 habitants");
        }
        if (userProfile.milestone === 'eleccions9' && fullText.includes("VOTS")) {
            score += 55;
            reasons.push("Vas seguir amb tensió les eleccions decidides per només 9 vots");
        }

        // Mobilitat
        if (userProfile.mobility === 'tren' && (fullText.includes("RODALIES") || fullText.includes("FERROVIÀRIA"))) {
            score += 30;
            reasons.push("Com que agafes Rodalies R4, això t'ha afectat de ple");
        }
        if (userProfile.mobility === 'cotxe' && (fullText.includes("ZONA BLAVA") || fullText.includes("ZBE") || fullText.includes("APARCAMENT"))) {
            score += 30;
            reasons.push("Com que et mous en cotxe, vigiles cada plaça i senyal");
        }
        if (userProfile.mobility === 'bici' && (fullText.includes("TOUR") || fullText.includes("CICLISTES") || fullText.includes("COLLSEROLA"))) {
            score += 30;
            reasons.push("Pel teu perfil ciclista i de muntanya");
        }

        // Festa i nit
        if (userProfile.festaHabit === 'camell' && (fullText.includes("CAMELL") || fullText.includes("CRIDA"))) {
            score += 35;
            reasons.push("Perquè no et perds ni una espurna del Camell");
        }
        if (userProfile.festaHabit === 'candelera' && fullText.includes("CANDELERA")) {
            score += 35;
            reasons.push("Perquè la Fira de la Candelera és sagrada per a tu");
        }
        if (userProfile.festaHabit === 'terror' && fullText.includes("TERROR")) {
            score += 35;
            reasons.push("Perquè ets fidel al Festival Terror Molins");
        }
        if (userProfile.nightHabit === 'bedisco' && (fullText.includes("BEDISCO") || fullText.includes("TERRASSES"))) {
            score += 30;
            reasons.push("Perquè coneixes la nit molinenca de primera mà");
        }

        // Bonus pel mes de naixement
        if (ev.month.toLowerCase() === userProfile.month.toLowerCase()) {
            score += 14;
            reasons.push(`Va passar just al teu mes de naixement (${userProfile.month})`);
        }

        const primaryReason = reasons.length > 0
            ? reasons.slice(0, 2).join(" · ")
            : `Seleccionada pel teu perfil a ${userProfile.barri}`;

        return {
            ...ev,
            _uid: `${index}-${ev.day}-${ev.month}`,
            relevanceScore: score,
            whyReason: primaryReason
        };
    }).sort((a, b) => b.relevanceScore - a.relevanceScore);
}

function prepareUserAnalytics() {
    const allEvents = typeof molinsData !== 'undefined' ? molinsData : [];
    const zoneInfo = getZoneContext(userProfile.barri);

    // 1. Puntuar i ordenar totes les notícies segons les respostes
    const rankedEvents = scoreEventsForUser(allEvents);

    // Control estricte perquè MAI es repeteixi cap notícia entre Top 5, Mes Astral i Notícia Secreta
    const usedEventIds = new Set();

    // 2. Top 5 personalitzat (totes úniques)
    const top5Events = [];
    for (const ev of rankedEvents) {
        if (!usedEventIds.has(ev._uid)) {
            usedEventIds.add(ev._uid);
            top5Events.push(ev);
        }
        if (top5Events.length === 5) break;
    }

    // 3. Esdeveniment del mes de naixement (garantint que NO estigui al Top 5)
    const birthMonthUnused = rankedEvents.filter(
        ev => ev.month.toLowerCase() === userProfile.month.toLowerCase() && !usedEventIds.has(ev._uid)
    );
    const featuredBirthEvent = birthMonthUnused[0]
        || rankedEvents.find(ev => !usedEventIds.has(ev._uid))
        || rankedEvents[0];
    if (featuredBirthEvent) {
        usedEventIds.add(featuredBirthEvent._uid);
    }

    // 4. Esdeveniment secret (Hold-to-Reveal) — garantint que NO estigui ni al Top 5 ni al Mes Astral
    const secretEvent = rankedEvents.find(ev => !usedEventIds.has(ev._uid)) || allEvents[allEvents.length - 1];
    if (secretEvent) {
        usedEventIds.add(secretEvent._uid);
    }

    // 5. Grans xifres del 2026 per a l'odòmetre interactiu
    const numericPool = allEvents.filter(ev => ev.number !== null && Math.abs(ev.number) >= 10);
    const bigNumbers = [
        numericPool.find(e => e.number === 4000000) || numericPool[0],
        numericPool.find(e => e.number === 175) || numericPool[1],
        numericPool.find(e => e.number === 27000) || numericPool[2]
    ].filter(Boolean);

    // 6. Quiz dinàmic sobre dades de Molins 2026
    const quizCandidates = [
        {
            question: "Quants participants van desfilar a la Gran Rua del Carnaval 2026?",
            correct: "1.169 participants",
            options: ["640 participants", "1.169 participants", "2.350 participants"],
            event: allEvents.find(e => e.number === 1169) || allEvents[0]
        },
        {
            question: "Per quants vots de diferència va guanyar el PSC les eleccions generals a Molins?",
            correct: "Només 9 vots",
            options: ["Només 9 vots", "142 vots", "510 vots"],
            event: allEvents.find(e => e.number === 9) || allEvents[0]
        },
        {
            question: "Quants espectadors van passar pel 45è Festival Terror Molins?",
            correct: "Més de 10.000",
            options: ["4.500 espectadors", "7.200 espectadors", "Més de 10.000"],
            event: allEvents.find(e => e.title === "ESPECTADORS") || allEvents[0]
        }
    ];
    const chosenQuiz = quizCandidates[Math.floor(Math.random() * quizCandidates.length)];

    // 7. Càlcul d'Edat Molinenca (pujant dinàmicament) + Comparativa amb el poble
    let ageDelta = 0;
    let ageFactors = [];

    if (userProfile.vibe === 'festa' || userProfile.festaHabit === 'camell') {
        ageDelta -= 4;
        ageFactors.push("adrenalina de Festa Major (-4 anys)");
    }
    if (userProfile.vibe === 'obres' || userProfile.petPeeve === 'obres' || userProfile.petPeeve === 'zonablava') {
        ageDelta += 11;
        ageFactors.push("paciència de veterà amb obres i zona blava (+11 anys)");
    }
    if (userProfile.mobility === 'tren' || userProfile.petPeeve === 'rodalies') {
        ageDelta += 8;
        ageFactors.push("supervivència a Rodalies R4 (+8 anys)");
    }
    if (userProfile.vibe === 'esport' || userProfile.mobility === 'bici') {
        ageDelta -= 5;
        ageFactors.push("forma física estil Tour de França (-5 anys)");
    }
    if (userProfile.vibe === 'safareig' || userProfile.centreFreq >= 7) {
        ageDelta += 7;
        ageFactors.push("coneixement enciclopèdic del carrer (+7 anys)");
    }

    const calculatedMolinencAge = Math.max(14, Math.min(95, userProfile.realAge + ageDelta));
    const weeklyVisits = userProfile.centreFreq || 3;
    const yearlyCentreVisits = weeklyVisits * 48;
    const patiencePct = Math.max(8, Math.min(96, 72 - (ageDelta * 2)));
    const molinsScore = Math.min(99, 64 + (userProfile.interests.length * 6) + 14);

    const archetypeMap = {
        festa: {
            ageNum: calculatedMolinencAge,
            age: `${calculatedMolinencAge} anys`,
            status: userProfile.festaHabit === 'terror' ? "Supervivent del Terror Molins" : "Immortal de la Festa Major",
            place: zoneInfo.habitat,
            role: "L'Ànima del Camell",
            rarity: "Top 0,8% dels molinencs",
            icon: "fa-fire-flame-curved"
        },
        obres: {
            ageNum: calculatedMolinencAge,
            age: `${calculatedMolinencAge} anys`,
            status: userProfile.petPeeve === 'zonablava' ? "Enemic #1 de la Zona Blava" : "Supervivent de les Obres 2026",
            place: zoneInfo.habitat,
            role: "El Vigilant de l'Asfalt",
            rarity: "Top 1,2% dels molinencs",
            icon: "fa-trowel-bricks"
        },
        esport: {
            ageNum: calculatedMolinencAge,
            age: `${calculatedMolinencAge} anys`,
            status: "En mode Tour de França",
            place: zoneInfo.habitat,
            role: "Llegenda del Pont de la Cadena",
            rarity: "Top 0,5% dels molinencs",
            icon: "fa-bicycle"
        },
        safareig: {
            ageNum: calculatedMolinencAge,
            age: `${calculatedMolinencAge} anys`,
            status: "Connectat al poble 24/7",
            place: zoneInfo.habitat,
            role: "L'Oracle de la Vila",
            rarity: "Top 0,4% dels molinencs",
            icon: "fa-bullhorn"
        }
    };

    const basePersona = archetypeMap[userProfile.vibe] || archetypeMap.festa;
    const persona = {
        ...basePersona,
        ageExplanation: ageFactors.length > 0
            ? `Tens ${userProfile.realAge} anys reals, però sumant ${ageFactors.join(" i ")}, la teva edat al poble se situa en els ${calculatedMolinencAge} anys.`
            : `Calculada a partir dels teus ${userProfile.realAge} anys reals i la teva activitat a ${userProfile.barri}.`,
        yearlyCentreVisits,
        patiencePct,
        molinsScore,
        zoneNote: zoneInfo.zoneNote
    };

    // 8. Cronologia de 12 fites (1 per mes, prioritzant les rellevants per a l'usuari)
    const monthsOrder = ["gener", "febrer", "març", "abril", "maig", "juny", "juliol", "agost", "setembre", "octubre", "novembre", "desembre"];
    const timeline12 = monthsOrder.map(m => {
        return rankedEvents.find(e => e.month.toLowerCase() === m)
            || allEvents.find(e => e.month.toLowerCase() === m);
    }).filter(Boolean);

    // 9. Percentatges de categories
    const catLabels = {
        cultura: "Cultura & Festes",
        societat: "Gent & Societat",
        urbanisme: "Obres & Urbanisme",
        esports: "Esports & Glòria",
        successos: "Successos & Tensió"
    };
    const catColors = {
        cultura: "#FF8A75",
        societat: "#A799FF",
        urbanisme: "#D2F865",
        esports: "#1ED760",
        successos: "#38B6FF"
    };
    const categoryStats = Object.keys(catLabels).map(cat => {
        const count = allEvents.filter(e => e.category === cat).length;
        const pct = Math.round((count / Math.max(allEvents.length, 1)) * 100);
        return { key: cat, label: catLabels[cat], pct, color: catColors[cat], isUserFav: userProfile.interests.includes(cat) };
    }).sort((a, b) => b.pct - a.pct);

    return {
        allEvents,
        rankedEvents,
        bigNumbers,
        featuredBirthEvent,
        top5Events,
        secretEvent,
        chosenQuiz,
        persona,
        timeline12,
        categoryStats
    };
}

/* ---------------------------------------------------------
   3. CONSTRUCCIÓ DE LES 12 SECCIONS DE SCROLL PAUSAT
   --------------------------------------------------------- */
function buildFullWrappedExperience() {
    computedStoryData = prepareUserAnalytics();
    const {
        bigNumbers,
        featuredBirthEvent,
        top5Events,
        secretEvent,
        chosenQuiz,
        persona,
        timeline12,
        categoryStats
    } = computedStoryData;

    const top3Events = top5Events.slice(0, 3);
    const container = document.getElementById('wrapped-scroll-container');
    container.style.display = 'block';

    container.innerHTML = `
        <!-- SECCIÓ 1: PORTADA CINEMATOGRÀFICA -->
        <section class="snap-section theme-aura" data-title="Inici">
            <div class="section-inner">
                <span class="eyebrow-tag settle-1">EL TEU 2026 A MOLINS DE REI</span>
                <h2 class="display-headline settle-2">HOLA,<br>${escapeHtml(userProfile.name)}</h2>
                <p class="body-lead settle-3">Des de <strong>${escapeHtml(userProfile.barri)}</strong> fins a l'últim racó de la vila. ${escapeHtml(persona.zoneNote)}</p>
                <div class="scroll-cue settle-4">
                    <span>Baixa a poc a poc per descobrir-ho</span>
                    <i class="fa-solid fa-chevron-down"></i>
                </div>
            </div>
            <div class="event-date-footer settle-4">això va succeir el 30 de gener · 175a Candelera</div>
        </section>

        <!-- SECCIÓ 2: LES GRANS XIFRES DE MOLINS (ODÒMETRE INTERACTIU) -->
        <section class="snap-section theme-lime" data-title="Xifres">
            <div class="section-inner">
                <span class="eyebrow-tag settle-1">L'ANY EN XIFRES GEGANTS</span>
                <div class="big-number-stage numeric-counter settle-2" id="main-odometer" data-target="${bigNumbers[0].number}">0</div>
                <h3 class="display-headline settle-2" id="odometer-title" style="font-size: clamp(2.2rem, 7vw, 3.6rem);">${bigNumbers[0].title}</h3>
                <p class="body-lead settle-3" id="odometer-sub">${bigNumbers[0].subtitle}</p>
                <div class="narrative-context-box settle-3" id="odometer-context">${escapeHtml(bigNumbers[0].context || '')}</div>

                <div class="stat-tabs anim-block settle-4">
                    ${bigNumbers.map((item, idx) => `
                        <button type="button" class="stat-tab-btn ${idx === 0 ? 'active' : ''}" onclick="switchBigNumber(${idx}, this)">
                            ${item.number.toLocaleString('es-ES')} · ${item.title}
                        </button>
                    `).join('')}
                </div>
            </div>
            <div class="event-date-footer" id="odometer-footer">això va succeir el ${bigNumbers[0].day} de ${bigNumbers[0].month}</div>
        </section>

        <!-- SECCIÓ 3: EL TEU MES ASTRAL MOLINENC (AMB CONTEXT COMPLET) -->
        <section class="snap-section theme-lavender" data-title="El Teu Mes">
            <div class="section-inner">
                <span class="eyebrow-tag settle-1">EL TEU MES AL CALENDARI · ${userProfile.month.toUpperCase()}</span>
                <h2 class="display-headline settle-2" style="font-size: clamp(2.3rem, 7.5vw, 4rem);">EL MES QUE ET DEFINEIX</h2>
                
                <div class="astral-wheel anim-block settle-3">
                    ${["gener", "febrer", "març", "abril", "maig", "juny", "juliol", "agost", "setembre", "octubre", "novembre", "desembre"].map(m => `
                        <button type="button" class="astral-pill ${m === userProfile.month ? 'birth-month active' : ''}" onclick="selectAstralMonth('${m}', this)">
                            ${m.slice(0, 3)}
                        </button>
                    `).join('')}
                </div>

                <div class="spotlight-card anim-block settle-4" id="astral-card">
                    <div class="spotlight-card-header">
                        <i class="fa-solid ${featuredBirthEvent.icon}"></i>
                        <span class="spotlight-date-chip">${featuredBirthEvent.day} de ${featuredBirthEvent.month}</span>
                    </div>
                    <h3>${featuredBirthEvent.title}</h3>
                    <p class="spotlight-sub">${featuredBirthEvent.subtitle}</p>
                    <p class="spotlight-context">${escapeHtml(featuredBirthEvent.context || '')}</p>
                    <div class="why-pill-tag" style="margin-top:12px;"><i class="fa-solid fa-compass"></i> ${escapeHtml(featuredBirthEvent.whyReason)}</div>
                </div>
            </div>
            <div class="event-date-footer" id="astral-footer">això va succeir el ${featuredBirthEvent.day} de ${featuredBirthEvent.month}</div>
        </section>

        <!-- SECCIÓ 4: LES TEVES 3 NOTÍCIES + TOP 5 AMB CONTEXT EXPLICAT -->
        <section class="snap-section theme-coral" data-title="Les Teves Notícies">
            <div class="section-inner">
                <span class="eyebrow-tag settle-1">SELECCIONADES SEGONS LES TEVES RESPOSTES</span>
                <h2 class="display-headline settle-2" style="font-size: clamp(2.1rem, 7vw, 3.6rem);">LES TEVES 3 NOTÍCIES SÓN AQUESTES</h2>

                <!-- Targetes directes del Top 3 amb el "PER QUÈ" -->
                <div class="top3-verdict-grid anim-block settle-3">
                    ${top3Events.map((ev, i) => `
                        <div class="top3-verdict-card stagger-item ${i === 0 ? 'active' : ''}" style="--stagger-i:${i};" onclick="inspectTop5(${i}, this)">
                            <div class="top3-verdict-head">
                                <span class="top3-badge">#${i + 1}</span>
                                <strong>${ev.title}</strong>
                            </div>
                            <p class="top3-why"><i class="fa-solid fa-bullseye"></i> ${escapeHtml(ev.whyReason)}</p>
                        </div>
                    `).join('')}
                </div>

                <div class="top5-list anim-block settle-3">
                    ${top5Events.map((ev, i) => `
                        <div class="top5-row stagger-item ${i === 0 ? 'selected' : ''}" style="--stagger-i:${i};" onclick="inspectTop5(${i}, this)">
                            <div class="top5-rank">${i + 1}</div>
                            <div class="top5-info">
                                <strong>${ev.title}</strong>
                                <span>${ev.subtitle}</span>
                            </div>
                            <i class="fa-solid ${ev.icon}" style="color: var(--accent-coral);"></i>
                        </div>
                    `).join('')}
                </div>

                <!-- Caixa de context tranquil que explica què va passar realment -->
                <div class="top5-detail-box anim-block settle-4" id="top5-detail">
                    <div class="detail-title-row">
                        <strong>#1 ${top5Events[0].title} (${top5Events[0].day} de ${top5Events[0].month})</strong>
                    </div>
                    <p class="detail-context-paragraph">${escapeHtml(top5Events[0].context || top5Events[0].subtitle)}</p>
                    <small class="detail-why-note">Per què surt al teu resum: ${escapeHtml(top5Events[0].whyReason)}</small>
                </div>
            </div>
            <div class="event-date-footer" id="top5-footer">això va succeir el ${top5Events[0].day} de ${top5Events[0].month}</div>
        </section>

        <!-- SECCIÓ 5: EL TERMÒMETRE DE MOLINS (GRÀFIC ANIMAT) -->
        <section class="snap-section theme-aura" data-title="Termòmetre">
            <div class="section-inner">
                <span class="eyebrow-tag settle-1">RADIOGRAFIA DE L'ACTUALITAT</span>
                <h2 class="display-headline settle-2" style="font-size: clamp(2.4rem, 8vw, 4rem);">DE QUÈ HA PARLAT EL POBLE</h2>
                <p class="body-lead settle-3">El pes de cada temàtica durant tot el 2026 a Molins de Rei.</p>

                <div class="bars-wrapper anim-block settle-4">
                    ${categoryStats.map((cat, idx) => `
                        <div class="stagger-item" style="--stagger-i:${idx};">
                            <div class="bar-item-head">
                                <span>${cat.label} ${cat.isUserFav ? '★' : ''}</span>
                                <span style="color:${cat.color}">${cat.pct}%</span>
                            </div>
                            <div class="bar-track">
                                <div class="bar-fill" data-width="${cat.pct}%" style="background:${cat.color};"></div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
            <div class="event-date-footer">això va succeir el 10 d'abril · +27.000 habitants</div>
        </section>

        <!-- SECCIÓ 6: MANTÉN PREMUT PER REVELAR (NOTÍCIA INÈDITA I CONTEXT) -->
        <section class="snap-section theme-coral" data-title="Secret">
            <div class="section-inner">
                <span class="eyebrow-tag settle-1">ARXIU DESBLOQUEJAT · SENSE REPETICIONS</span>
                <h2 class="display-headline settle-2" style="font-size: clamp(2.3rem, 8vw, 4rem);">EL GIR INESPERAT</h2>

                <div class="hold-stage anim-block settle-3" id="hold-stage">
                    <div class="hold-button-wrap" id="hold-trigger">
                        <div class="hold-circle" id="hold-circle">
                            <div class="hold-inner"><i class="fa-solid fa-fingerprint"></i></div>
                        </div>
                        <span style="font-weight:800; font-size:0.85rem; letter-spacing:1px;">MANTÉN PREMUT (O FES CLIC) PER REVELAR</span>
                    </div>

                    <div class="secret-revealed-box">
                        <i class="fa-solid ${secretEvent.icon}" style="font-size: 2.6rem; color: var(--accent-green); margin-bottom: 8px;"></i>
                        <h3 style="font-family: var(--font-display); font-size: 2.5rem; font-weight:900; font-style:italic; text-transform:uppercase; line-height:0.95; margin-bottom:6px;">${secretEvent.title}</h3>
                        <p style="font-size: 0.96rem; color:#FFFFFF; font-weight:700; margin-bottom:8px;">${secretEvent.subtitle}</p>
                        <p class="spotlight-context" style="text-align:left;">${escapeHtml(secretEvent.context || '')}</p>
                        <div class="why-pill-tag" style="margin-top:10px;">${escapeHtml(secretEvent.whyReason)}</div>
                    </div>
                </div>
            </div>
            <div class="event-date-footer">això va succeir el ${secretEvent.day} de ${secretEvent.month}</div>
        </section>

        <!-- SECCIÓ 7: QUIZ MOLINENC INTERACTIU -->
        <section class="snap-section theme-lavender" data-title="Quiz">
            <div class="section-inner">
                <span class="eyebrow-tag settle-1">POSA A PROVA LA TEVA MEMÒRIA</span>
                <h2 class="display-headline settle-2" style="font-size: clamp(2.1rem, 7vw, 3.6rem);">TEST MOLINENC 2026</h2>
                <p class="body-lead settle-3" style="font-weight:700; color:#fff;">${chosenQuiz.question}</p>

                <div class="quiz-options anim-block settle-4" id="quiz-options">
                    ${chosenQuiz.options.map((opt, idx) => `
                        <button type="button" class="quiz-opt-btn stagger-item" style="--stagger-i:${idx};" onclick="answerQuiz(this, '${escapeHtml(opt)}', '${escapeHtml(chosenQuiz.correct)}')">
                            ${opt}
                        </button>
                    `).join('')}
                </div>
                <div class="quiz-feedback" id="quiz-feedback"></div>
            </div>
            <div class="event-date-footer">això va succeir el ${chosenQuiz.event.day} de ${chosenQuiz.event.month}</div>
        </section>

        <!-- SECCIÓ 8: APARTAT PROPI D'EDAT MOLINENCA PUJANT + DADES PERSONALS -->
        <section class="snap-section theme-lime" data-title="Edat Molinenca">
            <div class="section-inner">
                <span class="eyebrow-tag settle-1">APARTAT D'EDAT I DADES PERSONALS · 2026</span>
                <h2 class="display-headline settle-2" style="font-size: clamp(2.2rem, 7.5vw, 3.8rem);">LA TEVA EDAT MOLINENCA</h2>

                <!-- Comptador gegant que puja en directe -->
                <div class="age-climb-stage anim-block settle-3">
                    <div class="age-climb-header">
                        <span class="real-age-badge">Edat actual: <strong>${userProfile.realAge} anys</strong></span>
                        <button type="button" class="replay-age-btn" onclick="replayMolinencAge()" title="Tornar a veure pujar l'edat">
                            <i class="fa-solid fa-arrow-trend-up"></i> Pujar de nou
                        </button>
                    </div>
                    <div class="age-climb-number-row">
                        <span class="age-climb-value" id="molinenc-age-counter" data-target="${persona.ageNum}">0</span>
                        <span class="age-climb-unit">ANYS<br>MOLINENCS</span>
                    </div>
                    <div class="age-meter-track">
                        <div class="age-meter-fill" id="age-meter-fill" data-width="${Math.min(100, persona.ageNum)}%"></div>
                    </div>
                    <p class="age-explanation-text">${escapeHtml(persona.ageExplanation)}</p>
                </div>

                <!-- Graella de dades extretes -->
                <div class="metrics-trio anim-block settle-4">
                    <div class="metric-box stagger-item" style="--stagger-i:0;">
                        <small>Baixades al Centre (2026)</small>
                        <strong>~${persona.yearlyCentreVisits} cops</strong>
                    </div>
                    <div class="metric-box stagger-item" style="--stagger-i:1;">
                        <small>Estat Vital al Poble</small>
                        <strong style="color: var(--accent-coral); font-size: 1.15rem;">${persona.status}</strong>
                    </div>
                    <div class="metric-box stagger-item" style="--stagger-i:2;">
                        <small>Paciència Obres/R4</small>
                        <strong style="color: var(--accent-cyan); font-size: 1.35rem;">${persona.patiencePct}%</strong>
                    </div>
                    <div class="metric-box stagger-item" style="--stagger-i:3;">
                        <small>Índex Molinenc</small>
                        <strong style="color: var(--accent-green); font-size: 1.35rem;">${persona.molinsScore}/100</strong>
                    </div>
                    <div class="metric-box full stagger-item" style="--stagger-i:4;">
                        <small>El teu hàbitat habitual a ${escapeHtml(userProfile.barri)}</small>
                        <strong style="color: var(--accent-lavender); font-size: 1.18rem;">${persona.place}</strong>
                    </div>
                </div>
            </div>
            <div class="event-date-footer">això va succeir el 27 de setembre · 45 anys del Camell</div>
        </section>

        <!-- SECCIÓ 9 (NOVA): TU VS. EL POBLE · COMPARATIVA D'HÀBITS -->
        <section class="snap-section theme-lavender" data-title="Tu vs. El Poble">
            <div class="section-inner">
                <span class="eyebrow-tag settle-1">EL TEU RITME DAVANT LA MITJANA LOCAL</span>
                <h2 class="display-headline settle-2" style="font-size: clamp(2.2rem, 7.5vw, 3.8rem);">TU VS. EL POBLE</h2>
                <p class="body-lead settle-3">Com es comparen les teves rutines a <strong>${escapeHtml(userProfile.barri)}</strong> amb la mitjana dels veïns de Molins de Rei.</p>

                <div class="compare-card anim-block settle-4">
                    <div class="compare-row stagger-item" style="--stagger-i:0;">
                        <div class="compare-head">
                            <span>Presència al Centre / Plaça</span>
                            <span>Tu: <strong>~${persona.yearlyCentreVisits} cops</strong> · Mitjana: 190</span>
                        </div>
                        <div class="compare-bars">
                            <div class="compare-bar-user" data-width="${Math.min(100, Math.round((persona.yearlyCentreVisits / 340) * 100))}%" style="background: var(--accent-green);"></div>
                            <div class="compare-bar-avg" style="width: 56%;"></div>
                        </div>
                    </div>

                    <div class="compare-row stagger-item" style="--stagger-i:1;">
                        <div class="compare-head">
                            <span>Edat Molinenca acumulada</span>
                            <span>Tu: <strong>${persona.ageNum} anys</strong> · Mitjana: 41 anys</span>
                        </div>
                        <div class="compare-bars">
                            <div class="compare-bar-user" data-width="${Math.min(100, persona.ageNum)}%" style="background: var(--accent-lime);"></div>
                            <div class="compare-bar-avg" style="width: 41%;"></div>
                        </div>
                    </div>

                    <div class="compare-row stagger-item" style="--stagger-i:2;">
                        <div class="compare-head">
                            <span>Resistència a Obres i Rodalies</span>
                            <span>Tu: <strong>${persona.patiencePct}%</strong> · Mitjana: 48%</span>
                        </div>
                        <div class="compare-bars">
                            <div class="compare-bar-user" data-width="${persona.patiencePct}%" style="background: var(--accent-cyan);"></div>
                            <div class="compare-bar-avg" style="width: 48%;"></div>
                        </div>
                    </div>

                    <div class="compare-legend">
                        <span><i class="fa-solid fa-circle" style="color:var(--accent-green);"></i> El teu resultat</span>
                        <span><i class="fa-solid fa-circle" style="color:rgba(255,255,255,0.28);"></i> Mitjana Molins 2026</span>
                    </div>
                </div>
            </div>
            <div class="event-date-footer">això va succeir el 10 d'abril · Padró de 27.000 veïns</div>
        </section>

        <!-- SECCIÓ 10: CRONOLOGIA VIVA DELS 12 MESOS (AMB CONTEXT EN CADA TARGETA) -->
        <section class="snap-section theme-aura" data-title="Cronologia">
            <div class="section-inner" style="max-width: 920px;">
                <span class="eyebrow-tag settle-1">DE GENER A DESEMBRE · LLISCA AMB CALMA</span>
                <h2 class="display-headline settle-2" style="font-size: clamp(2.3rem, 8vw, 4rem);">12 MESOS EN 12 FITES</h2>

                <div class="timeline-strip anim-block settle-3">
                    ${timeline12.map((ev, idx) => `
                        <article class="timeline-card stagger-item" style="--stagger-i:${idx};">
                            <div>
                                <span class="timeline-month-badge">${ev.month}</span>
                                <h4>${ev.title}</h4>
                                <p class="timeline-sub-strong">${ev.subtitle}</p>
                                <p class="timeline-context-small">${escapeHtml(ev.context || '')}</p>
                            </div>
                            <div class="timeline-card-date">això va succeir el ${ev.day} de ${ev.month}</div>
                        </article>
                    `).join('')}
                </div>
            </div>
            <div class="event-date-footer">això va succeir el 7 de desembre · ZBE aprovada</div>
        </section>

        <!-- SECCIÓ 11: EL TEU ARQUETIP HOLOGRÀFIC 3D -->
        <section class="snap-section theme-coral" data-title="Arquetip">
            <div class="section-inner">
                <span class="eyebrow-tag settle-1">EL TEU RETRAT DEL 2026</span>
                <div class="archetype-card-3d anim-block settle-2" id="tilt-card">
                    <span class="archetype-rarity">${persona.rarity}</span>
                    <div class="archetype-icon-ring">
                        <i class="fa-solid ${persona.icon}"></i>
                    </div>
                    <h3>${persona.role}</h3>
                    <p style="font-size: 0.9rem; color: #CCCCCC; margin-bottom: 1rem;">
                        Basat en la teva vida a <strong>${escapeHtml(userProfile.barri)}</strong>, els teus <strong>${persona.age}</strong> molinencs i el teu rànquing de <strong>${userProfile.interests.join(', ')}</strong>.
                    </p>
                    <div style="font-size: 0.75rem; font-weight: 800; color: var(--accent-lime); letter-spacing: 1px;">
                        MOLINS WRAPPED · CRÒNICA PERSONAL 2026
                    </div>
                </div>
            </div>
            <div class="event-date-footer">això va succeir el 26 d'octubre · Miquel de l'Any 2026</div>
        </section>

        <!-- SECCIÓ 12: ESTUDI DE TARGETES PER A STORIES + DESCÀRREGA PNG -->
        <section class="snap-section studio-section theme-aura" data-title="Compartir">
            <div class="section-inner">
                <span class="eyebrow-tag settle-1">LLEST PER COMPARTIR</span>
                
                <div class="card-style-switcher settle-2">
                    <button type="button" class="style-switch-btn active" onclick="renderShareCard(1, this)">1. Top 5</button>
                    <button type="button" class="style-switch-btn" onclick="renderShareCard(2, this)">2. Fites & Zona</button>
                    <button type="button" class="style-switch-btn" onclick="renderShareCard(3, this)">3. Edat & Dades</button>
                </div>

                <!-- TARGETA EXPORTABLE (9:16) -->
                <div id="export-card-target" class="wrapped-share-card settle-3"></div>

                <div class="studio-actions settle-4">
                    <button type="button" class="download-png-btn" id="download-png-btn" onclick="downloadWrappedCardPNG()">
                        <i class="fa-solid fa-download"></i> DESCARREGA IMATGE (.PNG)
                    </button>
                </div>
            </div>
        </section>
    `;

    // Inicialitzar totes les interaccions
    buildSideDots();
    setupScrollObserver();
    setupHoldInteraction();
    setup3DTiltCard();
    renderShareCard(1);
}

/* ---------------------------------------------------------
   4. FUNCIONS INTERACTIVES DE CADA SECCIÓ
   --------------------------------------------------------- */

// Secció 2: Canviar de gran xifra i el seu context
function switchBigNumber(idx, btnEl) {
    const item = computedStoryData.bigNumbers[idx];
    if (!item) return;

    document.querySelectorAll('.stat-tab-btn').forEach(b => b.classList.remove('active'));
    btnEl.classList.add('active');

    const odo = document.getElementById('main-odometer');
    animateValue(odo, 0, item.number, 1100);
    document.getElementById('odometer-title').textContent = item.title;
    document.getElementById('odometer-sub').textContent = item.subtitle;
    const ctxBox = document.getElementById('odometer-context');
    if (ctxBox) ctxBox.textContent = item.context || '';
    document.getElementById('odometer-footer').textContent = `això va succeir el ${item.day} de ${item.month}`;
}

// Secció 3: Explorar qualsevol mes a la roda astral amb explicació completa
function selectAstralMonth(monthName, pillEl) {
    document.querySelectorAll('.astral-pill').forEach(p => p.classList.remove('active'));
    pillEl.classList.add('active');

    let ev;
    if (monthName.toLowerCase() === userProfile.month.toLowerCase()) {
        ev = computedStoryData.featuredBirthEvent;
    } else {
        ev = computedStoryData.rankedEvents.find(e => e.month.toLowerCase() === monthName.toLowerCase()) || computedStoryData.allEvents[0];
    }

    const card = document.getElementById('astral-card');
    card.style.opacity = '0.35';
    card.style.transform = 'translateY(6px)';
    setTimeout(() => {
        card.innerHTML = `
            <div class="spotlight-card-header">
                <i class="fa-solid ${ev.icon}"></i>
                <span class="spotlight-date-chip">${ev.day} de ${ev.month}</span>
            </div>
            <h3>${ev.title}</h3>
            <p class="spotlight-sub">${ev.subtitle}</p>
            <p class="spotlight-context">${escapeHtml(ev.context || '')}</p>
            <div class="why-pill-tag" style="margin-top:12px;"><i class="fa-solid fa-compass"></i> ${escapeHtml(ev.whyReason)}</div>
        `;
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
    }, 180);

    document.getElementById('astral-footer').textContent = `això va succeir el ${ev.day} de ${ev.month}`;
}

// Secció 4: Inspeccionar cada element del Top 5 i el seu context complet
function inspectTop5(index, rowEl) {
    document.querySelectorAll('.top5-row').forEach((r, i) => r.classList.toggle('selected', i === index));
    document.querySelectorAll('.top3-verdict-card').forEach((c, i) => c.classList.toggle('active', i === index));

    const ev = computedStoryData.top5Events[index];
    if (!ev) return;
    const detailBox = document.getElementById('top5-detail');
    detailBox.style.opacity = '0.4';
    setTimeout(() => {
        detailBox.innerHTML = `
            <div class="detail-title-row">
                <strong>#${index + 1} ${ev.title} (${ev.day} de ${ev.month})</strong>
            </div>
            <p class="detail-context-paragraph">${escapeHtml(ev.context || ev.subtitle)}</p>
            <small class="detail-why-note">Per què surt al teu resum: ${escapeHtml(ev.whyReason)}</small>
        `;
        detailBox.style.opacity = '1';
    }, 150);

    document.getElementById('top5-footer').textContent = `això va succeir el ${ev.day} de ${ev.month}`;
}

// Secció 8: Tornar a fer pujar el comptador de l'Edat Molinenca
function replayMolinencAge() {
    const ageCounter = document.getElementById('molinenc-age-counter');
    const meterFill = document.getElementById('age-meter-fill');
    if (!ageCounter) return;
    const targetAge = parseInt(ageCounter.dataset.target, 10);
    animateValue(ageCounter, 0, targetAge, 1800);
    if (meterFill) {
        meterFill.style.width = '0%';
        setTimeout(() => {
            meterFill.style.width = meterFill.dataset.width;
        }, 80);
    }
}

// Secció 6: Mantén premut per revelar (Hold-to-Reveal)
function setupHoldInteraction() {
    const trigger = document.getElementById('hold-trigger');
    const circle = document.getElementById('hold-circle');
    const stage = document.getElementById('hold-stage');
    if (!trigger) return;

    let holdProgress = 0;
    let holdInterval = null;

    const unlock = () => {
        clearInterval(holdInterval);
        stage.classList.add('unlocked');
    };

    const startHold = (e) => {
        e.preventDefault();
        if (stage.classList.contains('unlocked')) return;
        holdInterval = setInterval(() => {
            holdProgress += 5;
            circle.style.setProperty('--hold-pct', `${holdProgress}%`);
            if (holdProgress >= 100) {
                unlock();
            }
        }, 25);
    };

    const cancelHold = () => {
        if (stage.classList.contains('unlocked')) return;
        clearInterval(holdInterval);
        if (holdProgress > 15) {
            unlock();
            return;
        }
        holdProgress = 0;
        circle.style.setProperty('--hold-pct', '0%');
    };

    trigger.addEventListener('mousedown', startHold);
    trigger.addEventListener('touchstart', startHold, { passive: false });
    window.addEventListener('mouseup', cancelHold);
    window.addEventListener('touchend', cancelHold);
    trigger.addEventListener('click', unlock);
}

// Secció 7: Resposta al Quiz
function answerQuiz(btn, selected, correct) {
    const allBtns = document.querySelectorAll('.quiz-opt-btn');
    allBtns.forEach(b => b.disabled = true);

    const feedback = document.getElementById('quiz-feedback');
    if (selected === correct) {
        btn.classList.add('correct');
        feedback.style.color = 'var(--accent-green)';
        feedback.textContent = "ENCERTAT! Tens bona memòria del 2026 a Molins de Rei.";
    } else {
        btn.classList.add('wrong');
        allBtns.forEach(b => {
            if (b.textContent.trim() === correct) b.classList.add('correct');
        });
        feedback.style.color = 'var(--accent-coral)';
        feedback.textContent = `Gairebé! La resposta correcta era: ${correct}.`;
    }
}

// Secció 11: Efecte 3D Tilt a la targeta d'Arquetip
function setup3DTiltCard() {
    const card = document.getElementById('tilt-card');
    if (!card) return;

    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(800px) rotateY(${x * 16}deg) rotateX(${-y * 16}deg)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(800px) rotateY(0deg) rotateX(0deg)';
    });
}

/* ---------------------------------------------------------
   5. ESTUDI DE TARGETES SHAREABLES (3 ESTILS + DESCÀRREGA PNG)
   --------------------------------------------------------- */
function renderShareCard(styleIndex, btnEl) {
    currentShareCardStyle = styleIndex;
    if (btnEl) {
        document.querySelectorAll('.style-switch-btn').forEach(b => b.classList.remove('active'));
        btnEl.classList.add('active');
    }

    const { top5Events, persona, featuredBirthEvent } = computedStoryData;
    const target = document.getElementById('export-card-target');

    const palettes = {
        1: "#FF8A75", // Coral
        2: "#A799FF", // Lavanda
        3: "#D2F865"  // Llima àcid
    };
    const accent = palettes[styleIndex];
    target.style.setProperty('--card-accent', accent);

    // Peu de targeta amb emblema propi de Molins de Rei
    const footerSVG = `
        <div class="share-card-footer">
            <svg width="24" height="24" viewBox="0 0 48 48" fill="none" aria-label="Emblema Molins">
                <circle cx="24" cy="24" r="24" fill="${accent}"/>
                <path d="M10 31.5H38" stroke="#121212" stroke-width="3.2" stroke-linecap="round"/>
                <path d="M13 31.5C13 24 17.8 19.5 24 19.5C30.2 19.5 35 24 35 31.5" stroke="#121212" stroke-width="3.4" stroke-linecap="round"/>
                <path d="M24 10.5L27 15L24 18.8L21 15L24 10.5Z" fill="#121212"/>
            </svg>
            <span class="share-footer-url">WRAPPED.ELRUSC.ORG</span>
        </div>
    `;

    if (styleIndex === 1) {
        // ESTIL 1: TOP 5 EVENTS & XIFRES
        target.innerHTML = `
            <div class="share-card-top">
                <div class="share-card-aura"></div>
                <div class="share-card-hero-box">
                    <i class="fa-solid ${persona.icon}"></i>
                    <span>${escapeHtml(userProfile.name)}</span>
                </div>
            </div>
            <div class="share-card-body">
                <div class="share-grid-2col">
                    <div>
                        <span class="share-mini-label">Les Teves 5 Notícies</span>
                        <ul class="share-ranked-list">
                            ${top5Events.map((e, i) => `<li>${i + 1} ${e.title}</li>`).join('')}
                        </ul>
                    </div>
                    <div>
                        <span class="share-mini-label">Rànquing Temes</span>
                        <ul class="share-ranked-list">
                            ${userProfile.interests.map((int, i) => `<li>${i + 1} ${int.toUpperCase()}</li>`).join('')}
                            <li>${userProfile.interests.length + 1} ${userProfile.month.toUpperCase()}</li>
                        </ul>
                    </div>
                </div>
                <div class="share-grid-2col" style="margin-top: 10px;">
                    <div>
                        <span class="share-mini-label">Índex Molinenc</span>
                        <div class="share-big-stat">${persona.molinsScore}/100</div>
                    </div>
                    <div>
                        <span class="share-mini-label">Arquetip</span>
                        <div class="share-big-stat" style="font-size: 1rem;">${persona.role}</div>
                    </div>
                </div>
                ${footerSVG}
            </div>
        `;
    } else if (styleIndex === 2) {
        // ESTIL 2: FITES DEL 2026 & ZONA DEL POBLE
        target.innerHTML = `
            <div class="share-card-top">
                <div class="share-card-aura"></div>
                <div class="share-card-hero-box">
                    <i class="fa-solid ${featuredBirthEvent.icon}"></i>
                    <span>${userProfile.month.toUpperCase()}</span>
                </div>
            </div>
            <div class="share-card-body">
                <div class="share-grid-2col">
                    <div>
                        <span class="share-mini-label">Fita del Mes (${userProfile.month})</span>
                        <div class="share-big-stat" style="font-size: 1.02rem;">${featuredBirthEvent.title}</div>
                        <div class="share-sub-stat">${featuredBirthEvent.day} de ${featuredBirthEvent.month}</div>
                    </div>
                    <div>
                        <span class="share-mini-label">Notícia #1</span>
                        <div class="share-big-stat" style="font-size: 1.02rem;">${top5Events[0].title}</div>
                        <div class="share-sub-stat">${persona.rarity}</div>
                    </div>
                </div>
                <div class="share-grid-2col" style="margin-top: 10px;">
                    <div>
                        <span class="share-mini-label">Zona Base</span>
                        <div class="share-big-stat" style="font-size: 0.95rem;">${escapeHtml(userProfile.barri)}</div>
                    </div>
                    <div>
                        <span class="share-mini-label">Baixades Centre</span>
                        <div class="share-big-stat" style="font-size: 0.98rem;">~${persona.yearlyCentreVisits} cops</div>
                        <div class="share-sub-stat">Molins 2026</div>
                    </div>
                </div>
                ${footerSVG}
            </div>
        `;
    } else {
        // ESTIL 3: EDAT MOLINENCA, ESTAT I LLOC
        target.innerHTML = `
            <div class="share-card-top">
                <div class="share-card-aura"></div>
                <div class="share-card-hero-box circle">
                    <i class="fa-solid ${persona.icon}"></i>
                    <span>${persona.ageNum} ANYS</span>
                </div>
            </div>
            <div class="share-card-body">
                <div class="share-grid-2col">
                    <div>
                        <span class="share-mini-label">Edat Molinenca</span>
                        <div class="share-big-stat" style="font-size: 1.55rem;">${persona.age}</div>
                        <div class="share-sub-stat">Actual: ${userProfile.realAge} anys</div>
                    </div>
                    <div>
                        <span class="share-mini-label">Estat Vital</span>
                        <div class="share-big-stat" style="font-size: 1rem;">${persona.status}</div>
                    </div>
                </div>
                <div style="margin-top: 10px;">
                    <span class="share-mini-label">Lloc Habitual 2026</span>
                    <div class="share-big-stat" style="font-size: 1.1rem; line-height: 1.2;">${persona.place}</div>
                </div>
                ${footerSVG}
            </div>
        `;
    }
}

async function downloadWrappedCardPNG() {
    const btn = document.getElementById('download-png-btn');
    const target = document.getElementById('export-card-target');
    const originalHTML = btn.innerHTML;

    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> GENERANT IMATGE...';
    btn.disabled = true;

    try {
        const canvas = await html2canvas(target, {
            scale: 3,
            backgroundColor: '#181818',
            useCORS: true
        });

        const dataUrl = canvas.toDataURL('image/png');
        const link = document.createElement('a');
        link.download = `Molins-Wrapped-2026-${userProfile.name.replace(/\s+/g, '_')}.png`;
        link.href = dataUrl;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    } catch (err) {
        console.error(err);
    } finally {
        btn.innerHTML = originalHTML;
        btn.disabled = false;
    }
}

/* ---------------------------------------------------------
   6. NAVEGACIÓ, OBSERVERS I UTILITATS
   --------------------------------------------------------- */
function buildSideDots() {
    const sections = document.querySelectorAll('.snap-section');
    const dotsContainer = document.getElementById('side-dots');
    dotsContainer.innerHTML = '';

    sections.forEach((sec, idx) => {
        const dot = document.createElement('button');
        dot.className = `nav-dot ${idx === 0 ? 'active' : ''}`;
        dot.title = sec.dataset.title || `Secció ${idx + 1}`;
        dot.addEventListener('click', () => {
            sec.scrollIntoView({ behavior: 'smooth' });
        });
        dotsContainer.appendChild(dot);
    });
}

function setupScrollObserver() {
    const sections = document.querySelectorAll('.snap-section');
    const dots = document.querySelectorAll('.nav-dot');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');

                const idx = Array.from(sections).indexOf(entry.target);
                dots.forEach((d, i) => d.classList.toggle('active', i === idx));

                // Disparar odòmetre si és visible
                const counter = entry.target.querySelector('.numeric-counter');
                if (counter && !counter.classList.contains('counted')) {
                    animateValue(counter, 0, parseInt(counter.dataset.target, 10), 1900);
                    counter.classList.add('counted');
                }

                // Disparar comptador d'Edat Molinenca pujant en directe
                const ageCounter = entry.target.querySelector('#molinenc-age-counter');
                if (ageCounter && !ageCounter.classList.contains('counted')) {
                    animateValue(ageCounter, 0, parseInt(ageCounter.dataset.target, 10), 1800);
                    ageCounter.classList.add('counted');
                    const meter = entry.target.querySelector('#age-meter-fill');
                    if (meter) meter.style.width = meter.dataset.width;
                }

                // Disparar barres del termòmetre i comparativa si són visibles
                entry.target.querySelectorAll('.bar-fill, .compare-bar-user').forEach(bar => {
                    bar.style.width = bar.dataset.width;
                });
            }
        });
    }, { threshold: 0.42 });

    sections.forEach(sec => observer.observe(sec));
}

function animateValue(obj, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const currentVal = Math.floor(easeOut * (end - start) + start);
        obj.textContent = currentVal.toLocaleString('es-ES');
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

function escapeHtml(str) {
    return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}