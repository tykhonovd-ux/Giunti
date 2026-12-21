const cabOpen=new Set();
{
const I18N={
ru:{
 T:{ROE:'ROE',MUFOLA:'Муфта',ARMADIO:'Шкаф',OTHER:'Прочее'},
 P:{P:'P — люк (pozzetto)',DENT:'D — внутри здания',MURO:'Стена (muro)',COLON:'Колонка (colonnina)',PALO:'Столб (palo)'},
 PS:{P:'Люк',DENT:'Внутри',MURO:'Стена',COLON:'Колонка',PALO:'Столб'},
 S:{done:'Готово (F)',wip:'В работе',nog:'Собрано, не сварено',redo:'Переделать'},
 hint:{spilata:'петля: кабель закольцован и идёт дальше'},
 slot:{ROE:{before:'До',out:'Снаружи (наклейка R / Q)',in:'Внутри: панель адаптеров',cass:'Внутри: кассета сварки'},MUFOLA:{in:'Внутри',cass:'Кассеты',pozz:'Готовая в люке'},ARMADIO:{before:'До: вошедшие кабели',cass:'Кассеты',after:'После'},extra:'Доп. фото'},
 tab:{list:'Журнал',tree:'Шкафы',report:'Отчёт',map:'Карта'},ttl:{list:'Журнал',tree:'Шкафы',report:'Отчёт за месяц',map:'Карта точек'},
 add:'+ Запись',cancel:'Отмена',yes:'Да',offline:'Хранилище сейчас недоступно: записи сохраняются только в этом браузере и без фото.',
 search:'Адрес, номер ROE/кварты, AR10, заметка…',allT:'Все типы',allR:'Все шкафы',allS:'Любой статус',month:'Месяц',
 count:(a,b)=>`${a} из ${b} записей`,atR:(r,n,q)=>` · у AR${r}: ROE ${n}, кварт ${q}`,noFound:'Ничего не найдено. Попробуйте номер (например 41) или AR10.',emptyJ:'Журнал пуст. Нажмите «+ Запись», чтобы добавить первую работу.',
 cab:'каб.',photo:'фото',redoW:'переделать',noR:'Без R',noRec:'Пока нет записей.',
 treeNote:'Шкаф → муфты → ROE. ROE попадает под муфту, если их номера пересекаются (например муфта 36:43 и ROE 41:43).',
 treeSum:(n,q,a,m,c)=>`ROE ${n} · кварт ${q} · AG ${a} · муфт ${m} · шкаф ${c}`,orphan:'ROE без найденной муфты',
 fileLang:'Язык файла',roeQ:k=>k?`ROE на ${k} Q`:'ROE без числа кварт',qIn:'кварт в ROE',agAll:'сварок (AG) всего',mufN:'муфт',armN:'шкафов',redoN:'переделать',nogN:'не сварено',
 byQ:'ROE по числу кварт',mufH:'Муфты',armH:'Шкафы',none:'Нет.',noMonth:'За этот месяц записей нет.',
 th:{type:'Работа',st:'Статус',tot:'Итого за месяц',sum:'Итоги',date:'Дата',place:'Место',nums:'Номера',cables:'Кабели',conn:'Соедин.',feat:'Особенности'},
 mkX:'Готовлю Excel…',mkP:'Готовлю PDF…',libX:'Не загрузилась библиотека Excel.',libP:'Не загрузилась библиотека PDF.',
 dlNo:'Скачивание файлов недоступно в этом окне',dlOk:'Файл готов',dlDecl:'Отменено',dlHost:'Откройте в браузере, чтобы сохранить файл',dlErr:'Не удалось сохранить файл',
 mapPts:n=>`Точек с GPS: ${n}. Нажмите точку, чтобы открыть запись.`,mapNote:'Схема без подложки: картографические плитки в этом окне не загружаются. В карточке записи есть кнопка «Открыть в Google Maps».',mapNone:'Нет точек с координатами',m:'м',
 linkMuf:'Входит в муфту',linkRoe:'ROE этой муфты',expBtn:'⬇ Отчёт',expH:'Скачать отчёт PDF / Excel',back:'← Назад',del:'Удалить',edit:'Изменить',gmaps:'Открыть в Google Maps',noPh:'Фото нет.',
 kv:{date:'Дата',place:'Место',addr:'Адрес',nums:'Номера',r:'Шкаф',q:'Кварты',ag:'Сварок (AG)',agAuto:' (по 4 на кварту)',cables:'Кабели',cass:'Кассеты',conn:'Соединения',st:'Статус',flags:'Особенности',notes:'Заметки',who:'Кто делал',gps:'GPS',noGps:'нет'},
 newRec:'Новая запись',editRec:'Изменить запись',f:{date:'Дата',city:'Город',place:'Место установки',addr:'Адрес',nums:'Номера (кварты/ROE)',numsPh:'26:29 или 43:48-51:53',r:'Шкаф R',q:'Кварт (Q)',ag:'Сварок (AG)',agNote:q=>'Если поле пустое, считаю по 4 сварки на кварту'+(q?': '+q*4:'')+'.',cabM:'Кабелей к ROE',cabA:'Кабелей вошло',cass:'Кассет',conn:'Соединений',photos:'Фото',phNote:'GPS берётся из самого снимка. Если у фото нет GPS, вставьте координаты ниже.',coords:'Координаты GPS',coordsPh:'45.0703, 7.6869 или ссылка Google Maps',st:'Статус',flags:'Особенности',notes:'Заметки',notesPh:'что переделать, сколько волокон, проблемы…',who:'Кто делал',whoPh:'Имя'},
 shot:'📷 Снять',gal:'Из галереи',rm:'Убрать',gpsY:'GPS есть',gpsN:'Без GPS',save:'Сохранить',saving:'Сохраняю…',saved:'Сохранено',full:'Хранилище заполнено',saveErr:'Не сохранилось, попробуйте ещё раз',
 askDel:'Удалить эту запись? Фото останутся в хранилище.',deleted:'Удалено',delErr:'Не удалось удалить',
 noAssets:'Загрузка фото недоступна: откройте как владелец страницы',upl:(i,n)=>`Загружаю фото ${i} из ${n}…`,uplErr:'Фото не загрузилось',phDone:n=>n?`Готово. ${n} фото без GPS: проверьте координаты`:'Фото добавлены, GPS есть',notLoaded:'Журнал пока не загрузился, проверьте связь',lost:'Связь с хранилищем потеряна'
},
it:{
 T:{ROE:'ROE',MUFOLA:'Muffola',ARMADIO:'Armadio',OTHER:'Altro'},
 P:{P:'P — pozzetto',DENT:'D — dentro edificio',MURO:'Muro',COLON:'Colonnina',PALO:'Palo'},
 PS:{P:'Pozzetto',DENT:'Dentro',MURO:'Muro',COLON:'Colonnina',PALO:'Palo'},
 S:{done:'Fatto (F)',wip:'In corso',nog:'Non giuntato',redo:'Da rifare'},
 hint:{spilata:'cavo ad anello, prosegue'},
 slot:{ROE:{before:'Prima',out:'Esterno (etichetta R / Q)',in:'Interno: pannello adattatori',cass:'Interno: cassetta giunzioni'},MUFOLA:{in:'Interno',cass:'Cassette',pozz:'Chiusa nel pozzetto'},ARMADIO:{before:'Prima: cavi entrati',cass:'Cassette',after:'Dopo'},extra:'Foto extra'},
 tab:{list:'Registro',tree:'Armadi',report:'Rapporto',map:'Mappa'},ttl:{list:'Registro',tree:'Armadi',report:'Rapporto mensile',map:'Mappa punti'},
 add:'+ Lavoro',cancel:'Annulla',yes:'Sì',offline:'Archivio non disponibile: i lavori restano solo in questo browser e senza foto.',
 search:'Indirizzo, numero ROE/quartina, AR10, nota…',allT:'Tutti i tipi',allR:'Tutti gli armadi',allS:'Qualsiasi stato',month:'Mese',
 count:(a,b)=>`${a} di ${b} lavori`,atR:(r,n,q)=>` · AR${r}: ROE ${n}, quartine ${q}`,noFound:'Nessun risultato. Prova un numero (es. 41) o AR10.',emptyJ:'Registro vuoto. Premi «+ Lavoro» per aggiungere il primo.',
 cab:'cavi',photo:'foto',redoW:'da rifare',noR:'Senza R',noRec:'Ancora nessun lavoro.',
 treeNote:'Armadio → muffole → ROE. Una ROE va sotto la muffola se i numeri si sovrappongono (es. muffola 36:43 e ROE 41:43).',
 treeSum:(n,q,a,m,c)=>`ROE ${n} · quartine ${q} · AG ${a} · muffole ${m} · armadio ${c}`,orphan:'ROE senza muffola trovata',
 fileLang:'Lingua file',roeQ:k=>k?`ROE da ${k} Q`:'ROE senza Q',qIn:'quartine nelle ROE',agAll:'giunzioni (AG) totali',mufN:'muffole',armN:'armadi',redoN:'da rifare',nogN:'non giuntate',
 byQ:'ROE per numero di quartine',mufH:'Muffole',armH:'Armadi',none:'Nessuno.',noMonth:'Nessun lavoro in questo mese.',
 th:{type:'Lavoro',st:'Stato',tot:'Totale mese',sum:'Riepilogo',date:'Data',place:'Posa',nums:'Numeri',cables:'Cavi',conn:'Giunz.',feat:'Particolarità'},
 mkX:'Preparo Excel…',mkP:'Preparo PDF…',libX:'Libreria Excel non caricata.',libP:'Libreria PDF non caricata.',
 dlNo:'Download non disponibile in questa finestra',dlOk:'File pronto',dlDecl:'Annullato',dlHost:'Apri nel browser per salvare il file',dlErr:'Impossibile salvare il file',
 mapPts:n=>`Punti con GPS: ${n}. Tocca un punto per aprire il lavoro.`,mapNote:'Schema senza sfondo: le mappe non si caricano in questa finestra. Nella scheda del lavoro c\'è «Apri in Google Maps».',mapNone:'Nessun punto con coordinate',m:'m',
 linkMuf:'Collegata alla muffola',linkRoe:'ROE di questa muffola',expBtn:'⬇ Rapporto',expH:'Scarica rapporto PDF / Excel',back:'← Indietro',del:'Elimina',edit:'Modifica',gmaps:'Apri in Google Maps',noPh:'Nessuna foto.',
 kv:{date:'Data',place:'Posa',addr:'Indirizzo',nums:'Numeri',r:'Armadio',q:'Quartine',ag:'Giunzioni (AG)',agAuto:' (4 per quartina)',cables:'Cavi',cass:'Cassette',conn:'Giunzioni',st:'Stato',flags:'Particolarità',notes:'Note',who:'Tecnico',gps:'GPS',noGps:'no'},
 newRec:'Nuovo lavoro',editRec:'Modifica lavoro',f:{date:'Data',city:'Città',place:'Posa',addr:'Indirizzo',nums:'Numeri (quartine/ROE)',numsPh:'26:29 o 43:48-51:53',r:'Armadio R',q:'Quartine (Q)',ag:'Giunzioni (AG)',agNote:q=>'Se vuoto, conto 4 giunzioni per quartina'+(q?': '+q*4:'')+'.',cabM:'Cavi verso ROE',cabA:'Cavi entrati',cass:'Cassette',conn:'Giunzioni',photos:'Foto',phNote:'Il GPS viene letto dalla foto. Se manca, inserisci le coordinate sotto.',coords:'Coordinate GPS',coordsPh:'45.0703, 7.6869 o link Google Maps',st:'Stato',flags:'Particolarità',notes:'Note',notesPh:'cosa rifare, fibre, problemi…',who:'Tecnico',whoPh:'Nome'},
 shot:'📷 Scatta',gal:'Dalla galleria',rm:'Rimuovi',gpsY:'GPS ok',gpsN:'Senza GPS',save:'Salva',saving:'Salvo…',saved:'Salvato',full:'Archivio pieno',saveErr:'Non salvato, riprova',
 askDel:'Eliminare questo lavoro? Le foto restano in archivio.',deleted:'Eliminato',delErr:'Impossibile eliminare',
 noAssets:'Caricamento foto non disponibile: apri come proprietario',upl:(i,n)=>`Carico foto ${i} di ${n}…`,uplErr:'Foto non caricata',phDone:n=>n?`Fatto. ${n} foto senza GPS: controlla le coordinate`:'Foto aggiunte, GPS ok',notLoaded:'Registro non ancora caricato, controlla la connessione',lost:'Connessione all\'archivio persa'
},
en:{
 T:{ROE:'ROE',MUFOLA:'Splice closure',ARMADIO:'Cabinet',OTHER:'Other'},
 P:{P:'P — manhole (pozzetto)',DENT:'D — inside building',MURO:'Wall (muro)',COLON:'Street pillar (colonnina)',PALO:'Pole (palo)'},
 PS:{P:'Manhole',DENT:'Inside',MURO:'Wall',COLON:'Pillar',PALO:'Pole'},
 S:{done:'Done (F)',wip:'In progress',nog:'Assembled, not spliced',redo:'Redo'},
 hint:{spilata:'looped cable, continues on'},
 slot:{ROE:{before:'Before',out:'Outside (R / Q label)',in:'Inside: adapter panel',cass:'Inside: splice tray'},MUFOLA:{in:'Inside',cass:'Splice trays',pozz:'Closed in manhole'},ARMADIO:{before:'Before: incoming cables',cass:'Splice trays',after:'After'},extra:'Extra photo'},
 tab:{list:'Log',tree:'Cabinets',report:'Report',map:'Map'},ttl:{list:'Log',tree:'Cabinets',report:'Monthly report',map:'Points map'},
 add:'+ Job',cancel:'Cancel',yes:'Yes',offline:'Storage unavailable: jobs are kept only in this browser and without photos.',
 search:'Address, ROE/quartina number, AR10, note…',allT:'All types',allR:'All cabinets',allS:'Any status',month:'Month',
 count:(a,b)=>`${a} of ${b} jobs`,atR:(r,n,q)=>` · AR${r}: ROE ${n}, quartine ${q}`,noFound:'Nothing found. Try a number (e.g. 41) or AR10.',emptyJ:'Log is empty. Tap «+ Job» to add the first one.',
 cab:'cables',photo:'photos',redoW:'redo',noR:'No R',noRec:'No jobs yet.',
 treeNote:'Cabinet → closures → ROE. A ROE goes under a closure when their numbers overlap (e.g. closure 36:43 and ROE 41:43).',
 treeSum:(n,q,a,m,c)=>`ROE ${n} · quartine ${q} · AG ${a} · closures ${m} · cabinet ${c}`,orphan:'ROE with no matching closure',
 fileLang:'File language',roeQ:k=>k?`ROE with ${k} Q`:'ROE without Q',qIn:'quartine in ROE',agAll:'splices (AG) total',mufN:'closures',armN:'cabinets',redoN:'to redo',nogN:'not spliced',
 byQ:'ROE by number of quartine',mufH:'Splice closures',armH:'Cabinets',none:'None.',noMonth:'No jobs this month.',
 th:{type:'Job',st:'Status',tot:'Month total',sum:'Summary',date:'Date',place:'Place',nums:'Numbers',cables:'Cables',conn:'Splices',feat:'Notes'},
 mkX:'Building Excel…',mkP:'Building PDF…',libX:'Excel library did not load.',libP:'PDF library did not load.',
 dlNo:'Downloads are not available in this window',dlOk:'File ready',dlDecl:'Cancelled',dlHost:'Open in a browser to save the file',dlErr:'Could not save the file',
 mapPts:n=>`Points with GPS: ${n}. Tap a point to open the job.`,mapNote:'Schematic without a basemap: map tiles do not load in this window. Each job has an «Open in Google Maps» button.',mapNone:'No points with coordinates',m:'m',
 linkMuf:'Connected to closure',linkRoe:'ROE on this closure',expBtn:'⬇ Report',expH:'Download report PDF / Excel',back:'← Back',del:'Delete',edit:'Edit',gmaps:'Open in Google Maps',noPh:'No photos.',
 kv:{date:'Date',place:'Place',addr:'Address',nums:'Numbers',r:'Cabinet',q:'Quartine',ag:'Splices (AG)',agAuto:' (4 per quartina)',cables:'Cables',cass:'Trays',conn:'Splices',st:'Status',flags:'Features',notes:'Notes',who:'Technician',gps:'GPS',noGps:'none'},
 newRec:'New job',editRec:'Edit job',f:{date:'Date',city:'City',place:'Placement',addr:'Address',nums:'Numbers (quartine/ROE)',numsPh:'26:29 or 43:48-51:53',r:'Cabinet R',q:'Quartine (Q)',ag:'Splices (AG)',agNote:q=>'If empty, I count 4 splices per quartina'+(q?': '+q*4:'')+'.',cabM:'Cables to ROE',cabA:'Incoming cables',cass:'Trays',conn:'Splices',photos:'Photos',phNote:'GPS is read from the photo itself. If a photo has none, paste coordinates below.',coords:'GPS coordinates',coordsPh:'45.0703, 7.6869 or a Google Maps link',st:'Status',flags:'Features',notes:'Notes',notesPh:'what to redo, fibres, problems…',who:'Technician',whoPh:'Name'},
 shot:'📷 Take',gal:'From gallery',rm:'Remove',gpsY:'GPS ok',gpsN:'No GPS',save:'Save',saving:'Saving…',saved:'Saved',full:'Storage is full',saveErr:'Not saved, try again',
 askDel:'Delete this job? Photos stay in storage.',deleted:'Deleted',delErr:'Could not delete',
 noAssets:'Photo upload unavailable: open as the page owner',upl:(i,n)=>`Uploading photo ${i} of ${n}…`,uplErr:'Photo did not upload',phDone:n=>n?`Done. ${n} photos without GPS: check coordinates`:'Photos added, GPS ok',notLoaded:'Log not loaded yet, check the connection',lost:'Lost connection to storage'
}};

const X={
ru:{tab:'Ещё',ttl:'Настройки',gpsBtn:'📍 Мои координаты',gpsWait:'Ищу GPS…',gpsErr:'GPS недоступен: разрешите доступ к геолокации',gpsOk:a=>`Координаты записаны (точность ±${a} м)`,
 offQ:n=>`Нет связи. Записей ждут отправки: ${n}. Отправятся сами, когда появится интернет.`,pendQ:n=>`Отправляю на сервер: ${n}…`,notMem:'Ваш адрес не в списке участников: база не открывается. Проверьте таблицу members в Supabase.',
 acc:'Аккаунт',who2:'Вы вошли как',sync:'Синхронизировать сейчас',synced:'Синхронизировано',pend:'Ждут отправки',online:'Связь',yes2:'есть',no2:'нет',logout:'Выйти',askOut:'Выйти из аккаунта? Неотправленные записи останутся на этом телефоне.',
 imp:'Перенести старый журнал (187 записей) и схемы R12, R28',compL:'Компания на плашке фото',compN:'Печатается внизу плашки: «Ditta: …». Пусто — не печатается.',camOk:l=>`Снимок сохранён${l?' · '+l:''}. Разобрать: Ещё → Разобрать фото`,inboxBtn:n=>`📷 Снимки камеры (${n})`,cityAll:'Все города',cityNone:'Город не указан',cabN:n=>`шкафов: ${n}`,galAutoL:'После снимка показывать кнопку «⬇ Сохранить в галерею» (снимок попадёт в «Загрузки» / Download)',galIos:'Нажмите ⬇ на фото, чтобы сохранить его в Фото',galSave:'В Google Фото / галерею',impNew:n=>`Добавить новые записи из журнала (${n})`,impDone:n=>`Перенесено записей: ${n}`,impNone:'Старый журнал уже в базе',impErr:'Не удалось загрузить файл импорта',
 bak:'Резервная копия',bakJ:'⬇ Вся база (JSON)',bakX:'⬇ Вся база (Excel)',bakNote:'Файл со всеми записями. Сохраните его в Google Диск или отправьте себе на почту.',
 inst:'Установить на телефон',instNote:'iPhone: в Safari нажмите «Поделиться» → «На экран Домой». Android: в Chrome меню ⋮ → «Установить приложение».',
 mapMe:'Где я',mapNone2:'Нет точек с координатами для этого шкафа',mapOpen:'Открыть запись',mapNote2:'Цвет точки: синий ROE, оранжевый муфта, зелёный шкаф.',docs:'Документы шкафа',sin:'Синоттико (схема разварки)',plan:'Планиметрия (план на карте)',addDoc:'+ Добавить файл',noDoc:'нет файла',docUp:'Загружаю документ…',docOk:'Документ сохранён',askRmDoc:'Убрать этот документ?'},
it:{tab:'Altro',ttl:'Impostazioni',gpsBtn:'📍 La mia posizione',gpsWait:'Cerco GPS…',gpsErr:'GPS non disponibile: consenti la posizione',gpsOk:a=>`Coordinate salvate (precisione ±${a} m)`,
 offQ:n=>`Senza rete. Lavori in attesa di invio: ${n}. Partiranno da soli appena c'è internet.`,pendQ:n=>`Invio al server: ${n}…`,notMem:'Il tuo indirizzo non è tra i membri: il database non si apre. Controlla la tabella members in Supabase.',
 acc:'Account',who2:'Accesso come',sync:'Sincronizza ora',synced:'Sincronizzato',pend:'In attesa di invio',online:'Rete',yes2:'sì',no2:'no',logout:'Esci',askOut:'Uscire dall\'account? I lavori non inviati restano su questo telefono.',
 imp:'Importa il vecchio registro (187 lavori) e schemi R12, R28',compL:'Ditta sulla targhetta foto',compN:'Stampata in fondo alla targhetta: «Ditta: …». Vuoto = non stampata.',camOk:l=>`Foto salvata${l?' · '+l:''}. Smista: Altro → Smista foto`,inboxBtn:n=>`📷 Foto della fotocamera (${n})`,cityAll:'Tutte le città',cityNone:'Città non indicata',cabN:n=>`armadi: ${n}`,galAutoL:'Dopo lo scatto mostra il tasto «⬇ Salva in galleria» (la foto va in Download)',galIos:'Premi ⬇ sulla foto per salvarla in Foto',galSave:'In Google Foto / galleria',impNew:n=>`Aggiungi nuovi lavori dal registro (${n})`,impDone:n=>`Lavori importati: ${n}`,impNone:'Il vecchio registro è già nel database',impErr:'File di import non caricato',
 bak:'Copia di sicurezza',bakJ:'⬇ Tutto il database (JSON)',bakX:'⬇ Tutto il database (Excel)',bakNote:'File con tutti i lavori. Salvalo su Google Drive o mandalo per email.',
 inst:'Installa sul telefono',instNote:'iPhone: in Safari tocca «Condividi» → «Aggiungi alla schermata Home». Android: in Chrome menu ⋮ → «Installa app».',
 mapMe:'Dove sono',mapNone2:'Nessun punto con coordinate per questo armadio',mapOpen:'Apri lavoro',mapNote2:'Colore: blu ROE, arancione muffola, verde armadio.',docs:'Documenti armadio',sin:'Sinottico',plan:'Planimetria',addDoc:'+ Aggiungi file',noDoc:'nessun file',docUp:'Carico documento…',docOk:'Documento salvato',askRmDoc:'Rimuovere questo documento?'},
en:{tab:'More',ttl:'Settings',gpsBtn:'📍 My location',gpsWait:'Finding GPS…',gpsErr:'GPS unavailable: allow location access',gpsOk:a=>`Coordinates saved (±${a} m)`,
 offQ:n=>`Offline. Jobs waiting to upload: ${n}. They will go out when internet is back.`,pendQ:n=>`Uploading: ${n}…`,notMem:'Your address is not on the members list, so the database will not open. Check the members table in Supabase.',
 acc:'Account',who2:'Signed in as',sync:'Sync now',synced:'Synced',pend:'Waiting to upload',online:'Network',yes2:'yes',no2:'no',logout:'Sign out',askOut:'Sign out? Jobs not yet uploaded stay on this phone.',
 imp:'Import the old journal (187 jobs) and diagrams R12, R28',compL:'Company on the photo stamp',compN:'Printed at the bottom of the stamp: «Ditta: …». Empty = not printed.',camOk:l=>`Photo saved${l?' · '+l:''}. Sort: More → Sort photos`,inboxBtn:n=>`📷 Camera shots (${n})`,cityAll:'All cities',cityNone:'No city',cabN:n=>`cabinets: ${n}`,galAutoL:'After a shot show the «⬇ Save to gallery» button (the photo goes to Download)',galIos:'Tap ⬇ on the photo to save it to Photos',galSave:'To Google Photos / gallery',impNew:n=>`Add new jobs from the journal (${n})`,impDone:n=>`Jobs imported: ${n}`,impNone:'The old journal is already in the database',impErr:'Could not load the import file',
 bak:'Backup',bakJ:'⬇ Whole database (JSON)',bakX:'⬇ Whole database (Excel)',bakNote:'A file with every job. Save it to Google Drive or email it to yourself.',
 inst:'Install on the phone',instNote:'iPhone: in Safari tap Share → Add to Home Screen. Android: in Chrome menu ⋮ → Install app.',
 mapMe:'Where am I',mapNone2:'No points with coordinates for this cabinet',mapOpen:'Open job',mapNote2:'Colour: blue ROE, orange closure, green cabinet.',docs:'Cabinet documents',sin:'Sinottico (splice diagram)',plan:'Planimetria (site plan)',addDoc:'+ Add file',noDoc:'no file',docUp:'Uploading document…',docOk:'Document saved',askRmDoc:'Remove this document?'}};
for(const k of Object.keys(X)){I18N[k].tab.set=X[k].tab;I18N[k].ttl.set=X[k].ttl;I18N[k].x=X[k];
 I18N[k].noAssets=I18N[k].uplErr;I18N[k].dlNo='';}

const PLACE_SHORT={P:'P',DENT:'D',MURO:'MURO',COLON:'COLON',PALO:'PALO'};
const FLAGS=['spilata','refare cavo','2 volte','problema cavo'];
const SLOTS={ROE:['before','out','in','cass'],MUFOLA:['in','cass','pozz'],ARMADIO:['before','cass','after'],OTHER:[]};
const $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const today=()=>{const d=new Date();return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())};
const fmtD=s=>{if(!s)return'';const[y,m,d]=s.split('-');return d+'.'+m+'.'+y.slice(2)};
const LS=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}};
let UI=LS('ui')||'ru';if(!I18N[UI])UI='ru';
let t=I18N[UI];
const slotLabel=(type,s)=>s==='extra'?t.slot.extra:(t.slot[type]||{})[s]||s;
const toastBtn=(x,label,fn)=>{const e=$('#toast');e.textContent=x+' ';const b=document.createElement('button');b.className='btn sm pri';b.style.marginLeft='8px';b.style.color='#1b1b1b';b.textContent=label;b.onclick=ev=>{ev.stopPropagation();e.hidden=true;fn()};e.appendChild(b);e.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>e.hidden=true,20000)};
const toast=x=>{const e=$('#toast');e.textContent=x;e.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>e.hidden=true,2600)};
const ask=x=>new Promise(r=>{$('#dlgT').textContent=x;$('#dlg').hidden=false;$('#dlgYes').onclick=()=>{$('#dlg').hidden=true;r(true)};$('#dlgNo').onclick=()=>{$('#dlg').hidden=true;r(false)}});

/* номера: "26:29", "43:48-51:53", "39,40,41:43" */
function nums(s){const out=new Set();String(s||'').split(/[\s,;\-–]+/).forEach(x=>{const m=x.match(/^(\d+)(?::(\d+))?$/);if(!m)return;let a=+m[1],b=m[2]?+m[2]:a;if(b<a)[a,b]=[b,a];if(b-a>400)b=a+400;for(let i=a;i<=b;i++)out.add(i)});return out}
const ag=r=>(+r.ag||0)||(+r.q||0)*4;
const rNum=r=>String(r.r||'').replace(/^\s*A?R\s*/i,'').trim();
/* шкаф = номер + город: AR13 в Vago и AR13 в Valdagno разные. «Домашний» город номера (самый частый) и записи без города дают просто «13», другой город даёт «13 Valdagno» */
let homeC={},homeN=-1,homeR=null;
function cabHome(){if(homeR===recs&&homeN===recs.length)return homeC;const cnt={};for(const x of recs){const n=rNum(x);const c=String(x.city||'').trim();if(!n||!c)continue;(cnt[n]=cnt[n]||{})[c]=(cnt[n][c]||0)+1}
 homeC={};for(const n in cnt){homeC[n]=Object.entries(cnt[n]).sort((p,q)=>q[1]-p[1])[0][0]}homeR=recs;homeN=recs.length;return homeC}
const rKey=r=>{const n=rNum(r);if(!n)return '';const c=String(r.city||'').trim();if(!c)return n;const h=cabHome()[n];return !h||h===c?n:n+' '+c};

let cabDocs={};let db=null,assets=null,downloads=null,recs=[],ready=false,offline=false;
const st={q:'',type:'',r:'',status:'',month:'',repMonth:today().slice(0,7),lang:LS('lang')||'it',mapR:''};

function applyUI(){document.documentElement.lang=UI;$('#ui').value=UI;$('#add').textContent=t.add;$('#exp').textContent=t.expBtn;$('#dlgNo').textContent=t.cancel;$('#dlgYes').textContent=t.yes;document.querySelectorAll('.tabs a').forEach(a=>a.querySelector('span').textContent=t.tab[a.dataset.v])}
/* ---------- views ---------- */
const view=$('#view');
const curView=()=>{const v=(location.hash||'#list').slice(1);return ['list','tree','report','map','set'].includes(v)?v:'list'};
function route(){const name=curView();document.querySelectorAll('.tabs a').forEach(a=>a.classList.toggle('on',a.dataset.v===name));$('#ttl').textContent=t.ttl[name];render(name)}
function render(name=curView()){
 if(!ready)return;
 const S=window.SBX?SBX.status():{pending:0,online:true,member:true};const banner=!S.member?`<div class="banner">${esc(t.x.notMem)}</div>`:S.pending?`<div class="banner">${esc(S.online?t.x.pendQ(S.pending):t.x.offQ(S.pending))}</div>`:'';
 if(name==='tree')view.innerHTML=banner+tree();
 else if(name==='report')view.innerHTML=banner+report();
 else if(name==='map'){view.innerHTML=banner+mapView();drawMap()}
 else if(name==='set')view.innerHTML=banner+settingsView();
 else view.innerHTML=banner+list();
}
// шкафы по дате добавления (первая запись этого R), старые сверху, новые внизу
const allR=()=>{const first={};for(const r of recs){const k=rKey(r);if(!k)continue;const d=r.date||'9999';if(!first[k]||d<first[k])first[k]=d}return Object.keys(first).sort((a,b)=>first[a].localeCompare(first[b])||(+a||1e9)-(+b||1e9))};
function filtered(){
 const q=st.q.trim().toLowerCase();const qn=/^\d+$/.test(q)?+q:null;const qr=q.match(/^a?r\s*(\d+)$/);
 return recs.filter(r=>{
  if(st.type&&r.type!==st.type)return false;
  if(st.r&&rKey(r)!==st.r)return false;
  if(st.status&&r.status!==st.status)return false;
  if(st.month&&!(r.date||'').startsWith(st.month))return false;
  if(!q)return true;
  if(qr)return rNum(r)===qr[1];
  if(qn!==null&&(nums(r.nums).has(qn)||rNum(r)===q))return true;
  const names=Object.values(I18N).map(L=>L.T[r.type]).join(' ');
  return [r.address,r.city,r.notes,r.who,r.type,names,r.nums,(r.flags||[]).join(' '),'r'+rKey(r),'ar'+rKey(r)].join(' ').toLowerCase().includes(q);
 }).sort((a,b)=>(b.date||'').localeCompare(a.date||'')||(b.created||0)-(a.created||0));
}
function entry(r){
 const ph=(r.photos||[]).length;
 const bits=[r.address,r.q?r.q+' Q':'',ag(r)?ag(r)+' AG':'',r.cables?r.cables+' '+t.cab:'',ph?t.photo+' '+ph:'',(r.flags||[]).join(', ')].filter(Boolean).join(' · ');
 return `<div class="entry t-${esc(r.type)}" data-open="${esc(r.id)}" role="button" tabindex="0">
  <div class="d">${esc(fmtD(r.date))}<small>${esc(r.city||'')}</small></div>
  <div><div class="m"><span class="tag">${esc(t.T[r.type]||r.type)}</span> ${esc(PLACE_SHORT[r.place]||'')} ${r.nums?'№ '+esc(r.nums):''}</div>
   <div class="s">${esc(bits)}</div>
   <div class="st ${esc(r.status)}">${esc(t.S[r.status]||'')}</div></div>
  <div class="r">${rKey(r)?'AR'+esc(rKey(r)):''}</div></div>`;
}
const opt=(o,v,all)=>`<option value="">${esc(all)}</option>`+Object.entries(o).map(([k,x])=>`<option value="${esc(k)}"${k===v?' selected':''}>${esc(x)}</option>`).join('');
function list(){
 const rs=filtered();
 const roeN=rs.filter(r=>r.type==='ROE');
 return `<div class="row"><input class="search" id="q" type="search" placeholder="${esc(t.search)}" value="${esc(st.q)}"></div>
 <div class="row" style="margin:10px 0">
  <select id="fType" aria-label="${esc(t.allT)}">${opt(t.T,st.type,t.allT)}</select>
  <select id="fR" aria-label="${esc(t.allR)}">${opt(Object.fromEntries(allR().map(k=>[k,'AR'+k])),st.r,t.allR)}</select>
  <select id="fSt" aria-label="${esc(t.allS)}">${opt(t.S,st.status,t.allS)}</select>
  <input class="in" id="fM" type="month" value="${esc(st.month)}" aria-label="${esc(t.month)}">
 </div>
 <p class="note">${esc(t.count(rs.length,recs.length)+(st.r?t.atR(st.r,roeN.length,roeN.reduce((s,r)=>s+(+r.q||0),0)):''))}</p>
 ${rs.length?'<div class="entries">'+rs.map(entry).join('')+'</div>':`<div class="empty">${esc(recs.length?t.noFound:t.emptyJ)}</div>`}`;
}
function tree(){
 if(!recs.length)return `<div class="empty">${esc(t.noRec)}</div>`;
 // город шкафа = самый частый город в его записях (у многих старых записей город пустой)
 const cc={};for(const r of recs){const k=rKey(r),c=String(r.city||'').trim();if(!k||!c)continue;const n=c[0].toUpperCase()+c.slice(1).toLowerCase();(cc[k]=cc[k]||{})[n]=(cc[k][n]||0)+1}
 const cityOf=k=>{const m=cc[k];return m?Object.keys(m).sort((x,y)=>m[y]-m[x])[0]:''};
 const cities=[...new Set(allR().map(cityOf).filter(Boolean))].sort();const fc=LS('treeCity')||'';
 const keys=allR().filter(k=>!fc||(fc==='-'?!cityOf(k):cityOf(k)===fc));const none=fc?[]:recs.filter(r=>!rKey(r)&&r.type!=='OTHER');
 const csel=`<div class="row" style="margin-bottom:10px"><select id="treeCity" aria-label="${esc(t.x.cityAll)}"><option value="">${esc(t.x.cityAll)}</option>${cities.map(c=>`<option${fc===c?' selected':''}>${esc(c)}</option>`).join('')}<option value="-"${fc==='-'?' selected':''}>${esc(t.x.cityNone)}</option></select><span class="note">${esc(t.x.cabN(keys.length))}</span></div>`;
 const node=(r,lv)=>`<div class="node t-${esc(r.type)}" style="--lv:${lv}" data-open="${esc(r.id)}" role="button" tabindex="0"><span class="tag">${esc(t.T[r.type])}</span><span>${r.nums?'№ '+esc(r.nums):''} ${esc(r.address||'')}</span><span class="x">${r.q?esc(r.q)+' Q · ':''}${esc(fmtD(r.date))}${r.status==='redo'?' · <b style="color:var(--redo)">'+esc(t.redoW)+'</b>':''}</span></div>`;
 const block=(k,rs)=>{
  const arm=rs.filter(r=>r.type==='ARMADIO'),muf=rs.filter(r=>r.type==='MUFOLA'),roe=rs.filter(r=>r.type==='ROE');
  const used=new Set();
  const mufHtml=muf.map(m=>{const ns=nums(m.nums);const kids=roe.filter(r=>{for(const n of nums(r.nums))if(ns.has(n))return true;return false});kids.forEach(c=>used.add(c.id));return node(m,1)+kids.map(c=>node(c,2)).join('')}).join('');
  const rest=roe.filter(r=>!used.has(r.id));
  const q=roe.reduce((s,r)=>s+(+r.q||0),0),a=rs.reduce((s,r)=>s+ag(r),0);
  return `<details class="cab" data-cabk="${esc(k)}"${keys.length<4||cabOpen.has(String(k))?' open':''}><summary><span class="rn">${k?'AR'+esc(k):esc(t.noR)}</span><span class="sum">${esc(t.treeSum(roe.length,q,a,muf.length,arm.length))}</span></summary>
   ${k?docsBlock(k):''}${arm.map(x=>node(x,0)).join('')}${mufHtml}${rest.length?`<div class="node" style="--lv:1;cursor:default"><span class="note">${esc(t.orphan)}</span></div>`+rest.map(c=>node(c,2)).join(''):''}</details>`;
 };
 return csel+`<p class="note">${esc(t.treeNote)}</p>`+keys.map(k=>block(k,recs.filter(r=>rKey(r)===k&&r.type!=='OTHER'))).join('')+(none.length?block('',none):'');
}
/* ---------- report ---------- */
function monthData(m){
 const rs=recs.filter(r=>(r.date||'').startsWith(m)).sort((a,b)=>(a.date||'').localeCompare(b.date||''));
 const roe=rs.filter(r=>r.type==='ROE'),muf=rs.filter(r=>r.type==='MUFOLA'),arm=rs.filter(r=>r.type==='ARMADIO');
 const byQ={};roe.forEach(r=>{const k=+r.q||0;byQ[k]=(byQ[k]||0)+1});
 const sum=a=>a.reduce((s,r)=>s+ag(r),0);
 return {rs,roe,muf,arm,byQ,qSum:roe.reduce((s,r)=>s+(+r.q||0),0),agSum:sum(rs),agRoe:sum(roe),agMuf:sum(muf),agArm:sum(arm),redo:rs.filter(r=>r.status==='redo'),nog:rs.filter(r=>r.status==='nog'),oth:rs.filter(r=>r.type==='OTHER')};
}
function report(){
 const d=monthData(st.repMonth);
 const qRows=Object.keys(d.byQ).map(Number).sort((a,b)=>a-b).map(k=>`<tr><td>${esc(t.roeQ(k))}</td><td class="n">${d.byQ[k]}</td></tr>`).join('');
 let prev='';
 const rows=d.rs.map((r,i)=>{const day=r.date!==prev;prev=r.date;const tot=r.type!=='OTHER';
  return `<tr class="${day&&i?'day':''}" data-open="${esc(r.id)}" style="cursor:pointer"><td style="white-space:nowrap"><b>${day?esc(fmtD(r.date).slice(0,5)):''}</b></td><td style="white-space:nowrap"><span class="tag" style="--c:var(--${r.type==='ROE'?'roe':r.type==='MUFOLA'?'muf':r.type==='ARMADIO'?'arm':'mute'})">${esc(r.type==='MUFOLA'?'MUF':r.type==='ARMADIO'?'ARM':r.type==='OTHER'?'—':'ROE')}</span> ${esc(PLACE_SHORT[r.place]||'')}</td><td>${esc(r.nums||'')}</td><td>${rKey(r)?esc(rKey(r)):''}</td><td class="n">${tot&&r.q?esc(r.q):''}</td><td class="n">${tot&&ag(r)?ag(r):''}</td><td class="n">${esc(r.cables||'')}</td><td>${r.status&&r.status!=='done'?esc(stripF(t.S[r.status]||r.status)):'F'}</td><td class="nt">${esc([...(r.flags||[]),cleanN(r.notes)].filter(Boolean).join('; '))}</td></tr>`}).join('');
 const table=`<div class="scroll"><table class="nb"><thead><tr><th>${esc(t.th.date)}</th><th>${esc(t.th.type||'')}</th><th>${esc(t.th.nums)}</th><th>R</th><th class="n">Q</th><th class="n">AG</th><th class="n">Cav</th><th>St</th><th>${esc(t.th.feat)}</th></tr></thead><tbody>${rows}</tbody>
  <tfoot><tr><td colspan="4"><b>${esc(t.th.tot||'')}</b></td><td class="n"><b>${d.qSum}</b></td><td class="n"><b>${d.agSum}</b></td><td colspan="3"></td></tr></tfoot></table></div>`;
 return `<div class="exp"><h3>${esc(t.expH)}</h3>
  <div class="g2"><label>${esc(t.month)}<input class="in" type="month" id="repM" value="${esc(st.repMonth)}"></label>
  <label>${esc(t.fileLang)}<select id="lang">${[['it','Italiano'],['en','English'],['ru','Русский']].map(([l,n])=>`<option value="${l}"${st.lang===l?' selected':''}>${n}</option>`).join('')}</select></label></div>
  <div class="g2"><button class="btn pri big" id="pdf">⬇ PDF</button><button class="btn pri big" id="xls">⬇ Excel</button></div>
  <p class="note" id="dlNote">${downloads?'':esc(t.dlNo)}</p></div>
 ${d.rs.length?`${table}
 <h3 style="margin-top:22px">${esc(t.th.sum||'')}</h3>
 <div class="kpis"><div class="kpi" style="--c:var(--roe)"><b>${d.roe.length}</b><span>ROE</span></div><div class="kpi"><b>${d.qSum}</b><span>${esc(t.qIn)}</span></div><div class="kpi"><b>${d.agSum}</b><span>${esc(t.agAll)}</span></div><div class="kpi" style="--c:var(--muf)"><b>${d.muf.length}</b><span>${esc(t.mufN)}</span></div><div class="kpi" style="--c:var(--arm)"><b>${d.arm.length}</b><span>${esc(t.armN)}</span></div>${d.redo.length?`<div class="kpi" style="--c:var(--redo)"><b>${d.redo.length}</b><span>${esc(t.redoN)}</span></div>`:''}${d.nog.length?`<div class="kpi" style="--c:var(--muf)"><b>${d.nog.length}</b><span>${esc(t.nogN)}</span></div>`:''}</div>
 <h3>${esc(t.byQ)}</h3><table style="margin:8px 0 22px"><tbody>${qRows}</tbody></table>`:`<div class="empty">${esc(t.noMonth)}</div>`}
`;
}
const L={
 it:{title:'Rapporto lavori',month:'Mese',who:'Tecnico',sum:'Riepilogo',cnt:'Quantità',tot:'Totale',quart:'Quartine',ag:'Giunzioni (AG)',muf:'Muffole',arm:'Armadi',roe:'ROE',redo:'Da rifare',nog:'Non giuntate',date:'Data',city:'Città',type:'Tipo',place:'Posa',numbers:'Numeri',r:'Armadio',cables:'Cavi',conn:'Giunzioni',status:'Stato',notes:'Note',addr:'Indirizzo',gps:'GPS',det:'Dettaglio lavori',file:'rapporto'},
 en:{title:'Work report',month:'Month',who:'Technician',sum:'Summary',cnt:'Qty',tot:'Total',quart:'Quartine',ag:'Splices (AG)',muf:'Splice closures',arm:'Cabinets',roe:'ROE',redo:'To redo',nog:'Not spliced',date:'Date',city:'City',type:'Type',place:'Placement',numbers:'Numbers',r:'Cabinet',cables:'Cables',conn:'Splices',status:'Status',notes:'Notes',addr:'Address',gps:'GPS',det:'Job list',file:'report'},
 ru:{title:'Отчёт о работах',month:'Месяц',who:'Монтажник',sum:'Итого',cnt:'Кол-во',tot:'Всего',quart:'Кварты',ag:'Сварки (AG)',muf:'Муфты',arm:'Шкафы',roe:'ROE',redo:'Переделать',nog:'Не сварено',date:'Дата',city:'Город',type:'Тип',place:'Место',numbers:'Номера',r:'Шкаф',cables:'Кабели',conn:'Соединения',status:'Статус',notes:'Заметки',addr:'Адрес',gps:'GPS',det:'Список работ',file:'otchet'}
};
const stripF=s=>String(s).replace(/\s*\(F\)$/,'');
const cleanN=s=>String(s||'').replace(/^(Из (бумажного )?журнала|По фото[^;.]*)[.;]?\s*/,'');
function nbRows(d,lg){const I=I18N[lg];let prev='';return d.rs.map((r,i)=>{const day=r.date!==prev;prev=r.date;const w=r.type!=='OTHER';return[i+1,day?fmtD(r.date):'',I.T[r.type]||r.type,I.PS[r.place]||'',r.nums||'',rKey(r)?'AR'+rKey(r):'',w&&+r.q?+r.q:'',w&&ag(r)?ag(r):'',+r.cables||'',r.status&&r.status!=='done'?stripF(I.S[r.status]||''):'F',[...(r.flags||[]),cleanN(r.notes)].filter(Boolean).join('; '),r.address||'',r.lat?(+r.lat).toFixed(6)+', '+(+r.lng).toFixed(6):'',day]})}
function nbHead(x){return['#',x.date,x.type,x.place,x.numbers,'R','Q','AG',x.cables,x.status,x.notes,x.addr,x.gps]}
function exportRows(d,x,lg){const I=I18N[lg];return d.rs.map(r=>[fmtD(r.date),r.city||'',I.T[r.type]||r.type,I.PS[r.place]||'',r.address||'',r.nums||'',rKey(r)?'AR'+rKey(r):'',r.q||'',ag(r)||'',r.cables||'',r.conn||'',stripF(I.S[r.status]||''),[...(r.flags||[]),r.notes].filter(Boolean).join('; '),r.lat?(+r.lat).toFixed(6)+', '+(+r.lng).toFixed(6):''])}
function exportHead(x){return[x.date,x.city,x.type,x.place,x.addr,x.numbers,x.r,'Q','AG',x.cables,x.conn,x.status,x.notes,x.gps]}
function summaryRows(d,x,lg){const I=I18N[lg];const rows=Object.keys(d.byQ).map(Number).sort((a,b)=>a-b).map(k=>[I.roeQ(k),d.byQ[k]]);return[...rows,[x.roe+' — '+x.tot,d.roe.length],[x.quart,d.qSum],[x.ag+' — ROE',d.agRoe],[x.muf,d.muf.length],[x.ag+' — '+x.muf,d.agMuf],[x.arm,d.arm.length],[x.ag+' — '+x.arm,d.agArm],[x.ag+' — '+x.tot,d.agSum],[x.nog,d.nog.length],[x.redo,d.redo.length]]}
const loaded={};
function loadLib(src){return loaded[src]||(loaded[src]=new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>{delete loaded[src];no(new Error('lib'))};document.head.appendChild(s)}))}
async function save(filename,data){
 if(!downloads){toast(t.dlNo);return}
 try{await downloads.save({filename,data});toast(t.dlOk)}catch(e){toast(e&&e.code==='declined'?t.dlDecl:e&&e.code==='host_unavailable'?t.dlHost:t.dlErr)}
}
async function doXls(){
 const lg=st.lang,x=L[lg],d=monthData(st.repMonth);
 $('#dlNote').textContent=t.mkX;
 try{await loadLib('lib/xlsx.mini.min.js')}catch(e){$('#dlNote').textContent=t.libX;return}
 const wb=XLSX.utils.book_new();
 const rows=nbRows(d,lg).map(r=>r.slice(0,13));const n=rows.length;
 const aoa=[[x.title+' — '+st.repMonth+(LS('who')?'   '+x.who+': '+LS('who'):'')],[],nbHead(x),...rows,['',x.tot,'','','','',d.qSum,d.agSum],[],[],[x.sum,'',x.cnt],...summaryRows(d,x,lg).map(r=>[r[0],'',r[1]])];
 const s1=XLSX.utils.aoa_to_sheet(aoa);
 if(n){s1['G'+(n+4)]={t:'n',f:`SUM(G4:G${n+3})`,v:d.qSum};s1['H'+(n+4)]={t:'n',f:`SUM(H4:H${n+3})`,v:d.agSum}}
 s1['!cols']=[4,9,9,9,14,5,4,5,5,5,34,24,20].map(w=>({wch:w}));
 XLSX.utils.book_append_sheet(wb,s1,x.det.slice(0,31));
 const buf=XLSX.write(wb,{bookType:'xlsx',type:'array'});
 $('#dlNote').textContent='';
 await save(`${x.file}-${st.repMonth}.xlsx`,new Uint8Array(buf));
}
async function doPdf(){
 const lg=st.lang,x=L[lg],d=monthData(st.repMonth);
 $('#dlNote').textContent=t.mkP;
 try{await loadLib('lib/pdfmake.min.js');await loadLib('lib/vfs_fonts.js')}catch(e){$('#dlNote').textContent=t.libP;return}
 const head=nbHead(x).slice(0,11).map((h,i)=>({text:h,bold:true,alignment:[0,6,7,8].includes(i)?'right':'left'}));
 const body=nbRows(d,lg).map(r=>{const day=r[13];return r.slice(0,11).map((c,i)=>({text:String(c),alignment:[0,6,7,8].includes(i)?'right':'left',bold:i===1}))});
 const dayIdx=nbRows(d,lg).map((r,i)=>r[13]&&i?i+1:-1).filter(i=>i>0);
 const foot=[{text:''},{text:x.tot,bold:true,colSpan:5},{},{},{},{},{text:String(d.qSum),bold:true,alignment:'right'},{text:String(d.agSum),bold:true,alignment:'right'},{text:''},{text:''},{text:''}];
 const def={pageOrientation:'landscape',pageSize:'A4',pageMargins:[28,32,28,32],defaultStyle:{font:'Roboto',fontSize:9},
  content:[{text:x.title,fontSize:16,bold:true},{text:`${x.month}: ${st.repMonth}    ${x.who}: ${LS('who')||''}`,margin:[0,2,0,10]},
   body.length?{table:{headerRows:1,widths:[16,52,50,52,80,30,22,26,28,50,'*'],body:[head,...body,foot]},
    layout:{hLineWidth:(i,n)=>i===0||i===1||i===n.table.body.length||i===n.table.body.length-1?1:dayIdx.includes(i)?0.8:0.2,vLineWidth:()=>0.2,hLineColor:(i)=>dayIdx.includes(i)?'#444':'#999',vLineColor:()=>'#bbb',paddingTop:()=>3,paddingBottom:()=>3}}:{text:'—'},
   {text:x.sum,fontSize:12,bold:true,margin:[0,16,0,4]},
   {table:{widths:[200,60],body:[[{text:'',bold:true},{text:x.cnt,bold:true}],...summaryRows(d,x,lg).map(r=>[String(r[0]),{text:String(r[1]),alignment:'right'}])]},layout:'lightHorizontalLines'}]};
 pdfMake.createPdf(def).getBlob(async b=>{$('#dlNote').textContent='';await save(`${x.file}-${st.repMonth}.pdf`,b)});
}
/* ---------- map (Leaflet + OpenStreetMap) ---------- */
function mapView(){
 const pts=recs.filter(r=>r.lat&&r.lng&&(!st.mapR||rKey(r)===st.mapR));
 return `<div class="row" style="margin-bottom:10px"><select id="mapR" aria-label="${esc(t.allR)}">${opt(Object.fromEntries(allR().map(k=>[k,'AR'+k])),st.mapR,t.allR)}</select><button class="btn" id="mapMe">${esc(t.x.mapMe)}</button><span class="note">${esc(t.mapPts(pts.length))}</span></div>
 ${mapPlansUI()}
 <div id="lmap" style="height:calc(100vh - 250px);min-height:320px;border-radius:14px;overflow:hidden"></div>
 <p class="note">${esc(t.x.mapNote2)}</p>`;
}
let LM=null,meMk=null;const mapPos=JSON.parse(LS('mapPos')||'null');
function drawMap(){
 const el=$('#lmap');if(!el||!window.L)return;
 if(LM){LM.remove();LM=null}
 LM=window.L.map(el,{zoomControl:true});
 window.L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; OpenStreetMap'}).addTo(LM);
 const col={ROE:'#1c64d8',MUFOLA:'#d9480f',ARMADIO:'#2b8a3e',OTHER:'#777'};
 const pts=recs.filter(r=>r.lat&&r.lng&&(!st.mapR||rKey(r)===st.mapR));
 const ll=[];
 pts.forEach(p=>{const m=window.L.circleMarker([+p.lat,+p.lng],{radius:p.type==='ARMADIO'?11:8,color:'#fff',weight:2,fillColor:col[p.type]||'#777',fillOpacity:1}).addTo(LM);
  m.bindTooltip(esc((t.T[p.type]||p.type)+' '+(p.type==='ARMADIO'?'AR'+rKey(p):(p.nums||''))+(rKey(p)&&p.type!=='ARMADIO'?' · R'+rKey(p):'')));
  m.on('click',()=>detail(p.id));ll.push([+p.lat,+p.lng])});
 geoPlans().forEach(p=>{ll.push(p.g.A,p.g.B)});
 if(ll.length)LM.fitBounds(ll,{padding:[30,30],maxZoom:17});else LM.setView(mapPos||[45.63,11.30],mapPos?15:12);
 LM.on('moveend',()=>{const c=LM.getCenter();LS('mapPos',JSON.stringify([c.lat,c.lng]))});
 drawPlans();
}
function locate(){return new Promise((ok,no)=>{if(!navigator.geolocation)return no(new Error('nogeo'));navigator.geolocation.getCurrentPosition(p=>ok(p.coords),no,{enableHighAccuracy:true,timeout:20000,maximumAge:30000})})}
async function mapMe(){toast(t.x.gpsWait);try{const c=await locate();if(!LM)return;if(meMk)meMk.remove();meMk=window.L.circleMarker([c.latitude,c.longitude],{radius:9,color:'#fff',weight:3,fillColor:'#f5c400',fillOpacity:1}).addTo(LM);LM.setView([c.latitude,c.longitude],17)}catch(e){toast(t.x.gpsErr)}}
async function gpsHere(){toast(t.x.gpsWait);try{const c=await locate();const i=$('#frm')&&$('#frm').elements.coords;if(i)i.value=c.latitude.toFixed(6)+', '+c.longitude.toFixed(6);if(F){F.lat=+c.latitude.toFixed(6);F.lng=+c.longitude.toFixed(6)}toast(t.x.gpsOk(Math.round(c.accuracy)))}catch(e){toast(t.x.gpsErr)}}

/* ---------- cabinet documents: sinottico / planimetria, plan check, plan overlay ---------- */
const DX={
ru:{docs:'Документы шкафа',sin:'Синоттико',plan:'Планиметрия',other:'Другое',add:'+ Добавить PDF',none:'нет файла',ver:'версия',hist:'Старые версии',open:'Открыть',onMap:'Привязать к карте',mapped:'✓ на карте',up:'Загружаю документ…',ok:'Документ сохранён',askRm:'Убрать этот документ?',load:'Открываю документ…',loadErr:'Документ не открылся. Первый раз нужен интернет.',page:'Лист',back:'← Назад',
 chk:'Сверка со схемой',chkBtn:(a,b)=>`Сверка со схемой: ${a} из ${b} ROE`,chkH:v=>`Схема от ${v}`,direct:'Прямо от шкафа',muf:'Муфта',
 st:{done:'сделано',nog:'не сварено',wip:'в работе',redo:'переделать',no:'нет в журнале',ko:'KO diniego'},extra:'В журнале, но нет на схеме',
 sum:(a,b,c,d,e)=>`ROE на схеме: ${a}. Сделано: ${b}. Не сварено или в работе: ${c}. Нет в журнале: ${d}. KO: ${e}.`,mufSum:(a,b)=>`Муфт на схеме: ${a}, в журнале: ${b}.`,
 cal:['1. Нажмите на плане (сверху) узнаваемое место: шкаф, люк, угол дома.','2. Нажмите то же место на карте (снизу) или «Я стою здесь».','3. Вторая точка, подальше от первой: нажмите её на плане.','4. И то же место на карте.','Готово: план лёг на карту. Проверьте и сохраните.'],
 here:'📍 Я стою здесь',reset:'Сначала',saveGeo:'Сохранить',saved:'Привязка сохранена. План виден во вкладке «Карта».',opacity:'Прозрачность',plans:'Планы на карте',noPlans:'Привяжите планиметрию шкафа к карте: Шкафы → R… → Планиметрия → «Привязать к карте».'},
it:{docs:'Documenti armadio',sin:'Sinottico',plan:'Planimetria',other:'Altro',add:'+ Aggiungi PDF',none:'nessun file',ver:'versione',hist:'Versioni precedenti',open:'Apri',onMap:'Posiziona sulla mappa',mapped:'✓ sulla mappa',up:'Carico documento…',ok:'Documento salvato',askRm:'Rimuovere questo documento?',load:'Apro documento…',loadErr:'Documento non aperto. La prima volta serve internet.',page:'Foglio',back:'← Indietro',
 chk:'Verifica con lo schema',chkBtn:(a,b)=>`Verifica schema: ${a} di ${b} ROE`,chkH:v=>`Schema del ${v}`,direct:'Direttamente dall\'armadio',muf:'Muffola',
 st:{done:'fatto',nog:'non giuntato',wip:'in corso',redo:'da rifare',no:'non nel registro',ko:'KO diniego'},extra:'Nel registro ma non nello schema',
 sum:(a,b,c,d,e)=>`ROE nello schema: ${a}. Fatti: ${b}. Non giuntati o in corso: ${c}. Non nel registro: ${d}. KO: ${e}.`,mufSum:(a,b)=>`Muffole nello schema: ${a}, nel registro: ${b}.`,
 cal:['1. Tocca sulla planimetria (sopra) un punto riconoscibile: armadio, pozzetto, angolo di casa.','2. Tocca lo stesso punto sulla mappa (sotto) o «Sono qui».','3. Secondo punto, lontano dal primo: toccalo sulla planimetria.','4. E lo stesso punto sulla mappa.','Fatto: la planimetria è sulla mappa. Controlla e salva.'],
 here:'📍 Sono qui',reset:'Ricomincia',saveGeo:'Salva',saved:'Posizione salvata. La planimetria è nella scheda «Mappa».',opacity:'Trasparenza',plans:'Planimetrie sulla mappa',noPlans:'Posiziona una planimetria: Armadi → R… → Planimetria → «Posiziona sulla mappa».'},
en:{docs:'Cabinet documents',sin:'Sinottico',plan:'Planimetria',other:'Other',add:'+ Add PDF',none:'no file',ver:'version',hist:'Older versions',open:'Open',onMap:'Place on map',mapped:'✓ on map',up:'Uploading document…',ok:'Document saved',askRm:'Remove this document?',load:'Opening document…',loadErr:'Could not open the document. The first time needs internet.',page:'Sheet',back:'← Back',
 chk:'Check against diagram',chkBtn:(a,b)=>`Diagram check: ${a} of ${b} ROE`,chkH:v=>`Diagram of ${v}`,direct:'Straight from the cabinet',muf:'Closure',
 st:{done:'done',nog:'not spliced',wip:'in progress',redo:'redo',no:'not in journal',ko:'KO diniego'},extra:'In the journal but not on the diagram',
 sum:(a,b,c,d,e)=>`ROE on the diagram: ${a}. Done: ${b}. Not spliced or in progress: ${c}. Not in journal: ${d}. KO: ${e}.`,mufSum:(a,b)=>`Closures on the diagram: ${a}, in journal: ${b}.`,
 cal:['1. Tap a recognisable spot on the plan (top): cabinet, manhole, house corner.','2. Tap the same spot on the map (bottom) or «I am here».','3. A second point, far from the first: tap it on the plan.','4. And the same spot on the map.','Done: the plan sits on the map. Check it and save.'],
 here:'📍 I am here',reset:'Start over',saveGeo:'Save',saved:'Placement saved. The plan shows in the Map tab.',opacity:'Opacity',plans:'Plans on the map',noPlans:'Place a cabinet plan: Cabinets → R… → Planimetria → «Place on map».'}};
const dx=()=>DX[UI]||DX.ru;
function parseDocName(name){
 const n=String(name||'');const kind=/SINOT/i.test(n)?'sin':/PLANIM/i.test(n)?'plan':'other';
 const m=n.match(/(\d{1,2})[-_.](\d{1,2})[-_.](\d{2,4})(?!\d)/);let ver='';
 if(m){const y=m[3].length===2?'20'+m[3]:m[3];ver=y+'-'+pad(+m[2])+'-'+pad(+m[1])}
 const r=(n.match(/_(\d{1,3})[_ ]/)||[])[1]||'';
 return {kind,ver,r};
}
const docFiles=(k,kind)=>((cabDocs[k]||{}).files||[]).filter(f=>!kind||f.kind===kind).sort((a,b)=>(b.ver||'').localeCompare(a.ver||'')||(b.ts||0)-(a.ts||0));
function docLine(k,f,main){
 const D=dx();const geo=f.kind==='plan'&&f.geo&&Object.keys(f.geo).length;
 return `<div class="dl${main?'':' old'}"><span>${f.type==='application/pdf'?'📄':'🖼'} ${f.ver?esc(D.ver+' '+fmtD(f.ver)):esc(f.name)}</span>
  <button class="btn sm" data-vdoc="${esc(f.id)}" data-r="${esc(k)}">${esc(D.open)}</button>
  ${f.kind==='plan'&&main?`<button class="btn sm" data-cal="${esc(f.id)}" data-r="${esc(k)}">${esc(geo?D.mapped:D.onMap)}</button>`:''}
  <button class="btn sm" data-rmdoc="${esc(f.id)}" data-r="${esc(k)}" aria-label="${esc(t.rm)}">✕</button></div>`;
}
function docsBlock(k){
 const D=dx();const d=cabDocs[k]||{};
 const row=kind=>{const fs=docFiles(k,kind);if(kind==='other'&&!fs.length)return '';
  return `<div class="cabdoc"><b>${esc(D[kind])}</b>${fs.length?docLine(k,fs[0],true):`<span class="note">${esc(D.none)}</span>`}
   ${fs.length>1?`<details><summary class="note">${esc(D.hist)} (${fs.length-1})</summary>${fs.slice(1).map(f=>docLine(k,f,false)).join('')}</details>`:''}
   ${kind!=='other'?`<button class="btn sm" style="justify-self:start" data-cabadd="${kind}" data-r="${esc(k)}">${esc(D.add)}</button>`:''}</div>`};
 const pc=d.plan?planCheck(k):null;const de=docMsg[k];
 return `<div class="cabdocs"><div class="note" style="font-weight:600">${esc(D.docs)}</div>${de?`<div class="note" style="color:${de.err?'#c0392b':'#1e7e34'};font-weight:600">${esc(de.t)}</div>`:''}${row('sin')}${row('plan')}${row('other')}
  ${pc?`<button class="btn" data-chk="${esc(k)}">${esc(D.chkBtn(pc.cnt.done,pc.cnt.roe))}</button>`:''}
</div>`;
}
async function saveCab(k,d){d.type='CABDOCS';d.r=k;d.updated=Date.now();cabDocs[k]=d;await db.collection('jobs').doc('cab-'+k).set(d)}
const docMsg={};
async function addCabDocs(input){
 const files=[...input.files];const k=input.dataset.r;const D=dx();
 if(!files.length){docMsg[k]={err:1,t:'Файл не выбран (телефон не передал файл приложению).'};render();return}
 const bad=files.filter(f=>!/\.pdf$/i.test(f.name)&&f.type!=='application/pdf');
 if(bad.length){docMsg[k]={err:1,t:'Это не PDF: '+bad.map(f=>f.name).join(', ')};render();return}
 docMsg[k]={t:D.up+' '+files.map(f=>f.name+' ('+Math.round(f.size/1024)+' KB)').join(', ')};render();
 const errs=[];
 const d=JSON.parse(JSON.stringify(cabDocs[k]||{files:[]}));d.files=d.files||[];
 for(const f of files){toast(D.up);try{const m=parseDocName(f.name);if(input.dataset.kind)m.kind=input.dataset.kind;const a=await assets.upload(f,{bucket:'docs'});
  const nf={id:a.id,kind:m.kind,ver:m.ver,name:f.name,url:a.url,type:f.type||'application/pdf',size:f.size,ts:Date.now()};if(m.kind==='plan'&&d.geoPreset&&!docFiles(k,'plan').some(x=>x.geo))nf.geo=JSON.parse(JSON.stringify(d.geoPreset));d.files.push(nf);if(String(a.url).startsWith('pending:'))toast(D.up+' (офлайн, отправлю позже)')}catch(e){console.warn('doc',e);errs.push(f.name+': '+(e&&e.message||e))}}
 if(errs.length){docMsg[k]={err:1,t:'Не загрузилось. '+errs.join('; ')};render();if(errs.length===files.length)return}
 try{await saveCab(k,d)}catch(e){docMsg[k]={err:1,t:'Файл загружен, но запись шкафа не сохранилась: '+(e&&e.message||e)};render();return}
 if(!errs.length)docMsg[k]={t:'✓ '+D.ok+': '+files.map(f=>f.name).join(', ')};toast(D.ok);render();
}
const findDoc=(k,id)=>((cabDocs[k]||{}).files||[]).find(f=>f.id===id);
/* --- render a PDF page / image to a picture (cached on the phone) --- */
let pdfjsP=null;const pdfDocs={};
function pdfjs(){return pdfjsP||(pdfjsP=import(new URL('lib/pdfjs/pdf.min.mjs',location.href).href).then(m=>{m.GlobalWorkerOptions.workerSrc=new URL('lib/pdfjs/pdf.worker.min.mjs',location.href).href;return m}))}
async function getPdf(f){
 if(pdfDocs[f.id])return pdfDocs[f.id];
 const blob=await SBX.docBlob(f.id,f.url);const lib=await pdfjs();
 const doc=await lib.getDocument({data:new Uint8Array(await blob.arrayBuffer()),standardFontDataUrl:new URL('lib/pdfjs/standard_fonts/',location.href).href}).promise;
 return pdfDocs[f.id]=doc;
}
async function pageImage(f,page){
 const key=`img:${f.id}:${page}`;const hit=await SBX.cacheGet(key);if(hit&&hit.blob)return hit;
 let out;
 if(f.type!=='application/pdf'){const blob=await SBX.docBlob(f.id,f.url);const bmp=await createImageBitmap(blob);out={blob,w:bmp.width,h:bmp.height,pages:1}}
 else{const doc=await getPdf(f);const pg=await doc.getPage(page);const v1=pg.getViewport({scale:1});const sc=Math.min(3000/Math.max(v1.width,v1.height),4);
  const vp=pg.getViewport({scale:sc});const c=document.createElement('canvas');c.width=Math.floor(vp.width);c.height=Math.floor(vp.height);
  const ctx=c.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height);
  await pg.render({canvasContext:ctx,viewport:vp}).promise;
  const blob=await new Promise(ok=>c.toBlob(ok,'image/jpeg',.86));out={blob,w:c.width,h:c.height,pages:doc.numPages};c.width=c.height=0}
 await SBX.cachePut(key,out);return out;
}
const imgURLs={};const imgURL=(key,blob)=>imgURLs[key]||(imgURLs[key]=URL.createObjectURL(blob));
/* --- document viewer (pinch to zoom) --- */
let VM=null,CM=null;
function planMap(el,img){
 const m=window.L.map(el,{crs:window.L.CRS.Simple,minZoom:-5,maxZoom:3,zoomSnap:.25,attributionControl:false});
 const b=[[-img.h,0],[0,img.w]];window.L.imageOverlay(imgURL(img.key,img.blob),b).addTo(m);m.fitBounds(b);return m;
}
async function openDoc(k,id,page=1){
 const f=findDoc(k,id);if(!f)return;const D=dx();sheetMode={doc:1};
 openSheet(`<header class="top"><button class="btn" data-close>${esc(D.back)}</button><h2 style="flex:1;font-size:18px">AR${esc(k)} · ${esc(D[f.kind]||'')} ${f.ver?esc(fmtD(f.ver)):''}</h2><span id="pgSel"></span></header>
  <div id="pv" style="height:calc(100vh - 90px);background:#eee"><p class="empty">${esc(D.load)}</p></div>`);
 try{const img=await pageImage(f,page);img.key=`${f.id}:${page}`;if(!$('#pv'))return;$('#pv').innerHTML='';if(VM){VM.remove();VM=null}VM=planMap($('#pv'),img);
  if(img.pages>1)$('#pgSel').innerHTML=`<select id="pgS" data-r="${esc(k)}" data-id="${esc(id)}" aria-label="${esc(D.page)}">${Array.from({length:img.pages},(_,i)=>`<option value="${i+1}"${i+1===page?' selected':''}>${esc(D.page)} ${i+1}</option>`).join('')}</select>`;
 }catch(e){console.warn(e);if($('#pv'))$('#pv').innerHTML=`<p class="empty">${esc(D.loadErr)}</p>`}
}
/* --- placing a plan on the real map: two points --- */
let CAL=null;
const PlanLayer=window.L?window.L.Layer.extend({
 initialize(url,w,h,g,op){this.u=url;this.w=w;this.h=h;this.g=g;this.op=op??.6},
 onAdd(m){if(!m.getPane('plans')){m.createPane('plans');m.getPane('plans').style.zIndex=350;m.getPane('plans').style.pointerEvents='none'}
  const i=this.img=document.createElement('img');i.src=this.u;Object.assign(i.style,{position:'absolute',left:0,top:0,width:this.w+'px',height:this.h+'px',maxWidth:'none',transformOrigin:'0 0',opacity:this.op,pointerEvents:'none'});
  m.getPane('plans').appendChild(i);m.on('zoomend viewreset moveend resize',this.upd,this);m.on('zoomstart',this.hide,this);this.upd()},
 onRemove(m){this.img.remove();m.off('zoomend viewreset moveend resize',this.upd,this);m.off('zoomstart',this.hide,this)},
 hide(){this.img.style.display='none'},
 setOpacity(o){this.op=o;if(this.img)this.img.style.opacity=o},
 upd(){const m=this._map,g=this.g;if(!m)return;const A=m.latLngToLayerPoint(g.A),B=m.latLngToLayerPoint(g.B);
  const a={x:g.a[0]*this.w,y:g.a[1]*this.h},b={x:g.b[0]*this.w,y:g.b[1]*this.h};
  const dx_=b.x-a.x,dy_=b.y-a.y,DXx=B.x-A.x,DYy=B.y-A.y,den=dx_*dx_+dy_*dy_||1;
  const sr=(DXx*dx_+DYy*dy_)/den,si=(DYy*dx_-DXx*dy_)/den;const cx=A.x-(sr*a.x-si*a.y),cy=A.y-(si*a.x+sr*a.y);
  this.img.style.transform=`matrix(${sr},${si},${-si},${sr},${cx},${cy})`;this.img.style.display=''}
}):null;
function osm(m){window.L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:20,maxNativeZoom:19,attribution:'&copy; OpenStreetMap'}).addTo(m)}
async function openCal(k,id,page=1){
 const f=findDoc(k,id);if(!f)return;const D=dx();sheetMode={cal:1};
 const old=f.geo&&f.geo[page];CAL={k,id,page,step:old?4:0,a:old?old.a:null,A:old?old.A:null,b:old?old.b:null,B:old?old.B:null,mk:[],ov:null,img:null};
 openSheet(`<header class="top"><button class="btn" data-close>${esc(D.back)}</button><h2 style="flex:1;font-size:18px">AR${esc(k)} · ${esc(D.plan)}</h2><span id="pgSel"></span></header>
  <div id="calMsg" class="banner" style="margin:6px 10px"></div>
  <div id="pv" style="height:calc(50vh - 105px);background:#eee"><p class="empty">${esc(D.load)}</p></div>
  <div id="cm" style="height:calc(50vh - 105px);border-top:3px solid var(--acc)"></div>
  <div class="bar"><button class="btn" id="calHere">${esc(D.here)}</button><button class="btn" id="calReset">${esc(D.reset)}</button><button class="btn pri" id="calSave" disabled>${esc(D.saveGeo)}</button></div>`);
 if(CM){CM.remove();CM=null}CM=window.L.map($('#cm'),{zoomControl:true});osm(CM);
 const pts=recs.filter(r=>rKey(r)===k&&r.lat&&r.lng);
 if(old)CM.fitBounds([old.A,old.B],{padding:[40,40]});else if(pts.length)CM.fitBounds(pts.map(p=>[+p.lat,+p.lng]),{padding:[30,30],maxZoom:17});else CM.setView(mapPos||[45.63,11.30],mapPos?16:13);
 CM.on('click',e=>calMap([e.latlng.lat,e.latlng.lng]));
 try{const img=await pageImage(f,page);img.key=`${f.id}:${page}`;CAL.img=img;if(!$('#pv'))return;$('#pv').innerHTML='';if(VM){VM.remove();VM=null}VM=planMap($('#pv'),img);
  if(img.pages>1)$('#pgSel').innerHTML=`<select id="pgC" data-r="${esc(k)}" data-id="${esc(id)}" aria-label="${esc(D.page)}">${Array.from({length:img.pages},(_,i)=>`<option value="${i+1}"${i+1===page?' selected':''}>${esc(D.page)} ${i+1}${f.geo&&f.geo[i+1]?' ✓':''}</option>`).join('')}</select>`;
  VM.on('click',e=>calPlan([Math.min(1,Math.max(0,e.latlng.lng/img.w)),Math.min(1,Math.max(0,-e.latlng.lat/img.h))]));
 }catch(e){console.warn(e);if($('#pv'))$('#pv').innerHTML=`<p class="empty">${esc(D.loadErr)}</p>`}
 calDraw();
}
function calPlan(p){if(!CAL||!(CAL.step===0||CAL.step===2))return;if(CAL.step===0)CAL.a=p;else CAL.b=p;CAL.step++;calDraw()}
function calMap(ll){if(!CAL||!(CAL.step===1||CAL.step===3))return;if(CAL.step===1)CAL.A=ll;else CAL.B=ll;CAL.step++;calDraw()}
function calDraw(){
 if(!CAL)return;const D=dx();const m=$('#calMsg');if(m)m.textContent=D.cal[CAL.step];
 CAL.mk.forEach(x=>x.remove());CAL.mk=[];const L_=window.L;const pin=(c,txt)=>L_.marker(c,{icon:L_.divIcon({className:'calpin',html:txt,iconSize:[26,26],iconAnchor:[13,13]})});
 if(VM&&CAL.img){const I=CAL.img;if(CAL.a)CAL.mk.push(pin([-CAL.a[1]*I.h,CAL.a[0]*I.w],'1').addTo(VM));if(CAL.b)CAL.mk.push(pin([-CAL.b[1]*I.h,CAL.b[0]*I.w],'2').addTo(VM))}
 if(CM){if(CAL.A)CAL.mk.push(pin(CAL.A,'1').addTo(CM));if(CAL.B)CAL.mk.push(pin(CAL.B,'2').addTo(CM))}
 if(CAL.ov){CAL.ov.remove();CAL.ov=null}
 if(CAL.step===4&&CAL.img&&CM){CAL.ov=new PlanLayer(imgURL(CAL.img.key,CAL.img.blob),CAL.img.w,CAL.img.h,{a:CAL.a,b:CAL.b,A:CAL.A,B:CAL.B},.6).addTo(CM)}
 const s=$('#calSave');if(s)s.disabled=CAL.step!==4;
}
async function calSave(){
 if(!CAL||CAL.step!==4)return;const {k,id,page}=CAL;const d=JSON.parse(JSON.stringify(cabDocs[k]));const f=d.files.find(x=>x.id===id);
 f.geo=f.geo||{};f.geo[page]={a:CAL.a,b:CAL.b,A:CAL.A,B:CAL.B};await saveCab(k,d);toast(dx().saved);closeSheet();
}
/* --- plans on the Map tab --- */
let planLayers=[];
function mapPlansUI(){
 const D=dx();const list=geoPlans();if(!list.length)return `<p class="note">${esc(D.noPlans)}</p>`;
 const off=new Set(JSON.parse(LS('plansOff')||'[]'));
 return `<details class="exp" style="padding:8px 12px"><summary><b>${esc(D.plans)}</b></summary><div class="row" style="flex-wrap:wrap;gap:6px;margin-top:6px">${list.map(p=>`<label class="btn sm"><input type="checkbox" data-plan="${esc(p.key)}"${off.has(p.key)?'':' checked'}> AR${esc(p.k)}${p.pages>1?' · '+esc(D.page)+' '+p.page:''}</label>`).join('')}</div>
  <label class="note">${esc(D.opacity)} <input type="range" id="planOp" min="0.2" max="1" step="0.05" value="${esc(LS('planOp')||'0.6')}"></label></details>`;
}
function geoPlans(){const out=[];for(const k of Object.keys(cabDocs)){const f=docFiles(k,'plan')[0];if(!f||!f.geo)continue;const n=Object.keys(f.geo).length;
 for(const pg of Object.keys(f.geo))if(!st.mapR||st.mapR===k)out.push({k,f,page:+pg,pages:n,g:f.geo[pg],key:f.id+':'+pg})}return out}
async function drawPlans(){
 if(!LM||!PlanLayer)return;planLayers.forEach(l=>l.remove());planLayers=[];const map=LM;
 const off=new Set(JSON.parse(LS('plansOff')||'[]'));const op=+(LS('planOp')||.6);
 for(const p of geoPlans()){if(off.has(p.key))continue;try{const img=await pageImage(p.f,p.page);if(LM!==map)return;
  planLayers.push(new PlanLayer(imgURL(p.key,img.blob),img.w,img.h,p.g,op).addTo(map))}catch(e){console.warn('plan',e)}}
}
/* --- plan check: journal vs diagram --- */
function planCheck(k){
 const P=(cabDocs[k]||{}).plan;if(!P)return null;
 const rs=recs.filter(r=>rKey(r)===k);const roeR=rs.filter(r=>r.type==='ROE'),mufR=rs.filter(r=>r.type==='MUFOLA');
 const used=new Set();
 const match=(n,list)=>{const A=nums(n);let best=null,bs=0;for(const r of list){const B=nums(r.nums);let i=0;for(const x of A)if(B.has(x))i++;if(!i)continue;const sc=i/(A.size+B.size-i);if(sc>bs){bs=sc;best=r}}return best};
 const rank={done:4,nog:2,wip:1,redo:3};
 const item=(raw,list)=>{const ko=/!$/.test(raw);const n=raw.replace(/!$/,'');if(ko)return {n,s:'ko'};
  const A=nums(n);const hits=list.filter(r=>{for(const x of nums(r.nums))if(A.has(x))return true;return false});hits.forEach(r=>used.add(r.id));
  const best=match(n,list);const s=hits.length?hits.map(r=>r.status||'done').sort((a,b)=>(rank[b]||0)-(rank[a]||0))[0]:'no';return {n,s,id:best&&best.id,note:(P.notes||{})[n]}};
 const groups=P.groups.map(g=>({muf:g.muf?item(g.muf,mufR):null,roe:g.roe.map(x=>item(x,roeR))}));
 const all=groups.flatMap(g=>g.roe);const c=s=>all.filter(x=>x.s===s).length;
 const extra=[...roeR,...mufR].filter(r=>!used.has(r.id));
 return {P,groups,extra,cnt:{roe:all.length,done:c('done'),half:c('nog')+c('wip')+c('redo'),no:c('no'),ko:c('ko'),muf:groups.filter(g=>g.muf).length,mufIn:groups.filter(g=>g.muf&&g.muf.s!=='no').length}};
}
function openCheck(k){
 const D=dx();const pc=planCheck(k);if(!pc)return;sheetMode={chk:k};
 const chip=x=>`<span class="chip c-${x.s}">${esc(D.st[x.s])}</span>`;
 const row=(x,lv,type)=>`<div class="node t-${type===D.muf?'MUFOLA':'ROE'}${x.id?'':' noj'}" style="--lv:${lv}"${x.id?` data-open="${esc(x.id)}" role="button" tabindex="0"`:''}><span class="tag">${esc(type)}</span><span>№ ${esc(x.n)}${x.note?' · <i>'+esc(x.note)+'</i>':''}</span><span class="x">${chip(x)}</span></div>`;
 openSheet(`<header class="top"><button class="btn" data-close>${esc(D.back)}</button><h2 style="flex:1;font-size:18px">AR${esc(k)} · ${esc(D.chk)}</h2></header>
 <div class="wrap" style="display:grid;gap:10px">
  <p class="note">${esc(D.chkH(fmtD(pc.P.ver)))}. ${esc(D.sum(pc.cnt.roe,pc.cnt.done,pc.cnt.half,pc.cnt.no,pc.cnt.ko))} ${esc(D.mufSum(pc.cnt.muf,pc.cnt.mufIn))}</p>
  ${pc.groups.map(g=>`<div class="cab" style="padding:6px 0">${g.muf?row(g.muf,0,D.muf):`<div class="note" style="font-weight:600">${esc(D.direct)}</div>`}${g.roe.map(x=>row(x,1,'ROE')).join('')}</div>`).join('')}
  ${pc.extra.length?`<h3>${esc(D.extra)}</h3>${pc.extra.map(r=>`<div class="node t-${esc(r.type)}" data-open="${esc(r.id)}" role="button" tabindex="0"><span class="tag">${esc(t.T[r.type])}</span><span>№ ${esc(r.nums||'—')}</span><span class="x">${esc(fmtD(r.date))}</span></div>`).join('')}`:''}
 </div>`);
}
/* --- events --- */
document.addEventListener('toggle',e=>{const d=e.target;if(!d.matches||!d.matches('details[data-cabk]'))return;d.open?cabOpen.add(d.dataset.cabk):cabOpen.delete(d.dataset.cabk)},true);
/* one input outside the re-rendered page: Android returns from the picker, the page refreshes and re-renders; an input inside it would be gone before «change» */
const cabIn=document.createElement('input');cabIn.type='file';cabIn.hidden=true;document.body.appendChild(cabIn);
cabIn.addEventListener('change',()=>{const fs=[...cabIn.files];const fake={files:fs,dataset:{...cabIn.dataset}};cabIn.value='';addCabDocs(fake)});
document.addEventListener('click',e=>{const b=e.target.closest('[data-cabadd]');if(!b)return;e.preventDefault();e.stopPropagation();cabIn.dataset.r=b.dataset.r;cabIn.dataset.kind=b.dataset.cabadd;cabIn.click()},true);
document.addEventListener('change',e=>{const el=e.target;
 if(el.matches('input[type=file][data-cabdoc]'))return addCabDocs(el);
 if(el.id==='pgS')return openDoc(el.dataset.r,el.dataset.id,+el.value);
 if(el.id==='pgC')return openCal(el.dataset.r,el.dataset.id,+el.value);
 if(el.dataset.plan!==undefined){const off=new Set(JSON.parse(LS('plansOff')||'[]'));el.checked?off.delete(el.dataset.plan):off.add(el.dataset.plan);LS('plansOff',JSON.stringify([...off]));drawPlans()}
});
document.addEventListener('input',e=>{if(e.target.id==='planOp'){LS('planOp',e.target.value);planLayers.forEach(l=>l.setOpacity(+e.target.value))}});
document.addEventListener('click',async e=>{const el=e.target.closest('[data-rmdoc],[data-vdoc],[data-cal],[data-chk],#calHere,#calReset,#calSave');if(!el)return;e.preventDefault();
 if(el.dataset.vdoc)return openDoc(el.dataset.r,el.dataset.vdoc);
 if(el.dataset.cal)return openCal(el.dataset.r,el.dataset.cal);
 if(el.dataset.chk)return openCheck(el.dataset.chk);
 if(el.id==='calSave')return calSave();
 if(el.id==='calReset'){if(CAL){CAL.step=0;CAL.a=CAL.A=CAL.b=CAL.B=null;calDraw()}return}
 if(el.id==='calHere'){if(!CAL||!(CAL.step===1||CAL.step===3))return;toast(t.x.gpsWait);try{const c=await locate();CM.setView([c.latitude,c.longitude],18);calMap([+c.latitude.toFixed(7),+c.longitude.toFixed(7)]);toast(t.x.gpsOk(Math.round(c.accuracy)))}catch(err){toast(t.x.gpsErr)}return}
 if(el.dataset.rmdoc){if(!await ask(dx().askRm))return;const k=el.dataset.r;const d=JSON.parse(JSON.stringify(cabDocs[k]));d.files=d.files.filter(f=>f.id!==el.dataset.rmdoc);await saveCab(k,d);render()}
});

/* ---------- bulk photo sorting: many photos → journal records by date, time and GPS ---------- */
const BX={
ru:{btn:'📷 Разобрать фото из галереи',ttl:'Разбор фото',pick:'Выбрать фото',note:'Выберите сразу много фото: приложение разложит их по объектам по времени съёмки и GPS, а вы подтвердите, к какой записи журнала относится каждая группа.',
 tip:'iPhone: Safari убирает GPS у фото, выбранных из «Фото». Чтобы координаты сохранились: в «Фото» выделите снимки → Поделиться → «Параметры» → включите «Геопозиция» → «Сохранить в Файлы». Потом здесь нажмите «Выбрать фото» → «Обзор» и выберите файлы.',
 read:(i,n)=>`Читаю фото ${i} из ${n}…`,groups:n=>`Найдено групп (объектов): ${n}. Проверьте, к какой записи относится каждая.`,photos:n=>`${n} фото`,noGps:'без GPS',noDate:'без даты',
 skip:'— не привязывать —',none:'Нет записей за этот день',go:'Привязать выбранное',up:(i,n)=>`Загружаю ${i} из ${n}…`,done:(a,b)=>`Готово: привязано фото ${a}, к записям: ${b}.`,dup:'уже привязано',date:'Дата',nw:'новая запись:',fromPh:'Создано из фото: допишите номера и шкаф',split:'Отделить это и следующие фото в новую группу',splitNote:'✂ отделяет фото, если в одну группу попали два объекта рядом.'},
it:{btn:'📷 Smista foto dalla galleria',ttl:'Smistamento foto',pick:'Scegli foto',note:'Scegli molte foto insieme: l\'app le raggruppa per oggetto in base a ora e GPS, tu confermi a quale lavoro appartiene ogni gruppo.',
 tip:'iPhone: Safari toglie il GPS alle foto scelte da «Foto». Per tenerlo: in Foto seleziona → Condividi → «Opzioni» → attiva «Posizione» → «Salva su File». Poi qui «Scegli foto» → «Sfoglia» e scegli i file.',
 read:(i,n)=>`Leggo foto ${i} di ${n}…`,groups:n=>`Gruppi trovati: ${n}. Controlla a quale lavoro appartiene ognuno.`,photos:n=>`${n} foto`,noGps:'senza GPS',noDate:'senza data',
 skip:'— non collegare —',none:'Nessun lavoro in questo giorno',go:'Collega selezionati',up:(i,n)=>`Carico ${i} di ${n}…`,done:(a,b)=>`Fatto: foto collegate ${a}, lavori: ${b}.`,dup:'già collegata',date:'Data',nw:'nuovo lavoro:',fromPh:'Creato dalle foto: aggiungi numeri e armadio',split:'Separa questa e le foto successive in un nuovo gruppo',splitNote:'✂ separa le foto se in un gruppo sono finiti due oggetti vicini.'},
en:{btn:'📷 Sort photos from the gallery',ttl:'Photo sorting',pick:'Choose photos',note:'Pick many photos at once: the app groups them by object using time and GPS, and you confirm which journal job each group belongs to.',
 tip:'iPhone: Safari removes GPS from photos picked in Photos. To keep it: in Photos select → Share → «Options» → turn on «Location» → «Save to Files». Then here tap «Choose photos» → «Browse» and pick the files.',
 read:(i,n)=>`Reading photo ${i} of ${n}…`,groups:n=>`Groups found: ${n}. Check which job each belongs to.`,photos:n=>`${n} photos`,noGps:'no GPS',noDate:'no date',
 skip:'— do not link —',none:'No jobs on this day',go:'Link selected',up:(i,n)=>`Uploading ${i} of ${n}…`,done:(a,b)=>`Done: ${a} photos linked to ${b} jobs.`,dup:'already linked',date:'Date',nw:'new job:',fromPh:'Created from photos: add numbers and cabinet',split:'Move this and later photos to a new group',splitNote:'✂ splits photos when two nearby objects landed in one group.'}};
const bx=()=>BX[UI]||BX.ru;
function exifInfo(buf){
 const out={};
 try{const v=new DataView(buf);if(v.getUint16(0)!==0xFFD8)return out;let o=2;
  while(o<v.byteLength-4){const mk=v.getUint16(o),len=v.getUint16(o+2);
   if(mk===0xFFE1&&v.getUint32(o+4)===0x45786966){const tb=o+10,le=v.getUint16(tb)===0x4949;
    const u16=p=>v.getUint16(tb+p,le),u32=p=>v.getUint32(tb+p,le);
    const ifd=p=>{const n=u16(p),e={};for(let i=0;i<n;i++){const q=p+2+i*12;e[u16(q)]={type:u16(q+2),cnt:u32(q+4),off:q+8}}return e};
    const str=e=>{const p=e.cnt>4?u32(e.off):e.off;let s='';for(let i=0;i<e.cnt-1;i++)s+=String.fromCharCode(v.getUint8(tb+p+i));return s};
    const i0=ifd(u32(4));let dt='';
    if(i0[0x8769]){const ex=ifd(u32(i0[0x8769].off));if(ex[0x9003])dt=str(ex[0x9003])}
    if(!dt&&i0[0x0132])dt=str(i0[0x0132]);
    const m=dt.match(/(\d{4}):(\d\d):(\d\d) (\d\d):(\d\d):(\d\d)/);if(m)out.ts=new Date(+m[1],m[2]-1,+m[3],+m[4],+m[5],+m[6]).getTime();
    if(i0[0x8825]){const g=ifd(u32(i0[0x8825].off));
     const rat=e=>{const p=u32(e.off);const r=k=>u32(p+k*8)/(u32(p+k*8+4)||1);return r(0)+r(1)/60+r(2)/3600};
     const ref=e=>String.fromCharCode(v.getUint8(tb+e.off));
     if(g[2]&&g[4]){let la=rat(g[2]),lo=rat(g[4]);if(g[1]&&ref(g[1])==='S')la=-la;if(g[3]&&ref(g[3])==='W')lo=-lo;if(la||lo){out.lat=+la.toFixed(6);out.lng=+lo.toFixed(6)}}}
    return out}
   if((mk&0xFF00)!==0xFF00)break;o+=2+len}}catch(e){}
 return out;
}
const distM=(a,b)=>{const k=Math.cos(a.lat*Math.PI/180)*111320;return Math.hypot((a.lng-b.lng)*k,(a.lat-b.lat)*111132)};
const dayOf=ts=>{const d=new Date(ts);return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())};
const hm=ts=>{const d=new Date(ts);return pad(d.getHours())+':'+pad(d.getMinutes())};
let BULK=null;
function openBulk(){
 const B=bx();sheetMode={bulk:1};BULK={items:[],groups:[]};
 openSheet(`<header class="top"><button class="btn" data-close>${esc(dx().back)}</button><h2 style="flex:1;font-size:20px">${esc(B.ttl)}</h2></header>
 <div class="wrap" style="display:grid;gap:12px"><p class="note">${esc(B.note)}</p><p class="note"><b>${esc(B.tip)}</b></p>
  <label class="btn pri big">${esc(B.pick)}<input type="file" accept="image/*" multiple id="bulkIn" hidden></label>
  ${inbox&&inbox.photos&&inbox.photos.length?`<button class="btn pri big" id="bulkInbox">${esc(t.x.inboxBtn(inbox.photos.length))}</button>`:''}
  <div id="bulkOut"></div></div>
 <div class="bar"><button class="btn" data-close>${esc(t.cancel)}</button><button class="btn pri" id="bulkGo" disabled>${esc(B.go)}</button></div>`);
}
async function thumb(file){try{const b=await createImageBitmap(file,{resizeWidth:140,resizeQuality:'low',imageOrientation:'from-image'});const c=document.createElement('canvas');c.width=b.width;c.height=b.height;c.getContext('2d').drawImage(b,0,0);b.close&&b.close();return await new Promise(ok=>c.toBlob(x=>ok(URL.createObjectURL(x)),'image/jpeg',.7))}catch(e){return ''}}
async function bulkRead(input){
 const files=[...input.files];if(!files.length)return;const B=bx();const out=$('#bulkOut');
 const items=[];let i=0;
 for(const f of files){i++;if(out)out.innerHTML=`<p class="note">${esc(B.read(i,files.length))}</p>`;
  const info=exifInfo(await f.slice(0,262144).arrayBuffer());
  items.push({f,ts:info.ts||null,lat:info.lat,lng:info.lng,src:f.name+'|'+(info.ts||f.size),th:await thumb(f)})}
 bulkGroup(items);
}
function bulkGroup(items){
 // groups: same day + within 25 m (any time: before/after can be an hour apart); photos without GPS join the group nearest in time (≤20 min)
 const dated=items.filter(x=>x.ts).sort((a,b)=>a.ts-b.ts),undated=items.filter(x=>!x.ts);
 const groups=[];const cen=g=>{const n=g.items.filter(x=>x.lat);g.c=n.length?{lat:n.reduce((s,x)=>s+x.lat,0)/n.length,lng:n.reduce((s,x)=>s+x.lng,0)/n.length}:null};
 for(const it of dated.filter(x=>x.lat)){const g=groups.find(g=>dayOf(g.items[0].ts)===dayOf(it.ts)&&((g.c&&distM(it,g.c)<25)||(g.c&&distM(it,g.c)<80&&g.items.some(x=>Math.abs(x.ts-it.ts)<3*60000))));if(g){g.items.push(it);cen(g)}else groups.push({items:[it],c:{lat:it.lat,lng:it.lng}})}
 for(const it of dated.filter(x=>!x.lat)){let best=null,bd=20*60000;for(const g of groups)for(const x of g.items){const d=Math.abs(x.ts-it.ts);if(d<bd&&dayOf(x.ts)===dayOf(it.ts)){bd=d;best=g}}
  if(best)best.items.push(it);else groups.push({items:[it],c:null})}
 groups.forEach(g=>g.items.sort((a,b)=>a.ts-b.ts));groups.sort((a,b)=>a.items[0].ts-b.items[0].ts);
 if(undated.length)groups.push({items:undated,c:null,nodate:true});
 groups.forEach(g=>{g.day=g.nodate?'':dayOf(g.items[0].ts)});
 // default guess: same day; nearest record with GPS; otherwise the day's records in journal order
 const byDay={};groups.forEach(g=>{if(g.day)(byDay[g.day]=byDay[g.day]||[]).push(g)});
 for(const [day,gs] of Object.entries(byDay)){const rs=recs.filter(r=>r.date===day&&r.type!=='OTHER').sort((a,b)=>(a.created||0)-(b.created||0));const used=new Set();
  for(const g of gs){if(!g.c)continue;let best=null,bd=80;for(const r of rs){if(!r.lat||used.has(r.id))continue;const d=distM(g.c,{lat:+r.lat,lng:+r.lng});if(d<bd){bd=d;best=r}}if(best){g.rec=best.id;used.add(best.id)}}
  const free=rs.filter(r=>!used.has(r.id));for(const g of gs){if(!g.rec&&free.length)g.rec=free.shift().id}}
 groups.forEach(g=>{const l=g.items.find(x=>x.lab);if(l&&!g.lab){g.lab=l.lab;const r=findByLabel(l.lab.r,l.lab.n,g.day);g.rec=r?r.id:'new:ROE'}});
 const claimed=new Set(groups.filter(g=>g.lab&&g.rec).map(g=>g.rec));groups.forEach(g=>{if(!g.lab&&claimed.has(g.rec))g.rec=''});
 BULK={items,groups};bulkDraw();
}
function recLabel(r){return `${t.T[r.type]||r.type} ${r.nums?'№ '+r.nums:''} ${rKey(r)?'AR'+rKey(r):''} ${r.address||''}`.replace(/\s+/g,' ').trim()}
function bulkDraw(){
 const B=bx();const out=$('#bulkOut');if(!out||!BULK)return;
 out.innerHTML=`<p class="note">${esc(B.groups(BULK.groups.length))} ${esc(B.splitNote)}</p><button class="btn" id="bulkOcr"${BULK.ocrBusy?' disabled':''}>${esc(BULK.ocrBusy||ox().btn)}</button>`+BULK.groups.map((g,gi)=>{
  const rs=recs.filter(r=>r.date===g.day).sort((a,b)=>(a.created||0)-(b.created||0));const lr=g.lab&&findByLabel(g.lab.r,g.lab.n,g.day);if(lr&&!rs.includes(lr))rs.push(lr);const gps=g.items.some(x=>x.lat);
  return `<div class="exp" style="padding:10px 12px;display:grid;gap:8px">
   <div style="display:flex;gap:4px;overflow-x:auto">${g.items.map((x,xi)=>`<figure style="margin:0;text-align:center;position:relative"><button type="button" data-bdel="${gi}:${xi}" aria-label="delete" style="position:absolute;top:2px;right:2px;width:26px;height:26px;border-radius:13px;border:0;background:rgba(192,57,43,.92);color:#fff;font-weight:700;line-height:26px;padding:0">✕</button>${x.th?`<img src="${esc(x.th)}" alt="" style="height:64px;border-radius:6px">`:'<div style="width:48px;height:64px;background:#ddd;border-radius:6px"></div>'}<figcaption class="note" style="font-size:11px">${x.ts?hm(x.ts):''}${xi?` <button class="btn sm" data-bsplit="${gi}:${xi}" title="${esc(B.split)}">✂</button>`:''}</figcaption></figure>`).join('')}</div>
   <div class="note">${esc(g.nodate?B.noDate:fmtD(g.day)+' · '+hm(g.items[0].ts)+(g.items.length>1?'–'+hm(g.items[g.items.length-1].ts):''))} · ${esc(B.photos(g.items.length))} · ${gps?'GPS':esc(B.noGps)}${g.lab?` · 🏷 <b>AR${esc(+g.lab.r)} · ${esc(g.lab.n)}</b>`:''}${g.c?` · <a href="${gmaps(g.c.lat,g.c.lng)}" target="_blank" rel="noopener">🗺</a>`:''}</div>
   <div class="g2"><label>${esc(B.date)}<input class="in" type="date" data-bday="${gi}" value="${esc(g.day)}"></label>
   <label>&nbsp;<select data-brec="${gi}"><option value="">${esc(rs.length?B.skip:B.none)}</option><option value="del"${g.rec==='del'?' selected':''}>🗑 ${esc(UI==='it'?'Elimina queste foto':UI==='en'?'Delete these photos':'Удалить эти снимки')}</option>${rs.map(r=>`<option value="${esc(r.id)}"${g.rec===r.id?' selected':''}>${esc(recLabel(r))}</option>`).join('')}${['ROE','MUFOLA','ARMADIO'].map(ty=>`<option value="new:${ty}"${g.rec==='new:'+ty?' selected':''}>+ ${esc(B.nw)} ${esc(t.T[ty])}</option>`).join('')}</select></label></div></div>`}).join('');
 const go=$('#bulkGo');if(go)go.disabled=!BULK.groups.some(g=>g.rec);
}
async function bulkGo(){
 const B=bx();if(!BULK)return;const dels=new Set(BULK.groups.filter(g=>g.rec==='del').flatMap(g=>g.items.filter(x=>x.p).map(x=>x.p.id)));const todo=BULK.groups.filter(g=>g.rec&&g.rec!=='del');const total=todo.reduce((s,g)=>s+g.items.length,0);
 const go=$('#bulkGo');if(go)go.disabled=true;let n=0,ok=0;const touched=new Set();const usedIn=new Set();
 for(const g of todo){let r0=recs.find(r=>r.id===g.rec);
  if(!r0&&String(g.rec).startsWith('new:')){const ty=g.rec.slice(4);const L0=ty==='ROE'&&g.lab;r0={id:'j'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),type:ty,date:g.day||today(),city:LS('city')||'',place:'',nums:L0?g.lab.n:'',r:L0?String(+g.lab.r):'',q:L0?'1':'',ag:'',cables:'',cassettes:'',conn:'',status:'done',flags:[],notes:B.fromPh,address:'',who:LS('who')||'',lat:'',lng:'',photos:[],created:Date.now()}}
  if(!r0)continue;const r=JSON.parse(JSON.stringify(r0));r.photos=r.photos||[];
  const have=new Set(r.photos.map(p=>p.src).filter(Boolean));const slots=SLOTS[r.type]||[];const fresh=g.items.filter(x=>!have.has(x.src));
  const bySlot=fresh.length===slots.length&&!r.photos.length;
  for(const [k,x] of fresh.entries()){toast(B.up(++n,total));
   try{const a=x.p?{id:x.p.id,url:x.p.url}:await assets.upload(await shrink(x.f));r.photos.push({slot:bySlot?slots[k]:'extra',id:a.id,url:a.url,lat:x.lat||'',lng:x.lng||'',ts:x.ts||Date.now(),src:x.src,...(x.p&&x.p.drive?{drive:x.p.drive,dsm:x.p.dsm}:{})});ok++;if(x.p)usedIn.add(x.p.id)}catch(e){toast(t.uplErr)}}
  if(!r.lat&&g.c){r.lat=+g.c.lat.toFixed(6);r.lng=+g.c.lng.toFixed(6)}
  r.updated=Date.now();const {id,...body}=r;await db.collection('jobs').doc(id).set(body);touched.add(id)}
 dels.forEach(id=>usedIn.add(id));
 if(usedIn.size&&inbox){const cur=JSON.parse(JSON.stringify(inbox));delete cur.id;cur.photos=(cur.photos||[]).filter(p=>!usedIn.has(p.id));cur.updated=Date.now();inbox={id:inboxId(),...cur};await db.collection('jobs').doc(inboxId()).set(cur);camBadge()}
 toast(B.done(ok,touched.size));BULK=null;closeSheet();render();if(gOk())setTimeout(gSync,3000);
}
document.addEventListener('change',e=>{const el=e.target;
 if(el.id==='bulkIn')return bulkRead(el);
 if(el.dataset.brec!==undefined&&BULK){BULK.groups[+el.dataset.brec].rec=el.value;const go=$('#bulkGo');if(go)go.disabled=!BULK.groups.some(g=>g.rec)}
 if(el.dataset.bday!==undefined&&BULK){const g=BULK.groups[+el.dataset.bday];g.day=el.value;g.rec='';bulkDraw()}
});
async function bulkOcr(){
 if(!BULK||BULK.ocrBusy)return;const gs=BULK.groups;let i=0;
 try{for(const g of gs){BULK.ocrBusy=ox().run(++i,gs.length);bulkDraw();if(g.lab)continue;
   for(const x of g.items.slice(0,6)){if(!x.f)continue;const lab=await readSticker(x.f).catch(()=>null);if(lab){g.lab=lab;break}}
   if(g.lab){const r=findByLabel(g.lab.r,g.lab.n,g.day);if(r&&(!g.rec||String(g.rec).startsWith('new:')||!numsHas((recs.find(z=>z.id===g.rec)||{}).nums,g.lab.n)))g.rec=r.id;else if(!r&&!g.rec)g.rec='new:ROE'}}}
 finally{const claimed=new Set(gs.filter(g=>g.lab&&g.rec).map(g=>g.rec));gs.forEach(g=>{if(!g.lab&&claimed.has(g.rec))g.rec=''});BULK.ocrBusy='';const y=sheet.scrollTop;bulkDraw();sheet.scrollTop=y}
}
document.addEventListener('click',e=>{if(e.target.closest('#bulkOcr'))bulkOcr();if(e.target.closest('#bulkInbox')){const items=((inbox&&inbox.photos)||[]).map(p=>({p,ts:p.ts,lat:p.lat?+p.lat:undefined,lng:p.lng?+p.lng:undefined,src:'inbox:'+p.id,th:p.url,lab:p.lab||null}));bulkGroup(items)}});
document.addEventListener('click',async e=>{const el=e.target.closest('[data-bdel]');if(!el||!BULK)return;e.preventDefault();e.stopPropagation();
 const [gi,xi]=el.dataset.bdel.split(':').map(Number);const g=BULK.groups[gi];const x=g&&g.items[xi];if(!x)return;g.items.splice(xi,1);if(!g.items.length)BULK.groups.splice(gi,1);
 if(x.p&&inbox){const cur=JSON.parse(JSON.stringify(inbox));delete cur.id;cur.photos=(cur.photos||[]).filter(p=>p.id!==x.p.id);cur.updated=Date.now();inbox={id:inboxId(),...cur};await db.collection('jobs').doc(inboxId()).set(cur);camBadge()}
 const y=sheet.scrollTop;bulkDraw();sheet.scrollTop=y;toast(UI==='it'?'Foto eliminata':UI==='en'?'Photo deleted':'Снимок удалён')},true);
document.addEventListener('click',e=>{const el=e.target.closest('#bulkOpen,#bulkGo,[data-bsplit]');if(!el)return;
 if(el.dataset.bsplit&&BULK){const [gi,xi]=el.dataset.bsplit.split(':').map(Number);const g=BULK.groups[gi];const rest=g.items.splice(xi);const ng={items:rest,day:g.day,nodate:g.nodate,rec:''};
  for(const h of [g,ng]){const n=h.items.filter(x=>x.lat);h.c=n.length?{lat:n.reduce((s,x)=>s+x.lat,0)/n.length,lng:n.reduce((s,x)=>s+x.lng,0)/n.length}:null}
  BULK.groups.splice(gi+1,0,ng);const y=sheet.scrollTop;bulkDraw();sheet.scrollTop=y;return}if(el.id==='bulkOpen')return openBulk();if(el.id==='bulkGo')return bulkGo()});

/* ---------- settings ---------- */
/* ---------- Google Drive: копии фото в несколько папок ---------- */
const GX={
 ru:{h:'Копии фото на Google Диск',run:'Скопировать сейчас',started:'Копирую…',res:(n,h)=>`Последний запуск ${h}: скопировано ${n}`,off:'Вход через Google ещё не настроен в приложении (нужен Client ID в config.js).',add:'+ Добавить папку',none:'Папок пока нет',all:'вся работа',city:'Город',rs:'Шкафы R',rsPh:'например 12, 28',since:'С даты',link:'Подключить на этом телефоне',linked:'Подключено здесь',del:'Убрать',wait:n=>`ждут: ${n}`,done:n=>`скопировано: ${n}`,note:'Каждая папка получает копии фото по своему правилу: пустые поля = вся работа. Свою папку добавьте и подключите сами. Папку инженера добавляет один человек, остальные нажимают «Подключить на этом телефоне». Приложение видит только выбранные папки, а не весь Диск.',confirm:'Подтвердите эту папку',other:'Выбрана другая папка',err:'Google Диск: ошибка',by:'добавил',askDel:'Убрать эту папку из списка? Уже скопированные фото останутся на Диске.'},
 it:{h:'Copie foto su Google Drive',run:'Copia ora',started:'Copio…',res:(n,h)=>`Ultimo avvio ${h}: copiate ${n}`,off:'Accesso Google non ancora configurato (serve Client ID in config.js).',add:'+ Aggiungi cartella',none:'Nessuna cartella',all:'tutto il lavoro',city:'Città',rs:'Armadi R',rsPh:'es. 12, 28',since:'Dal',link:'Collega su questo telefono',linked:'Collegata qui',del:'Rimuovi',wait:n=>`da copiare: ${n}`,done:n=>`copiate: ${n}`,note:'Ogni cartella riceve le foto secondo la sua regola: campi vuoti = tutto il lavoro. La cartella dell\'ingegnere la aggiunge una persona, gli altri premono «Collega su questo telefono». L\'app vede solo le cartelle scelte.',confirm:'Conferma questa cartella',other:'Hai scelto un\'altra cartella',err:'Google Drive: errore',by:'da',askDel:'Rimuovere questa cartella? Le foto già copiate restano su Drive.'},
 en:{h:'Photo copies on Google Drive',run:'Copy now',started:'Copying…',res:(n,h)=>`Last run ${h}: copied ${n}`,off:'Google sign-in is not configured yet (Client ID needed in config.js).',add:'+ Add folder',none:'No folders yet',all:'all work',city:'City',rs:'Cabinets R',rsPh:'e.g. 12, 28',since:'From',link:'Connect on this phone',linked:'Connected here',del:'Remove',wait:n=>`waiting: ${n}`,done:n=>`copied: ${n}`,note:'Each folder gets photo copies by its own rule: empty fields = all work. One person adds the engineer\'s folder, others tap «Connect on this phone». The app only sees the chosen folders.',confirm:'Confirm this folder',other:'You picked a different folder',err:'Google Drive error',by:'by',askDel:'Remove this folder from the list? Photos already copied stay on Drive.'}
};
const gx=()=>GX[UI]||GX.ru;
const GCFG=()=>window.APP_CONFIG&&APP_CONFIG.GOOGLE_CLIENT_ID?APP_CONFIG:null;
let gCfg=null;            // документ cfg-drive: {dests:[{id,name,city,rs,since,by,folders:{}}]}
const G={tok:null,exp:0,busy:false,err:''};
const NAT=window.GiuntiNative||null;
try{const s=JSON.parse((NAT?localStorage:sessionStorage).getItem('g_tok')||'null');if(s&&s.exp>Date.now()){G.tok=s.tok;G.exp=s.exp}}catch(e){}
const gLinked=()=>{try{return JSON.parse(LS('g_linked')||'[]')}catch(e){return[]}};
const gSetLinked=a=>LS('g_linked',JSON.stringify([...new Set(a)]));
const gDests=()=>(gCfg&&gCfg.dests)||[];
const SLOTN={ROE:{before:'prima',out:'esterno',in:'interno',cass:'cassetta'},MUFOLA:{in:'interno',cass:'cassette',pozz:'pozzetto'},ARMADIO:{before:'prima',cass:'cassette',after:'dopo'}};
const gT=r=>r.type==='MUFOLA'?'MUF':r.type==='ARMADIO'?'ARM':r.type==='ROE'?'ROE':'ALTRO';
function gName(r,p,i){
 const n=String(r.nums||'').replace(/[:\/\\]/g,'-').replace(/\s+/g,'');
 const s=p.slot==='extra'?'extra':((SLOTN[r.type]||{})[p.slot]||p.slot||'foto');
 return [rKey(r)?'AR'+rKey(r):'AR-',gT(r)+n,r.date||'',s+(i>1?'_'+i:'')].join('_')+'.jpg';
}
function gDir(r){return [rKey(r)?'AR'+rKey(r):'senza AR',`${r.date||'senza data'} ${gT(r)} ${r.nums||''}`.trim()]}
const gRs=d=>String(d.rs||'').split(/[\s,;]+/).map(x=>x.replace(/^R/i,'')).filter(Boolean);
function gMatch(d,r){
 if(d.since&&(r.date||'')<d.since)return false;
 if(d.city&&!String(r.city||'').toLowerCase().includes(d.city.toLowerCase()))return false;
 const rs=gRs(d);if(rs.length&&!rs.includes(String(rNum(r))))return false;return true;
}
const gHas=(p,id)=>p.drive&&typeof p.drive==='object'&&p.drive[id];
function gPending(d){const out=[];for(const r of recs){if(!r.photos||!gMatch(d,r))continue;r.photos.forEach((p,k)=>{if(!gHas(p,d.id)&&/^(https?:|imp\/)/.test(String(p.url)))out.push([r,p,k])})}return out}
function gInboxWait(d){if(d.city||gRs(d).length)return 0;return ((inbox&&inbox.photos)||[]).filter(p=>!gHas(p,d.id)&&/^https?:/.test(String(p.url))&&(!d.since||new Date(p.ts).toISOString().slice(0,10)>=d.since)).length}
function gDone(d){let n=0;for(const r of recs)for(const p of (r.photos||[]))if(gHas(p,d.id))n++;return n}
function gLoad(){return Promise.all([loadLib('https://accounts.google.com/gsi/client'),loadLib('https://apis.google.com/js/api.js')])}
/* APK: Google не пускает вход внутри WebView — открываем вход в Chrome, токен возвращается ссылкой giunti://auth */
let natAuth=null;
window.gNativeAuth=q=>{const m=new URLSearchParams(String(q||'').replace(/^[#?]/,''));const tok=m.get('access_token');const w=natAuth;natAuth=null;
 if(!tok){w&&w.no(new Error(m.get('error')||'auth'));return}G.tok=tok;G.exp=Date.now()+((+m.get('expires_in')||3600)-120)*1000;localStorage.setItem('g_tok',JSON.stringify({tok:G.tok,exp:G.exp}));LS('g_ok','1');
 if(!LS('g_hint'))fetch('https://www.googleapis.com/drive/v3/about?fields=user(emailAddress)',{headers:{Authorization:'Bearer '+G.tok}}).then(x=>x.json()).then(j=>{if(j.user&&j.user.emailAddress)LS('g_hint',j.user.emailAddress)}).catch(()=>{});
 w&&w.ok(G.tok);if(location.hash==='#set')render()};
function gTokenNative(c){return new Promise((ok,no)=>{natAuth={ok,no};const st=Math.random().toString(36).slice(2);
 const u='https://accounts.google.com/o/oauth2/v2/auth?'+new URLSearchParams({client_id:c.GOOGLE_CLIENT_ID,redirect_uri:location.origin+'/Giunti/oauth.html',response_type:'token',scope:'https://www.googleapis.com/auth/drive.file',state:st,include_granted_scopes:'true',...(LS('g_hint')?{login_hint:LS('g_hint')}:{})});
 NAT.openUrl(u);setTimeout(()=>{if(natAuth&&natAuth.ok===ok){natAuth=null;no(new Error('вход не завершён'))}},300000)})}
async function gToken(prompt){
 const c=GCFG();if(!c)throw new Error('cfg');if(NAT)return gTokenNative(c);await gLoad();
 return new Promise((ok,no)=>{
  const tc=google.accounts.oauth2.initTokenClient({client_id:c.GOOGLE_CLIENT_ID,scope:'https://www.googleapis.com/auth/drive.file',
   callback:r=>{if(r.error){no(new Error(r.error));return}G.tok=r.access_token;G.exp=Date.now()+(r.expires_in-120)*1000;sessionStorage.setItem('g_tok',JSON.stringify({tok:G.tok,exp:G.exp}));LS('g_ok','1');if(!LS('g_hint'))fetch('https://www.googleapis.com/drive/v3/about?fields=user(emailAddress)',{headers:{Authorization:'Bearer '+G.tok}}).then(x=>x.json()).then(j=>{if(j.user&&j.user.emailAddress)LS('g_hint',j.user.emailAddress)}).catch(()=>{});ok(G.tok)},
   error_callback:e=>no(new Error(e&&e.type||'popup'))});
  const hint=LS('g_hint')||'';tc.requestAccessToken(hint?{prompt:prompt||'',login_hint:hint}:{prompt:prompt||''});
 });
}
const gOk=()=>G.tok&&G.exp>Date.now();
async function gApi(url,opt={}){
 const r=await fetch(url,{...opt,headers:{...(opt.headers||{}),Authorization:'Bearer '+G.tok}});
 if(r.status===401){G.tok=null;sessionStorage.removeItem('g_tok');throw new Error('401')}
 if(!r.ok)throw new Error(r.status+' '+(await r.text()).slice(0,160));
 return r.json();
}
async function gPick(fileId){
 if(!gOk())await gToken('consent');
 await new Promise(ok=>gapi.load('picker',ok));
 const c=GCFG();
 return new Promise(ok=>{
  const mk=()=>new google.picker.DocsView(google.picker.ViewId.FOLDERS).setIncludeFolders(true).setSelectFolderEnabled(true).setMimeTypes('application/vnd.google-apps.folder');
  const v=mk();if(fileId&&v.setFileIds)v.setFileIds(fileId);
  const b=new google.picker.PickerBuilder().addView(v).addView(mk().setEnableDrives(true)).setOAuthToken(G.tok).setTitle(fileId?gx().confirm:gx().add.replace('+ ','')).enableFeature(google.picker.Feature.SUPPORT_DRIVES)
   .setCallback(d=>{if(d.action===google.picker.Action.PICKED){const f=d.docs[0];ok({id:f.id,name:f.name})}else if(d.action===google.picker.Action.CANCEL)ok(null)});
  if(c.GOOGLE_API_KEY)b.setDeveloperKey(c.GOOGLE_API_KEY);if(c.GOOGLE_APP_ID)b.setAppId(c.GOOGLE_APP_ID);
  b.build().setVisible(true);
 });
}
async function gSaveCfg(){gCfg=gCfg||{};gCfg.type='CONFIG';gCfg.updated=Date.now();const d=JSON.parse(JSON.stringify(gCfg));delete d.id;await db.collection('jobs').doc('cfg-drive').set(d)}
async function gAdd(){
 try{const f=await gPick();if(!f)return;const S=window.SBX?SBX.status():{};
  gCfg=gCfg||{};gCfg.dests=gDests().filter(d=>d.id!==f.id);gCfg.dests.push({id:f.id,name:f.name,city:'',rs:'',since:today(),by:S.email||'',folders:{}});
  await gSaveCfg();gSetLinked([...gLinked(),f.id]);G.err='';render();gSync();
 }catch(e){G.err=String(e.message||e);render()}
}
async function gLink(id){
 if(NAT){try{if(!gOk())await gToken('');const r=await fetch('https://www.googleapis.com/drive/v3/files/'+id+'?supportsAllDrives=true&fields=id',{headers:{Authorization:'Bearer '+G.tok}});
  if(!r.ok){toast('Эту папку сначала подключи на сайте в Chrome (кнопка там же), потом нажми здесь ещё раз');return}gSetLinked([...gLinked(),id]);G.err='';render();gSync()}catch(e){G.err=String(e.message||e);render()}return}
 try{const f=await gPick(id);if(!f)return;if(f.id!==id){toast(gx().other);return}gSetLinked([...gLinked(),id]);G.err='';render();gSync()}catch(e){G.err=String(e.message||e);render()}
}
async function gFolder(d,path,parent){
 const key=path.join('/');const cache=d.folders||(d.folders={});
 if(cache[key])return cache[key];
 const nm=path[path.length-1];
 const q=`name='${nm.replace(/\\/g,'\\\\').replace(/'/g,"\\'")}' and '${parent}' in parents and mimeType='application/vnd.google-apps.folder' and trashed=false`;
 const l=await gApi('https://www.googleapis.com/drive/v3/files?supportsAllDrives=true&includeItemsFromAllDrives=true&fields=files(id)&q='+encodeURIComponent(q));
 const id=l.files&&l.files[0]?l.files[0].id:(await gApi('https://www.googleapis.com/drive/v3/files?supportsAllDrives=true&fields=id',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:nm,mimeType:'application/vnd.google-apps.folder',parents:[parent]})})).id;
 cache[key]=id;return id;
}
const gFail=[];
async function gBlob(p){const u=String(p.url||'');if(p.id&&window.SBX&&SBX.cacheGet){const c=await SBX.cacheGet('gal:'+p.id);if(c)return c}
 if(u.startsWith('pending:')){const b=window.SBX&&SBX.cacheGet?await SBX.cacheGet(u.slice(8)):null;if(b)return b;throw new Error('фото ещё не загружено в базу')}
 if(u.startsWith('/_blob/')){const b=window.SBX&&SBX.cacheGet?await SBX.cacheGet(u.slice(7)):null;if(b)return b}
 let r;try{r=await fetch(u)}catch(e){throw new Error('нет доступа к '+u.slice(0,60))}if(!r.ok)throw new Error('HTTP '+r.status+' '+u.slice(0,60));return r.blob()}
async function gSync(){
 if(G.busy||!gOk()||!navigator.onLine)return;
 const mine=gDests().filter(d=>gLinked().includes(d.id));if(!mine.length)return;
 G.busy=true;let n=0;const marks={};
 const flushMarks=async()=>{for(const id in marks){const cur=recs.find(x=>x.id===id);if(!cur)continue;const doc=JSON.parse(JSON.stringify(cur));delete doc.id;
   for(const [k,did,fid] of marks[id]){const p=doc.photos[k];if(!p)continue;if(!p.drive||typeof p.drive!=='object')p.drive={};p.drive[did]=fid}
   await db.collection('jobs').doc(id).set(doc);Object.assign(cur,doc);delete marks[id]}};
 gFail.length=0;try{
  for(const d of mine){
   for(const [r,p,k] of gPending(d)){
    const [d1,d2]=gDir(r);const p1=await gFolder(d,[d1],d.id);const p2=await gFolder(d,[d1,d2],p1);
    const same=r.photos.filter((x,j)=>j<=k&&x.slot===p.slot).length;
    let blob;try{blob=await gBlob(p)}catch(e){gFail.push((rKey(r)?'AR'+rKey(r)+' ':'')+(r.nums||r.type)+': '+(e&&e.message||e));continue}
    const meta={name:gName(r,p,same),parents:[p2],description:[rKey(r)?'AR'+rKey(r):'',r.type,r.nums,fmtD(r.date),r.city,r.address,p.lat?`GPS ${p.lat}, ${p.lng}`:''].filter(Boolean).join(' · ')};
    const fd=new FormData();fd.append('metadata',new Blob([JSON.stringify(meta)],{type:'application/json'}));fd.append('file',blob);
    let f;try{f=await gApi('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&supportsAllDrives=true&fields=id',{method:'POST',body:fd})}catch(e){if(/401|auth|token/i.test(String(e&&e.message)))throw e;gFail.push('Drive '+(rKey(r)?'AR'+rKey(r)+' ':'')+(r.nums||'')+': '+(e&&e.message||e)+' ('+Math.round(blob.size/1024)+' KB)');continue}
    (marks[r.id]=marks[r.id]||[]).push([k,d.id,f.id]);
    if(++n%5===0)await flushMarks();
   }
  }
  await flushMarks();
  // неразобранные снимки камеры → «Da smistare/ДАТА» (только в папки без фильтра по городу/шкафам)
  if(inbox&&(inbox.photos||[]).length){let ch=false;const ib=JSON.parse(JSON.stringify(inbox));delete ib.id;
   for(const d of mine){if(d.city||gRs(d).length)continue;
    for(const p of ib.photos){if(gHas(p,d.id)||!/^https?:/.test(String(p.url)))continue;const day=new Date(p.ts).toISOString().slice(0,10);if(d.since&&day<d.since)continue;
     const p1=await gFolder(d,['Da smistare'],d.id);const p2=await gFolder(d,['Da smistare',day],p1);
     let blob;try{blob=await gBlob(p)}catch(e){gFail.push('📷 '+new Date(p.ts).toLocaleString()+': '+(e&&e.message||e));continue}const nm=phName({r:p.lab?p.lab.r:'',type:p.lab?'ROE':'OTHER',nums:p.lab?p.lab.n:''},{slot:'extra',ts:p.ts});
     const meta={name:nm,parents:[p2],description:[p.addr,p.lat?`GPS ${p.lat}, ${p.lng}`:''].filter(Boolean).join(' · ')};
     const fd=new FormData();fd.append('metadata',new Blob([JSON.stringify(meta)],{type:'application/json'}));fd.append('file',blob);
     const f=await gApi('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&supportsAllDrives=true&fields=id',{method:'POST',body:fd});
     if(!p.drive||typeof p.drive!=='object')p.drive={};p.drive[d.id]=f.id;(p.dsm=p.dsm||{})[d.id]=p2;ch=true;n++}}
   if(ch){ib.updated=Date.now();await db.collection('jobs').doc(inboxId()).set(ib);inbox={id:inboxId(),...ib}}}
  // разобранные снимки: переносим файл из «Da smistare» в папку шкафа и переименовываем
  for(const r of recs){if(!r.photos||!r.photos.some(p=>p.dsm))continue;let ch=false;const doc=JSON.parse(JSON.stringify(r));delete doc.id;
   for(const [k,p] of doc.photos.entries()){if(!p.dsm)continue;
    for(const d of mine){const from=p.dsm[d.id];if(!from||!gHas(p,d.id))continue;
     if(gMatch(d,r)){const [d1,d2]=gDir(r);const p1=await gFolder(d,[d1],d.id);const p2=await gFolder(d,[d1,d2],p1);const same=doc.photos.filter((x,j)=>j<=k&&x.slot===p.slot).length;
      await gApi(`https://www.googleapis.com/drive/v3/files/${p.drive[d.id]}?addParents=${p2}&removeParents=${from}&supportsAllDrives=true&fields=id`,{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:gName(r,p,same),description:[rKey(r)?'AR'+rKey(r):'',r.type,r.nums,fmtD(r.date),r.city,r.address,p.lat?`GPS ${p.lat}, ${p.lng}`:''].filter(Boolean).join(' · ')})})}
     delete p.dsm[d.id];ch=true;n++}
    if(p.dsm&&!Object.keys(p.dsm).length)delete p.dsm}
   if(ch){await db.collection('jobs').doc(r.id).set(doc);Object.assign(r,doc)}}
  G.err='';
 }catch(e){G.err=String(e.message||e);console.warn('gdrive',e)}
 finally{try{await flushMarks();if(n)await gSaveCfg()}catch(e){}G.busy=false;G.last=gx().res(n,new Date().toTimeString().slice(0,5))+(gFail.length?` · не скопировано ${gFail.length}: `+gFail.slice(0,3).join('; ')+(gFail.length>3?'…':''):'');if(location.hash==='#set')render()}
}
function driveBlock(){
 const g=gx();if(!GCFG())return `<div class="exp"><h3>${esc(g.h)}</h3><p class="note">${esc(g.off)}</p></div>`;
 const L=gLinked();
 const rows=gDests().map(d=>{const on=L.includes(d.id);return `<div class="gd" data-gd="${esc(d.id)}" style="border:1px solid var(--line);border-radius:12px;padding:10px;margin:8px 0">
  <b>📁 ${esc(d.name)}</b> <span class="note">${d.by?esc(g.by)+' '+esc(d.by):''}</span>
  <div class="g3" style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;margin:6px 0"><label class="note">${esc(g.city)}<input class="in" data-gf="city" value="${esc(d.city||'')}" placeholder="${esc(g.all)}"></label><label class="note">${esc(g.rs)}<input class="in" data-gf="rs" value="${esc(d.rs||'')}" placeholder="${esc(g.rsPh)}"></label><label class="note">${esc(g.since)}<input class="in" type="date" data-gf="since" value="${esc(d.since||'')}"></label></div>
  <div class="row" style="gap:8px;align-items:center;flex-wrap:wrap">${on?`<span class="note">✓ ${esc(g.linked)}</span>`:`<button class="btn pri" data-glink="${esc(d.id)}">${esc(g.link)}</button>`}<span class="note">${esc(g.done(gDone(d)))}${on?' · '+esc(g.wait(gPending(d).length+gInboxWait(d))):''}${on&&G.busy?' …':''}</span>${on?`<button class="btn" data-grun="1">${esc(g.run)}</button>`:''}<button class="btn dang" data-gdel="${esc(d.id)}" style="margin-left:auto">${esc(g.del)}</button></div></div>`}).join('');
 return `<div class="exp"><h3>${esc(g.h)}</h3>${rows||`<p class="note">${esc(g.none)}</p>`}
  ${G.err?`<p class="note" style="color:var(--redo)">${esc(g.err)}: ${esc(G.err)}</p>`:''}${G.last?`<p class="note">${esc(G.last)}</p>`:''}
  <button class="btn pri" id="gAdd" style="margin-top:6px">${esc(g.add)}</button><p class="note">${esc(g.note)}</p></div>`;
}
document.addEventListener('click',async e=>{
 const tab=e.target.closest('.tabs a');
 if(tab&&GCFG()&&!gOk()&&LS('g_ok')&&LS('g_hint')&&!G.asking&&gDests().some(d=>gLinked().includes(d.id)&&(gPending(d).length||gInboxWait(d)))){G.asking=1;gToken('').then(()=>setTimeout(gSync,1500)).catch(()=>{}).finally(()=>G.asking=0);return}
 const el=e.target.closest('#gAdd,[data-glink],[data-gdel],[data-grun],#syncNow,#saveRec');if(!el||!GCFG())return;
 if(el.id==='gAdd'){if(NAT){toast('Новую папку добавь на сайте в Chrome, здесь она появится сама');return}return gAdd()}
 if(el.dataset.grun){G.err='';G.last='';try{if(!gOk())await gToken('');}catch(err){G.err=String(err.message||err);render();return}G.last=gx().started;render();await gSync();return}
 if(el.dataset.glink)return gLink(el.dataset.glink);
 if(el.dataset.gdel){if(!await ask(gx().askDel))return;gCfg.dests=gDests().filter(d=>d.id!==el.dataset.gdel);gSetLinked(gLinked().filter(x=>x!==el.dataset.gdel));await gSaveCfg();render();return}
 // сохранение записи или «Синхронизировать»: по нажатию браузер разрешает тихо обновить вход Google
 if(!gDests().some(d=>gLinked().includes(d.id)))return;
 if(gOk())setTimeout(gSync,4000);else gToken('').then(()=>setTimeout(gSync,4000)).catch(()=>{});
});
document.addEventListener('change',e=>{if(e.target.id==='company'){LS('company',e.target.value.trim());toast(t.saved||'OK');return}if(e.target.id==='treeCity'){LS('treeCity',e.target.value);render();return}if(e.target.id==='galAuto')LS('galAuto',e.target.checked?'1':'0')});
document.addEventListener('change',async e=>{const f=e.target.dataset&&e.target.dataset.gf;if(!f)return;const id=e.target.closest('[data-gd]').dataset.gd;const d=gDests().find(x=>x.id===id);if(!d)return;d[f]=e.target.value.trim();await gSaveCfg();render()});
setInterval(()=>{if(gOk())gSync()},120000);
function settingsView(){return '<div class="setgrid">'+settingsView0()+'</div>'}
function settingsView0(){
 const S=window.SBX?SBX.status():{};const X=t.x;const hasOld=recs.some(r=>r.id==='h000')&&cabDocs['28']&&cabDocs['28'].plan&&cabDocs['12']&&cabDocs['12'].plan;if(impAll===null)checkImp();const impNew=impCount();
 return `<div class="exp"><h3>${esc(X.acc)}</h3><dl class="kv"><dt>${esc(X.who2)}</dt><dd>${esc(S.email||'—')}</dd><dt>${esc(X.online)}</dt><dd>${esc(S.online?X.yes2:X.no2)}</dd><dt>${esc(X.pend)}</dt><dd>${S.pending||0}</dd></dl>
  <div class="g2" style="margin-top:10px"><button class="btn" id="syncNow">${esc(X.sync)}</button><button class="btn dang" id="logout">${esc(X.logout)}</button></div></div>
 ${!hasOld?`<div class="exp"><button class="btn pri big" id="impOld">${esc(X.imp)}</button></div>`:impNew?`<div class="exp"><button class="btn pri big" id="impOld">${esc(X.impNew(impNew))}</button></div>`:''}
 <div class="exp"><button class="btn pri big" id="bulkOpen">${esc(bx().btn)}</button></div>
 <div class="exp"><label>${esc(t.x.compL)}<input class="in" id="company" list="compList" value="${esc(LS('company')||'')}" placeholder="Sirti / Sartori"><datalist id="compList"><option value="Sirti"><option value="Sartori"></datalist></label><p class="note">${esc(t.x.compN)}</p><label style="display:flex;gap:10px;align-items:center;margin-top:10px"><input type="checkbox" id="galAuto"${LS('galAuto')!=='0'?' checked':''}> ${esc(t.x.galAutoL)}</label>${galBlock()}</div>
 ${driveBlock()}
 <div class="exp"><h3>${esc(X.bak)}</h3><div class="g2"><button class="btn" id="bakX">${esc(X.bakX)}</button><button class="btn" id="bakJ">${esc(X.bakJ)}</button></div><p class="note">${esc(X.bakNote)}</p></div>
 <div class="exp"><h3>${esc(X.inst)}</h3><p class="note">${esc(X.instNote)}</p></div>
 <p class="note" style="text-align:center">Giunti · v44 (21.12.2026)${window.GiuntiNative?' · APK':''}</p>`;
}
let impAll=null;
async function checkImp(){impAll=[];try{const r=await fetch('import.json',{cache:'no-store'});impAll=(await r.json()).filter(x=>x.type!=='CABDOCS')}catch(e){}if(impCount())render()}
const nrm=s=>String(s||'').replace(/\s+/g,'');
const impDup=(x,list)=>x.dedupe&&list.some(y=>y.id!==x.id&&y.type===x.type&&String(y.r||'')===String(x.r||'')&&nrm(y.nums)===nrm(x.nums)&&(x.dedupe==='trn'||y.date===x.date));
const impDupRec=(x,list)=>x.dedupe?list.find(y=>y.id!==x.id&&y.type===x.type&&String(y.r||'')===String(x.r||'')&&nrm(y.nums)===nrm(x.nums)&&(x.dedupe==='trn'||y.date===x.date)):null;
const impNeedPh=(x,have)=>{if(!x.addPh)return false;const t=have[x.id]||impDupRec(x,recs);if(!t)return false;const ids=new Set((t.photos||[]).map(p=>p.id));return x.addPh.some(p=>!ids.has(p.id))};
function impCount(){const have=Object.fromEntries(recs.map(x=>[x.id,x]));return (impAll||[]).filter(x=>impNeedPh(x,have)||(!have[x.id]&&!impDup(x,recs))||(x.fix&&Object.keys(x.fix).some(k=>have[x.id][k]!==x.fix[k]))).length}
async function doImport(){
 const b=$('#impOld');if(b)b.disabled=true;
 try{const r=await fetch('import.json',{cache:'no-store'});const all=await r.json();
  let np=0;for(const c of all.filter(x=>x.type==='CABDOCS')){const cur=cabDocs[c.r];if(cur&&(!cur.plan||(c.geoPreset&&!cur.geoPreset))){const d=JSON.parse(JSON.stringify(cur));d.plan=d.plan||c.plan;if(c.geoPreset){d.geoPreset=c.geoPreset;const pf=(d.files||[]).filter(x=>x.kind==='plan').sort((x,y)=>(y.ver||'').localeCompare(x.ver||''))[0];if(pf&&!pf.geo)pf.geo=JSON.parse(JSON.stringify(c.geoPreset))}await saveCab(c.r,d);np++}}
  const list=all.filter(x=>x.type!=='CABDOCS'||!cabDocs[x.r]);const n=(await SBX.importJSON(list))+np;toast(n?t.x.impDone(n):t.x.impNone)}catch(e){toast(t.x.impErr)}
 impAll=null;render();
}
async function backupJSON(){await save(`journal-backup-${today()}.json`,new TextEncoder().encode(JSON.stringify(recs,null,1)))}
async function backupXls(){
 const lg=UI,x=L[lg]||L.it;try{await loadLib('lib/xlsx.mini.min.js')}catch(e){toast(t.libX);return}
 const rs=[...recs].sort((a,b)=>(a.date||'').localeCompare(b.date||''));
 const ws=XLSX.utils.aoa_to_sheet([exportHead(x),...exportRows({rs},x,lg)]);ws['!cols']=[8,10,12,10,24,14,8,5,5,6,8,10,30,22].map(w=>({wch:w}));
 const wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,ws,'Journal');
 await save(`journal-all-${today()}.xlsx`,new Uint8Array(XLSX.write(wb,{bookType:'xlsx',type:'array'})));
}
document.addEventListener('click',async e=>{const el=e.target.closest('#gpsHere,#mapMe,#syncNow,#logout,#impOld,#bakJ,#bakX');if(!el)return;
 if(el.id==='gpsHere')return gpsHere();
 if(el.id==='mapMe')return mapMe();
 if(el.id==='syncNow'){toast(t.x.pendQ(SBX.status().pending));await SBX.sync();toast(t.x.synced);return render()}
 if(el.id==='logout'){if(await ask(t.x.askOut))SBX.signOut();return}
 if(el.id==='impOld')return doImport();
 if(el.id==='bakJ')return backupJSON();
 if(el.id==='bakX')return backupXls();
});
window.addEventListener('sb-status',()=>{if(sheet&&sheet.hidden&&ready&&curView()!=='map')render()});
/* ---------- detail ---------- */
const sheet=$('#sheet');
let sheetMode=null;
function openSheet(html){sheet.innerHTML=html;sheet.hidden=false;sheet.scrollTop=0;document.body.style.overflow='hidden'}
function closeSheet(){sheet.hidden=true;sheet.innerHTML='';sheetMode=null;document.body.style.overflow=''}
const gmaps=(a,o)=>`https://www.google.com/maps?q=${(+a).toFixed(6)},${(+o).toFixed(6)}`;
function detail(id){
 const r=recs.find(x=>x.id===id);if(!r)return;sheetMode={d:id};
 const K=t.kv;
 const kv=[[K.date,fmtD(r.date)+(r.city?' · '+r.city:'')],[K.place,t.P[r.place]],[K.addr,r.address],[K.nums,r.nums],[K.r,rKey(r)?'AR'+rKey(r):''],[K.q,r.q?r.q+' Q':''],[K.ag,ag(r)?ag(r)+(r.ag?'':K.agAuto):''],[K.cables,r.cables],[K.cass,r.cassettes],[K.conn,r.conn],[K.st,t.S[r.status]],[K.flags,(r.flags||[]).join(', ')],[K.notes,r.notes],[K.who,r.who],[K.gps,r.lat?(+r.lat).toFixed(6)+', '+(+r.lng).toFixed(6):K.noGps]].filter(x=>x[1]);
 const ov=(x,y)=>{const A=nums(x.nums);for(const n of nums(y.nums))if(A.has(n))return true;return false};
 const links=r.type==='ROE'?recs.filter(m=>m.type==='MUFOLA'&&rKey(m)===rKey(r)&&rKey(r)&&ov(m,r)):r.type==='MUFOLA'?recs.filter(x=>x.type==='ROE'&&rKey(x)===rKey(r)&&rKey(r)&&ov(r,x)):[];
 const linkHtml=links.length?`<div><b style="font-size:15px">${esc(r.type==='ROE'?t.linkMuf:t.linkRoe)}</b>${links.map(x=>`<div class="node t-${esc(x.type)}" data-open="${esc(x.id)}" role="button" tabindex="0"><span class="tag">${esc(t.T[x.type])}</span><span>№ ${esc(x.nums)} ${esc(x.address||'')}</span><span class="x">${esc(fmtD(x.date))}</span></div>`).join('')}</div>`:'';
 openSheet(`<header class="top"><button class="btn" data-close>${esc(t.back)}</button><h2 style="flex:1" class="t-${esc(r.type)}"><span class="tag">${esc(t.T[r.type])}</span> ${esc(r.nums||'')}</h2></header>
 <div class="wrap" style="display:grid;gap:18px">
 ${(r.photos||[]).length?`<div class="gal">${r.photos.map(p=>`<figure><img src="${esc(p.url)}" alt="${esc(slotLabel(r.type,p.slot))}" loading="lazy"><figcaption>${esc(slotLabel(r.type,p.slot))}${p.lat?' · GPS':''}</figcaption></figure>`).join('')}</div>`:`<p class="note">${esc(t.noPh)}</p>`}
 <dl class="kv">${kv.map(([k,v])=>`<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>
 ${linkHtml}
 ${r.lat?`<a class="btn" style="display:flex;align-items:center;justify-content:center;text-decoration:none" href="${gmaps(r.lat,r.lng)}" target="_blank" rel="noopener">${esc(t.gmaps)}</a>`:''}
 </div><div class="bar"><button class="btn dang" data-del="${esc(r.id)}">${esc(t.del)}</button><button class="btn pri" data-edit="${esc(r.id)}">${esc(t.edit)}</button></div>`);
}
/* ---------- form ---------- */
let F=null;
function form(id){
 const src=id?recs.find(x=>x.id===id):null;
 F=src?JSON.parse(JSON.stringify(src)):{type:LS('lastType')||'ROE',date:today(),city:LS('city')||'',place:'',nums:'',r:LS('lastR')||'',q:'',ag:'',cables:'',cassettes:'',conn:'',status:'done',flags:[],notes:'',address:'',who:LS('who')||'',lat:'',lng:'',photos:[]};
 drawForm(!!src);
}
function drawForm(isEdit){
 sheetMode={f:isEdit};
 const f=F,Fx=t.f;
 const segT=Object.entries(t.T).map(([k,x])=>`<button type="button" class="t-${k}${f.type===k?' on':''}" data-ft="${k}">${esc(x)}</button>`).join('');
 const segP=Object.keys(PLACE_SHORT).map(k=>`<button type="button"${f.place===k?' class="on"':''} data-fp="${k}">${esc(t.P[k])}</button>`).join('');
 const segS=Object.entries(t.S).map(([k,x])=>`<button type="button"${f.status===k?' class="on"':''} data-fs="${k}">${esc(x)}</button>`).join('');
 const segF=FLAGS.map(x=>`<button type="button"${(f.flags||[]).includes(x)?' class="on"':''} data-ff="${esc(x)}">${esc(x)}${t.hint[x]?' <small>('+esc(t.hint[x])+')</small>':''}</button>`).join('');
 const phCard=slot=>{const ps=f.photos.filter(p=>p.slot===slot);return `<div class="ph"><b>${esc(slotLabel(f.type,slot))}</b>${ps.map(p=>`<img src="${esc(p.url)}" alt=""><span class="gps ${p.lat?'ok':'no'}">${esc(p.lat?t.gpsY:t.gpsN)}</span><button type="button" class="btn sm" data-phsave="${esc(p.id)}" title="${esc(t.x.galSave)}">⬇</button><button type="button" class="btn sm" data-rmph="${esc(p.id)}">${esc(t.rm)}</button>`).join('')}
  <label class="btn sm">${esc(t.shot)}<input type="file" accept="image/*" capture="environment" data-slot="${slot}"></label><label class="btn sm">${esc(t.gal)}<input type="file" accept="image/*" multiple data-slot="${slot}"></label></div>`};
 openSheet(`<header class="top"><button class="btn" data-close>✕</button><h2 style="flex:1">${esc(isEdit?t.editRec:t.newRec)}</h2></header>
 <form class="wrap f" id="frm" onsubmit="return false">
  <div class="seg types">${segT}</div>
  <div class="g2"><label>${esc(Fx.date)}<input class="in" type="date" name="date" value="${esc(f.date)}"></label><label>${esc(Fx.city)}<input class="in" name="city" value="${esc(f.city)}" placeholder="Valdagno"></label></div>
  <div><b style="font-size:15px">${esc(Fx.place)}</b><div class="seg" style="margin-top:4px">${segP}</div></div>
  <label>${esc(Fx.addr)}<input class="in" name="address" value="${esc(f.address)}" placeholder="Via Roma 12"></label>
  <div class="g3"><label>${esc(Fx.nums)}<input class="in" name="nums" value="${esc(f.nums)}" placeholder="${esc(Fx.numsPh)}"></label><label>${esc(Fx.r)}<input class="in" name="r" value="${esc(f.r)}" placeholder="28" inputmode="numeric"></label><label>${esc(Fx.q)}<input class="in" name="q" value="${esc(f.q)}" inputmode="numeric" placeholder="${f.type==='ROE'&&f.nums?nums(f.nums).size:''}"></label></div>
  <label>${esc(Fx.ag)}<input class="in" name="ag" value="${esc(f.ag)}" inputmode="numeric" placeholder="${f.q?(+f.q)*4:''}"></label>
  <p class="note" id="agNote">${esc(Fx.agNote(+f.q||0))}</p>
  ${f.type!=='ROE'?`<div class="g3"><label>${esc(f.type==='MUFOLA'?Fx.cabM:Fx.cabA)}<input class="in" name="cables" value="${esc(f.cables)}" inputmode="numeric"></label><label>${esc(Fx.cass)}<input class="in" name="cassettes" value="${esc(f.cassettes)}" inputmode="numeric"></label>${f.type==='ARMADIO'?`<label>${esc(Fx.conn)}<input class="in" name="conn" value="${esc(f.conn)}" inputmode="numeric"></label>`:''}</div>`:''}
  <div><b style="font-size:15px">${esc(Fx.photos)}</b><p class="note" style="margin:2px 0 8px">${esc(Fx.phNote)}</p><div class="photos">${SLOTS[f.type].map(phCard).join('')}${phCard('extra')}</div></div>
  <div><label>${esc(Fx.coords)}<input class="in" name="coords" value="${f.lat?esc((+f.lat).toFixed(6)+', '+(+f.lng).toFixed(6)):''}" placeholder="${esc(Fx.coordsPh)}"></label><button type="button" class="btn" id="gpsHere" style="margin-top:6px;width:100%">${esc(t.x.gpsBtn)}</button></div>
  <div><b style="font-size:15px">${esc(Fx.st)}</b><div class="seg" style="margin-top:4px">${segS}</div></div>
  <div><b style="font-size:15px">${esc(Fx.flags)}</b><div class="seg" style="margin-top:4px">${segF}</div></div>
  <label>${esc(Fx.notes)}<textarea class="in" name="notes" placeholder="${esc(Fx.notesPh)}">${esc(f.notes)}</textarea></label>
  <label>${esc(Fx.who)}<input class="in" name="who" value="${esc(f.who)}" placeholder="${esc(Fx.whoPh)}"></label>
 </form><div class="bar"><button class="btn" data-close>${esc(t.cancel)}</button><button class="btn pri" id="saveRec">${esc(t.save)}</button></div>`);
}
function readForm(){const fm=$('#frm');if(!fm)return;for(const el of fm.elements){if(el.name&&el.name!=='coords')F[el.name]=el.value.trim()}
 const c=fm.elements.coords.value.trim();const m=c.match(/(-?\d{1,2}\.\d+)\s*[, ]\s*(-?\d{1,3}\.\d+)/);if(m){F.lat=+m[1];F.lng=+m[2]}else if(!c){F.lat='';F.lng=''}}
async function saveRec(){
 readForm();const f=F;
 if(f.type==='ROE'&&!f.q&&f.nums){f.q=String(nums(f.nums).size)}
 if(!f.lat){const p=f.photos.find(p=>p.lat);if(p){f.lat=p.lat;f.lng=p.lng}}
 f.r=rKey(f);f.updated=Date.now();
 LS('who',f.who);LS('city',f.city);LS('lastType',f.type);LS('lastR',f.r);
 const btn=$('#saveRec');btn.disabled=true;btn.textContent=t.saving;
 try{
  if(!f.id){f.id='j'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);f.created=Date.now()}
  const {id,...body}=f;
  if(db){await db.collection('jobs').doc(id).set(body)}else{const i=recs.findIndex(r=>r.id===id);if(i>=0)recs[i]=f;else recs.push(f);LS('jobs',JSON.stringify(recs))}
  closeSheet();toast(t.saved);render();
 }catch(e){btn.disabled=false;btn.textContent=t.save;toast(e&&e.code==='quota_exceeded'?t.full:t.saveErr)}
}
/* ---------- photos: EXIF GPS + resize + upload ---------- */
function exifGPS(buf){
 try{const v=new DataView(buf);if(v.getUint16(0)!==0xFFD8)return null;let o=2;
  while(o<v.byteLength-4){const mk=v.getUint16(o),len=v.getUint16(o+2);if(mk===0xFFE1&&v.getUint32(o+4)===0x45786966){const tb=o+10,le=v.getUint16(tb)===0x4949;
    const u16=p=>v.getUint16(tb+p,le),u32=p=>v.getUint32(tb+p,le);
    const ifd=p=>{const n=u16(p),e={};for(let i=0;i<n;i++){const q=p+2+i*12;e[u16(q)]={type:u16(q+2),cnt:u32(q+4),off:q+8}}return e};
    const i0=ifd(u32(4));if(!i0[0x8825])return null;const g=ifd(u32(i0[0x8825].off));
    const rat=e=>{const p=u32(e.off);const r=k=>u32(p+k*8)/(u32(p+k*8+4)||1);return r(0)+r(1)/60+r(2)/3600};
    const ref=e=>String.fromCharCode(v.getUint8(tb+e.off));
    if(!g[2]||!g[4])return null;let la=rat(g[2]),lo=rat(g[4]);if(g[1]&&ref(g[1])==='S')la=-la;if(g[3]&&ref(g[3])==='W')lo=-lo;
    return (la||lo)?{lat:+la.toFixed(6),lng:+lo.toFixed(6)}:null}
   if((mk&0xFF00)!==0xFF00)break;o+=2+len}}catch(e){}
 return null;
}
async function shrink(file,lines){
 let bmp;try{bmp=await createImageBitmap(file,{imageOrientation:'from-image'})}catch(e){bmp=await new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=URL.createObjectURL(file)})}
 const w=bmp.width,h=bmp.height,s=Math.min(1,(lines?2000:1600)/Math.max(w,h));const c=document.createElement('canvas');c.width=Math.round(w*s);c.height=Math.round(h*s);const x=c.getContext('2d');x.drawImage(bmp,0,0,c.width,c.height);
 if(lines&&lines.length)drawStamp(x,c.width,c.height,lines);
 return new Promise(ok=>c.toBlob(ok,'image/jpeg',.85));
}
/* плашка как у GPS Map Camera: R/номера/слот, адрес, координаты, дата */
function drawStamp(x,w,h,lines){
 const fs=Math.max(15,Math.round(Math.min(w,h)*0.032)),lh=Math.round(fs*1.35),pad=Math.round(fs*0.7);
 const bh=pad*2+lh*lines.length,by=h-bh-Math.round(fs*0.6),bx=Math.round(fs*0.6),bw=w-bx*2;
 x.fillStyle='rgba(0,0,0,.55)';if(x.roundRect){x.beginPath();x.roundRect(bx,by,bw,bh,fs*0.6);x.fill()}else x.fillRect(bx,by,bw,bh);
 x.textBaseline='top';
 lines.forEach((l,i)=>{x.font=`${i===0?'700 ':'400 '}${i===0?Math.round(fs*1.15):fs}px system-ui,-apple-system,Roboto,sans-serif`;x.fillStyle='#fff';
  let t=String(l);while(x.measureText(t).width>bw-pad*2&&t.length>4)t=t.slice(0,-2)+'…';x.fillText(t,bx+pad,by+pad+lh*i+(i===0?-Math.round(fs*0.08):0))});
}
const addrCache={},addrCity={};
async function revGeo(lat,lng){
 const k=(+lat).toFixed(4)+','+(+lng).toFixed(4);if(addrCache[k])return addrCache[k];
 try{const ctl=new AbortController();setTimeout(()=>ctl.abort(),4000);
  const r=await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=18&accept-language=it&lat=${lat}&lon=${lng}`,{signal:ctl.signal});const j=await r.json();const ad=j.address||{};
  const s=[[ad.road,ad.house_number].filter(Boolean).join(' '),ad.village||ad.suburb||ad.hamlet,ad.town||ad.city||ad.municipality,ad.postcode].filter(Boolean).join(', ');
  addrCity[k]=[ad.town||ad.city||ad.municipality||ad.village,ad.state].filter(Boolean).join(', ');
  return addrCache[k]=s||j.display_name||'';
 }catch(e){return ''}
}
function stampLines(f,slot,gps,addr,ts){
 const d=new Date(ts),tz=-d.getTimezoneOffset(),tzs=`GMT${tz>=0?'+':'-'}${pad(Math.floor(Math.abs(tz)/60))}:${pad(Math.abs(tz)%60)}`;
 const I=I18N.it,sl=slot?(slot==='extra'?I.slot.extra:(I.slot[f.type]||{})[slot]||''):'';const work=[rKey(f)?'AR'+rKey(f):'',f.type==='OTHER'?'':(I.T[f.type]||f.type),f.nums,sl].filter(Boolean).join(' · ');
 const city=(gps&&addrCity[(+gps.lat).toFixed(4)+','+(+gps.lng).toFixed(4)])||f.city||'';
 return [city||work||'—',addr||f.address||'',city?work:'',gps?`Lat ${(+gps.lat).toFixed(6)}, Long ${(+gps.lng).toFixed(6)}`:'GPS —',d.toLocaleDateString('it-IT',{weekday:'short',day:'2-digit',month:'2-digit',year:'numeric'})+' '+pad(d.getHours())+':'+pad(d.getMinutes())+' '+tzs,LS('company')?'Ditta: '+LS('company'):'',gps?`maps.google.com/?q=${(+gps.lat).toFixed(6)},${(+gps.lng).toFixed(6)}`:''].filter(Boolean);
}
const isIOS=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const b64=blob=>new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(String(r.result).split(',')[1]);r.onerror=no;r.readAsDataURL(blob)});
async function natSave(blob,name){const res=NAT.saveJpeg(await b64(blob),name);if(res!=='ok')throw new Error(res);return true}
async function toGallery(blob,name){
 if(NAT){try{await natSave(blob,name);toast('✓ Галерея → Giunti');return true}catch(e){toast('Галерея: '+(e.message||e));return false}}
 const file=new File([blob],name,{type:'image/jpeg'});
 if(navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file]});return true}catch(e){if(e&&e.name==='AbortError')return false}}
 const u=URL.createObjectURL(blob);const el=document.createElement('a');el.href=u;el.download=name;document.body.appendChild(el);el.click();el.remove();setTimeout(()=>URL.revokeObjectURL(u),30000);return true;
}
const phName=(f,p)=>{const n=String(f.nums||'').replace(/[:\/\\]/g,'-').replace(/\s+/g,'');const d=new Date(p.ts||Date.now());
 return [rKey(f)?'AR'+rKey(f):'AR-',(f.type==='MUFOLA'?'MUF':f.type==='ARMADIO'?'ARM':f.type==='ROE'?'ROE':'ALTRO')+n,today(),(p.slot==='extra'?'extra':((SLOTN[f.type]||{})[p.slot]||p.slot||'foto')),pad(d.getHours())+pad(d.getMinutes())+pad(d.getSeconds())].join('_')+'.jpg'};
/* EXIF в сжатое фото: GPS, время съёмки, описание (canvas их теряет) */
function exifBlock(o){
 const ents={0:[],exif:[],gps:[]};const ascii=s=>{const b=new TextEncoder().encode(String(s));const a=new Uint8Array(b.length+1);a.set(b);return a};
 const rat=v=>{const d=Math.abs(v),D=Math.floor(d),m=Math.floor((d-D)*60),s=Math.round(((d-D)*60-m)*60*1000);return[[D,1],[m,1],[s,1000]]};
 if(o.desc)ents[0].push([0x010E,2,ascii(o.desc)]);
 if(o.dt)ents.exif.push([0x9003,2,ascii(o.dt)]);
 if(o.lat!==''&&o.lat!=null&&!isNaN(+o.lat)){ents.gps.push([0,1,new Uint8Array([2,3,0,0])],[1,2,ascii(+o.lat<0?'S':'N')],[2,5,rat(+o.lat)],[3,2,ascii(+o.lng<0?'W':'E')],[4,5,rat(+o.lng)])}
 const size=e=>e[1]===5?24:e[2].length;
 const ifdLen=l=>2+l.length*12+4+l.reduce((s,e)=>s+(size(e)>4?size(e)+(size(e)&1):0),0);
 const has={exif:ents.exif.length>0,gps:ents.gps.length>0};
 if(has.exif)ents[0].push([0x8769,4,0]);if(has.gps)ents[0].push([0x8825,4,0]);
 ents[0].sort((a,b)=>a[0]-b[0]);
 const off0=8,offE=off0+ifdLen(ents[0]),offG=offE+(has.exif?ifdLen(ents.exif):0);const total=offG+(has.gps?ifdLen(ents.gps):0);
 const buf=new ArrayBuffer(total),dv=new DataView(buf),u8=new Uint8Array(buf);
 u8.set([0x49,0x49,42,0]);dv.setUint32(4,8,true);
 const write=(list,at)=>{dv.setUint16(at,list.length,true);let data=at+2+list.length*12+4;list.forEach((e,i)=>{const p=at+2+i*12;const [tag,type,val]=e;dv.setUint16(p,tag,true);dv.setUint16(p+2,type,true);
   if(tag===0x8769||tag===0x8825){dv.setUint32(p+4,1,true);dv.setUint32(p+8,tag===0x8769?offE:offG,true);return}
   if(type===5){dv.setUint32(p+4,3,true);dv.setUint32(p+8,data,true);val.forEach(([n,d],k)=>{dv.setUint32(data+k*8,n,true);dv.setUint32(data+k*8+4,d,true)});data+=24;return}
   dv.setUint32(p+4,val.length,true);if(val.length<=4)u8.set(val,p+8);else{dv.setUint32(p+8,data,true);u8.set(val,data);data+=val.length+(val.length&1)}});dv.setUint32(at+2+list.length*12,0,true)};
 write(ents[0],off0);if(has.exif)write(ents.exif,offE);if(has.gps)write(ents.gps,offG);
 const head=new Uint8Array(10);head.set([0xFF,0xE1]);new DataView(head.buffer).setUint16(2,total+8);head.set([0x45,0x78,0x69,0x66,0,0],4);
 const out=new Uint8Array(10+total);out.set(head);out.set(u8,10);return out;
}
async function withExif(blob,o){
 try{const b=new Uint8Array(await blob.arrayBuffer());if(b[0]!==0xFF||b[1]!==0xD8)return blob;
  let i=2;if(b[2]===0xFF&&b[3]===0xE0)i=4+((b[4]<<8)|b[5]);   // убираем JFIF APP0
  return new Blob([b.subarray(0,2),exifBlock(o),b.subarray(i)],{type:'image/jpeg'});
 }catch(e){return blob}
}
const exifDT=ms=>{const d=new Date(ms);return `${d.getFullYear()}:${pad(d.getMonth()+1)}:${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`};
/* ---------- распознавание наклейки ROE «12 / 41» (Tesseract, в телефоне, без сервера) ---------- */
let ocrW=null;
async function ocrWorker(){
 if(ocrW)return ocrW;
 return ocrW=(async()=>{await loadLib('lib/tess/tesseract.min.js');
  const w=await Tesseract.createWorker('eng',1,{workerPath:new URL('lib/tess/worker.min.js',location.href).href,corePath:new URL('lib/tess/core',location.href).href,langPath:new URL('lib/tess/lang',location.href).href,gzip:true});
  await w.setParameters({tessedit_char_whitelist:'0123456789',tessedit_pageseg_mode:'11'});return w})().catch(e=>{ocrW=null;throw e});
}
async function readSticker(file){
 const w=await ocrWorker();
 let bmp;try{bmp=await createImageBitmap(file,{imageOrientation:'from-image'})}catch(e){return null}
 const s=Math.min(1,1200/Math.max(bmp.width,bmp.height));const c=document.createElement('canvas');c.width=Math.round(bmp.width*s);c.height=Math.round(bmp.height*s);
 const x=c.getContext('2d');x.drawImage(bmp,0,0,c.width,c.height);
 const r=await w.recognize(c,{},{blocks:true});const ws=[];
 for(const b of r.data.blocks||[])for(const p of b.paragraphs)for(const l of p.lines)for(const wd of l.words){const tx=wd.text.trim();if(/^\d{1,3}$/.test(tx)&&wd.confidence>=70)ws.push({t:tx,c:wd.confidence,...wd.bbox})}
 let best=null;
 for(const a of ws)for(const b of ws){if(a===b)continue;const ha=a.y1-a.y0,hb=b.y1-b.y0;
  if(b.y0<=a.y0||Math.abs(a.x0-b.x0)>Math.max(ha,hb)*1.2||b.y0-a.y1>Math.max(ha,hb)*1.2||Math.abs(ha-hb)>Math.max(ha,hb)*0.5)continue;
  const sc=a.c+b.c;if(!best||sc>best.sc)best={r:a.t,n:b.t,sc}}
 if(best)return {r:best.r,n:best.n};
 // второй проход: одна цифра найдена уверенно, ищем вторую строкой ниже или выше
 const one=ws.filter(w=>w.c>=85).sort((p,q)=>q.c-p.c)[0];if(!one)return null;
 const h=one.y1-one.y0;
 const line=async(y0)=>{const cx=Math.max(0,one.x0-h),cw=Math.min(c.width-cx,one.x1-one.x0+2*h),cy=Math.max(0,y0),ch=Math.min(c.height-cy,Math.round(h*1.6));if(cw<4||ch<4)return null;
  const z=document.createElement('canvas');z.width=cw*3;z.height=ch*3;const zx=z.getContext('2d');zx.fillStyle='#fff';zx.fillRect(0,0,z.width,z.height);zx.drawImage(c,cx,cy,cw,ch,0,0,z.width,z.height);
  await w.setParameters({tessedit_pageseg_mode:'7'});try{const q=await w.recognize(z);const tx=(q.data.text||'').replace(/\D/g,'');return /^\d{1,3}$/.test(tx)&&q.data.confidence>=60?tx:null}finally{await w.setParameters({tessedit_pageseg_mode:'11'})}};
 const below=await line(one.y1+Math.round(h*0.05));if(below)return {r:one.t,n:below};
 const above=await line(one.y0-Math.round(h*1.65));if(above)return {r:above,n:one.t};
 return null;
}
const OX={ru:{found:(r,n)=>`На наклейке: AR${r}, № ${n}. Подставить в запись?`,exist:(l,d)=>`Уже есть запись: ${l} от ${d}. Добавить фото туда?`,load:'Читаю наклейку…',btn:'🔎 Распознать наклейки',run:(i,n)=>`Распознаю: ${i} из ${n}`,tag:'наклейка'},
 it:{found:(r,n)=>`Etichetta: AR${r}, n. ${n}. Inserire nel lavoro?`,exist:(l,d)=>`Esiste già: ${l} del ${d}. Aggiungere le foto lì?`,load:'Leggo l\'etichetta…',btn:'🔎 Leggi le etichette',run:(i,n)=>`Lettura: ${i} di ${n}`,tag:'etichetta'},
 en:{found:(r,n)=>`Label says: AR${r}, no. ${n}. Fill it in?`,exist:(l,d)=>`A job already exists: ${l} from ${d}. Add the photos there?`,load:'Reading the label…',btn:'🔎 Read labels',run:(i,n)=>`Reading: ${i} of ${n}`,tag:'label'}};
const ox=()=>OX[UI]||OX.ru;
const numsHas=(nums,n)=>String(nums||'').split(/[-,;\s]+/).some(p=>{const m=p.match(/^(\d+)(?::(\d+))?$/);return m&&+n>=+m[1]&&+n<=+(m[2]||m[1])});
function findByLabel(r,n,day){
 const c=recs.filter(x=>x.type==='ROE'&&rNum(x)===String(+r)&&numsHas(x.nums,n)).sort((p,q)=>(String(q.city||'')===(LS('city')||'')?1:0)-(String(p.city||'')===(LS('city')||'')?1:0));
 return c.find(x=>x.date===day)||c.sort((a,b)=>(b.date||'').localeCompare(a.date||''))[0]||null;
}
/* камера на нижней панели: только снимаем (плашка, GPS, наклейка как подсказка), разбор потом в «Разобрать фото» */
let inbox=null;const inboxId=()=>'inbox-'+String((window.SBX&&SBX.status().email)||'local').replace(/[^a-z0-9]/gi,'_');
let camQ=Promise.resolve(),camBusy=0;
function camBadge(){const el=$('#camN');if(!el)return;const n=((inbox&&inbox.photos)||[]).length+camBusy;el.hidden=!n;el.textContent=n}
const GLX={ru:{h:'Снимки камеры в телефоне',n:(a,b)=>`Не сохранено в телефон: ${a} из ${b}.`,dl:n=>`⬇ Сохранить в телефон (${n})`,sh:n=>`Отправить в Google Фото (${n})`,ok:n=>`Сохранено: ${n}. Файлы в папке «Download».`,tip:'Чтобы они сами попадали в Google Фото: Google Фото → Настройки → Резервное копирование → Папки на устройстве → включить «Download».',none:'Все снимки уже сохранены.',shTip:'Откроется окно «Поделиться»: выбери «Google Фото» (Загрузить в Фото) или «Галерея». За раз до 10 снимков.',again:'↺ Сохранить все заново'},
it:{h:'Foto della fotocamera nel telefono',n:(a,b)=>`Non salvate nel telefono: ${a} di ${b}.`,dl:n=>`⬇ Salva nel telefono (${n})`,sh:n=>`Invia a Google Foto (${n})`,ok:n=>`Salvate: ${n}. File nella cartella «Download».`,tip:'Per averle in Google Foto: Google Foto → Impostazioni → Backup → Cartelle del dispositivo → attiva «Download».',none:'Tutte le foto sono già salvate.',shTip:'Si apre «Condividi»: scegli «Google Foto» (Carica su Foto) o «Galleria». Fino a 10 foto per volta.',again:'↺ Salva di nuovo tutte'},
en:{h:'Camera shots on the phone',n:(a,b)=>`Not saved to the phone: ${a} of ${b}.`,dl:n=>`⬇ Save to phone (${n})`,sh:n=>`Send to Google Photos (${n})`,ok:n=>`Saved: ${n}. Files are in «Download».`,tip:'To get them into Google Photos: Google Photos → Settings → Backup → Device folders → turn on «Download».',none:'All shots are saved.',shTip:'The Share sheet opens: pick «Google Photos» (Upload to Photos) or «Gallery». Up to 10 shots at a time.',again:'↺ Save all again'}};
const glx=()=>GLX[UI]||GLX.ru;
const galTodo=()=>((inbox&&inbox.photos)||[]).filter(p=>!p.gal);
function galBlock(){const L=glx();const all=(inbox&&inbox.photos)||[];if(!all.length)return '';const n=galTodo().length;if(n)setTimeout(()=>galFiles(galTodo()).catch(()=>{}),300);
 return `<div style="margin-top:12px;display:grid;gap:8px"><b>${esc(L.h)}</b><p class="note">${esc(n?L.n(n,all.length):L.none)}</p>
 ${n&&NAT?`<button class="btn pri" id="galNat">⬇ В Галерею (${n})</button>`:''}${n&&!NAT?`${navigator.canShare?`<button class="btn pri" id="galShare">${esc(L.sh(Math.min(n,10)))}</button><p class="note">${esc(L.shTip)}</p>`:''}<button class="btn" id="galAll">${esc(L.dl(Math.min(n,6)))}</button>`:''}<button class="btn sm" id="galReset" style="justify-self:start">${esc(L.again)}</button>${galBad().length?`<button class="btn sm" id="galDelBad" style="justify-self:start;color:#c0392b">🗑 Удалить снимки, которые не открываются (${galBad().length})</button>`:''}<p class="note">${esc(L.tip)}</p></div>`}
async function galMark(ids){if(!inbox||!ids.length)return;const cur=JSON.parse(JSON.stringify(inbox));delete cur.id;for(const p of cur.photos||[])if(ids.includes(p.id))p.gal=1;cur.updated=Date.now();inbox={id:inboxId(),...cur};await db.collection('jobs').doc(inboxId()).set(cur)}
const galCache={},galTried=new Set();async function galFiles(ps){const out=[];for(const p of ps){if(galCache[p.id]){out.push({p,file:galCache[p.id]});continue}try{const b=await gBlob(p);const f0={r:p.lab?String(+p.lab.r):'',type:p.lab?'ROE':'OTHER',nums:p.lab?p.lab.n:''};galCache[p.id]=new File([b],phName(f0,{slot:'extra',ts:p.ts}),{type:'image/jpeg'});out.push({p,file:galCache[p.id]})}catch(e){console.warn('gal',e);if(!galTried.has(p.id)){galTried.add(p.id);clearTimeout(galFiles.t);galFiles.t=setTimeout(()=>{if(location.hash==='#set')render()},500)}}}return out}
document.addEventListener('click',async e=>{if(!e.target.closest('#galNat'))return;e.preventDefault();const ps=galTodo();const fs=await galFiles(ps);const done=[];for(const x of fs){try{await natSave(x.file,x.file.name);done.push(x.p.id)}catch(err){toast('Галерея: '+(err.message||err));break}}await galMark(done);toast('✓ Галерея: '+done.length);render()});
const galBad=()=>((inbox&&inbox.photos)||[]).filter(p=>galTried.has(p.id)&&!galCache[p.id]);
document.addEventListener('click',async e=>{if(!e.target.closest('#galDelBad')||!inbox)return;e.preventDefault();const bad=new Set(galBad().map(p=>p.id));if(!bad.size)return;
 const cur=JSON.parse(JSON.stringify(inbox));delete cur.id;cur.photos=(cur.photos||[]).filter(p=>!bad.has(p.id));cur.updated=Date.now();inbox={id:inboxId(),...cur};await db.collection('jobs').doc(inboxId()).set(cur);camBadge();toast('Удалено: '+bad.size);render()});
document.addEventListener('click',async e=>{if(!e.target.closest('#galReset')||!inbox)return;e.preventDefault();const cur=JSON.parse(JSON.stringify(inbox));delete cur.id;for(const p of cur.photos||[])delete p.gal;cur.updated=Date.now();inbox={id:inboxId(),...cur};await db.collection('jobs').doc(inboxId()).set(cur);render()});
document.addEventListener('click',async e=>{const el=e.target.closest('#galAll,#galShare');if(!el)return;e.preventDefault();const L=glx();const ps=galTodo().slice(0,el.id==='galShare'?10:6);if(!ps.length)return;
 const miss=ps.filter(p=>!galCache[p.id]&&!galTried.has(p.id));
 if(miss.length){toast('⏳ '+ps.length+'…');await galFiles(ps);miss.forEach(p=>galTried.add(p.id));if(location.hash==='#set')render();const fs=ps.filter(p=>galCache[p.id]);if(!fs.length){toast('Эти снимки не найдены ни в телефоне, ни в базе');return}toastBtn('✓ '+fs.length,el.textContent.replace(/\(\d+\)/,'('+fs.length+')'),()=>document.getElementById(el.id)&&document.getElementById(el.id).click());return}
 const ok=ps.filter(p=>galCache[p.id]);if(!ok.length){toast('Эти снимки не найдены ни в телефоне, ни в базе');return}
 if(el.id==='galShare'){const fs=await galFiles(ok);
  try{await navigator.share({files:fs.map(x=>x.file)});await galMark(fs.map(x=>x.p.id));toast(L.ok(fs.length).split('.')[0]);render()}catch(err){if(!(err&&err.name==='AbortError'))toast(String(err&&err.message||err))}return}
 let n=0;for(const x of await galFiles(ok)){const u=URL.createObjectURL(x.file);const a=document.createElement('a');a.href=u;a.download=x.file.name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000);n++;await new Promise(r=>setTimeout(r,400))}
 const done=ok.slice(0,n).map(p=>p.id);await galMark(done);toast(L.ok(n));render()});
async function camShot(file){
 camBusy++;camBadge();
 try{const buf=await file.arrayBuffer();let gps=exifGPS(buf);
  if(!gps){try{const h=await locate();gps={lat:+h.latitude.toFixed(6),lng:+h.longitude.toFixed(6)}}catch(e){}}
  const lab=await Promise.race([readSticker(file).catch(()=>null),new Promise(ok=>setTimeout(()=>ok(null),25000))]);
  const addr=gps&&navigator.onLine?await revGeo(gps.lat,gps.lng):'';const ts=Date.now();
  const f0={r:lab?String(+lab.r):'',type:lab?'ROE':'OTHER',nums:lab?lab.n:'',address:''};
  let blob=await shrink(file,stampLines(f0,'',gps,addr,ts));blob=await withExif(blob,{lat:gps?gps.lat:'',lng:gps?gps.lng:'',dt:exifDT(ts),desc:'Giunti'+(lab?` AR${+lab.r} ROE ${lab.n}`:'')});
  const nm=phName(f0,{slot:'extra',ts});
  const a=await assets.upload(blob);galCache[a.id]=new File([blob],nm,{type:'image/jpeg'});if(window.SBX&&SBX.cachePut)SBX.cachePut('gal:'+a.id,blob).catch(()=>{});
  const cur=JSON.parse(JSON.stringify(inbox||{photos:[]}));delete cur.id;cur.type='INBOX';cur.photos=cur.photos||[];
  cur.photos.push({id:a.id,url:a.url||('/_blob/'+a.id),lat:gps?gps.lat:'',lng:gps?gps.lng:'',ts,addr,lab:lab||null,slot:'extra'});cur.updated=Date.now();
  inbox={id:inboxId(),...cur};await db.collection('jobs').doc(inboxId()).set(cur);
  if(NAT){let ok=false;try{ok=await natSave(blob,nm)}catch(e){toast('Галерея: '+(e.message||e))}if(ok){await galMark([a.id]);toast(t.x.camOk(lab?`AR${+lab.r} · ${lab.n}`:'')+' · ✓ Галерея')}}
  else if(LS('galAuto')!=='0')toastBtn(t.x.camOk(lab?`AR${+lab.r} · ${lab.n}`:''),'⬇ '+t.x.galSave,()=>toGallery(blob,nm).then(ok=>ok&&galMark([a.id])));else toast(t.x.camOk(lab?`AR${+lab.r} · ${lab.n}`:''));
  if(gOk())setTimeout(gSync,2000);
 }catch(e){console.warn('cam',e);toast(t.uplErr)}finally{camBusy--;camBadge()}
}
document.addEventListener('change',e=>{if(e.target.id!=='camIn')return;const f=e.target.files&&e.target.files[0];e.target.value='';if(!f)return;
 if(!assets||!db){toast(t.noAssets);return}camQ=camQ.then(()=>camShot(f))});
async function addPhotos(input){
 const files=[...input.files];const slot=input.dataset.slot;const cam=input.cam!==undefined?input.cam:input.hasAttribute('capture');if(!files.length)return;
 if(!assets){toast(t.noAssets);return}
 readForm();let n=0,noGps=0,here=null;
 for(const file of files){toast(t.upl(++n,files.length));
  try{const buf=await file.arrayBuffer();let gps=exifGPS(buf);const info=exifInfo(buf.slice(0,262144))||{};let src=gps?'exif':'';
   const fresh=cam||(Date.now()-(file.lastModified||0)<15*60000);
   // iPhone (Safari) убирает GPS из снимка: берём координаты телефона в момент съёмки
   if(!gps&&fresh){try{here=here||await locate();gps={lat:+here.latitude.toFixed(6),lng:+here.longitude.toFixed(6)};src='tel'}catch(e){}}
   if(!gps&&F.lat){gps={lat:F.lat,lng:F.lng};src='rec'}
   const ts=info.ts||(fresh?Date.now():file.lastModified||Date.now());
   if(!input.noOcr&&n===1&&(slot==='out'||cam)&&(F.type==='ROE'||!F.nums)){try{toast(ox().load);const lab=await readSticker(file);
     if(lab&&!(rKey(F)===String(+lab.r)&&numsHas(F.nums,lab.n))&&await ask(ox().found(+lab.r,lab.n))){
      const ex=!recs.find(r=>r.id===F.id)&&findByLabel(lab.r,lab.n,F.date);
      if(ex&&await ask(ox().exist(recLabel(ex),fmtD(ex.date)))){const keep=F.photos;F=JSON.parse(JSON.stringify(ex));F.photos=[...(F.photos||[]),...keep]}
      else{F.type='ROE';F.r=String(+lab.r);F.nums=lab.n;if(!F.q)F.q='1'}}}catch(e){console.warn('ocr',e)}}
   const addr=cam&&gps&&navigator.onLine?await revGeo(gps.lat,gps.lng):'';if(cam&&addr&&!F.address){F.address=addr}
   let blob=await shrink(file,cam?stampLines(F,slot,gps,addr,ts):null);blob=await withExif(blob,{lat:gps?gps.lat:'',lng:gps?gps.lng:'',dt:exifDT(ts),desc:'Giunti '+[rKey(F)?'AR'+rKey(F):'',F.type,F.nums].filter(Boolean).join(' ')});
   const a=await assets.upload(blob);
   F.photos.push({slot,id:a.id,url:a.url||('/_blob/'+a.id),lat:gps?gps.lat:'',lng:gps?gps.lng:'',gsrc:src,ts});
   if(cam&&LS('galAuto')!=='0'){const p0=F.photos[F.photos.length-1];if(!isIOS)toGallery(blob,phName(F,p0));else toast(t.x.galIos)}
   if(gps&&src!=='rec'&&!F.lat){F.lat=gps.lat;F.lng=gps.lng}if(!gps||src==='rec')noGps++;
  }catch(e){console.warn(e);toast(t.uplErr)}}
 drawForm(!!recs.find(r=>r.id===F.id));
 toast(t.phDone(noGps));
}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-phsave]');if(!b)return;e.preventDefault();
 const p=(F&&F.photos||[]).find(x=>x.id===b.dataset.phsave);if(!p)return;
 try{const blob=await (await fetch(p.url)).blob();await toGallery(blob,phName(F,p))}catch(err){toast(t.uplErr)}});
/* ---------- events ---------- */
document.addEventListener('click',async e=>{
 const el=e.target.closest('[data-open],[data-close],[data-edit],[data-del],[data-ft],[data-fp],[data-fs],[data-ff],[data-rmph],#add,#saveRec,#pdf,#xls');if(!el)return;
 if(el.id==='add')return form();
 if(el.id==='saveRec')return saveRec();
 if(el.id==='pdf')return doPdf();
 if(el.id==='xls')return doXls();
 if(el.dataset.open)return detail(el.dataset.open);
 if('close' in el.dataset)return closeSheet();
 if(el.dataset.edit)return form(el.dataset.edit);
 if(el.dataset.del){if(!await ask(t.askDel))return;const id=el.dataset.del;try{if(db)await db.collection('jobs').doc(id).delete();else{recs=recs.filter(r=>r.id!==id);LS('jobs',JSON.stringify(recs))}closeSheet();render();toast(t.deleted)}catch(err){toast(t.delErr)}return}
 readForm();
 if(el.dataset.ft){F.type=el.dataset.ft}
 if(el.dataset.fp){F.place=F.place===el.dataset.fp?'':el.dataset.fp}
 if(el.dataset.fs){F.status=el.dataset.fs}
 if(el.dataset.ff){const s=new Set(F.flags||[]);s.has(el.dataset.ff)?s.delete(el.dataset.ff):s.add(el.dataset.ff);F.flags=[...s]}
 if(el.dataset.rmph){F.photos=F.photos.filter(p=>p.id!==el.dataset.rmph)}
 const y=sheet.scrollTop;drawForm(!!recs.find(r=>r.id===F.id));sheet.scrollTop=y;
});
document.addEventListener('keydown',e=>{if(e.key==='Enter'){const el=e.target.closest('[data-open]');if(el)detail(el.dataset.open)}if(e.key==='Escape'&&!sheet.hidden)closeSheet()});
document.addEventListener('change',e=>{const el=e.target;
 if(el.matches('input[type=file][data-slot]'))return addPhotos(el);
 if(el.id==='ui'){UI=el.value;t=I18N[UI];LS('ui',UI);applyUI();route();
  if(sheetMode&&sheetMode.d)detail(sheetMode.d);else if(sheetMode&&'f' in sheetMode){readForm();const y=sheet.scrollTop;drawForm(sheetMode.f);sheet.scrollTop=y}return}
 if(el.id==='fType'){st.type=el.value;render()}if(el.id==='fR'){st.r=el.value;render()}if(el.id==='fSt'){st.status=el.value;render()}if(el.id==='fM'){st.month=el.value;render()}
 if(el.id==='repM'){st.repMonth=el.value||today().slice(0,7);render()}if(el.id==='lang'){st.lang=el.value;LS('lang',el.value)}
 if(el.id==='mapR'){st.mapR=el.value;render()}
});
let qT;document.addEventListener('input',e=>{const el=e.target;
 if(el.id==='q'){clearTimeout(qT);qT=setTimeout(()=>{st.q=el.value;const pos=el.selectionStart;render();const n=$('#q');n.focus();try{n.setSelectionRange(pos,pos)}catch(_){}} ,200)}
 if(el.name==='q'&&F&&$('#frm')){const q=+el.value||0;$('#frm').elements.ag.placeholder=q?q*4:'';$('#agNote').textContent=t.f.agNote(q)}
});
window.addEventListener('hashchange',route);
/* ---------- start ---------- */
function useLocal(){offline=true;try{recs=JSON.parse(LS('jobs')||'[]')}catch(e){recs=[]}ready=true;route()}
applyUI();route();
(async()=>{
 const cl=window.claude;
 if(!cl||!cl.use){useLocal();return}
 const [d,a,dl]=await Promise.all([cl.use('db'),cl.use('assets'),cl.use('downloads')].map(p=>p.catch(()=>null)));
 db=d;assets=a;downloads=dl;
 if(!db){useLocal();return}
 const timer=setTimeout(()=>{if(!ready){ready=true;route();toast(t.notLoaded)}},10000);
 db.collection('jobs').onSnapshot(s=>{const all=s.docs.map(x=>({id:x.id,...x.data()}));cabDocs={};all.filter(x=>x.type==='CABDOCS').forEach(x=>cabDocs[x.r]=x);gCfg=all.find(x=>x.id==='cfg-drive')||null;inbox=all.find(x=>x.id===inboxId())||null;camBadge();recs=all.filter(x=>x.type!=='CABDOCS'&&x.type!=='CONFIG'&&x.type!=='INBOX');if(gOk())setTimeout(gSync,3000);if(!s.metadata.fromCache)clearTimeout(timer);ready=true;if(sheet.hidden)render()},err=>{clearTimeout(timer);if(!recs.length)useLocal();else toast(t.lost)});
})();
}
