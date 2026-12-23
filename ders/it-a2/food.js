K({k:"food",name:"Yemek ve mutfak",story:"Derya lokantanın bodrumunda eski bir tarif defteri buluyor. Üstünde aynı imza var: A.F. Tortellini tarifi eksiksiz, ama son malzemenin üstüne bir şarap lekesi gelmiş. Bu konuda tarif okumayı, malzeme istemeyi ve sipariş vermeyi öğreneceksin.",
can:["Bir yemek tarifini anlarsın.","Mutfakta verilen yönergeleri anlarsın.","Lokantada sipariş verir, isteğini anlatırsın.","Bir arkadaşına tarif yazarsın."],
w:`Defterdeki tarif|Sayfalar un ve zaman kokuyor.
la ricetta|yemek tarifi; reçete|La ricetta è di mia nonna.|Tarif ninemin.
l'ingrediente|malzeme|Manca un ingrediente.|Bir malzeme eksik.
la farina|un|Servono quattrocento grammi di farina.|Dört yüz gram un gerekiyor.
il burro|tereyağı|Metti il burro nella pentola.|Tereyağını tencereye koy.
l'aglio|sarımsak|L'aglio non mi piace crudo.|Sarımsağı çiğken sevmem.
la cipolla|soğan|Quando taglio la cipolla, piango.|Soğan doğrarken ağlarım.
il pepe|karabiber|C'è troppo pepe nel sugo.|Sosta fazla karabiber var.
il prosciutto|jambon|Ha comprato del prosciutto al mercato.|Pazardan jambon aldı.
il fungo|mantar|Questo fungo è velenoso!|Bu mantar zehirli!
il limone|limon|Aggiungi un po' di limone.|Biraz limon ekle.
tagliare|kesmek|Devi tagliare il pane.|Ekmeği kesmen gerekiyor.
aggiungere|eklemek|Puoi aggiungere il sale adesso.|Tuzu şimdi ekleyebilirsin.
servire|gerekmek; servis yapmak|Per la torta servono tre uova.|Pasta için üç yumurta gerekiyor.

Lokantada|Cumartesi akşamı, bütün masalar dolu.
il panino|sandviç|A pranzo mangio un panino.|Öğlen bir sandviç yerim.
la minestra|çorba|La minestra è troppo calda.|Çorba fazla sıcak.
l'insalata|salata|Prendo solo un'insalata.|Ben yalnızca bir salata alıyorum.
la fragola|çilek|Sulla torta c'è una fragola.|Pastanın üstünde bir çilek var.
l'uva|üzüm|L'uva è dolce a settembre.|Üzüm eylülde tatlı olur.
il dolce|tatlı|Come dolce c'è il tiramisù.|Tatlı olarak tiramisu var.
l'antipasto|başlangıç, meze|L'antipasto è per due persone.|Başlangıç iki kişilik.
il contorno|garnitür, yan yemek|Come contorno vorrei le patate.|Yanına patates istiyorum.
piccante|acı, baharatlı|Il sugo è molto piccante.|Sos çok acı.
crudo|çiğ|Non mangio pesce crudo.|Çiğ balık yemem.
ordinare|sipariş vermek|Volete ordinare?|Sipariş vermek ister misiniz?
la mancia|bahşiş|Il critico ha lasciato una mancia.|Eleştirmen bahşiş bıraktı.

Tencere başında|Derya hamuru üçüncü kez açıyor.
il coltello|bıçak|Attento, il coltello taglia bene!|Dikkat, bıçak keskin!
la forchetta|çatal|Mi porta una forchetta?|Bana bir çatal getirir misiniz?
il cucchiaio|kaşık|Un cucchiaio di olio basta.|Bir kaşık yağ yeter.
la pentola|tencere|La pentola è sul fuoco.|Tencere ateşte.
la bottiglia|şişe|Apri una bottiglia di vino.|Bir şişe şarap aç.
il pezzo|parça|Vuoi un pezzo di torta?|Bir parça pasta ister misin?
assaggiare|tadına bakmak|Posso assaggiare il sugo?|Sosun tadına bakabilir miyim?
pieno|dolu|Il ristorante è pieno.|Lokanta dolu.
leggero|hafif|Preferisco un pranzo leggero.|Hafif bir öğle yemeğini tercih ederim.
pesante|ağır|La pentola piena è pesante.|Dolu tencere ağır.
duro|sert|Il pane di ieri è duro.|Dünkü ekmek sert.
morbido|yumuşak|L'impasto deve essere morbido.|Hamur yumuşak olmalı.
abbastanza|yeterince; oldukça|C'è abbastanza sale?|Yeterince tuz var mı?`,
g:{title:"ne ve Taglia! Non tagliare!",scene:"Derya tarifi Pedro'ya okuyor, Pedro yapıyor.",rules:[
{h:"Ondan iki tane: ne",p:"Bir şeyin miktarını söylerken onu tekrar etmek yerine fiilin önüne ne koyarsın: Quante uova vuoi? Ne voglio tre. “Biraz” demek için del, della, dei, delle kullanılır: del pane, delle uova. Hiç yoksa: Non ne ho.",t:[["Ne prendo due.","Ondan iki tane alıyorum."],["Ne vorrei un chilo.","Ondan bir kilo istiyorum."],["Non ne ho.","Ondan yok bende."],["Vorrei del burro e delle uova.","Biraz tereyağı ve yumurta istiyorum."]],ex:[["Quante cipolle servono? Ne servono due.","Kaç soğan lazım? İki tane lazım."],["C'è ancora del vino? Sì, ce n'è una bottiglia.","Hâlâ şarap var mı? Evet, bir şişe var."]],
gaps:[["Quanti panini vuoi? ___ voglio uno.","Ne",["Lo","Ci"],"Kaç sandviç istiyorsun? Bir tane istiyorum.","Miktar söylüyorsun: ne."],["Vorrei ___ uova fresche.","delle",["della","dei"],"Biraz taze yumurta istiyorum.","uova dişil çoğul: delle."],["Hai del pepe? No, non ___ ho.","ne",["lo","ci"],"Karabiber var mı? Hayır, yok.","Olumsuzda da: non ne ho."],["Compro ___ prosciutto per stasera.","del",["della","dello"],"Bu akşam için jambon alıyorum.","prosciutto eril: del."]]},
{h:"Kes, ekle, koyma: tu ile emir",p:"Birine ne yapacağını söylerken -are fiilleri -a ile biter: Taglia! -ere ve -ire fiilleri -i alır: Aggiungi! Apri! “Yapma” ise çok kolaydır: non + yalın fiil: Non tagliare! Birkaçı kısadır: fa', da', va'.",t:[["tagliare","Taglia!","Non tagliare!"],["mettere","Metti!","Non mettere!"],["aprire","Apri!","Non aprire!"],["fare","Fa'! / Fai!","Non fare!"]],ex:[["Taglia la cipolla e aggiungi il burro.","Soğanı kes ve tereyağını ekle."],["Non mettere troppo sale!","Fazla tuz koyma!"]],
gaps:[["Pedro, ___ il pane, per favore.","taglia",["tagli","tagliare"],"Pedro, ekmeği kes lütfen.","-are fiili, tu: -a."],["___ l'acqua nella pentola.","Metti",["Metta","Mette"],"Suyu tencereye koy.","-ere fiili, tu: -i."],["Non ___ il forno!","aprire",["apri","apre"],"Fırını açma!","Yasak: non + yalın fiil."],["___ un cucchiaio di farina.","Aggiungi",["Aggiunge","Aggiungere"],"Bir kaşık un ekle.","tu: aggiungi."],["Non ___ il sugo crudo!","assaggiare",["assaggia","assaggi"],"Çiğ sosun tadına bakma!","Yasak: non + yalın fiil."]]}]},
c:{title:"Mutfakta",scene:"Derya okuyor, Pedro karıştırıyor.",b:`Aggiungi due cucchiai di farina.|İki kaşık un ekle.
Non mettere troppo pepe nel sugo.|Sosa fazla karabiber koyma.
Quante uova servono per la pasta?|Makarna için kaç yumurta gerekiyor?
Ne vorrei un pezzo piccolo.|Ondan küçük bir parça istiyorum.
Taglia la cipolla in pezzi piccoli.|Soğanı küçük parçalar hâlinde kes.
L'impasto è ancora troppo duro.|Hamur hâlâ fazla sert.`,y:`Tuzu ekle.|Aggiungi il sale.|tu: -i
Ondan iki tane istiyorum.|Ne vorrei due.;Ne voglio due.|ne + sayı
Pencereyi açma!|Non aprire la finestra!|non + yalın fiil
Başlangıç olarak bir salata alıyorum.|Come antipasto prendo un'insalata.;Come antipasto prendo una insalata.;Prendo un'insalata come antipasto.|come antipasto`},
r:{title:"Tortellini, sayfa 34",scene:"A.F. imzalı defterden bir sayfa.",intro:"Tarifi oku. Nasıl yapılıyor ve neden bitirilemiyor?",gloss:"impasto=hamur;ripieno=iç harcı;sfoglia=açılmış hamur;brodo=et suyu;segreto=sır;macchia=leke",text:["Tortellini in brodo (per sei persone)","Per l'impasto servono 400 grammi di farina e 4 uova. Lavora l'impasto con le mani per dieci minuti: deve essere morbido, ma non troppo. Poi lascia riposare tutto per mezz'ora sotto un piatto. Non avere fretta!","Per il ripieno taglia in pezzi molto piccoli 150 grammi di prosciutto e 200 grammi di carne. Cuoci la carne con un po' di burro, senza cipolla e senza aglio. Aggiungi 150 grammi di parmigiano, un uovo e un po' di pepe.","Fa' una sfoglia molto sottile e taglia dei piccoli quadrati. Metti al centro un pezzetto di ripieno e chiudi. Cuoci i tortellini nel brodo per tre minuti e servi subito.","Il mio segreto: nel ripieno metto anche un po' di … (qui c'è una grande macchia di vino). Gino non lo sa. A.F."],qs:`Kaç kişilik?|Per sei|Per quattro;Per dieci|Tortellini in brodo (per sei persone)
Hamur ne kadar dinlenmeli?|30 minuti|10 minuti;3 minuti|Poi lascia riposare tutto per mezz'ora sotto un piatto.
İç harcına ne konmuyor?|L'aglio|Il pepe;Il burro|Cuoci la carne con un po' di burro, senza cipolla e senza aglio.
Tortellini nasıl pişiyor?|Nel brodo|Nel forno;Nel burro|Cuoci i tortellini nel brodo per tre minuti e servi subito.
Gizli malzeme neden bilinmiyor?|Üstünde leke var|Sayfa yırtılmış;Gino söylemiyor|qui c'è una grande macchia di vino`},
l:{title:"Bir şey eksik",scene:"Gece, lokanta kapalı. Derya ve Pedro tarifi deniyor.",lines:`Derya f: Assaggia! Com'è?|Tadına bak! Nasıl?
Pedro m2: Buono. Un po' pesante, forse.|İyi. Belki biraz ağır.
Derya f: Manca qualcosa. Ho messo il limone, ma non è quello.|Bir şey eksik. Limon koydum ama o değil.
Pedro m2: Aggiungi del pepe.|Karabiber ekle.
Derya f: Ne ho già messo abbastanza.|Ondan yeterince koydum zaten.
Pedro m2: E se chiedi a Gino?|Gino'ya sorsan?
Derya f: No! Ieri ha visto il quaderno e ha detto: “Rimettilo in cantina”.|Olmaz! Dün defteri gördü ve “Onu bodruma geri koy” dedi.
Pedro m2: Era arrabbiato?|Kızgın mıydı?
Derya f: No, era triste. Non mangiare tutto, Pedro! Ne voglio portare un po' alla signora Bassi.|Hayır, üzgündü. Hepsini yeme Pedro! Biraz signora Bassi'ye götürmek istiyorum.`,qs:`Pedro yemeği nasıl buluyor?|İyi ama ağır|Çok tuzlu;Çiğ|1
Derya hangi malzemeyi denemiş?|Il limone|L'aglio;La cipolla|2
Pedro ne eklemesini öneriyor?|Del pepe|Del burro;Del vino|3
Gino defteri görünce nasıldı?|Triste|Contento;Arrabbiato|8
Derya kime tortellini götürecek?|Alla signora Bassi|A Marta;Al critico|8`},
s:{title:"Sipariş ver",scene:"Bir trattoria'dasın. Garson geliyor.",rep:`Come antipasto prendo il prosciutto.|Başlangıç olarak jambon alıyorum.
Ne vorrei solo un pezzo.|Ondan yalnız bir parça istiyorum.
Mi porta un'altra forchetta?|Bana bir çatal daha getirir misiniz?
Non mettere troppo sale!|Fazla tuz koyma!
È piccante questo sugo?|Bu sos acı mı?`,me:"Müşteri",other:"Garson",g:"m",role:`Buonasera! Volete ordinare?|Sì, come antipasto prendo un'insalata.|Evet de, başlangıç olarak salata aldığını söyle.
Bene. E come primo?|La minestra è piccante?|Çorbanın acı olup olmadığını sor.
No, è molto leggera.|Allora prendo la minestra.|O zaman çorbayı aldığını söyle.
Da bere? Una bottiglia di vino?|No, vorrei una bottiglia d'acqua.|Hayır de, bir şişe su istediğini söyle.
Perfetto. Dopo, un dolce?|Sì, ma ne vorrei solo un pezzo piccolo.|Evet de, ama ondan yalnız küçük bir parça istediğini söyle.`,own:["Bildiğin bir yemeği tarif et. Yaklaşık 45 saniye konuş ve bunları söyle:",["Yemeğin adı ve kaç kişilik olduğu","Malzemeler ve miktarları","İlk yapılacak iş","Sonraki adımlar","Yapılmaması gereken bir şey"],["Vi spiego come si fa …","Servono …","Prima taglia …","Poi aggiungi …","Non mettere …"],"Vi spiego come si fa la zuppa di lenticchie per quattro persone. Servono due tazze di lenticchie, una cipolla, un po' di burro e del limone. Prima taglia la cipolla e cuocila nel burro. Poi aggiungi le lenticchie e l'acqua. Aspetta trenta minuti. Alla fine aggiungi il limone. Non mettere troppo sale!"]},
y:{title:"Tarifini gönder",scene:"Marta senden kolay bir tarif istiyor.",order:["Ciao Marta!","Ecco la ricetta della mia insalata.","Taglia tre pomodori e una cipolla piccola.","Aggiungi il limone, l'olio e un po' di sale.","Non mettere l'aglio! Ti piace il formaggio? Aggiungine un pezzo.","Pedro"],task:"Şimdi kendi tarifini yaz. En az 5 cümle, 45 kelime civarı.",points:["Selam ver, yemeğin adını yaz","Malzemeleri yaz","En az üç adım yaz (taglia, aggiungi …)","Yapılmaması gereken bir şeyi yaz","Bir soru sor"],starts:["Ciao Marta!","Ecco la ricetta …","Servono …","Taglia …","Non …"],must:[["taglia\\b|aggiungi|metti|cuoci|prendi|lava\\b|mescola","Emir kipi kullandın"],["\\bnon \\w+[aei]re","non + yalın fiil kullandın"]],sample:"Ciao Marta!\n\nEcco la ricetta delle mie uova al pomodoro. Servono tre uova, due pomodori, una cipolla e del burro. Prima taglia la cipolla in pezzi piccoli e cuocila nel burro. Poi aggiungi i pomodori e un po' di pepe. Alla fine metti le uova. Non cuocere troppo le uova: devono restare morbide!\n\nTi piace il piccante?\n\nDeniz"},
t:{scene:"Dokuz deneme, dokuz boş tencere. Sır hâlâ lekenin altında.",r:`Menù del giorno: minestra di verdure, pollo con patate, acqua e caffè. 14 euro. Il dolce non è compreso.|Fiyata ne dâhil değil?|Il dolce|Il caffè;L'acqua
Lava i funghi, tagliali e cuocili per dieci minuti. Non aggiungere acqua: i funghi ne hanno già abbastanza.|Mantara neden su eklenmiyor?|Kendi suyu yetiyor|Mantar çiğ yeniyor;Tarif çok kısa
Nel mio paese il pranzo della domenica comincia con l'antipasto all'una e finisce con l'uva alle quattro.|Pazar yemeği neyle bitiyor?|Con l'uva|Con l'antipasto;Con il caffè`,l:`f: Quante bottiglie prendiamo? ~m: Prendiamone tre, siamo in dieci.|Kaç şişe alıyorlar?|Tre|Dieci;Due
m2: Com'è la carne? ~f: Buona, ma un po' dura.|Etin sorunu ne?|Sert|Çiğ;Acı
f2: Non lasciamo la mancia? ~m: L'ho già lasciata sul tavolo.|Bahşiş nerede?|Masada|Garsonda;Kasada`,y:`Soğanı kes.|Taglia la cipolla.
Ondan üç tane alıyorum.|Ne prendo tre.;Ne compro tre.
Sosa tuz koyma.|Non mettere sale nel sugo.;Non mettere il sale nel sugo.`,s:`Tatlı olarak ne olduğunu sor.|Che cosa c'è come dolce?;Cosa c'è come dolce?;Come dolce che cosa c'è?
Bir şişe su iste.|Vorrei una bottiglia d'acqua.;Vorrei una bottiglia d'acqua, per favore.;Una bottiglia d'acqua, per favore.
Çorbanın fazla acı olduğunu söyle.|La minestra è troppo piccante.`}});
