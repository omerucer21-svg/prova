E({n:4,title:"Tatil ve hastalık",r:[
{t:["Campeggio Pineta, vicino a Ravenna. Siamo tra il bosco e il mare: la spiaggia è a cinque minuti a piedi. Abbiamo una piscina, un campo da calcio e un piccolo supermercato.","Una notte costa 15 euro a persona, i bambini fino a sei anni non pagano. I cani possono entrare, ma non in piscina! Siamo aperti da maggio a settembre."],q:`Kamp nerede?|Vicino al mare|In montagna;In città
Beş yaşındaki çocuk ne kadar ödüyor?|Niente|5 euro;15 euro
Köpekler nereye giremez?|In piscina|In spiaggia;Nel bosco
Kamp ne zaman kapalı?|A dicembre|A maggio;Ad agosto`},
{t:["Ciao Teo, purtroppo stasera non vengo in palestra. Ieri ho giocato a calcio e adesso mi fa male il piede. Non posso correre e non posso ballare!","Il medico dice che non è grave, ma devo stare a casa una settimana. Leggo, guardo film e mangio troppo gelato. Vieni a trovarmi domenica? Porta un gioco! Filippo"],q:`Filippo'nun neresi ağrıyor?|Il piede|La testa;La mano
Dün ne yaptı?|Ha giocato a calcio.|Ha ballato.;È andato in palestra.
Ne kadar evde kalacak?|Una settimana|Un giorno;Un mese
Teo ne getirmeli?|Un gioco|Un gelato;Un film`},
{t:["Cara nonna, siamo in montagna da tre giorni! Il primo giorno ha nevicato molto, adesso c'è il sole. Papà ha dormito fino alle dieci, ma io e la mamma abbiamo fatto una lunga passeggiata.","Abbiamo visto un cavallo bianco e tanti uccelli. Ieri sera abbiamo mangiato la zuppa in un ristorante vecchio vecchio. Torniamo sabato. Un bacio, Giada"],q:`Ne zamandır dağdalar?|Da tre giorni|Da sabato;Da dieci giorni
Şimdi hava nasıl?|C'è il sole.|Nevica.;Piove.
Yürüyüşe kim gitti?|Giada e la mamma|Giada e il papà;Tutta la famiglia
Dün akşam ne yediler?|La zuppa|La pasta;Il pesce`}],
l:[{t:`Segretaria f2: Studio del dottor Marino, buongiorno.|Doktor Marino'nun muayenehanesi, iyi günler.
Filippo m: Buongiorno! Vorrei un appuntamento per oggi.|İyi günler! Bugün için bir randevu rica ederim.
Segretaria f2: Oggi non è possibile. Domani alle nove?|Bugün mümkün değil. Yarın dokuzda?
Filippo m: Domani mattina lavoro. Il pomeriggio?|Yarın sabah çalışıyorum. Öğleden sonra?
Segretaria f2: Alle quattro e mezza va bene?|Dört buçuk olur mu?
Filippo m: Sì, perfetto. Grazie!|Evet, harika. Teşekkürler!`,q:`Filippo randevuyu ne zaman istiyor?|Oggi|Domani;Lunedì
Yarın sabah neden olmuyor?|Lavora.|Dorme.;Il medico non c'è.
Randevu kaçta?|Alle 4:30|Alle 9:00;Alle 4:00`},
{t:`Impiegato m2: Buongiorno! Prego.|İyi günler! Buyurun.
Giada f: Due biglietti per Venezia, per favore. Per sabato mattina.|Venedik'e iki bilet lütfen. Cumartesi sabahı için.
Impiegato m2: C'è un treno alle otto e uno alle dieci e venti.|Sekizde bir tren var, bir de onu yirmi geçe.
Giada f: Alle otto è troppo presto. Quello delle dieci e venti.|Sekiz çok erken. Onu yirmi geçe olanı.
Impiegato m2: Andata e ritorno?|Gidiş dönüş mü?
Giada f: No, solo andata. Torniamo in macchina con mio zio.|Hayır, yalnız gidiş. Amcamla arabayla dönüyoruz.
Impiegato m2: Sono trentotto euro. Buon viaggio!|Otuz sekiz avro. İyi yolculuklar!`,q:`Kaç bilet alıyor?|Due|Uno;Otto
Hangi trene biniyor?|Alle 10:20|Alle 8:00;Alle 12:20
Nasıl dönüyorlar?|In macchina|In treno;In autobus
Biletler ne kadar?|38 euro|28 euro;30 euro`},
{t:`Teo m: Ciao, Filippo! Come va il piede?|Selam Filippo! Ayağın nasıl?
Filippo m2: Meglio, grazie. Ma sono triste: fuori c'è il sole e io sono qui!|Daha iyi, teşekkürler. Ama üzgünüm: dışarıda güneş var, ben buradayım!
Teo m: Allora mangiamo in giardino! Ho portato la pizza.|O zaman bahçede yiyelim! Pizza getirdim.
Filippo m2: Bravo! Io ho il gelato.|Aferin! Bende de dondurma var.
Teo m: Dopo giochiamo o guardiamo la partita?|Sonra oyun mu oynayalım, maç mı izleyelim?
Filippo m2: La partita! Comincia alle sei.|Maç! Altıda başlıyor.`,q:`Dışarıda hava nasıl?|C'è il sole.|Piove.;Fa freddo.
Teo ne getirdi?|La pizza|Il gelato;Un gioco
Yemekten sonra ne yapıyorlar?|Guardano la partita.|Giocano a calcio.;Dormono.`}],
y:`Kar yağıyor.|Nevica.
Ayağım ağrıyor.|Mi fa male il piede.;Ho male al piede.
Dün bir film izledim.|Ieri ho visto un film.;Ieri ho guardato un film.;Ho visto un film ieri.
Tren kaçta kalkıyor?|A che ora parte il treno?;Quando parte il treno?
Rezervasyonum var.|Ho una prenotazione.`,
m:{task:"Tatilden bir arkadaşına kart yaz. En az 5 cümle, 30 kelime civarı.",points:["Nerede olduğun","Havanın nasıl olduğu","Dün ne yaptığın (ho …)","Bir soru sor"],must:[["\\bfa\\b|piove|nevica|sole|vento","Havayı anlattın"],["\\b(ho|abbiamo|sono|siamo)\\b","Kendinden söz ettin"]],sample:"Caro Teo,\n\nsono al mare con i miei amici. Fa caldo e c'è il sole. L'albergo è economico e la camera è pulita. Ieri ho nuotato molto e abbiamo mangiato il pesce. Domani facciamo una passeggiata in campagna.\n\nChe tempo fa da te?\n\nDeniz"},
s:`Boş oda olup olmadığını sor.|Avete una camera libera?;C'è una camera libera?
Ateşin olduğunu söyle.|Ho la febbre.
Havanın nasıl olduğunu sor.|Che tempo fa?;Che tempo fa oggi?
Roma'ya bir bilet iste.|Un biglietto per Roma, per favore.;Vorrei un biglietto per Roma.
Susadığını söyle.|Ho sete.
Dün çok uyuduğunu söyle.|Ieri ho dormito molto.;Ho dormito molto ieri.`});
