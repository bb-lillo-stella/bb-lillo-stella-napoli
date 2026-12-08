(() => {
  'use strict';
  const form = document.querySelector('#booking-form');
  const checkin = document.querySelector('#checkin');
  const checkout = document.querySelector('#checkout');
  const arrival = document.querySelector('#arrival-time');
  let arrivalNote = document.querySelector('#arrival-note');
  if(!arrivalNote && arrival && arrival.parentElement){
    arrivalNote = document.createElement('span');
    arrivalNote.id = 'arrival-note';
    arrivalNote.className = 'payment-note';
    arrivalNote.style.display = 'block';
    arrivalNote.style.marginTop = '8px';
    arrivalNote.style.textTransform = 'none';
    arrivalNote.style.letterSpacing = 'normal';
    arrivalNote.style.lineHeight = '1.4';
    arrival.parentElement.appendChild(arrivalNote);
  }
  const room = document.querySelector('#room');
  const guests = document.querySelector('#guests');
  const payment = document.querySelector('#payment');
  const transfer = document.querySelector('#airport-transfer');
  const welcome = document.querySelector('#welcome-extra');
  const send = document.querySelector('#send-request');
  const error = document.querySelector('#booking-error');
  const status = document.querySelector('#booking-status');
  const clientFirst = document.querySelector('#client-firstname');
  const clientLast = document.querySelector('#client-lastname');
  const clientNat = document.querySelector('#client-nationality');
  const clientCity = document.querySelector('#client-city');
  const minors05 = document.querySelector('#minors-0-5');
  const minors611 = document.querySelector('#minors-6-11');
  const minors1217 = document.querySelector('#minors-12-17');
  const over60 = document.querySelector('#over-60');
  const clientPath = document.querySelector('#client-pathology');
  const clientRel = document.querySelector('#client-relationship');
  const clientError = document.querySelector('#client-error');
  const t = (key, values) => window.siteI18n.t(key, values);
  const rooms = {matrimoniale:{name:'Camera Rossa Matrimoniale n. 3',price:40,max:3},singola:{name:'Camera uso misto Matrimoniale Single n. 2',price:30,max:3},balcone:{name:'Camera Matrimoniale armadio rosso e balcone n. 1',price:35,max:3}};
  const paymentNames = {full:'Carta o bonifico · prezzo pieno',cash:"Contanti all'ingresso · sconto 15%",deposit:'Confermato bonifico acconto 20% e sconto 20%, spuntare per aggiornare il preventivo. Saldo residuo in contanti'};
  const welcomeNames = {none:'Accoglienza 12:00 - 19:00',outside:'Dalle 9:00 alle 12:00 e dalle 19:00 alle 21:00 · + 5,00€ una tantum',night:'Orario notturno dalle 21:00 alle 9:00 · + 10,00€ una tantum'};
  const dateString = d => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
  const nextDay = s => {const d = new Date(`${s}T12:00:00`);d.setDate(d.getDate()+1);return dateString(d);};
  const euros = n => new Intl.NumberFormat(window.siteI18n.locale,{style:'currency',currency:'EUR',maximumFractionDigits:2}).format(n);
  const fmtDate = s => new Date(`${s}T12:00:00`).toLocaleDateString(window.siteI18n.locale,{day:'2-digit',month:'short',year:'numeric'});
  const text = (id,value) => {const el=document.getElementById(id); if(el) el.textContent=value;};
  const val = el => el ? el.value.trim() : '';
  const GREETING = 'Buongiorno. Vorrei richiedere disponibilità al B&B Lillo - Stella per soggiornare.';
  const ADULT_TEXT = 'dichiaro di essere maggiore di anni 18, e di accompagnarmi a persona maggiore di anni 18. Presenteremo i documenti comprovanti originali in visione al momento dell\'ingresso nella struttura';
  const ADULT_LABEL = 'SOLO PER MAGGIORENNI DI ANNI 18';
  const PAY_IBAN = 'IT00 X000 0000 0000 0000 0000 000';
  const PAY_HOLDER = 'B&B Lillo - Stella';
  const PAY_BANK = '';
  const PAY_PHONE_VERY = '+39 339 666 3166';
  const PAY_WHATSAPP = '393396663166';
  const CAUSALE = 'rimborso spese amministrazione';
  const PAY_UNLOCK_CODE = '1234';
  const PAY_UNLOCK_MINUTES = 30;
  // ===== NAZIONALITA: EUROPA + AFRICA + AMERICA LATINA =====
  const NATIONALITIES = [
    'Albanese','Andorrana','Austriaca','Belga','Bielorussa','Bosniaca','Britannica','Bulgara','Cipriota','Croata','Ceca','Danese','Estone','Finlandese','Francese','Tedesca','Greca','Ungherese','Irlandese','Islandese','Italiana','Kosovara','Lettone','Liechtensteinese','Lituana','Lussemburghese','Macedone','Maltese','Moldava','Monegasca','Montenegrina','Norvegese','Olandese','Polacca','Portoghese','Rumena','Russa','Sammarinese','Serba','Slovacca','Slovena','Spagnola','Svedese','Svizzera','Ucraina','Vaticana',
    'Algerina','Angolana','Beninese','Botsuaniana','Burkinabé','Burundese','Camerunese','Capoverdiana','Centrafricana','Ciadiana','Comoriana','Congolese (Rep. del Congo)','Congolese (Rep. Dem. del Congo)','Ivoriana','Gibutiana','Egiziana','Equatoguineana','Eritrea','Etiope','Gabonese','Gambiana','Ghanese','Guineana','Guineana-Bissau','Keniota','Lesothiana','Liberiana','Libica','Malgascia','Malawiana','Maliana','Mauritana','Mauriziana','Marocchina','Mozambicana','Namibiana','Nigerina','Nigeriana','Ruandese','Santomense','Senegalese','Seychellese','Sierraleonese','Somala','Sudafricana','Sudsudanese','Sudanese','Eswatiniana','Tanzaniana','Togolese','Tunisina','Ugandese','Zambiana','Zimbabwiana','Saharawi',
    'Argentina','Boliviana','Brasiliana','Cilena','Colombiana','Costaricana','Cubana','Dominicana','Ecuadoregna','Salvadoregna','Guatemalteca','Haitiana','Honduregna','Messicana','Nicaraguense','Panamense','Paraguaiana','Peruviana','Portoricana','Uruguaiana','Venezuelana','Beliziana','Giamaicana','Trinidense','Barbadosiana','Bahamense','Grenadina','Santaluciana','Vincentina','Antiguana','Dominicese','Kittitiana','Surinamese','Guyanense'
  ];
  function injectNationalityDatalist(){
    const field = document.querySelector('#client-nationality');
    if(!field) return null;
    if(field.tagName === 'SELECT'){
      if(field.querySelector('option[value="Italiana"]')) return field;
      field.innerHTML = '';
      const empty = document.createElement('option');
      empty.value = ''; empty.textContent = 'Seleziona nazionalità…';
      field.appendChild(empty);
      NATIONALITIES.forEach(n=>{
        const o = document.createElement('option');
        o.value = n; o.textContent = n;
        field.appendChild(o);
      });
      return field;
    }
    let list = document.getElementById('nationality-list');
    if(!list){
      list = document.createElement('datalist');
      list.id = 'nationality-list';
      NATIONALITIES.forEach(n=>{
        const o = document.createElement('option');
        o.value = n;
        list.appendChild(o);
      });
      document.body.appendChild(list);
    }
    field.setAttribute('list', 'nationality-list');
    field.setAttribute('autocomplete', 'off');
    field.setAttribute('placeholder', 'Scrivi le prime lettere, es. Ita… / Bra… / Mar…');
    return field;
  }
  // ===== CITTA DI RESIDENZA: ITALIA (piccole città con provincia) + EUROPA =====
  const CITIES = [
    'Napoli (NA)','Acerra (NA)','Afragola (NA)','Agerola (NA)','Anacapri (NA)','Arzano (NA)','Bacoli (NA)','Barano d\'Ischia (NA)','Boscoreale (NA)','Boscotrecase (NA)','Brusciano (NA)','Caivano (NA)','Calvizzano (NA)','Camposano (NA)','Capri (NA)','Carbonara di Nola (NA)','Cardito (NA)','Casalnuovo di Napoli (NA)','Casamarciano (NA)','Casamicciola Terme (NA)','Casandrino (NA)','Casavatore (NA)','Casola di Napoli (NA)','Casoria (NA)','Castellammare di Stabia (NA)','Castello di Cisterna (NA)','Cercola (NA)','Cicciano (NA)','Cimitile (NA)','Comiziano (NA)','Crispano (NA)','Ercolano (NA)','Forio (NA)','Frattamaggiore (NA)','Frattaminore (NA)','Giugliano in Campania (NA)','Gragnano (NA)','Grumo Nevano (NA)','Ischia (NA)','Lacco Ameno (NA)','Lettere (NA)','Liveri (NA)','Marano di Napoli (NA)','Mariglianella (NA)','Marigliano (NA)','Massa Lubrense (NA)','Melito di Napoli (NA)','Meta (NA)','Monte di Procida (NA)','Mugnano di Napoli (NA)','Nola (NA)','Ottaviano (NA)','Palma Campania (NA)','Piano di Sorrento (NA)','Pimonte (NA)','Poggiomarino (NA)','Pollena Trocchia (NA)','Pomigliano d\'Arco (NA)','Pompei (NA)','Portici (NA)','Pozzuoli (NA)','Procida (NA)','Qualiano (NA)','Quarto (NA)','Roccarainola (NA)','San Gennaro Vesuviano (NA)','San Giorgio a Cremano (NA)','San Giuseppe Vesuviano (NA)','San Paolo Bel Sito (NA)','San Sebastiano al Vesuvio (NA)','San Vitaliano (NA)','Santa Maria la Carità (NA)','Sant\'Agnello (NA)','Sant\'Anastasia (NA)','Sant\'Antimo (NA)','Sant\'Antonio Abate (NA)','Saviano (NA)','Scisciano (NA)','Serrara Fontana (NA)','Somma Vesuviana (NA)','Sorrento (NA)','Striano (NA)','Terzigno (NA)','Torre Annunziata (NA)','Torre del Greco (NA)','Trecase (NA)','Tufino (NA)','Vico Equense (NA)','Villaricca (NA)','Visciano (NA)','Volla (NA)',
    'Avellino (AV)','Ariano Irpino (AV)','Atripalda (AV)','Montella (AV)','Solofra (AV)','Benevento (BN)','Telese Terme (BN)','Montesarchio (BN)','Caserta (CE)','Aversa (CE)','Capua (CE)','Maddaloni (CE)','Marcianise (CE)','Mondragone (CE)','Santa Maria Capua Vetere (CE)','Sessa Aurunca (CE)','Teverola (CE)','Salerno (SA)','Agropoli (SA)','Amalfi (SA)','Battipaglia (SA)','Cava de\' Tirreni (SA)','Eboli (SA)','Nocera Inferiore (SA)','Nocera Superiore (SA)','Pagani (SA)','Positano (SA)','Ravello (SA)','Scafati (SA)','Vietri sul Mare (SA)',
    'Roma (RM)','Milano (MI)','Torino (TO)','Firenze (FI)','Bologna (BO)','Genova (GE)','Venezia (VE)','Verona (VR)','Bari (BA)','Catania (CT)','Palermo (PA)','Messina (ME)','Trieste (TS)','Padova (PD)','Brescia (BS)','Parma (PR)','Modena (MO)','Reggio Emilia (RE)','Perugia (PG)','Livorno (LI)','Cagliari (CA)','Ancona (AN)','Pescara (PE)','L\'Aquila (AQ)','Trento (TN)','Bolzano (BZ)','Udine (UD)','Lecce (LE)','Taranto (TA)','Foggia (FG)','Brindisi (BR)','Cosenza (CS)','Reggio Calabria (RC)','Catanzaro (CZ)','Crotone (KR)','Vibo Valentia (VV)','Sassari (SS)','Nuoro (NU)','Oristano (OR)','Olbia (SS)','Aosta (AO)','Asti (AT)','Alessandria (AL)','Cuneo (CN)','Novara (NO)','Vercelli (VC)','Biella (BI)','Verbania (VB)','Varese (VA)','Como (CO)','Lecco (LC)','Bergamo (BG)','Cremona (CR)','Mantova (MN)','Pavia (PV)','Lodi (LO)','Monza (MB)','Sondrio (SO)','Vicenza (VI)','Treviso (TV)','Belluno (BL)','Rovigo (RO)','Pordenone (PN)','Gorizia (GO)','La Spezia (SP)','Savona (SV)','Imperia (IM)','Massa (MS)','Lucca (LU)','Pistoia (PI)','Pisa (PI)','Prato (PO)','Arezzo (AR)','Siena (SI)','Grosseto (GR)','Pesaro (PU)','Macerata (MC)','Ascoli Piceno (AP)','Fermo (FM)','Terni (TR)','Rieti (RI)','Viterbo (VT)','Frosinone (FR)','Latina (LT)','Chieti (CH)','Teramo (TE)','Campobasso (CB)','Isernia (IS)','Potenza (PZ)','Matera (MT)','Andria (BT)','Barletta (BT)','Trani (BT)','Siracusa (SR)','Ragusa (RG)','Trapani (TP)','Agrigento (AG)','Caltanissetta (CL)','Enna (EN)',
    'Sesto San Giovanni (MI)','Cinisello Balsamo (MI)','Legnano (MI)','Rho (MI)','Cologno Monzese (MI)','Paderno Dugnano (MI)','Rozzano (MI)','San Donato Milanese (MI)','Corsico (MI)','Abbiategrasso (MI)','Magenta (MI)','Gorgonzola (MI)','Gallarate (VA)','Busto Arsizio (VA)','Saronno (VA)','Desio (MB)','Seregno (MB)','Lissone (MB)','Vimercate (MB)','Treviglio (BG)','Seriate (BG)','Dalmine (BG)','Romano di Lombardia (BG)','Chiari (BS)','Desenzano del Garda (BS)','Lumezzane (BS)','Rovato (BS)','Castelfranco Veneto (TV)','Conegliano (TV)','Montebelluna (TV)','Mestre (VE)','Chioggia (VE)','San Donà di Piave (VE)','Jesolo (VE)','Abano Terme (PD)','Este (PD)','Monselice (PD)','Schio (VI)','Bassano del Grappa (VI)','Valdagno (VI)','Arzignano (VI)','Thiene (VI)','Rovereto (TN)','Pergine Valsugana (TN)','Merano (BZ)','Bressanone (BZ)','Brunico (BZ)','Pinerolo (TO)','Collegno (TO)','Rivoli (TO)','Moncalieri (TO)','Nichelino (TO)','Settimo Torinese (TO)','Chieri (TO)','Ivrea (TO)','Alba (CN)','Bra (CN)','Fossano (CN)','Mondovì (CN)','Saluzzo (CN)','Rapallo (GE)','Chiavari (GE)','Lavagna (GE)','Sestri Levante (GE)','Albenga (SV)','Cairo Montenotte (SV)','Viareggio (LU)','Camaiore (LU)','Pietrasanta (LU)','Empoli (FI)','Scandicci (FI)','Sesto Fiorentino (FI)','Campi Bisenzio (FI)','Bagno a Ripoli (FI)','Pontedera (PI)','Cascina (PI)','San Miniato (PI)','Volterra (PI)','Cecina (LI)','Piombino (LI)','Rosignano Marittimo (LI)','Colle di Val d\'Elsa (SI)','Poggibonsi (SI)','Montepulciano (SI)','Orvieto (TR)','Foligno (PG)','Città di Castello (PG)','Spoleto (PG)','Assisi (PG)','Gubbio (PG)','Senigallia (AN)','Jesi (AN)','Fabriano (AN)','Fano (PU)','Urbino (PU)','Civitanova Marche (MC)','Recanati (MC)','San Benedetto del Tronto (AP)','Giulianova (TE)','Roseto degli Abruzzi (TE)','Avezzano (AQ)','Sulmona (AQ)','Lanciano (CH)','Vasto (CH)','Ortona (CH)','Termoli (CB)','Aprilia (LT)','Cisterna di Latina (LT)','Terracina (LT)','Formia (LT)','Gaeta (LT)','Anzio (RM)','Nettuno (RM)','Albano Laziale (RM)','Frascati (RM)','Guidonia Montecelio (RM)','Tivoli (RM)','Velletri (RM)','Civitavecchia (RM)','Fiumicino (RM)','Pomezia (RM)','Ardea (RM)','Monterotondo (RM)','Ostia (RM)','Bracciano (RM)','Cassino (FR)','Alatri (FR)','Sora (FR)','Tarquinia (VT)','Montalto di Castro (VT)','Acquapendente (VT)','Molfetta (BA)','Monopoli (BA)','Altamura (BA)','Corato (BA)','Bitonto (BA)','Triggiano (BA)','Modugno (BA)','Conversano (BA)','Martina Franca (TA)','Grottaglie (TA)','Manduria (TA)','San Severo (FG)','Cerignola (FG)','Manfredonia (FG)','Lucera (FG)','Fasano (BR)','Ostuni (BR)','Francavilla Fontana (BR)','Mesagne (BR)','Copertino (LE)','Nardò (LE)','Galatina (LE)','Gallipoli (LE)','Maglie (LE)','Tricase (LE)','Corigliano-Rossano (CS)','Rende (CS)','Castrovillari (CS)','Paola (CS)','Scalea (CS)','Lamezia Terme (CZ)','Soverato (CZ)','Gioia Tauro (RC)','Palmi (RC)','Siderno (RC)','Locri (RC)','Alghero (SS)','La Maddalena (SS)','Carbonia (SU)','Iglesias (SU)','Quartu Sant\'Elena (CA)','Selargius (CA)','Assemini (CA)','Capoterra (CA)','Sestu (CA)','Monserrato (CA)','Acireale (CT)','Caltagirone (CT)','Paternò (CT)','Misterbianco (CT)','Giarre (CT)','Adrano (CT)','Belpasso (CT)','Biancavilla (CT)','Taormina (ME)','Barcellona Pozzo di Gotto (ME)','Milazzo (ME)','Patti (ME)','Capo d\'Orlando (ME)','Bagheria (PA)','Carini (PA)','Monreale (PA)','Partinico (PA)','Termini Imerese (PA)','Cefalù (PA)','Corleone (PA)','Alcamo (TP)','Marsala (TP)','Mazara del Vallo (TP)','Castelvetrano (TP)','Erice (TP)','Sciacca (AG)','Licata (AG)','Canicattì (AG)','Favara (AG)','Gela (CL)','Niscemi (CL)','Vittoria (RG)','Modica (RG)','Comiso (RG)','Scicli (RG)','Pozzallo (RG)','Avola (SR)','Lentini (SR)','Augusta (SR)','Noto (SR)','Floridia (SR)','Piazza Armerina (EN)',
    'Parigi (Francia)','Lione (Francia)','Marsiglia (Francia)','Nizza (Francia)','Bordeaux (Francia)','Nantes (Francia)','Lille (Francia)','Tolosa (Francia)','Montpellier (Francia)','Strasburgo (Francia)','Londra (Regno Unito)','Manchester (Regno Unito)','Birmingham (Regno Unito)','Edimburgo (Regno Unito)','Glasgow (Regno Unito)','Liverpool (Regno Unito)','Bristol (Regno Unito)','Leeds (Regno Unito)','Madrid (Spagna)','Barcellona (Spagna)','Valencia (Spagna)','Siviglia (Spagna)','Bilbao (Spagna)','Malaga (Spagna)','Alicante (Spagna)','Granada (Spagna)','Saragozza (Spagna)','Palma di Maiorca (Spagna)','Berlino (Germania)','Monaco di Baviera (Germania)','Amburgo (Germania)','Colonia (Germania)','Francoforte (Germania)','Stoccarda (Germania)','Düsseldorf (Germania)','Dortmund (Germania)','Essen (Germania)','Lipsia (Germania)','Dresda (Germania)','Hannover (Germania)','Norimberga (Germania)','Amsterdam (Paesi Bassi)','Rotterdam (Paesi Bassi)','L\'Aia (Paesi Bassi)','Utrecht (Paesi Bassi)','Eindhoven (Paesi Bassi)','Bruxelles (Belgio)','Anversa (Belgio)','Gand (Belgio)','Bruges (Belgio)','Liegi (Belgio)','Lussemburgo (Lussemburgo)','Vienna (Austria)','Graz (Austria)','Linz (Austria)','Salisburgo (Austria)','Innsbruck (Austria)','Zurigo (Svizzera)','Ginevra (Svizzera)','Basilea (Svizzera)','Berna (Svizzera)','Losanna (Svizzera)','Lucerna (Svizzera)','Lisbona (Portogallo)','Porto (Portogallo)','Braga (Portogallo)','Coimbra (Portogallo)','Faro (Portogallo)','Atene (Grecia)','Salonicco (Grecia)','Patrasso (Grecia)','Heraklion (Grecia)','Rodi (Grecia)','Stoccolma (Svezia)','Göteborg (Svezia)','Malmö (Svezia)','Uppsala (Svezia)','Oslo (Norvegia)','Bergen (Norvegia)','Trondheim (Norvegia)','Copenaghen (Danimarca)','Aarhus (Danimarca)','Odense (Danimarca)','Helsinki (Finlandia)','Tampere (Finlandia)','Turku (Finlandia)','Oulu (Finlandia)','Reykjavik (Islanda)','Dublino (Irlanda)','Cork (Irlanda)','Galway (Irlanda)','Varsavia (Polonia)','Cracovia (Polonia)','Danzica (Polonia)','Wroclaw (Polonia)','Poznan (Polonia)','Lodz (Polonia)','Praga (Repubblica Ceca)','Brno (Repubblica Ceca)','Ostrava (Repubblica Ceca)','Bratislava (Slovacchia)','Kosice (Slovacchia)','Budapest (Ungheria)','Debrecen (Ungheria)','Szeged (Ungheria)','Bucarest (Romania)','Cluj-Napoca (Romania)','Timisoara (Romania)','Iasi (Romania)','Sofia (Bulgaria)','Plovdiv (Bulgaria)','Varna (Bulgaria)','Zagabria (Croazia)','Spalato (Croazia)','Fiume (Croazia)','Dubrovnik (Croazia)','Lubiana (Slovenia)','Maribor (Slovenia)','Belgrado (Serbia)','Novi Sad (Serbia)','Sarajevo (Bosnia)','Mostar (Bosnia)','Skopje (Macedonia del Nord)','Tirana (Albania)','Durazzo (Albania)','Valona (Albania)','Podgorica (Montenegro)','Pristina (Kosovo)','Kiev (Ucraina)','Leopoli (Ucraina)','Odessa (Ucraina)','Kharkiv (Ucraina)','Minsk (Bielorussia)','Vilnius (Lituania)','Kaunas (Lituania)','Riga (Lettonia)','Tallinn (Estonia)','Tartu (Estonia)','La Valletta (Malta)','Nicosia (Cipro)','Limassol (Cipro)','Monaco (Principato di Monaco)','Andorra la Vella (Andorra)','San Marino (San Marino)','Città del Vaticano (Vaticano)','Mosca (Russia)','San Pietroburgo (Russia)','Istanbul (Turchia)','Ankara (Turchia)','Izmir (Turchia)','Antalya (Turchia)'
  ];
  function injectCityDatalist(){
    const field = document.querySelector('#client-city');
    if(!field) return null;
    if(field.tagName === 'SELECT'){
      if(field.querySelector('option[value="Napoli (NA)"]')) return field;
      field.innerHTML = '';
      const empty = document.createElement('option');
      empty.value = ''; empty.textContent = 'Seleziona città di residenza…';
      field.appendChild(empty);
      CITIES.forEach(c=>{
        const o = document.createElement('option');
        o.value = c; o.textContent = c;
        field.appendChild(o);
      });
      return field;
    }
    let list = document.getElementById('city-list');
    if(!list){
      list = document.createElement('datalist');
      list.id = 'city-list';
      CITIES.forEach(c=>{
        const o = document.createElement('option');
        o.value = c;
        list.appendChild(o);
      });
      document.body.appendChild(list);
    }
    field.setAttribute('list', 'city-list');
    field.setAttribute('autocomplete', 'off');
    field.setAttribute('placeholder', 'Scrivi le prime lettere, es. Na… / Po… / Acer…');
    return field;
  }
  function stripGreetingForConfirm(msg){
    if(!msg) return msg;
    if(!/Importo ricaricato ricevuto|Conferma:\s*abbiamo ricevuto la ricarica/i.test(msg)) return msg;
    let out = msg.replace(new RegExp('^\\s*' + GREETING.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s*\\n?', 'i'), '');
    out = out.replace(/^\s*Buongiorno\.[^\n]*\n?/i, '');
    return out;
  }
  function removeDeductRowFromDarkBand(){
    const row = document.getElementById('deduct-recharge-row');
    if(row) row.remove();
  }
  function addACToRooms(){
    document.querySelectorAll('article.room').forEach(card=>{
      const title = (card.querySelector('h3')?.textContent || '');
      const isRoom3 = /Matrimoniale n\.?\s*3/i.test(title);
      const isRoom1 = /balcone n\.?\s*1/i.test(title);
      const isRoom2 = /Single n\.?\s*2/i.test(title);
      card.querySelectorAll('.room-heading p, .room-heading strong, .room-heading small, .room-heading span').forEach(el=>{
        if(/aria condizionata/i.test(el.textContent || '')){
          el.textContent = (el.textContent || '').replace(/,?\s*aria condizionata\.?/gi, '').replace(/\s{2,}/g,' ').trim();
        }
      });
      card.querySelectorAll('p, span, div').forEach(el=>{
        if(el.closest('ul')) return;
        if(el.closest('.room-heading')) return;
        if(el.children.length === 0 && /^\s*aria condizionata\s*\.?\s*$/i.test(el.textContent || '')){
          el.remove();
        }
      });
      const ul = card.querySelector('ul');
      if(!ul) return;
      const acItems = Array.from(ul.querySelectorAll('li')).filter(li=>/aria condizionata/i.test(li.textContent || ''));
      if(isRoom2){
        acItems.forEach(li=>li.remove());
        return;
      }
      if(isRoom3 || isRoom1){
        acItems.slice(1).forEach(li=>li.remove());
        if(acItems.length === 0){
          const li = document.createElement('li');
          li.textContent = 'Aria condizionata';
          ul.prepend(li);
        } else {
          acItems[0].textContent = 'Aria condizionata';
          ul.prepend(acItems[0]);
        }
      }
    });
  }
  function fixTopBlueBand(){
    const NEW_TEXT = '✦ Prenota diretto e Senza commissioni a Napoli centro (piazza Carlo 3°) ✦';
    const ribbon = document.querySelector('.ribbon');
    if(ribbon && ribbon.textContent.includes('Prenota diretto e Senza commissioni a Napoli centro (piazza Carlo 3°)')){
      return true;
    }
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const nodes = []; let node;
    while(node = walker.nextNode()) nodes.push(node);
    let done = false;
    for(const n of nodes){
      if(!n.nodeValue || !/Prenota diretto\s*✦\s*Senza commissioni\s*✦\s*Napoli/i.test(n.nodeValue)) continue;
      if(n.parentElement && n.parentElement.closest('script, style, #payment-section-04')) continue;
      n.nodeValue = n.nodeValue.replace(/Prenota diretto\s*✦\s*Senza commissioni\s*✦\s*Napoli/i, NEW_TEXT);
      done = true;
    }
    return done;
  }
  function removePaymentConditions(){
    const all = Array.from(document.querySelectorAll('a, button, li, p, span, h1, h2, h3, h4, h5, h6, summary, div'));
    for(const el of all){
      if(!el.isConnected) continue;
      if(el.closest('#payment-section-04')) continue;
      if(el.closest('.ribbon')) continue;
      const txt = (el.textContent || '').trim();
      if(!/condizioni di pagamento/i.test(txt)) continue;
      if(txt.length < 120){
        const det = el.closest('details');
        if(det){ det.style.display = 'none'; continue; }
        const sec = el.closest('section');
        if(sec && (sec.textContent||'').trim().length < 1200 && /^Condizioni di pagamento/i.test((sec.textContent||'').trim().slice(0,40))){
          sec.style.display = 'none'; continue;
        }
        el.style.display = 'none';
      }
    }
    document.querySelectorAll('details, section').forEach(el=>{
      if(el.closest('#payment-section-04')) return;
      if(el.closest('.ribbon')) return;
      const txt = (el.textContent||'').trim();
      if(/^Condizioni di pagamento/i.test(txt) && txt.length < 1200) el.style.display = 'none';
    });
  }
  function stripACForSingola(){
    document.querySelectorAll('article.room').forEach(card=>{
      const title = (card.querySelector('h3')?.textContent || '');
      if(!/Single n\.?\s*2/i.test(title)) return;
      card.querySelectorAll('ul li').forEach(li=>{
        if(/aria condizionata/i.test(li.textContent || '')) li.remove();
      });
    });
  }
  function isCausaleChecked(){ const cb = document.getElementById('pay-causale-check'); return !!(cb && cb.checked); }
  function isIbanUnlocked(){
    try{
      const until = Number(sessionStorage.getItem('pay-iban-until') || '0');
      if(Date.now() < until) return true;
      const p = new URLSearchParams(location.search);
      if(p.get('mostra-iban') === '1' || p.get('sblocca-iban') === '1'){ sessionStorage.setItem('pay-iban-until', String(Date.now() + PAY_UNLOCK_MINUTES*60000)); return true; }
    }catch(_){}
    return false;
  }
  function ibanDisplay(){ if(!isCausaleChecked()) return '•••• •••• •••• •••• •••• ••••'; return isIbanUnlocked() ? PAY_IBAN : '•••• •••• •••• •••• •••• ••••'; }
  // ===== MODALITA PAGAMENTO - RADIO, SENZA LABEL CHE ANNULLA IL CLICK =====
  function isBonificoUnlocked(){
    try{
      const until = Number(sessionStorage.getItem('pay-bonifico-until') || '0');
      if(Date.now() < until) return true;
      const p = new URLSearchParams(location.search);
      if(p.get('sblocca-bonifico') === '1'){ sessionStorage.setItem('pay-bonifico-until', String(Date.now() + PAY_UNLOCK_MINUTES*60000)); return true; }
    }catch(_){}
    return false;
  }
  function isAccontoUnlocked(){
    try{
      const until = Number(sessionStorage.getItem('pay-acconto-until') || '0');
      if(Date.now() < until) return true;
      const p = new URLSearchParams(location.search);
      if(p.get('sblocca-acconto') === '1'){ sessionStorage.setItem('pay-acconto-until', String(Date.now() + PAY_UNLOCK_MINUTES*60000)); return true; }
    }catch(_){}
    return false;
  }
  function selectPaymentMode(value){
    if(!payment) return;
    payment.value = value;
    document.querySelectorAll('input[name="pay-mode-radio"]').forEach(r=>{
      r.checked = (r.value === value);
    });
    update();
  }
  function doUnlockBonifico(){
    if(isBonificoUnlocked()){
      syncPaymentModeChoices();
      selectPaymentMode('full');
      return true;
    }
    const code = prompt('Codice struttura per sbloccare "Carta o bonifico - prezzo pieno":');
    if(code === null) return false;
    if(code === PAY_UNLOCK_CODE){
      try{ sessionStorage.setItem('pay-bonifico-until', String(Date.now() + PAY_UNLOCK_MINUTES*60000)); }catch(_){}
      syncPaymentModeChoices();
      selectPaymentMode('full');
      return true;
    }
    alert('Codice errato. Bonifico non sbloccato.');
    return false;
  }
  function doUnlockAcconto(){
    if(isAccontoUnlocked()){
      syncPaymentModeChoices();
      selectPaymentMode('deposit');
      return true;
    }
    const code = prompt('Codice struttura per sbloccare "Confermato bonifico acconto 20% e sconto 20%":');
    if(code === null) return false;
    if(code === PAY_UNLOCK_CODE){
      try{ sessionStorage.setItem('pay-acconto-until', String(Date.now() + PAY_UNLOCK_MINUTES*60000)); }catch(_){}
      syncPaymentModeChoices();
      selectPaymentMode('deposit');
      return true;
    }
    alert('Codice errato. Acconto non sbloccato.');
    return false;
  }
  function syncPaymentModeChoices(){
    const fullR = document.getElementById('pay-mode-full');
    const cashR = document.getElementById('pay-mode-cash');
    const depR = document.getElementById('pay-mode-deposit');
    const fullBtn = document.getElementById('pay-unlock-bonifico');
    const depBtn = document.getElementById('pay-unlock-acconto');
    if(!fullR && !cashR && !depR) return;
    if(fullR){
      const unlocked = isBonificoUnlocked();
      fullR.closest('div.pay-mode-row').style.opacity = unlocked ? '1' : '0.6';
      if(fullBtn) fullBtn.textContent = unlocked ? 'Bonifico sbloccato ✓' : 'Sblocca bonifico';
    }
    if(depR){
      const unlocked = isAccontoUnlocked();
      depR.closest('div.pay-mode-row').style.opacity = unlocked ? '1' : '0.6';
      if(depBtn) depBtn.textContent = unlocked ? 'Acconto sbloccato ✓' : 'Sblocca acconto';
    }
    if(payment){
      if(fullR) fullR.checked = payment.value === 'full';
      if(cashR) cashR.checked = payment.value === 'cash';
      if(depR) depR.checked = payment.value === 'deposit';
    }
  }
  function injectPaymentModeChoices(){
    if(!payment) return null;
    const existing = document.getElementById('payment-mode-choices');
    if(existing){ syncPaymentModeChoices(); return existing; }
    payment.style.display = 'none';
    const wrap = document.createElement('div');
    wrap.id = 'payment-mode-choices';
    wrap.style.display = 'flex';
    wrap.style.flexDirection = 'column';
    wrap.style.gap = '10px';
    wrap.style.margin = '10px 0';
    const makeRow = (id, value, title, subtitle, unlockBtnId, unlockFn) => {
      const row = document.createElement('div');
      row.className = 'pay-mode-row';
      row.style.display = 'flex';
      row.style.gap = '10px';
      row.style.alignItems = 'flex-start';
      row.style.border = '1px solid #ddd';
      row.style.borderRadius = '10px';
      row.style.padding = '10px 12px';
      row.style.background = '#fff';
      row.style.cursor = 'pointer';
      const radio = document.createElement('input');
      radio.type = 'radio';
      radio.name = 'pay-mode-radio';
      radio.id = id;
      radio.value = value;
      radio.style.width = '20px';
      radio.style.height = '20px';
      radio.style.flexShrink = '0';
      radio.style.marginTop = '2px';
      radio.style.accentColor = '#000';
      radio.style.cursor = 'pointer';
      radio.addEventListener('change', ()=>{
        if(value === 'full' && !isBonificoUnlocked()){
          radio.checked = false;
          syncPaymentModeChoices();
          alert('La struttura deve prima sbloccare "Carta o bonifico" con il pulsante "Sblocca bonifico".');
          doUnlockBonifico();
          return;
        }
        if(value === 'deposit' && !isAccontoUnlocked()){
          radio.checked = false;
          syncPaymentModeChoices();
          alert('La struttura deve prima sbloccare "Confermato bonifico acconto 20% e sconto 20%" con il pulsante "Sblocca acconto".');
          doUnlockAcconto();
          return;
        }
        selectPaymentMode(value);
      });
      row.addEventListener('click', (e)=>{
        if(e.target.closest('button')) return;
        if(e.target === radio) return;
        radio.click();
      });
      const txtWrap = document.createElement('div');
      txtWrap.style.display = 'flex';
      txtWrap.style.flexDirection = 'column';
      txtWrap.style.gap = '4px';
      txtWrap.style.flex = '1';
      const titleEl = document.createElement('div');
      titleEl.textContent = title;
      titleEl.style.fontWeight = '700';
      titleEl.style.lineHeight = '1.3';
      txtWrap.appendChild(titleEl);
      if(subtitle){
        const sub = document.createElement('div');
        sub.textContent = subtitle;
        sub.style.fontSize = '.85em';
        sub.style.lineHeight = '1.4';
        sub.style.opacity = '0.8';
        txtWrap.appendChild(sub);
      }
      if(unlockBtnId){
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.id = unlockBtnId;
        btn.textContent = unlockBtnId === 'pay-unlock-bonifico' ? 'Sblocca bonifico' : 'Sblocca acconto';
        btn.style.cursor = 'pointer';
        btn.style.background = '#fff';
        btn.style.color = '#111';
        btn.style.border = '1px solid #111';
        btn.style.borderRadius = '8px';
        btn.style.padding = '7px 10px';
        btn.style.fontWeight = '700';
        btn.style.fontSize = '.85em';
        btn.style.alignSelf = 'flex-start';
        btn.addEventListener('click', (e)=>{
          e.preventDefault();
          e.stopPropagation();
          unlockFn();
        });
        txtWrap.appendChild(btn);
      }
      row.appendChild(radio);
      row.appendChild(txtWrap);
      return row;
    };
    wrap.appendChild(makeRow('pay-mode-full','full','Carta o bonifico - prezzo pieno','Prezzo pieno. Pagamento con carta o bonifico da IBAN a IBAN.','pay-unlock-bonifico', doUnlockBonifico));
    wrap.appendChild(makeRow('pay-mode-cash','cash',"Contanti all'ingresso - sconto 15%",'Sconto 15% su camera + supplemento terzo ospite. Paghi in contanti all\'ingresso.', null, null));
    wrap.appendChild(makeRow('pay-mode-deposit','deposit','Confermato bonifico acconto 20% e sconto 20%, spuntare per aggiornare il preventivo. Saldo residuo in contanti','Spunta per aggiornare il preventivo. Saldo residuo in contanti in struttura.','pay-unlock-acconto', doUnlockAcconto));
    const hint = document.createElement('p');
    hint.style.fontSize = '.85em';
    hint.style.margin = '0';
    hint.style.lineHeight = '1.4';
    hint.textContent = 'Spunta 1 sola modalità. Bonifico e Acconto si possono spuntare solo dopo che la struttura li ha sbloccati.';
    wrap.appendChild(hint);
    if(payment.parentElement){
      if(payment.parentElement.tagName === 'LABEL'){
        payment.parentElement.after(wrap);
      } else {
        payment.after(wrap);
      }
    } else {
      form.appendChild(wrap);
    }
    if(payment.value === 'full' && !isBonificoUnlocked()) payment.value = 'cash';
    if(payment.value === 'deposit' && !isAccontoUnlocked()) payment.value = 'cash';
    syncPaymentModeChoices();
    return wrap;
  }
  let lastTotalCents = 0, lastDepositCents = 0, lastBaseTotalCents = 0, lastNights = 0, lastSingleDiscountCents = 0;
  let topupChosenCents = null;
  function isOwnerDeductChecked(){ const cb = document.getElementById('owner-deduct-recharge'); return !!(cb && cb.checked); }
  function getNightsFromDates(){ if(!checkin || !checkout || !checkin.value || !checkout.value) return 0; const n = Math.round((Date.parse(checkout.value)-Date.parse(checkin.value))/86400000); return n > 0 ? n : 0; }
  function injectNightsSelect(){
    if(document.getElementById('nights-select')) return document.getElementById('nights-select');
    if(!arrival) return null;
    const wrap = document.createElement('label'); wrap.id = 'nights-wrap'; wrap.style.display = 'block'; wrap.style.marginTop = '8px'; wrap.style.fontSize = '.95em'; wrap.style.fontWeight = '600';
    const labelSpan = document.createElement('span'); labelSpan.textContent = 'Numero notti (check-in / check-out)'; labelSpan.style.display = 'block'; labelSpan.style.marginBottom = '4px';
    const sel = document.createElement('select'); sel.id = 'nights-select'; sel.name = 'nights'; sel.style.width = '100%'; sel.style.padding = '8px 10px'; sel.style.borderRadius = '8px'; sel.style.border = '1px solid #ccc'; sel.style.fontSize = '.95em';
    for(let i=1;i<=30;i++){ const o = document.createElement('option'); o.value = String(i); o.textContent = i === 1 ? '1 notte' : `${i} notti`; sel.appendChild(o); }
    wrap.appendChild(labelSpan); wrap.appendChild(sel);
    if(arrival.parentElement){ if(arrival.nextSibling) arrival.parentElement.insertBefore(wrap, arrival.nextSibling); else arrival.parentElement.appendChild(wrap); } else { arrival.after(wrap); }
    sel.addEventListener('change', ()=>{ const n = Number(sel.value); if(!checkin || !checkin.value || !n) return; const d = new Date(`${checkin.value}T12:00:00`); d.setDate(d.getDate() + n); if(checkout) checkout.value = dateString(d); update(); });
    return sel;
  }
  function syncNightsSelect(nights){ const sel = document.getElementById('nights-select') || injectNightsSelect(); if(!sel) return; const n = nights || getNightsFromDates() || lastNights || 1; if(sel.value !== String(n)) sel.value = String(n); }
  function injectNightsInSummary(nights){
    let row = document.getElementById('nights-summary-row');
    if(!row){
      const desc = document.getElementById('stay-description'); const grand = document.getElementById('grand-total'); const anchor = desc || grand; if(!anchor) return;
      row = document.createElement('div'); row.id = 'nights-summary-row'; row.style.display = 'flex'; row.style.justifyContent = 'space-between'; row.style.fontSize = '.95em'; row.style.fontWeight = '700';
      row.innerHTML = `<span>Numero notti (check-in / check-out)</span><b id="nights-summary-total">—</b>`;
      if(desc && desc.parentElement) desc.parentElement.insertBefore(row, desc.nextSibling); else if(anchor.parentElement) anchor.parentElement.appendChild(row);
    }
    const el = document.getElementById('nights-summary-total'); if(el) el.textContent = nights ? `${nights} ${nights===1?'notte':'notti'}` : '—'; if(row) row.hidden = !nights;
  }
  // ===== VOCE AUTONOMA: DETRAZIONE SCONTO 1 SOLO OSPITE 20% =====
  function injectSingleDiscountRow(){
    let row = document.getElementById('single-discount-row');
    if(row) return row;
    const anchor = document.getElementById('discount-row') || document.getElementById('extra-guest-row') || document.getElementById('room-total');
    if(!anchor) return null;
    row = document.createElement('div');
    row.id = 'single-discount-row';
    row.style.display = 'flex';
    row.style.justifyContent = 'space-between';
    row.style.gap = '8px';
    row.style.padding = '4px 0';
    row.style.fontSize = '.95em';
    row.innerHTML = `<span>Detrazione sconto 1 solo ospite 20%</span><b id="single-discount-total">−0,00 €</b>`;
    if(anchor.parentElement){
      if(anchor.nextSibling) anchor.parentElement.insertBefore(row, anchor.nextSibling);
      else anchor.parentElement.appendChild(row);
    }
    return row;
  }
  function fixGreeting(msg){ if(!msg) return msg; if(/Importo ricaricato ricevuto|Conferma:\s*abbiamo ricevuto la ricarica/i.test(msg)) return stripGreetingForConfirm(msg); let out = msg; out = out.replace(/^\s*Ciao![^\n]*(\n|$)/i, GREETING + '\n'); out = out.replace(/^\s*Ciao!/i, GREETING); return out; }
  function findNameFields(scope){
    if(!scope) scope = document;
    let first = scope.querySelector('#use-day-firstname, #useday-firstname, [name*="use-day-first"], [name*="firstname"], [name*="nome"], [id*="firstname"], [id*="first-name"]');
    let last = scope.querySelector('#use-day-lastname, #useday-lastname, [name*="use-day-last"], [name*="lastname"], [name*="cognome"], [id*="lastname"], [id*="last-name"]');
    if(!first || !last){ const inputs = Array.from(scope.querySelectorAll('input[type="text"], input:not([type])')); for(const inp of inputs){ const hay = ((inp.placeholder||'') + ' ' + (inp.name||'') + ' ' + (inp.id||'') + ' ' + ((inp.closest('label')?.textContent||'') + ' ' + (document.querySelector(`label[for="${inp.id}"]`)?.textContent||''))).toLowerCase(); if(!first && (hay.includes('nome') && !hay.includes('cognome'))) first = inp; if(!last && hay.includes('cognome')) last = inp; } }
    if(!first) first = clientFirst; if(!last) last = clientLast; return {first, last};
  }
  function injectNameIntoMessage(msg){ if(!msg) return msg; if(/Nome:/i.test(msg)) return msg; const {first, last} = findNameFields(document); const fn = val(first), ln = val(last); if(!fn && !ln) return msg; const lines = msg.split('\n'); const toAdd = []; if(fn) toAdd.push(`Nome: ${fn}`); if(ln) toAdd.push(`Cognome: ${ln}`); lines.splice(lines.length ? 1 : 0, 0, ...toAdd); return lines.join('\n'); }
  function injectAdultIntoMessage(msg){ if(!msg) return msg; if(/maggiore di anni 18/i.test(msg)) return msg; const cb = document.querySelector('#use-day-adult, [data-use-day-adult]'); if(cb && !cb.checked) return msg; const isUseDay = /USE-DAY|USE DAY|USEDAY/i.test(msg) || (cb && cb.checked); if(!isUseDay) return msg; return msg + '\nDichiarazione: ' + ADULT_TEXT; }
  function fixWaUrl(url){
    try{
      if(typeof url !== 'string' || !url.includes('wa.me')) return url;
      const u = new URL(url, location.href); const raw = u.searchParams.get('text'); if(!raw) return url;
      let decoded = raw; try{ decoded = decodeURIComponent(raw); }catch(_){}
      let fixed = fixGreeting(decoded); fixed = stripGreetingForConfirm(fixed); fixed = injectNameIntoMessage(fixed); fixed = injectAdultIntoMessage(fixed); fixed = stripGreetingForConfirm(fixed);
      if(!/Numero notti/i.test(fixed) && lastNights){ const lines = fixed.split('\n'); const idx = lines.findIndex(l=>/Orario di arrivo|Check-in/i.test(l)); if(idx >= 0) lines.splice(idx+1, 0, `Numero notti (check-in / check-out): ${lastNights}`); else lines.splice(2, 0, `Numero notti (check-in / check-out): ${lastNights}`); fixed = lines.join('\n'); }
      if(!/Soggiorno:/i.test(fixed) && lastNights && guests){ const lines = fixed.split('\n'); const idx = lines.findIndex(l=>/Numero notti/i.test(l)); const sogg = `Soggiorno: ${lastNights} · Ospiti: ${guests.value || '1'}`; if(idx >= 0) lines.splice(idx+1, 0, sogg); else lines.splice(2, 0, sogg); fixed = lines.join('\n'); }
      fixed = stripGreetingForConfirm(fixed); if(fixed === decoded) return url; u.searchParams.set('text', fixed); return u.toString();
    }catch(_){ return url; }
  }
  if(!window.__waGreetingPatched){ window.__waGreetingPatched = true; const origOpen = window.open.bind(window); window.open = function(url, ...rest){ return origOpen(fixWaUrl(url), ...rest); }; document.addEventListener('click', (e)=>{ const a = e.target.closest && e.target.closest('a[href*="wa.me"]'); if(a && a.href){ const fixed = fixWaUrl(a.href); if(fixed !== a.href) a.href = fixed; } }, true); }
  function hasClientName(){ return !!(clientFirst && clientLast && val(clientFirst) && val(clientLast)); }
  function syncWelcomeFromArrival(){ if(!arrival || !welcome) return; const time = arrival.value || '14:00'; if(time >= '21:00' || time < '09:00') welcome.value = 'night'; else if(time < '12:00' || time >= '19:00') welcome.value = 'outside'; else welcome.value = 'none'; if(arrivalNote){ if(time >= '00:00' && time < '09:00') arrivalNote.textContent = `Orario ${time} - si riferisce alla notte tra la data reale di check-in selezionata ed il giorno dopo di arrivo risultante da calendario.`; else if(time >= '21:00' && time <= '23:59') arrivalNote.textContent = `Orario ${time} - si riferisce alla sera della data di check-in selezionata.`; else arrivalNote.textContent = `Orario ${time} - si riferisce alla data di check-in selezionata.`; } }
  function easterSunday(year){ const a = year % 19, b = Math.floor(year / 100), c = year % 100; const d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25); const g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30; const i = Math.floor(c / 4), k = c % 4; const l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451); const month = Math.floor((h + l - 7 * m + 114) / 31), day = ((h + l - 7 * m + 114) % 31) + 1; return dateString(new Date(year, month - 1, day)); }
  function isNationalHoliday(ds){ if(!ds) return false; const d = new Date(`${ds}T12:00:00`); const y = d.getFullYear(); const fixed = [`${y}-01-01`,`${y}-01-06`,`${y}-04-25`,`${y}-05-01`,`${y}-06-02`,`${y}-08-15`,`${y}-11-01`,`${y}-12-08`,`${y}-12-25`,`${y}-12-26`]; if(fixed.includes(ds)) return true; const easter = easterSunday(y); const easterMonday = nextDay(easter); return ds === easter || ds === easterMonday; }
  function countHolidayNights(checkinVal, nights){ if(!checkinVal || !nights) return 0; let count = 0; for(let i = 0; i < nights; i++){ const night = new Date(`${checkinVal}T12:00:00`); night.setDate(night.getDate() + i); const nightStr = dateString(night); const nextStr = dateString(new Date(night.getTime() + 86400000)); if(isNationalHoliday(nightStr) || isNationalHoliday(nextStr)) count++; } return count; }
  function currentAccontoCents(){ if(topupChosenCents !== null) return topupChosenCents; return lastDepositCents; }
  function refreshPayPreviews(){
    const total = lastTotalCents; const acconto = currentAccontoCents(); const saldo = Math.max(0, total - acconto);
    const set = (id, cents)=>{ const el = document.getElementById(id); if(el) el.textContent = total ? euros(cents/100) : '—'; };
    set('pay-total-preview', total); set('pay-total-preview-topup', total); set('pay-deposit-preview-topup', acconto); set('pay-balance-preview', saldo); set('pay-balance-preview-topup', saldo);
    const cb = document.getElementById('pay-causale-check'); if(cb && payment){ if(payment.value === 'full'){ cb.checked = true; } cb.required = true; }
    const topupName = document.getElementById('pay-topup-name'); if(topupName && clientFirst && clientLast){ const full = [val(clientFirst), val(clientLast)].filter(Boolean).join(' '); if(full) topupName.value = full; }
    const ibanEl = document.getElementById('pay-iban-text'); if(ibanEl) ibanEl.textContent = ibanDisplay();
    const unlockBtn = document.getElementById('pay-unlock-iban'); if(unlockBtn) unlockBtn.textContent = (isIbanUnlocked() && isCausaleChecked()) ? 'IBAN sbloccato per 30 min' : 'Sblocca IBAN (solo struttura)';
    const deductInfo = document.getElementById('owner-deduct-info'); if(deductInfo){ deductInfo.textContent = isOwnerDeductChecked() ? `Detrazione attiva: Totale base ${euros(lastBaseTotalCents/100)} − ricarica ${euros(acconto/100)} = Totale aggiornato ${euros(total/100)}` : `Totale base ${euros(lastBaseTotalCents/100)}. Spunta per detrarre la ricarica.`; }
    const deductLabel = document.getElementById('owner-deduct-label-text'); if(deductLabel) deductLabel.textContent = `solo struttura - detrai ricarica −${euros(acconto/100)}`;
    syncPaymentModeChoices();
  }
  function findStayContainer(){ const heads = Array.from(document.querySelectorAll('h1,h2,h3,h4,h5,h6,p,span,div,legend')); for(const h of heads){ if(/Il tuo soggiorno/i.test(h.textContent || '') && (h.textContent || '').trim().length < 60){ let el = h; for(let i=0;i<4 && el.parentElement;i++) el = el.parentElement; return el; } } return null; }
  function findBlackArea(){ const grand = document.getElementById('grand-total'); if(grand){ let el = grand; while(el && el !== document.body){ try{ const cs = getComputedStyle(el); const bg = cs.backgroundColor || ''; const m = bg.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/); if(m){ const r = Number(m[1]), g = Number(m[2]), b = Number(m[3]); const lum = 0.299*r + 0.587*g + 0.114*b; if(lum < 90) return el; } }catch(_){} el = el.parentElement; } } return findStayContainer(); }
  function styleLikeUseDayAdult(wrap, cb, txt){ wrap.setAttribute('data-owner-deduct-wrap',''); wrap.style.display = 'flex'; wrap.style.gap = '10px'; wrap.style.alignItems = 'flex-start'; wrap.style.margin = '12px 0'; wrap.style.cursor = 'pointer'; wrap.style.fontWeight = '600'; wrap.style.lineHeight = '1.4'; wrap.style.background = 'transparent'; wrap.style.color = 'inherit'; wrap.style.border = 'none'; wrap.style.padding = '0'; wrap.style.fontSize = ''; cb.style.width = '20px'; cb.style.height = '20px'; cb.style.flexShrink = '0'; cb.style.marginTop = '2px'; cb.style.accentColor = '#000'; cb.style.outline = ''; cb.style.outlineOffset = ''; txt.style.color = ''; txt.style.fontSize = ''; txt.style.fontWeight = '600'; }
  function injectOwnerDeduct(){
    const existing = document.getElementById('owner-deduct-recharge');
    if(existing){ const wrap = existing.closest('label'); const cb = existing; const txt = wrap ? wrap.querySelector('span') : null; if(wrap && cb && txt) styleLikeUseDayAdult(wrap, cb, txt); const black = findBlackArea(); const stay = findStayContainer(); const inBlack = black && wrap && black.contains(wrap); if(inBlack && stay){ const target = send || stay; if(target && target.parentElement) target.parentElement.insertBefore(wrap, target); else stay.after(wrap); const info = document.getElementById('owner-deduct-info'); if(info) wrap.after(info); } if(wrap) wrap.style.display = 'flex'; return; }
    const grand = document.getElementById('grand-total'); const stay = findStayContainer(); if(!grand && !stay) return;
    const wrap = document.createElement('label'); wrap.id = 'owner-deduct-wrap'; const cb = document.createElement('input'); cb.type = 'checkbox'; cb.id = 'owner-deduct-recharge'; const txt = document.createElement('span'); txt.id = 'owner-deduct-label-text'; txt.textContent = 'solo struttura - detrai ricarica −20,00 €'; wrap.appendChild(cb); wrap.appendChild(txt); styleLikeUseDayAdult(wrap, cb, txt);
    if(send && send.parentElement) send.parentElement.insertBefore(wrap, send); else if(stay) stay.after(wrap); else if(grand) grand.parentElement.appendChild(wrap);
    const info = document.createElement('p'); info.id = 'owner-deduct-info'; info.style.fontSize = '.85em'; info.style.margin = '4px 0 0'; info.style.lineHeight = '1.4'; wrap.after(info); cb.addEventListener('change', ()=>{ update(); });
  }
  let requestOpened = false;
  function update() {
    if(!form) return {};
    syncWelcomeFromArrival(); removeDeductRowFromDarkBand();
    const today = dateString(new Date()); if(checkin) checkin.min = today; if(checkout) checkout.min = nextDay(checkin.value && checkin.value >= today ? checkin.value : today);
    const r = rooms[room.value];
    Array.from(room.options).forEach(option => {const entry=rooms[option.value];option.textContent=`${t(entry.name)} — ${euros(entry.price)} ${t('/ notte')}`;});
    Array.from(guests.options).forEach(option => {option.disabled=Number(option.value)>r.max;}); if (Number(guests.value)>r.max) guests.value='1';
    const count = Number(guests.value); const nights = checkin.value && checkout.value ? Math.round((Date.parse(checkout.value)-Date.parse(checkin.value))/86400000) : 0; const invalid = Boolean((checkin.value && checkin.value<today)||(checkout.value && checkout.value<checkout.min)); const valid = nights>0 && !invalid; const n = valid ? nights : 0; lastNights = n; syncNightsSelect(n); injectNightsInSummary(n);
    const roomCents=n*r.price*100, extraCents=count===3?n*2000:0, taxCents=n*count*500; const transferCents = (transfer && transfer.value === 'transfer') ? 1000 : 0; const holidayNights = valid ? countHolidayNights(checkin.value, n) : 0; const holidayCents = holidayNights * 500; const welcomeCents = (welcome && welcome.value === 'outside') ? 500 : (welcome && welcome.value === 'night') ? 1000 : 0;
    const rate=payment.value==='cash'?.15:payment.value==='deposit'?.20:0;
    const discountCents=Math.round((roomCents+extraCents)*rate);
    const singleDiscountCents = (valid && count===1) ? Math.round(roomCents*0.20) : 0;
    lastSingleDiscountCents = singleDiscountCents;
    const stayCents=roomCents+extraCents-discountCents-singleDiscountCents;
    const baseTotalCents=stayCents+taxCents+transferCents+holidayCents+welcomeCents; const depositCents=payment.value==='deposit'?Math.round(stayCents*.20):0; lastBaseTotalCents = valid ? baseTotalCents : 0; lastDepositCents = valid ? depositCents : 0; const accontoForDeduct = (topupChosenCents !== null) ? topupChosenCents : depositCents; const totalCents = valid && isOwnerDeductChecked() ? Math.max(0, baseTotalCents - accontoForDeduct) : (valid ? baseTotalCents : 0); lastTotalCents = totalCents;
    const egRow=document.getElementById('extra-guest-row'); if(egRow) egRow.hidden=!valid||count!==3; const dRow=document.getElementById('discount-row'); if(dRow) dRow.hidden=!valid||rate===0; const holidayRow = document.getElementById('holiday-row'); if (holidayRow) holidayRow.hidden = !valid || holidayCents === 0; const welcomeRow = document.getElementById('welcome-row'); if (welcomeRow) welcomeRow.hidden = !valid || welcomeCents === 0; const transferRow = document.getElementById('transfer-row'); if (transferRow) transferRow.hidden = !valid || transferCents === 0;
    const sdRow = injectSingleDiscountRow(); if(sdRow) sdRow.hidden = !valid || singleDiscountCents===0;
    text('extra-guest-count',valid?`(${n} × ${euros(20)})`:''); text('extra-guest-total',euros(extraCents/100)); text('summary-room',t(r.name)); text('stay-description',valid?t('Soggiorno: {n} · Ospiti: {g}',{n,g:count}):t('Seleziona le date per il preventivo')); text('night-count',valid?`(${n} × ${euros(r.price)})`:''); text('room-total',euros(roomCents/100));text('tax-total',euros(taxCents/100));
    if (document.getElementById('holiday-count')) text('holiday-count',valid && holidayNights ? `(${holidayNights} × ${euros(5)})` : ''); if (document.getElementById('holiday-total')) text('holiday-total',euros(holidayCents/100)); if (document.getElementById('welcome-total')) text('welcome-total',euros(welcomeCents/100)); if (document.getElementById('transfer-total')) text('transfer-total',euros(transferCents/100));
    text('discount-total',`−${euros(discountCents/100)}`); text('single-discount-total',`−${euros(singleDiscountCents/100)}`); text('grand-total',euros(totalCents/100)); removeDeductRowFromDarkBand();
    text('deposit-summary',valid&&payment.value==='deposit'?t("Acconto indicativo: {deposit}. Saldo all'arrivo: {balance}, tassa inclusa.",{deposit:euros(depositCents/100),balance:euros((totalCents-depositCents)/100)}):'');
    if(error){ error.hidden=!invalid; error.textContent=invalid?t('Le date non sono valide. Il check-in non può essere nel passato e il check-out deve essere dopo il check-in.'):''; }
    const hasName = hasClientName(); if(clientError) clientError.hidden = hasName; if(checkin) checkin.setCustomValidity(checkin.value?'':t('Seleziona entrambe le date per continuare.')); if(checkout) checkout.setCustomValidity(checkout.value?'':t('Seleziona entrambe le date per continuare.')); if(send) send.disabled=!valid || !hasName; if(requestOpened) text('booking-status',t('Richiesta aperta su WhatsApp. Invia il messaggio e attendi la conferma della struttura.')); refreshPayPreviews();
    return {r,count,nights:n,roomCents,extraCents,taxCents,transferCents,holidayCents,holidayNights,welcomeCents,discountCents,singleDiscountCents,totalCents,baseTotalCents,depositCents,valid,hasName,arrivalTime: arrival ? arrival.value : '14:00'};
  }
  function resetRequest() {requestOpened=false;if(status) status.textContent='';update();}
  if(checkin) checkin.addEventListener('change',()=>{if(checkin.value&&(!checkout.value||checkout.value<=checkin.value))checkout.value=nextDay(checkin.value);update();});
  if(checkout) checkout.addEventListener('change',()=>{ update(); });
  if(arrival) arrival.addEventListener('change',()=>{resetRequest();});
  if(form){ form.addEventListener('input',resetRequest); form.addEventListener('change',resetRequest); }
  if(payment) payment.addEventListener('change',()=>{ refreshPayPreviews(); syncPaymentModeChoices(); });
  if(clientFirst) clientFirst.addEventListener('input', refreshPayPreviews); if(clientLast) clientLast.addEventListener('input', refreshPayPreviews);
  document.querySelectorAll('#client-notes input, #client-notes select').forEach(el=>{el.addEventListener('input',resetRequest); el.addEventListener('change',resetRequest);});
  document.querySelectorAll('.choose-room').forEach(link=>link.addEventListener('click',()=>{if(room) room.value=link.dataset.room;resetRequest();}));
  window.addEventListener('languagechange',()=>{requestOpened=false;if(status) status.textContent='';update();});
  if(form) form.addEventListener('submit',event=>{
    event.preventDefault(); const b=update();
    if(!b.hasName){ if(clientError) clientError.hidden=false; if(clientFirst && !val(clientFirst)) clientFirst.focus(); else if(clientLast) clientLast.focus(); return; }
    if(!b.valid||!form.reportValidity())return;
    const lines=[GREETING,`Nome: ${val(clientFirst)}`,`Cognome: ${val(clientLast)}`,`${t('Camera')}: ${t(b.r.name)}`,`${t('Check-in')}: ${fmtDate(checkin.value)} · ${t('Orario di arrivo')}: ${b.arrivalTime}`,`Numero notti (check-in / check-out): ${b.nights}`,`${t('Check-out')}: ${fmtDate(checkout.value)} · entro le 10:30`,t('Soggiorno: {n} · Ospiti: {g}',{n:b.nights,g:b.count}),`${t('Camera')}: ${euros(b.roomCents/100)}`];
    if(b.extraCents)lines.push(`${t('Supplemento terzo ospite')}: ${euros(b.extraCents/100)}`);
    if(b.singleDiscountCents)lines.push(`Detrazione sconto 1 solo ospite 20%: −${euros(b.singleDiscountCents/100)}`);
    if(b.discountCents)lines.push(`${t('Sconto')}: −${euros(b.discountCents/100)}`); if(b.holidayCents)lines.push(`${t('Supplemento festività')}: ${euros(b.holidayCents/100)} (${b.holidayNights} × ${euros(5)})`); if(b.welcomeCents)lines.push(`${t('Accoglienza fuori orario')}: ${t(welcomeNames[welcome.value])} · ${euros(b.welcomeCents/100)}`); lines.push(`${t('Tassa di soggiorno')}: ${euros(b.taxCents/100)}`); if(b.transferCents)lines.push(`${t('Trasferimento aeroporto')}: ${euros(b.transferCents/100)}`);
    if(isOwnerDeductChecked()){ const acc = currentAccontoCents(); lines.push(`Totale base: ${euros(b.baseTotalCents/100)}`); lines.push(`Detrazione ricarica ricevuta: −${euros(acc/100)}`); }
    lines.push(`${t('Totale')}: ${euros(b.totalCents/100)}`,`${t('Modalità di pagamento')}: ${t(paymentNames[payment.value])}`); if(payment.value==='deposit')lines.push(t("Acconto indicativo: {deposit}. Saldo all'arrivo: {balance}, tassa inclusa.",{deposit:euros(b.depositCents/100),balance:euros((b.totalCents-b.depositCents)/100)}));
    lines.push('Gli sconti si applicano al soggiorno camera e al supplemento terzo ospite; la tassa di soggiorno resta separata. Detrazione sconto 1 solo ospite 20% applicata solo al costo camera. Se scelta l\'opzione, l\'acconto indicativo è il 20% del soggiorno scontato. Modalità di versamento e importi da confermare con la struttura.');
    lines.push('', '--- PRENOTA diretto - NOTE cliente ---', `Nome: ${val(clientFirst)}`, `Cognome: ${val(clientLast)}`); if(val(clientNat)) lines.push(`Nazionalità: ${val(clientNat)}`); if(val(clientCity)) lines.push(`a) Città di residenza: ${val(clientCity)}`); lines.push(`b) Minori 0-5 anni: ${minors05 ? minors05.value : '0'}`, `b) Minori 6-11 anni: ${minors611 ? minors611.value : '0'}`, `b) Minori 12-17 anni: ${minors1217 ? minors1217.value : '0'}`); lines.push(`c) Over 60 anni: ${over60 ? over60.value : '0'}`); lines.push(`d) Patologie che non consentono piena autonomia: ${clientPath ? clientPath.value : 'No'}`); lines.push(`e) Coppia o amicizia: ${clientRel ? clientRel.value : 'Coppia'}`); lines.push('',t('È disponibile? Potete confermare il preventivo e le condizioni di cancellazione e pagamento? Grazie!'));
    const href=`https://wa.me/393396663166?text=${encodeURIComponent(fixGreeting(lines.join('\n')))}`; window.open(href,'_blank','noopener,noreferrer'); requestOpened=true;update();
    const link=document.createElement('a');link.href=href;link.target='_blank';link.rel='noopener noreferrer';link.textContent=t('Apri WhatsApp'); if(status) status.append(document.createTextNode(' '+t('Se WhatsApp non si apre, usa questo link.')+' '),link);
  });
  function findUseDayScope(){ const all = Array.from(document.querySelectorAll('section, div, form, article')); for(const el of all){ const txt = (el.textContent || '').toUpperCase(); if(txt.includes('USE-DAY') || txt.includes('USE DAY') || txt.includes('USEDAY')){ if(el.querySelector('button, input[type="submit"], a')) return el; } } return document.querySelector('#use-day-form, #useday-form, form[data-use-day]'); }
  function findUseDaySection(){ const scope = findUseDayScope(); if(!scope) return null; let el = scope; while(el && el.tagName !== 'SECTION' && el.parentElement) el = el.parentElement; if(el && el.tagName === 'SECTION') return el; return scope; }
  function injectUseDayAdultLabel(){ if(document.querySelector('[data-use-day-adult-label]')) return; const candidates = Array.from(document.querySelectorAll('h1,h2,h3,h4,h5,h6,p,span,legend,label,div,strong,b')); for(const el of candidates){ const txt = (el.textContent||''); if(/Preventivo\s+USE-DAY/i.test(txt) && el.children.length <= 2){ const badge = document.createElement('span'); badge.setAttribute('data-use-day-adult-label',''); badge.textContent = ' ' + ADULT_LABEL; badge.style.fontWeight = '900'; badge.style.textDecoration = 'underline'; badge.style.textDecorationThickness = '3px'; badge.style.textUnderlineOffset = '3px'; badge.style.fontSize = '1.15em'; badge.style.letterSpacing = '0.02em'; badge.style.color = '#000'; badge.style.marginLeft = '8px'; el.appendChild(badge); return; } } const scope = findUseDayScope(); if(scope){ const badge = document.createElement('p'); badge.setAttribute('data-use-day-adult-label',''); badge.textContent = ADULT_LABEL; badge.style.fontWeight = '900'; badge.style.textDecoration = 'underline'; badge.style.textDecorationThickness = '3px'; badge.style.fontSize = '1.15em'; scope.prepend(badge); } }
  function injectUseDayAdultCheckbox(){ if(document.querySelector('#use-day-adult')) return null; const scope = findUseDayScope(); if(!scope) return null; const btn = scope.querySelector('button, input[type="submit"], a[href*="wa.me"]'); const wrap = document.createElement('label'); wrap.setAttribute('data-use-day-adult-wrap',''); wrap.style.display = 'flex'; wrap.style.gap = '10px'; wrap.style.alignItems = 'flex-start'; wrap.style.margin = '12px 0'; wrap.style.cursor = 'pointer'; wrap.style.fontWeight = '600'; wrap.style.lineHeight = '1.4'; const cb = document.createElement('input'); cb.type = 'checkbox'; cb.id = 'use-day-adult'; cb.setAttribute('data-use-day-adult',''); cb.required = true; cb.style.width = '20px'; cb.style.height = '20px'; cb.style.flexShrink = '0'; cb.style.marginTop = '2px'; cb.style.accentColor = '#000'; const txt = document.createElement('span'); txt.textContent = ADULT_TEXT; wrap.appendChild(cb); wrap.appendChild(txt); if(btn && btn.parentElement) btn.parentElement.insertBefore(wrap, btn); else scope.appendChild(wrap); return cb; }
  function blockUseDayIfNoName(e){ const target = e.target; const btn = target.closest ? target.closest('button, input[type="submit"], a, [role="button"]') : null; const formEl = target.closest ? target.closest('form') : null; const scope = findUseDayScope(); const inUseDay = (scope && scope.contains(target)) || (btn && /use-day|useday|use day/i.test(btn.textContent + ' ' + btn.id + ' ' + btn.className)) || (formEl && /use-day|useday/i.test(formEl.id + ' ' + formEl.className)); if(!inUseDay) return false; const {first, last} = findNameFields(scope); if(first) first.required = true; if(last) last.required = true; const adultCb = document.querySelector('#use-day-adult, [data-use-day-adult]'); if(adultCb) adultCb.required = true; if(first && last && val(first) && val(last) && (!adultCb || adultCb.checked)) return false; e.preventDefault(); e.stopPropagation(); if(e.stopImmediatePropagation) e.stopImmediatePropagation(); let missing = null; if(first && !val(first)) missing = first; else if(last && !val(last)) missing = last; else if(adultCb && !adultCb.checked) missing = adultCb; if(missing){ missing.focus(); if(missing.reportValidity) { try{ missing.reportValidity(); }catch(_){} } missing.style.outline = '2px solid #c00'; setTimeout(()=>{ missing.style.outline=''; }, 2000); let err = scope ? scope.querySelector('[data-use-day-error]') : null; if(!err && scope){ err = document.createElement('p'); err.setAttribute('data-use-day-error',''); err.style.color = '#c00'; err.style.fontWeight = '700'; scope.appendChild(err); } if(err){ err.hidden = false; if(adultCb && !adultCb.checked && first && val(first) && last && val(last)) err.textContent = 'Devi spuntare la dichiarazione di maggiore età per effettuare il preventivo USE-DAY.'; else err.textContent = 'Inserisci Nome e Cognome e spunta la dichiarazione di maggiore età per effettuare il preventivo USE-DAY.'; } } return true; }
  document.addEventListener('click', blockUseDayIfNoName, true); document.addEventListener('submit', blockUseDayIfNoName, true);
  document.addEventListener('input', ()=>{ const scope = findUseDayScope(); if(!scope) return; const {first, last} = findNameFields(scope); if(first) first.required = true; if(last) last.required = true; }, true);
  injectUseDayAdultLabel(); injectUseDayAdultCheckbox(); setTimeout(()=>{ injectUseDayAdultLabel(); injectUseDayAdultCheckbox(); }, 500); setTimeout(()=>{ injectUseDayAdultLabel(); injectUseDayAdultCheckbox(); }, 1500);
  // ===== PREVENTIVO come USE-DAY: se NOTE cliente incomplete -> torna a NOME =====
  function getFirstMissingNoteField(){
    const notes = document.querySelector('#client-notes');
    if(!notes) return clientFirst;
    if(clientFirst && !val(clientFirst)) return clientFirst;
    if(clientLast && !val(clientLast)) return clientLast;
    const fields = Array.from(notes.querySelectorAll('input, select, textarea'));
    for(const f of fields){
      if(f === clientFirst || f === clientLast) continue;
      if(f.type === 'checkbox' || f.type === 'radio') continue;
      if(f.disabled || f.readOnly) continue;
      if(!val(f)) return f;
    }
    return null;
  }
  function showPreventivoNotesError(missing){
    let err = document.querySelector('[data-preventivo-notes-error]');
    if(!err){
      err = document.createElement('p');
      err.setAttribute('data-preventivo-notes-error','');
      err.style.color = '#c00';
      err.style.fontWeight = '700';
      err.style.margin = '8px 0';
      const notes = document.querySelector('#client-notes');
      if(notes) notes.appendChild(err);
      else if(form) form.parentElement.insertBefore(err, form);
    }
    err.hidden = false;
    if(missing === clientFirst || missing === clientLast){
      err.textContent = 'Compila prima NOME e COGNOME in “PRENOTA diretto - NOTE cliente”.';
    } else {
      err.textContent = 'Compila prima tutti i campi in “PRENOTA diretto - NOTE cliente”.';
    }
    return err;
  }
  function blockPreventivoIfNotesIncomplete(e){
    const target = e.target;
    if(!target || !target.closest) return false;
    if(target.closest('#client-notes')) return false;
    if(target.closest('#pay-unlock-bonifico, #pay-unlock-acconto, #payment-mode-choices')) return false;
    const inPreventivo = target.closest('#booking-form') || (target.closest && target.closest('button, input[type="submit"], a') && /preventivo/i.test((target.textContent || '') + ' ' + (target.id || '') + ' ' + (target.className || '')));
    if(!inPreventivo) return false;
    const missing = getFirstMissingNoteField();
    if(!missing) return false;
    e.preventDefault();
    e.stopPropagation();
    if(e.stopImmediatePropagation) e.stopImmediatePropagation();
    const nomeField = clientFirst || missing;
    showPreventivoNotesError(missing);
    if(nomeField){
      nomeField.scrollIntoView({behavior:'smooth', block:'center'});
      setTimeout(()=>{ nomeField.focus(); }, 100);
      nomeField.style.outline = '2px solid #c00';
      setTimeout(()=>{ nomeField.style.outline=''; }, 2500);
      if(nomeField.reportValidity){ try{ nomeField.reportValidity(); }catch(_){} }
    }
    return true;
  }
  document.addEventListener('click', blockPreventivoIfNotesIncomplete, true);
  document.addEventListener('focusin', blockPreventivoIfNotesIncomplete, true);
  document.addEventListener('change', blockPreventivoIfNotesIncomplete, true);
  document.addEventListener('submit', blockPreventivoIfNotesIncomplete, true);
  document.addEventListener('input', (e)=>{
    if(e.target && e.target.closest && e.target.closest('#client-notes')){
      if(!getFirstMissingNoteField()){
        const err = document.querySelector('[data-preventivo-notes-error]');
        if(err) err.hidden = true;
      }
    }
  }, true);
  function injectCompactCSS(){ if(document.querySelector('#compact-spacing-css')) return; const s = document.createElement('style'); s.id = 'compact-spacing-css'; s.textContent = ` section{padding-top:16px !important;padding-bottom:16px !important;margin-top:0 !important;margin-bottom:8px !important} section > *:first-child{margin-top:0 !important} section h2, section h3{margin-top:6px !important;margin-bottom:8px !important} section p, section ul, section li{margin-top:4px !important;margin-bottom:4px !important} .section, .container, main > *{margin-bottom:8px !important} #payment-section-04 .pay-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px} @media(max-width:640px){#payment-section-04 .pay-grid{grid-template-columns:1fr}} #payment-section-04 .pay-card{border:1px solid #ddd;border-radius:10px;padding:12px;background:#fff} #payment-section-04 .pay-card h3{margin:0 0 6px;font-size:1.05em} #payment-section-04 .pay-row{display:flex;justify-content:space-between;gap:8px;padding:4px 0;border-bottom:1px dashed #eee;font-size:.95em} #payment-section-04 .pay-row b{word-break:break-all} #payment-section-04 button,#payment-section-04 select,#payment-section-04 input{padding:8px 10px;border-radius:8px;border:1px solid #ccc;font-size:.95em} #payment-section-04 .pay-btn{cursor:pointer;background:#111;color:#fff;border:0;font-weight:700;width:100%} #payment-section-04 .pay-btn2{cursor:pointer;background:#fff;color:#111;border:1px solid #111;font-weight:700} #owner-deduct-wrap{display:flex !important;gap:10px !important;align-items:flex-start !important;margin:12px 0 !important;cursor:pointer !important;font-weight:600 !important;line-height:1.4 !important;background:transparent !important;color:inherit !important;border:none !important;padding:0 !important} #owner-deduct-wrap span{font-weight:600 !important;line-height:1.4 !important;color:inherit !important} #owner-deduct-wrap input{width:20px !important;height:20px !important;flex-shrink:0 !important;margin-top:2px !important;accent-color:#000 !important} #deduct-recharge-row{display:none !important} #client-notes, #booking-form{box-sizing:border-box !important;width:100% !important;max-width:100% !important} #payment-mode-choices label{transition:opacity .2s} `; document.head.appendChild(s); }
  function renameGalleryTo05(){ const heads = Array.from(document.querySelectorAll('h1,h2,h3,h4')); for(const h of heads){ const txt = (h.textContent||'').trim(); if(/galleria/i.test(txt) && !/05/.test(txt)){ h.textContent = txt.replace(/^\s*\d+\s*[-—–.]?\s*/,'').replace(/^Galleria/i,'05 — Galleria illustrativa'); if(!/05/.test(h.textContent)) h.textContent = '05 — Galleria illustrativa'; h.setAttribute('data-gallery-renamed','1'); return h.closest('section') || h.parentElement; } } return null; }
  // ===== FIX: PRENOTA e PREVENTIVO incolonnate a destra, stessa larghezza, bordo ripristinato =====
  function reorderClientNotesAboveBooking(){
    const notes = document.querySelector('#client-notes');
    const bookingForm = document.querySelector('#booking-form');
    if(!notes || !bookingForm) return;
    const notesTitle = notes.querySelector('h2, h3, h4, legend')
      || Array.from(document.querySelectorAll('h2,h3,h4,legend,p')).find(el => /PRENOTA diretto - NOTE cliente/i.test(el.textContent || ''));
    if(!notesTitle) return;
    [notes, bookingForm].forEach(el => {
      el.style.paddingLeft = '';
      el.style.paddingRight = '';
      el.style.paddingTop = '';
      el.style.paddingBottom = '';
      el.style.border = '';
      el.style.borderRadius = '';
      el.style.background = '';
      el.style.backgroundColor = '';
      el.style.boxShadow = '';
      el.style.marginTop = '';
      el.style.maxWidth = '';
      el.style.width = '';
      el.style.alignSelf = '';
    });
    [notes.parentElement, bookingForm.parentElement].forEach(p => {
      if(!p) return;
      p.style.width = '';
      p.style.maxWidth = '';
      p.style.marginLeft = '';
      p.style.marginRight = '';
      p.style.paddingLeft = '';
      p.style.paddingRight = '';
    });
    const targetColumn = notes.parentElement;
    if(bookingForm.parentElement !== targetColumn || bookingForm.previousElementSibling !== notes){
      targetColumn.insertBefore(bookingForm, notes.nextSibling);
    }
    const bookingSection = bookingForm.closest('section, div.booking, form') || bookingForm.parentElement;
    const candidates = Array.from((bookingSection || document).querySelectorAll('h2,h3,h4,legend,p,span,div')).filter(el => {
      const txt = (el.textContent || '').trim();
      return /check-in.*check-out/i.test(txt) && txt.length < 80 && el.children.length <= 1;
    });
    const bookingTitle = candidates.find(el => /^check-in/i.test((el.textContent || '').trim())) || candidates[0];
    if(bookingTitle && !/PREVENTIVO/i.test(bookingTitle.textContent || '')){
      bookingTitle.textContent = 'PREVENTIVO - Check-in Check-out';
    }
    if(bookingTitle && notesTitle){
      bookingTitle.className = notesTitle.className;
      const cs = getComputedStyle(notesTitle);
      ['fontFamily','fontSize','fontWeight','lineHeight','letterSpacing','textTransform','color'].forEach(p => {
        try{ bookingTitle.style[p] = cs[p]; }catch(_){}
      });
      bookingTitle.style.margin = '';
      bookingTitle.style.padding = '';
      bookingTitle.style.background = '';
      bookingTitle.style.border = '';
    }
    if(bookingSection && bookingTitle){
      Array.from(bookingSection.querySelectorAll('h2,h3,h4,legend,p,span,div,label')).forEach(el => {
        if(el === bookingTitle) return;
        if(el.contains(bookingTitle)) return;
        const txt = (el.textContent || '').trim();
        if(/^check-in.*check-out$/i.test(txt) && txt.length < 60 && el.children.length <= 1){
          el.style.display = 'none';
        }
      });
    }
    targetColumn.style.display = 'flex';
    targetColumn.style.flexDirection = 'column';
    targetColumn.style.gap = '16px';
    targetColumn.style.alignItems = 'stretch';
    [notes, bookingForm].forEach(block => {
      block.style.boxSizing = 'border-box';
      block.style.width = '100%';
      block.style.maxWidth = '100%';
      block.style.marginLeft = '0';
      block.style.marginRight = '0';
      block.style.alignSelf = 'stretch';
    });
  }
  // ===== 04 PAGAMENTO = STESSA FORMATTAZIONE DI 02 PRENOTA DIRETTO =====
  function clonePrenotaStyle(target, source){
    if(!source) return;
    target.className = source.className || 'booking section';
    target.setAttribute('data-section','04-pagamento');
    const cs = getComputedStyle(source);
    const props = ['background','backgroundColor','color','fontFamily','fontSize','fontWeight','lineHeight','letterSpacing','textTransform','padding','paddingTop','paddingBottom','paddingLeft','paddingRight','margin','marginTop','marginBottom','border','borderRadius','boxShadow','maxWidth','display','gridTemplateColumns','gap'];
    props.forEach(p=>{ try{ target.style[p] = cs[p]; }catch(_){} });
    const srcEyebrow = source.querySelector('.eyebrow');
    const dstEyebrow = target.querySelector('.eyebrow');
    if(srcEyebrow && dstEyebrow){
      const eCS = getComputedStyle(srcEyebrow);
      ['fontFamily','fontSize','fontWeight','lineHeight','letterSpacing','textTransform','color','margin','marginTop','marginBottom','padding'].forEach(p=>{ try{ dstEyebrow.style[p] = eCS[p]; }catch(_){} });
    }
    const srcH = source.querySelector('h2');
    const dstH = target.querySelector('h2');
    if(srcH && dstH){
      const hcs = getComputedStyle(srcH);
      ['fontFamily','fontSize','fontWeight','lineHeight','letterSpacing','textTransform','color','margin','marginTop','marginBottom','padding'].forEach(p=>{ try{ dstH.style[p] = hcs[p]; }catch(_){} });
    }
    const srcDesc = source.querySelector('.description');
    const dstDesc = target.querySelector('.description');
    if(srcDesc && dstDesc){
      const dCS = getComputedStyle(srcDesc);
      ['fontFamily','fontSize','fontWeight','lineHeight','letterSpacing','color','margin','marginTop','marginBottom'].forEach(p=>{ try{ dstDesc.style[p] = dCS[p]; }catch(_){} });
    }
    const srcCard = source.querySelector('.summary, .fields');
    if(srcCard){
      const cCS = getComputedStyle(srcCard);
      target.querySelectorAll('.pay-card').forEach(card=>{
        ['background','backgroundColor','color','fontFamily','fontSize','border','borderRadius','boxShadow','padding','paddingTop','paddingBottom','paddingLeft','paddingRight'].forEach(p=>{ try{ card.style[p] = cCS[p]; }catch(_){} });
      });
    }
  }
  function buildConfirmMessage(){ const b = update(); const acc = currentAccontoCents(); const count = guests ? Number(guests.value || 1) : 1; const deducted = isOwnerDeductChecked(); const lines = []; lines.push(`Nome: ${val(clientFirst)}`); lines.push(`Cognome: ${val(clientLast)}`); if(checkin && checkin.value) lines.push(`Check-in: ${fmtDate(checkin.value)} · Orario di arrivo: ${b.arrivalTime || '14:00'}`); lines.push(`Numero notti (check-in / check-out): ${b.nights}`); lines.push(`Soggiorno: ${b.nights} · Ospiti: ${count}`); if(checkout && checkout.value) lines.push(`Check-out: ${fmtDate(checkout.value)} · entro le 10:30`); if(room) lines.push(`Camera: ${t(rooms[room.value].name)}`); lines.push(`Totale preventivo base: ${euros(lastBaseTotalCents/100)}`); lines.push(`Importo ricaricato ricevuto: ${euros(acc/100)}`); if(deducted){ lines.push(`Detrazione ricarica ricevuta: −${euros(acc/100)}`); lines.push(`Totale aggiornato dopo detrazione: ${euros(lastTotalCents/100)}`); } lines.push(`Saldo da versare in contanti in struttura: ${euros(lastTotalCents/100)}`); lines.push(''); lines.push('Conferma: abbiamo ricevuto la ricarica. Ci reinvii su whatsapp il preventivo aggiornato con la detrazione dell’importo ricaricato come sopra. Grazie!'); return stripGreetingForConfirm(lines.join('\n')); }
  function injectPaymentSection(){
    const old = document.querySelector('#payment-section-04'); if(old) old.remove();
    const useDaySection = findUseDaySection(); const gallerySection = renameGalleryTo05();
    const sec = document.createElement('section'); sec.id = 'payment-section-04'; sec.setAttribute('data-section','04-pagamento');
    sec.innerHTML = ` <div><p class="eyebrow">04 — Pagamento</p><h2>Paga in modo semplice e tracciabile.</h2><p class="description">Scegli bonifico da IBAN a IBAN oppure acconto con ricarica telefonica Very. Scegli l'opzione e segui le indicazioni: il totale si aggiorna dal preventivo sopra.</p></div> <div class="pay-grid"> <div class="pay-card"> <h3>💳 Bonifico da IBAN a IBAN</h3> <div class="pay-row"><span>Intestatario</span><b>${PAY_HOLDER}</b></div> <div class="pay-row"><span>IBAN struttura</span><b id="pay-iban-text">${ibanDisplay()}</b></div> ${PAY_BANK ? `<div class="pay-row"><span>Banca</span><b>${PAY_BANK}</b></div>` : ''} <p style="font-size:.85em;margin:6px 0">IBAN visibile solo se sbloccato E causale spuntata. Se togli la spunta causale, l'IBAN non è mai visibile.</p> <button type="button" class="pay-btn2" id="pay-unlock-iban" style="width:100%;margin:4px 0">Sblocca IBAN (solo struttura)</button> <div class="pay-row"><span>Causale</span><b>${CAUSALE}</b></div> <label style="display:flex;gap:8px;align-items:flex-start;margin:8px 0;cursor:pointer;font-size:.9em;font-weight:600;line-height:1.4"> <input type="checkbox" id="pay-causale-check" required style="width:18px;height:18px;flex-shrink:0;margin-top:2px"> <span>Accetto causale: <b>${CAUSALE}</b> — casella obbligatoria. Si spunta automaticamente se scegli “Carta o bonifico - prezzo pieno”.</span> </label> <div class="pay-row"><span>Totale preventivo</span><b id="pay-total-preview">—</b></div> <div class="pay-row"><span>Saldo versato</span><b id="pay-balance-preview">—</b></div> <p style="font-size:.9em;margin:8px 0 4px">Opzioni bonifico:</p> <ul style="font-size:.9em;margin:4px 0;padding-left:16px"> <li><b>Saldo intero con bonifico da IBAN a IBAN · prezzo pieno</b></li> </ul> <p style="font-size:.85em">Dopo il bonifico invia la ricevuta su WhatsApp. Modalità di versamento e importi da confermare con la struttura.</p> <div style="display:flex;gap:8px;flex-wrap:wrap"> <button type="button" class="pay-btn2" id="pay-copy-iban">Copia IBAN</button> <button type="button" class="pay-btn2" id="pay-copy-causale">Copia causale</button> </div> <p id="pay-copy-msg" style="font-size:.85em;color:#0a7a2f;min-height:1em"></p> </div> <div class="pay-card"> <h3>📱 Acconto con ricarica telefonica — Gestore Very</h3> <p style="font-size:.9em;margin:0 0 8px">Invia l'acconto con ricarica telefonica al numero della struttura, gestore Very. Dopo ricevuto il Gestore vi aggiornerà il preventivo e potrete reinviarci su whatsapp la nuova richiesta aggiornata con la detrazione al fine della definitiva conferma.</p> <div class="pay-row"><span>Numero struttura - Very</span><b>${PAY_PHONE_VERY}</b></div> <div class="pay-row"><span>Gestore</span><b>Very</b></div> <div class="pay-row"><span>Totale preventivo</span><b id="pay-total-preview-topup">—</b></div> <div class="pay-row"><span>Acconto 20% · sconto 20%</span><b id="pay-deposit-preview-topup">—</b></div> <div class="pay-row"><span>Saldo versato</span><b id="pay-balance-preview-topup">—</b></div> <p style="font-size:.85em;margin:6px 0">Saldo versato = Totale preventivo − Acconto scelto. Esempio: €100 − €20 = €80.</p> <label style="display:block;font-size:.9em;margin:8px 0 4px">Scegli importo acconto da ricaricare — questo diventa l'Acconto 20% <select id="pay-topup-amount" style="width:100%;margin-top:4px"> <option value="10">Ricarica 10 €</option> <option value="15">Ricarica 15 €</option> <option value="20">Ricarica 20 €</option> <option value="25">Ricarica 25 €</option> <option value="30">Ricarica 30 €</option> <option value="50">Ricarica 50 €</option> <option value="custom">Altro importo…</option> </select> </label> <label style="display:block;font-size:.9em;margin:4px 0">Importo personalizzato (se Altro importo) <input id="pay-topup-custom" type="number" min="5" step="1" placeholder="Es. 20" style="width:100%"> </label> <label style="display:block;font-size:.9em;margin:4px 0">Nome e Cognome per la ricarica <input id="pay-topup-name" type="text" placeholder="Nome Cognome" style="width:100%" readonly> </label> <p style="font-size:.8em;margin:2px 0">Compilato automaticamente da “PRENOTA diretto - NOTE cliente”.</p> <button type="button" class="pay-btn" id="pay-topup-send">Invia richiesta ricarica su WhatsApp</button> <button type="button" class="pay-btn2" id="pay-confirm-copy" style="width:100%;margin-top:8px">Copia conferma ricarica ricevuta per WhatsApp</button> <p style="font-size:.85em">Conferma: usa la spunta in “Il tuo soggiorno”. Se spuntata detrae la ricarica, se non spuntata non aggiorna il preventivo.</p> <p id="pay-topup-msg" style="font-size:.85em;color:#c00;min-height:1em"></p> <p id="pay-confirm-preview" style="font-size:.85em;white-space:pre-wrap;background:#f7f7f7;padding:8px;border-radius:8px"></p> </div> </div> `;
    clonePrenotaStyle(sec, document.querySelector('#prenota'));
    if(useDaySection && useDaySection.parentElement){ useDaySection.parentElement.insertBefore(sec, useDaySection.nextSibling); } else if(gallerySection && gallerySection.parentElement){ gallerySection.parentElement.insertBefore(sec, gallerySection); } else { document.body.appendChild(sec); }
    const copyMsg = sec.querySelector('#pay-copy-msg');
    const doUnlock = ()=>{ if(!isCausaleChecked()){ if(copyMsg){ copyMsg.style.color='#c00'; copyMsg.textContent='Spunta prima la casella causale. Senza spunta causale l\'IBAN non è mai visibile.'; } return; } if(isIbanUnlocked()){ refreshPayPreviews(); return; } const code = prompt('Codice struttura per sbloccare IBAN:'); if(code === null) return; if(code === PAY_UNLOCK_CODE){ try{ sessionStorage.setItem('pay-iban-until', String(Date.now() + PAY_UNLOCK_MINUTES*60000)); }catch(_){} refreshPayPreviews(); if(copyMsg){ copyMsg.style.color='#0a7a2f'; copyMsg.textContent = 'IBAN sbloccato per 30 minuti (solo con causale spuntata).'; } } else { if(copyMsg){ copyMsg.style.color = '#c00'; copyMsg.textContent = 'Codice errato. IBAN non sbloccato.'; } } };
    sec.querySelector('#pay-unlock-iban')?.addEventListener('click', doUnlock);
    sec.querySelector('#pay-copy-iban')?.addEventListener('click', async ()=>{ if(!isCausaleChecked()){ if(copyMsg){ copyMsg.style.color = '#c00'; copyMsg.textContent = 'Senza spunta causale l\'IBAN non è mai visibile e non si può copiare.'; } return; } if(!isIbanUnlocked()){ if(copyMsg){ copyMsg.style.color = '#c00'; copyMsg.textContent = 'IBAN nascosto. Chiedi alla struttura di sbloccarlo dopo conferma su WhatsApp.'; } return; } try{ await navigator.clipboard.writeText(PAY_IBAN); if(copyMsg){ copyMsg.style.color = '#0a7a2f'; copyMsg.textContent = 'IBAN copiato.'; } }catch(_){ if(copyMsg) copyMsg.textContent = 'Copia manuale: ' + PAY_IBAN; } });
    sec.querySelector('#pay-copy-causale')?.addEventListener('click', async ()=>{ try{ await navigator.clipboard.writeText(CAUSALE); if(copyMsg){ copyMsg.style.color = '#0a7a2f'; copyMsg.textContent = 'Causale copiata.'; } }catch(_){ if(copyMsg) copyMsg.textContent = 'Copia manuale: ' + CAUSALE; } });
    const causaleCb = sec.querySelector('#pay-causale-check'); const syncCausale = ()=>{ if(causaleCb && payment && payment.value === 'full') causaleCb.checked = true; refreshPayPreviews(); }; if(payment) payment.addEventListener('change', syncCausale); causaleCb?.addEventListener('change', ()=>{ refreshPayPreviews(); }); syncCausale();
    const sel = sec.querySelector('#pay-topup-amount'); const custom = sec.querySelector('#pay-topup-custom');
    const applyTopupChoice = ()=>{ if(!sel) return; if(sel.value === 'custom'){ const v = custom ? Number(custom.value) : 0; topupChosenCents = v > 0 ? Math.round(v*100) : null; } else if(sel.value){ if(custom) custom.value = ''; topupChosenCents = Math.round(Number(sel.value)*100); } else { topupChosenCents = null; } refreshPayPreviews(); update(); };
    sel?.addEventListener('change', applyTopupChoice); custom?.addEventListener('input', ()=>{ const v = Number(custom.value); topupChosenCents = v > 0 ? Math.round(v*100) : null; refreshPayPreviews(); update(); });
    sec.querySelector('#pay-topup-send')?.addEventListener('click', ()=>{ const name = sec.querySelector('#pay-topup-name'); const msgEl = sec.querySelector('#pay-topup-msg'); const acconto = currentAccontoCents(); if(!lastBaseTotalCents){ if(msgEl) msgEl.textContent = 'Prima fai il preventivo sopra: Totale preventivo non ancora calcolato.'; return; } if(!causaleCb || !causaleCb.checked){ if(msgEl) msgEl.textContent = 'Spunta la casella causale “rimborso spese amministrazione”.'; causaleCb?.focus(); return; } const count = guests ? Number(guests.value || 1) : 1; const lines = [GREETING, `Vorrei inviare l'acconto con ricarica telefonica - gestore Very.`, `Numero struttura Very: ${PAY_PHONE_VERY}`, `Causale: ${CAUSALE}`, `Totale preventivo: ${euros(lastBaseTotalCents/100)}`, `Acconto 20% · sconto 20% - importo scelto: ${euros(acconto/100)}`, `Saldo versato: ${euros(Math.max(0, lastBaseTotalCents - acconto)/100)}`, `Nome e Cognome: ${name ? (name.value.trim() || (val(clientFirst) + ' ' + val(clientLast)).trim() || '-') : '-'}`]; if(checkin && checkin.value) lines.push(`Check-in: ${fmtDate(checkin.value)}`); if(checkout && checkout.value) lines.push(`Check-out: ${fmtDate(checkout.value)}`); lines.push(`Numero notti (check-in / check-out): ${lastNights}`); lines.push(`Soggiorno: ${lastNights} · Ospiti: ${count}`); lines.push('Dopo la ricarica invio screenshot / codice ricarica. Potete confermare? Grazie!'); const href = `https://wa.me/${PAY_WHATSAPP}?text=${encodeURIComponent(lines.join('\n'))}`; window.open(href, '_blank', 'noopener,noreferrer'); if(msgEl){ msgEl.style.color = '#0a7a2f'; msgEl.textContent = 'WhatsApp aperto con richiesta ricarica pronta.'; } });
    sec.querySelector('#pay-confirm-copy')?.addEventListener('click', async ()=>{ const msgEl = sec.querySelector('#pay-topup-msg'); const preview = sec.querySelector('#pay-confirm-preview'); update(); const msg = stripGreetingForConfirm(buildConfirmMessage()); if(preview) preview.textContent = msg; try{ await navigator.clipboard.writeText(msg); if(msgEl){ msgEl.style.color='#0a7a2f'; msgEl.textContent = isOwnerDeductChecked() ? 'Conferma copiata con detrazione ricarica.' : 'Conferma copiata SENZA detrazione (spunta non attiva).'; } }catch(_){ if(msgEl) msgEl.textContent='Copia manuale dal riquadro sotto.'; } const href = `https://wa.me/${PAY_WHATSAPP}?text=${encodeURIComponent(msg)}`; window.open(href, '_blank', 'noopener,noreferrer'); });
    refreshPayPreviews();
  }
  injectCompactCSS(); injectPaymentSection(); injectOwnerDeduct(); injectNightsSelect(); injectPaymentModeChoices(); injectNationalityDatalist(); injectCityDatalist(); stripACForSingola(); addACToRooms(); fixTopBlueBand(); removePaymentConditions(); removeDeductRowFromDarkBand(); reorderClientNotesAboveBooking();
  setTimeout(()=>{ injectPaymentSection(); injectOwnerDeduct(); injectNightsSelect(); injectPaymentModeChoices(); injectNationalityDatalist(); injectCityDatalist(); stripACForSingola(); addACToRooms(); fixTopBlueBand(); removePaymentConditions(); removeDeductRowFromDarkBand(); reorderClientNotesAboveBooking(); update(); }, 500);
  setTimeout(()=>{ renameGalleryTo05(); injectPaymentSection(); injectOwnerDeduct(); injectNightsSelect(); injectPaymentModeChoices(); injectNationalityDatalist(); injectCityDatalist(); stripACForSingola(); addACToRooms(); fixTopBlueBand(); removePaymentConditions(); removeDeductRowFromDarkBand(); reorderClientNotesAboveBooking(); }, 1500);
  try{
    const obs = new MutationObserver(()=>{ fixTopBlueBand(); removePaymentConditions(); });
    obs.observe(document.body, {childList:true, subtree:true});
    setTimeout(()=>obs.disconnect(), 8000);
  }catch(_){}
  update();
})();
