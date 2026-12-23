K({k:"travel",name:"Seyahat ve otel",story:"Lokanta iki gün kapalı ve Derya denizi özledi. Marta'nın memleketi Rimini trenle bir saat uzakta. Bu konuda bilet almayı, oda ayırtmayı ve yolculuktan söz etmeyi öğreneceksin.",
can:["Bir otel ilanını ve tren duyurusunu anlarsın.","Gişede ve otelde geçen konuşmayı anlarsın.","Bilet alır, oda sorarsın.","Tatilden kısa bir mesaj yazarsın."],
w:`Gişede|Derya ve Pedro istasyonda.
il treno|tren|Il treno è in ritardo.|Tren gecikmeli.
la stazione|istasyon, gar|La stazione è grande.|İstasyon büyük.
il binario|peron|Il treno parte dal binario tre.|Tren üçüncü perondan kalkıyor.
il biglietto|bilet|Vorrei un biglietto per Rimini.|Rimini'ye bir bilet rica ederim.
l'andata|gidiş|Solo l'andata, per favore.|Yalnız gidiş lütfen.
il ritorno|dönüş|Il ritorno è domenica sera.|Dönüş pazar akşamı.
partire|yola çıkmak, kalkmak|A che ora parte il treno?|Tren kaçta kalkıyor?
arrivare|varmak|Vorrei arrivare prima di sera.|Akşamdan önce varmak isterim.
prendere|almak; (taşıta) binmek|Possiamo prendere il treno.|Trene binebiliriz.
da|-den; -den beri|Il treno arriva da Milano.|Tren Milano'dan geliyor.
per|için|Questo treno è per Ancona.|Bu tren Ancona'ya gidiyor.
ultimo|son, sonuncu|L'ultimo treno parte alle undici.|Son tren on birde kalkıyor.

Yolculuk|Kim neyle gitmek ister?
il viaggio|yolculuk|Il viaggio dura un'ora.|Yolculuk bir saat sürüyor.
le vacanze|tatil|Le vacanze sono corte.|Tatil kısa.
la macchina|araba|La macchina di Luca è vecchia.|Luca'nın arabası eski.
la bicicletta|bisiklet|A Rimini prendo la bicicletta.|Rimini'de bisiklet kullanıyorum.
l'aereo|uçak|L'aereo per Ankara parte alle sei.|Ankara uçağı altıda kalkıyor.
l'aeroporto|havalimanı|L'aeroporto è vicino a Bologna.|Havalimanı Bologna'nın yakınında.
la nave|gemi|La nave va in Grecia.|Gemi Yunanistan'a gidiyor.
la valigia|valiz|La valigia è troppo piccola.|Valiz fazla küçük.
il passaporto|pasaport|Dov'è il passaporto?|Pasaport nerede?
veloce|hızlı|Il treno è molto veloce.|Tren çok hızlı.
lento|yavaş|L'autobus è lento.|Otobüs yavaş.
Buon viaggio!|İyi yolculuklar!|Ciao ragazzi, buon viaggio!|Güle güle gençler, iyi yolculuklar!

Otelde|Resepsiyonda kimse yok, sonra bir ses geliyor.
l'albergo|otel|L'albergo è davanti al mare.|Otel denizin karşısında.
la prenotazione|rezervasyon|Ho una prenotazione.|Rezervasyonum var.
libero|boş; özgür|C'è un posto libero?|Boş yer var mı?
venire|gelmek|Vuoi venire al mare?|Denize gelmek ister misin?
tornare|dönmek, geri gelmek|Dobbiamo tornare domenica.|Pazar dönmemiz gerekiyor.
entrare|girmek|Non potete entrare adesso.|Şimdi giremezsiniz.
aspettare|beklemek|Potete aspettare al bar.|Kafede bekleyebilirsiniz.
tra|arasında; (süre) sonra|La camera è pronta tra un'ora.|Oda bir saat sonra hazır.
Mi dispiace.|Üzgünüm.|Mi dispiace. È tutto pieno.|Üzgünüm. Her yer dolu.
A presto!|Yakında görüşürüz!|Baci da Rimini, a presto!|Rimini'den öpücükler, yakında görüşürüz!`,
g:{title:"da, a, per ve voglio, vengo",scene:"Derya ve Pedro nereden nereye gittiklerini anlatıyor.",rules:[
{h:"Bologna'dan Rimini'ye: da, a, per, in",p:"“-den” da, “-e” şehirde a, ülkede in'dir. Biletin ya da trenin yönü per ile söylenir. Araçlar in ile gelir: in treno, in macchina. Süre sonrası için tra kullanılır: tra un'ora “bir saat sonra”.",t:[["da Bologna a Rimini","","Bologna'dan Rimini'ye"],["un biglietto per Rimini","","Rimini'ye bir bilet"],["in treno, in aereo","","trenle, uçakla"],["tra dieci minuti","","on dakika sonra"]],ex:[["Il treno parte da Bologna alle otto.","Tren Bologna'dan sekizde kalkıyor."],["Andiamo al mare in macchina.","Denize arabayla gidiyoruz."]],
gaps:[["Vorrei un biglietto ___ Roma.","per",["da","in"],"Roma'ya bir bilet rica ederim.","Biletin yönü: per."],["Il treno arriva ___ Milano.","da",["per","in"],"Tren Milano'dan geliyor.","-den = da."],["Andiamo a Rimini ___ treno.","in",["a","da"],"Rimini'ye trenle gidiyoruz.","Araç: in."],["Partiamo ___ un'ora.","tra",["da","in"],"Bir saat sonra yola çıkıyoruz.","Süre sonrası: tra."],["Quest'estate andiamo ___ Grecia.","in",["a","per"],"Bu yaz Yunanistan'a gidiyoruz.","Ülke: in."]]},
{h:"Geliyorum, istiyorum: vengo, voglio",p:"venire ve volere düzensizdir. volere'den sonra isim de gelebilir, yalın fiil de: voglio un biglietto, voglio partire. Yabancıya kibar olmak için voglio yerine vorrei de.",t:[["vengo / voglio","","geliyorum / istiyorum"],["vieni / vuoi","","geliyorsun / istiyorsun"],["viene / vuole","","geliyor / istiyor"],["veniamo / vogliamo","","geliyoruz / istiyoruz"]],ex:[["Vieni al mare con noi?","Bizimle denize geliyor musun?"],["Voglio prendere il treno.","Trene binmek istiyorum."]],
gaps:[["___ al mare, Pedro?","Vieni",["Vengo","Viene"],"Denize geliyor musun Pedro?","Tu: vieni."],["Io ___ con te.","vengo",["vieni","viene"],"Seninle geliyorum.","Io: vengo."],["Derya ___ vedere il mare.","vuole",["vuoi","voglio"],"Derya denizi görmek istiyor.","Lei: vuole."],["Vogliamo ___ sabato.","partire",["partiamo","parte"],"Cumartesi yola çıkmak istiyoruz.","volere'den sonra yalın fiil."]]}]},
c:{title:"Bilet al",scene:"Gişede sıra Derya'da.",b:`Vorrei un biglietto per Rimini.|Rimini'ye bir bilet rica ederim.
A che ora parte il treno?|Tren kaçta kalkıyor?
Il treno parte dal binario tre.|Tren üçüncü perondan kalkıyor.
Avete una camera libera?|Boş odanız var mı?
Voglio andare al mare.|Denize gitmek istiyorum.
Torniamo a Bologna domenica sera.|Pazar akşamı Bologna'ya dönüyoruz.`,y:`Rezervasyonum var.|Ho una prenotazione.|var = ho
Bizimle geliyor musun?|Vieni con noi?|tu: vieni
Tren onda kalkıyor.|Il treno parte alle dieci.|partire → parte
Trenle gidiyoruz.|Andiamo in treno.|araç: in`},
r:{title:"Hangi otel?",scene:"Pedro internette iki otel bulmuş.",intro:"İki kısa ilan okuyorsun. Önce bir kez baştan sona oku.",gloss:"a notte=geceliği;colazione inclusa=kahvaltı dâhil;posto=yer;parcheggio=otopark;solo=yalnızca",text:["Albergo Stella Marina, Rimini. Siamo davanti al mare! Camera per due persone: 90 euro a notte, colazione inclusa. In camera c'è la televisione. Purtroppo non abbiamo il parcheggio.","Albergo Da Nino, Rimini. Siamo a due minuti dalla stazione, il mare è a venti minuti a piedi. Camera per due persone: 55 euro a notte, senza colazione. Abbiamo biciclette gratis per tutti e un grande parcheggio.","Attenzione: ad agosto Da Nino è aperto solo il fine settimana!"],qs:`Denizin karşısında hangi otel var?|Stella Marina|Da Nino;Tutti e due|Siamo davanti al mare!
Stella Marina'da ne yok?|Il parcheggio|La colazione;La televisione|Purtroppo non abbiamo il parcheggio.
Da Nino neyin yakınında?|Della stazione|Del mare;Dell'aeroporto|Siamo a due minuti dalla stazione, il mare è a venti minuti a piedi.
Da Nino'da ne ücretsiz?|Le biciclette|La colazione;La camera|Abbiamo biciclette gratis per tutti e un grande parcheggio.
Da Nino ağustosta ne zaman açık?|Il fine settimana|Tutti i giorni;Mai|Attenzione: ad agosto Da Nino è aperto solo il fine settimana!`},
l:{title:"Otele giriş",scene:"Derya ve Pedro Da Nino'ya geliyor.",lines:`Nino m: Buongiorno! Benvenuti a Rimini.|İyi günler! Rimini'ye hoş geldiniz.
Derya f: Buongiorno! Ho una prenotazione. Il mio cognome è Kaya.|İyi günler! Rezervasyonum var. Soyadım Kaya.
Nino m: Kaya… Sì, due camere per una notte.|Kaya… Evet, bir gece için iki oda.
Derya f: No, per due notti! Torniamo domenica.|Hayır, iki gece! Pazar dönüyoruz.
Nino m: Ah, scusi. Due notti, va bene. Avete un documento?|Ah, affedersiniz. İki gece, tamam. Kimliğiniz var mı?
Pedro m2: Ecco il mio passaporto. Possiamo entrare in camera?|Buyurun pasaportum. Odaya girebilir miyiz?
Nino m: Mi dispiace, le camere sono pronte tra un'ora.|Üzgünüm, odalar bir saat sonra hazır.
Pedro m2: Allora prendiamo le biciclette e andiamo al mare!|O zaman bisikletleri alıp denize gidelim!
Nino m: Perfetto. Le valigie possono stare qui.|Harika. Valizler burada kalabilir.
Derya f: Grazie! A presto!|Teşekkürler! Görüşürüz!`,qs:`Kaç gece kalıyorlar?|Due|Una;Tre|3
Pedro ne gösteriyor?|Il passaporto|Il biglietto;La carta di credito|5
Odalar ne zaman hazır?|Tra un'ora|Subito;Domani|6
Denize neyle gidiyorlar?|In bicicletta|In autobus;A piedi|7
Valizler nerede kalıyor?|In albergo|Alla stazione;In macchina|8`},
s:{title:"Oda ayırt",scene:"Bir oteli telefonla arıyorsun.",rep:`Avete una camera libera?|Boş odanız var mı?
Vorrei una camera per due notti.|İki gecelik bir oda rica ederim.
A che ora parte il treno?|Tren kaçta kalkıyor?
Un biglietto per Rimini, per favore.|Rimini'ye bir bilet lütfen.
Vengo in treno.|Trenle geliyorum.`,me:"Müşteri",other:"Resepsiyon",g:"m",role:`Albergo Da Nino, buongiorno!|Buongiorno! Avete una camera libera?|Selam ver, boş oda olup olmadığını sor.
Sì, per quando?|Per sabato e domenica.|Cumartesi ve pazar için olduğunu söyle.
Per quante persone?|Per due persone.|İki kişi için olduğunu söyle.
Va bene. Costa 55 euro a notte.|C'è la colazione?|Kahvaltı olup olmadığını sor.
No, mi dispiace. Come arrivate?|Arriviamo in treno.|Trenle geleceğinizi söyle.`,own:["Yapmak istediğin bir yolculuğu anlat. Yaklaşık 30 saniye konuş ve bunları söyle:",["Nereye gitmek istediğin","Neyle gideceğin","Kiminle gideceğin","Orada ne yapmak istediğin"],["Voglio andare a …","Vado in …","Vengo con …","Voglio vedere …","Torno …"],"Voglio andare a Roma con mia sorella. Partiamo venerdì in treno e torniamo lunedì. L'albergo è piccolo, ma è in centro. Voglio vedere i musei e mangiare una buona pasta. Il viaggio dura due ore."]},
y:{title:"Tatilden kart",scene:"Derya sahildeki kafeden Gino'ya yazıyor.",order:["Caro Gino,","siamo a Rimini, davanti al mare!","L'albergo è piccolo, ma economico.","La mattina andiamo in spiaggia in bicicletta.","Torniamo domenica sera. Com'è Bologna?","Derya"],task:"Şimdi tatilden bir arkadaşına yaz. En az 5 cümle, 30 kelime civarı.",points:["Selam ver","Nerede olduğunu yaz","Oteli anlat","Ne yaptığını yaz","Bir soru sor"],starts:["Ciao Marta,","sono a …","L'albergo è …","La mattina …","Torno …"],must:[["albergo|camera|hotel","Otelden söz ettin"],["treno|aereo|macchina|autobus|bicicletta|nave|piedi|torn","Yolculuktan söz ettin"]],sample:"Ciao Marta,\n\nsono a Napoli con mio fratello! L'albergo è vecchio, ma la camera è grande. La mattina andiamo in centro a piedi e la sera mangiamo la pizza. Domani prendiamo la nave per Capri. Torno lunedì in treno.\n\nCome stai?\n\nDeniz"},
t:{scene:"Bavulun içi kum dolu.",r:`Il treno per Firenze parte alle 9:10 dal binario 5, non dal binario 4.|Tren hangi perondan?|5|4;9
Camera per una persona: 40 euro. La colazione costa 6 euro.|Kahvaltı ne kadar?|6 euro|40 euro;46 euro
Vado ad Ankara in aereo, ma torno in autobus con mio zio.|Nasıl dönüyor?|In autobus|In aereo;In treno`,l:`f: Un biglietto per Roma, per favore. ~m: Andata e ritorno? ~f: No, solo andata.|Kadın ne istiyor?|Yalnız gidiş|Gidiş dönüş;Yalnız dönüş
m2: Quando arriva il treno? ~f: Tra dieci minuti.|Tren ne zaman geliyor?|On dakika sonra|İki dakika sonra;Bir saat sonra
f: Vieni al mare in macchina? ~m: No, vengo in treno.|Adam neyle geliyor?|Trenle|Arabayla;Otobüsle`,y:`Boş oda var mı?|C'è una camera libera?;Avete una camera libera?
Trenle geliyorum.|Vengo in treno.
Roma'ya bir bilet lütfen.|Un biglietto per Roma, per favore.;Vorrei un biglietto per Roma, per favore.`,s:`Trenin kaçta kalktığını sor.|A che ora parte il treno?;Quando parte il treno?
Rezervasyonun olduğunu söyle.|Ho una prenotazione.
Denize gitmek istediğini söyle.|Voglio andare al mare.;Vorrei andare al mare.`}});
