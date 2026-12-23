E({n:1,title:"Yeni komşular",r:[
{t:["Ciao! Siamo la famiglia Costa, i nuovi vicini. Io mi chiamo Elena e mio marito si chiama Tiago. Siamo di Porto. Abbiamo un figlio, Nuno: ha otto anni.","Abitiamo al terzo piano, accanto alla signora Riva. Domenica alle cinque facciamo una festa in giardino. C'è una torta e c'è il succo per i bambini. Venite anche voi!"],q:`Elena nereli?|Di Porto|Di Bologna;Di Roma
Nuno kim?|Il figlio di Elena|Il marito di Elena;Il fratello di Tiago
Aile kaçıncı katta oturuyor?|Al terzo|Al primo;All'ottavo
Parti ne zaman?|Domenica alle cinque|Domenica alle tre;Sabato alle cinque`},
{t:["Biblioteca San Luca. Siamo aperti dal martedì al venerdì, dalle nove alle sette. Il sabato chiudiamo all'una. La domenica e il lunedì la biblioteca è chiusa.","I computer sono al primo piano. Qui non potete mangiare e non potete telefonare. Il bar è davanti alla porta."],q:`Kütüphane cumartesi kaçta kapanıyor?|All'una|Alle sette;Alle nove
Pazartesi açık mı?|Hayır|Evet;Yalnız sabah
Bilgisayarlar nerede?|Al primo piano|Nel bar;Davanti alla porta
Burada ne yasak?|Telefonare|Leggere;Usare il computer`},
{t:["Caro Bruno, un saluto dal lago! Sono qui con mia sorella. L'albergo è piccolo, ma la camera è molto bella. Dalla finestra vedo l'acqua.","Oggi piove e fa freddo. Mia sorella legge e io scrivo. Domani vogliamo fare una passeggiata nel bosco. Torniamo giovedì in treno. A presto! Irene"],q:`Irene kiminle tatilde?|Con la sorella|Con Bruno;Da sola
Bugün hava nasıl?|Brutto|Bello;Caldo
Irene bugün ne yapıyor?|Scrive.|Legge.;Cammina nel bosco.
Eve neyle dönüyorlar?|In treno|In autobus;In macchina`}],
l:[{t:`Elena f: Buongiorno! È Suo questo gatto?|İyi günler! Bu kedi sizin mi?
Signor Riva m: Sì, si chiama Nerone. È molto simpatico.|Evet, adı Nerone. Çok sevimlidir.
Elena f: È bello! Quanti anni ha?|Çok güzel! Kaç yaşında?
Signor Riva m: Ha sei anni. Anche voi avete un animale?|Altı yaşında. Sizin de hayvanınız var mı?
Elena f: Sì, un cane. Ma ha paura dei gatti!|Evet, bir köpek. Ama kedilerden korkar!`,q:`Nerone kaç yaşında?|Sei|Sette;Tre
Elena'nın neyi var?|Un cane|Un gatto;Niente
Köpek neden korkuyor?|Dei gatti|Dei bambini;Dell'acqua`},
{t:`Cameriere m2: Buonasera! Che cosa prende?|İyi akşamlar! Ne alırsınız?
Irene f: Vorrei il pesce con le patate, per favore.|Patatesli balık rica ederim lütfen.
Cameriere m2: Mi dispiace, oggi il pesce non c'è. Abbiamo il pollo e la pasta.|Üzgünüm, bugün balık yok. Tavuk ve makarna var.
Irene f: Allora prendo la pasta. E un'acqua, per favore.|O zaman makarna alayım. Bir de su lütfen.
Cameriere m2: Va bene.|Tamam.
Irene f: Scusi, posso pagare con la carta?|Affedersiniz, kartla ödeyebilir miyim?
Cameriere m2: Sì, certo.|Evet, tabii.`,q:`Bugün ne yok?|Il pesce|Il pollo;La pasta
Irene ne yiyor?|La pasta|Le patate;Il pollo
Ne içiyor?|Acqua|Vino;Succo
Nasıl ödüyor?|Con la carta|Con i soldi;Non paga`},
{t:`Bruno m: Ciao, Irene! Sei libera domani?|Selam Irene! Yarın boş musun?
Irene f: No, la mattina ho un esame e il pomeriggio lavoro.|Hayır, sabah sınavım var, öğleden sonra çalışıyorum.
Bruno m: E venerdì?|Peki cuma?
Irene f: Venerdì sera va bene. Dove?|Cuma akşamı olur. Nerede?
Bruno m: Alle otto davanti al cinema.|Sekizde sinemanın önünde.`,q:`Irene yarın sabah ne yapıyor?|Ha un esame.|Lavora.;È libera.
Hangi gün buluşuyorlar?|Venerdì|Giovedì;Domani
Nerede buluşuyorlar?|Davanti al cinema|Al bar;Alla stazione`}],
y:`Kız kardeşim evli.|Mia sorella è sposata.
Bir çay rica ederim.|Vorrei un tè.;Vorrei un tè, per favore.
Banyo nerede?|Dov'è il bagno?
Bugün hava soğuk.|Oggi fa freddo.;Fa freddo oggi.
Pazartesi çalışıyorum.|Lunedì lavoro.;Lavoro lunedì.;Il lunedì lavoro.;Lavoro il lunedì.`,
m:{task:"Yeni komşuna kendini tanıtan bir mesaj yaz. En az 5 cümle, 30 kelime civarı.",points:["Adın ve nereli olduğun","Ailen","Evin","Komşuna bir soru"],must:[["\\bmi chiamo\\b|\\bil mio nome\\b|\\bsono\\b","Kendini tanıttın"],["madre|padre|genitori|fratell|sorell|moglie|marito|figli|famiglia","Ailenden söz ettin"]],sample:"Buongiorno,\n\nmi chiamo Deniz e sono di Ankara. Sono sposato e ho due figli. Abitiamo al primo piano. L'appartamento è piccolo, ma molto bello. Io lavoro in un ufficio in centro.\n\nAnche Lei ha figli?\n\nDeniz"},
s:`Adını ve nereli olduğunu söyle: Deniz, Ankara.|Mi chiamo Deniz e sono di Ankara.;Sono Deniz e sono di Ankara.
Bir kahve iste.|Vorrei un caffè, per favore.;Un caffè, per favore.
Başının ağrıdığını söyle.|Ho mal di testa.;Mi fa male la testa.
İstasyonun yerini sor.|Dov'è la stazione?
Cumartesi boş olduğunu söyle.|Sabato sono libero.;Sabato sono libera.
Ceketin fiyatını sor.|Quanto costa la giacca?`});
