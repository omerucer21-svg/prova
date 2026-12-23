K({k:"daily",name:"Günlük hayat",story:"Çalar saat çalmıyor, çamaşır makinesi su kaçırıyor, otobüs kaçıyor. Ve bugün lokantaya çok önemli bir müşteri geliyor. Bu konuda sabahtan akşama ne yaptığını ve işler ters giderken ne olduğunu anlatmayı öğreneceksin.",
can:["Birinin zor bir gününü anlattığı metni anlarsın.","Gecikmesini açıklayan birini anlarsın.","Gününü geçmişte, sırasıyla anlatırsın.","Ters giden bir günü yazarsın."],
w:`Sabah telaşı|Saat 8.40. Derya'nın sekizde işte olması gerekiyordu.
svegliarsi|uyanmak|Mi sono svegliata tardi.|Geç uyandım.
alzarsi|kalkmak|Marta si alza sempre presto.|Marta hep erken kalkar.
lavarsi|yıkanmak|I bambini devono lavarsi le mani.|Çocukların ellerini yıkaması gerekiyor.
vestirsi|giyinmek|Il bambino sa già vestirsi da solo.|Çocuk kendi başına giyinmeyi biliyor.
truccarsi|makyaj yapmak|Oggi non mi trucco.|Bugün makyaj yapmıyorum.
pettinarsi|saçını taramak|Luca non si pettina mai!|Luca saçını hiç taramaz!
la sveglia|çalar saat, alarm|La sveglia non ha suonato.|Alarm çalmadı.
il sapone|sabun|Il sapone è finito.|Sabun bitti.
l'asciugamano|havlu|Dov'è il mio asciugamano?|Havlum nerede?
lo spazzolino|diş fırçası|Ho comprato uno spazzolino nuovo.|Yeni bir diş fırçası aldım.
subito|hemen|Esco subito!|Hemen çıkıyorum!

Ev işleri|Sıra çizelgesine kimse bakmıyor.
fare la spesa|market alışverişi yapmak|Oggi devi fare la spesa tu.|Bugün alışverişi senin yapman gerekiyor.
pulire|temizlemek|Il sabato puliamo il bagno.|Cumartesileri banyoyu temizleriz.
stirare|ütü yapmak|Odio stirare le camicie.|Gömlek ütülemekten nefret ederim.
la lavatrice|çamaşır makinesi|La lavatrice perde acqua.|Çamaşır makinesi su kaçırıyor.
la lavastoviglie|bulaşık makinesi|I piatti sono nella lavastoviglie.|Tabaklar bulaşık makinesinde.
la spazzatura|çöp|Porti fuori la spazzatura?|Çöpü çıkarır mısın?
pranzare|öğle yemeği yemek|Pranziamo all'una.|Öğle yemeğini birde yeriz.
cenare|akşam yemeği yemek|Stasera ceniamo fuori.|Bu akşam dışarıda yiyoruz.
riposarsi|dinlenmek|La domenica mi riposo.|Pazarları dinlenirim.
addormentarsi|uykuya dalmak|Pedro si addormenta davanti alla TV.|Pedro televizyon karşısında uyuyakalır.
l'abitudine|alışkanlık|È una brutta abitudine.|Kötü bir alışkanlık.
il rumore|gürültü|Ho sentito un rumore strano.|Tuhaf bir gürültü duydum.

Önce, sonra, tam o sırada|Bir gün kaç kez ters gidebilir?
di solito|genellikle|Di solito vado al lavoro a piedi.|İşe genellikle yürüyerek giderim.
ogni|her|Ogni mattina bevo un caffè.|Her sabah bir kahve içerim.
mentre|-iken|Mentre cucinavo, ha telefonato Gino.|Ben yemek yaparken Gino aradı.
poi|sonra, ardından|Prima studio, poi esco.|Önce ders çalışırım, sonra çıkarım.
appena|az önce; -er -mez|L'autobus è appena partito.|Otobüs az önce kalktı.
quasi|neredeyse|Sono quasi le nove.|Saat neredeyse dokuz.
dimenticare|unutmak|Ho dimenticato le chiavi.|Anahtarları unuttum.
succedere|olmak (olay)|Che cosa è successo?|Ne oldu?
passare|geçmek; geçirmek (vakit)|Ho passato tutto il giorno in cucina.|Bütün günü mutfakta geçirdim.
lentamente|yavaşça|Mangia più lentamente!|Daha yavaş ye!`,
g:{title:"mi sono alzata ve mentre …",scene:"Derya neden geç kaldığını anlatacak.",rules:[
{h:"Kalktım, giyindim: mi sono alzato",p:"Dönüşlü fiiller geçmişte essere alır: mi sono + geçmiş hâl. Sondaki harf özneye uyar: Luca si è alzato, Marta si è alzata, ci siamo alzati. mi, ti, si hep essere'nin önündedir. Olumsuzda non en başa gelir: Non mi sono svegliato.",t:[["mi sono alzato / alzata","kalktım"],["ti sei alzato / alzata","kalktın"],["si è alzato / alzata","kalktı"],["ci siamo alzati / alzate","kalktık"],["si sono alzati / alzate","kalktılar"]],ex:[["Mi sono svegliata alle otto e mezza.","Sekiz buçukta uyandım."],["Non ci siamo riposati per niente.","Hiç dinlenmedik."]],
gaps:[["Marta si ___ vestita in fretta.","è",["ha","sono"],"Marta aceleyle giyindi.","Dönüşlü fiil essere alır: si è."],["Io ___ sono addormentato sul divano.","mi",["si","ti"],"Kanepede uyuyakaldım.","io: mi sono."],["Le ragazze si sono ___ tardi.","svegliate",["svegliati","svegliata"],"Kızlar geç uyandı.","Dişil çoğul: -e."],["Luca, ti ___ lavato le mani?","sei",["hai","è"],"Luca, ellerini yıkadın mı?","tu: ti sei."]]},
{h:"Yemek yaparken telefon çaldı: mentre",p:"Arka planda süren iş imperfetto ile, onu bölen olay passato prossimo ile anlatılır: Mentre dormivo, ha suonato il telefono. Durum ve hava da arka plandır: Pioveva e ho preso l'autobus. Arka arkaya biten işlerde hep passato prossimo: Mi sono alzato, ho bevuto un caffè e sono uscito.",t:[["Mentre cucinavo, …","yemek yaparken (sürüyor)"],["… è arrivato Pedro.","Pedro geldi (olay)"],["Ero stanca e …","yorgundum (durum)"],["… sono andata a letto.","yatağa gittim (olay)"]],ex:[["Mentre aspettavo l'autobus, ho visto Luca.","Otobüs beklerken Luca'yı gördüm."],["Faceva freddo, quindi ho preso la giacca.","Hava soğuktu, bu yüzden ceketi aldım."]],
gaps:[["Mentre ___ la doccia, è finita l'acqua calda.","facevo",["ho fatto","faccio"],"Duş alırken sıcak su bitti.","Süren iş: imperfetto."],["Dormivo quando qualcuno ___ alla porta.","ha suonato",["suonava","suona"],"Uyuyordum, biri kapıyı çaldı.","Bölen olay: passato prossimo."],["___ stanco e sono andato a letto.","Ero",["Sono stato","Avevo"],"Yorgundum ve yattım.","Durum: ero."],["Mi sono alzata, ho mangiato e poi ___.","sono uscita",["uscivo","esco"],"Kalktım, yedim, sonra çıktım.","Sırayla biten işler: passato prossimo."],["Mentre Pedro stirava, io ___ un libro.","leggevo",["ho letto","leggeva"],"Pedro ütü yaparken ben kitap okuyordum.","İkisi de sürüyor, io: leggevo."]]}]},
c:{title:"Ne oldu?",scene:"Gino kollarını kavuşturmuş bekliyor.",b:`Stamattina la sveglia non ha suonato.|Bu sabah alarm çalmadı.
Mi sono vestita in due minuti.|İki dakikada giyindim.
Mentre uscivo, ha chiamato mia madre.|Ben çıkarken annem aradı.
Ho dimenticato le chiavi a casa.|Anahtarları evde unuttum.
Di solito mi alzo alle sette.|Genellikle yedide kalkarım.
Pedro si è addormentato in autobus.|Pedro otobüste uyuyakaldı.`,y:`Geç uyandım.|Mi sono svegliato tardi.;Mi sono svegliata tardi.|mi sono …
Ne oldu?|Che cosa è successo?;Cosa è successo?;Che è successo?;Cos'è successo?|succedere → è successo
Yemek yaparken Luca aradı.|Mentre cucinavo, ha telefonato Luca.;Mentre cucinavo, Luca ha telefonato.;Mentre cucinavo, ha chiamato Luca.;Mentre cucinavo, Luca ha chiamato.;Mentre cucinavo ha telefonato Luca.;Mentre cucinavo ha chiamato Luca.|mentre + imperfetto
Yorgundum ve evde kaldım.|Ero stanco e sono rimasto a casa.;Ero stanca e sono rimasta a casa.;Ero stanco e sono restato a casa.;Ero stanca e sono restata a casa.|ero …`},
r:{title:"Kara perşembe",scene:"Derya o akşam günlüğüne yazıyor.",intro:"Derya'nın günlüğünü oku. O gün neler ters gitti?",gloss:"allagato=su basmış;critico=eleştirmen;macchia=leke;complimenti=övgü, tebrik;ridere=gülmek",text:["Giovedì, ore 23","Che giornata! Di solito mi alzo alle sette, ma stanotte è mancata la luce e la sveglia non ha suonato. Mi sono svegliata alle otto e quaranta. Mi sono lavata, mi sono vestita e sono corsa alla porta. In quel momento ho sentito un rumore: la lavatrice perdeva acqua e il pavimento era allagato!","Ho pulito tutto con tre asciugamani e sono uscita. L'autobus era appena partito, quindi ho corso fino alla trattoria. Mentre entravo, Gino gridava al telefono: a pranzo veniva un critico famoso di una rivista!","Il primo piatto è andato bene. Poi, mentre portavo il secondo, Pedro ha aperto la porta e il sugo è finito sulla camicia del critico. Silenzio. Tutti mi guardavano.","E lui? Si è messo a ridere! Ha detto: “Se la macchia è così buona, voglio assaggiare tutto il piatto”. È restato tre ore e ha fatto i complimenti a tutti. Adesso vado a dormire. Lentamente."],qs:`Alarm neden çalmadı?|Elektrik gitti|Derya kurmayı unuttu;Telefon bozuldu|stanotte è mancata la luce e la sveglia non ha suonato
Derya çıkarken ne oldu?|Makine su kaçırdı|Anahtarı kayboldu;Sabun bitti|la lavatrice perdeva acqua e il pavimento era allagato!
Lokantaya nasıl gitti?|Koşarak|Otobüsle;Taksiyle|L'autobus era appena partito, quindi ho corso fino alla trattoria.
Sos neden döküldü?|Pedro kapıyı açtı|Derya kaydı;Tabak kırıldı|mentre portavo il secondo, Pedro ha aperto la porta e il sugo è finito sulla camicia del critico
Eleştirmen ne yaptı?|Güldü ve kaldı|Kızıp gitti;Para istedi|È restato tre ore e ha fatto i complimenti a tutti.`},
l:{title:"Neredesin?",scene:"Saat 9.10. Gino telefonda.",lines:`Gino m2: Derya! Sono le nove e dieci! Che cosa è successo?|Derya! Saat dokuzu on geçiyor! Ne oldu?
Derya f: Scusa, Gino! La sveglia non ha suonato.|Affet Gino! Alarm çalmadı.
Gino m2: E adesso dove sei?|Peki şimdi neredesin?
Derya f: In via Mazzini. Ho perso l'autobus e vengo a piedi.|Mazzini Sokağı'ndayım. Otobüsü kaçırdım, yürüyerek geliyorum.
Gino m2: Hai fatto la spesa? Mancano le uova!|Alışverişi yaptın mı? Yumurta eksik!
Derya f: No, ho dimenticato la lista a casa.|Hayır, listeyi evde unuttum.
Gino m2: Mamma mia! Allora mando Pedro al mercato.|Aman Tanrım! O zaman Pedro'yu pazara yolluyorum.
Derya f: Arrivo tra dieci minuti.|On dakikaya geliyorum.
Gino m2: Corri! All'una viene a pranzo un critico importante.|Koş! Saat birde önemli bir eleştirmen yemeğe geliyor.`,qs:`Derya neden geç kaldı?|Alarm çalmadı|Hastalandı;Trafik vardı|1
Derya lokantaya nasıl geliyor?|A piedi|In autobus;In bicicletta|3
Ne eksik?|Le uova|La farina;Il latte|4
Pazara kim gidiyor?|Pedro|Gino;Derya|6
Eleştirmen ne zaman geliyor?|All'una|Alle nove;Tra dieci minuti|8`},
s:{title:"Özür dile",scene:"Kursa geç kaldın. Öğretmen ne olduğunu soruyor.",rep:`Mi sono svegliata tardi.|Geç uyandım.
Mentre uscivo, pioveva.|Çıkarken yağmur yağıyordu.
Ho perso l'autobus.|Otobüsü kaçırdım.
Che cosa è successo?|Ne oldu?
Di solito mi alzo presto.|Genellikle erken kalkarım.`,me:"Öğrenci",other:"Öğretmen",g:"f2",role:`Buongiorno! Sono le dieci. Che cosa è successo?|Mi scusi, la sveglia non ha suonato.|Özür dile, alarmın çalmadığını söyle.
E a che ora ti sei alzato?|Mi sono alzato alle nove.|Dokuzda kalktığını söyle.
Sei venuto a piedi?|Sì, ho perso l'autobus.|Evet de, otobüsü kaçırdığını söyle.
Hai almeno fatto i compiti?|Sì, ma ho dimenticato il quaderno.|Evet de, ama defteri unuttuğunu söyle.
Va bene. Hai fatto colazione?|No, non ho mangiato niente.|Hayır de, hiçbir şey yemediğini söyle.`,own:["Ters giden bir gününü anlat. Yaklaşık 45 saniye konuş ve bunları söyle:",["Kaçta kalktığın","İlk ters giden şey","O sırada ne yaptığın (mentre …)","Sonra ne olduğu","Günün nasıl bittiği"],["Ieri mi sono svegliato / svegliata …","Mentre …, …","Poi …","Ero …","Alla fine …"],"Ieri mi sono svegliato alle nove, molto tardi. Mentre facevo la doccia, è finita l'acqua calda. Mi sono vestito subito e sono uscito, ma pioveva e ho dimenticato l'ombrello. Poi ho perso l'autobus. Ero bagnato e stanco. Alla fine il mio capo mi ha offerto un caffè, quindi la giornata è finita bene."]},
y:{title:"Ne gündü!",scene:"Pedro da o gün olanları annesine yazıyor.",order:["Cara mamma,","oggi mi sono alzato presto, ma è stata una giornata terribile.","Mentre aprivo la porta, Derya portava un piatto di pasta.","Il sugo è finito sulla camicia di un critico!","E tu, come hai passato la giornata?","Pedro"],task:"Bir arkadaşına ters giden bir gününü yaz. En az 5 cümle, 45 kelime civarı.",points:["Selam ver, kaçta kalktığını yaz","Neyin ters gittiğini yaz","mentre ile bir cümle kur","Günün nasıl bittiğini yaz","Bir soru sor"],starts:["Caro / Cara …,","oggi mi sono alzato / alzata …","Mentre …","Poi …","E tu, …?"],must:[["mi sono|ci siamo|si è","Dönüşlü fiili geçmişte kullandın"],["\\bmentre\\b","mentre kullandın"]],sample:"Caro Pedro,\n\nieri è stata una giornata difficile. Mi sono svegliata tardi e non ho fatto colazione. Mentre andavo al lavoro, ha cominciato a piovere e non avevo l'ombrello. In ufficio ho dimenticato una riunione. La sera, però, ho cenato con mia sorella e ci siamo riposate insieme sul divano.\n\nE tu, che cosa hai fatto ieri?\n\nDeniz"},
t:{scene:"Eleştirmenin yazısı çıktı: beş üzerinden dört yıldız ve bir leke.",r:`Ogni sabato Luca pulisce la cucina e Marta fa la spesa. Pedro porta fuori la spazzatura, quando se lo ricorda!|Alışverişi kim yapıyor?|Marta|Luca;Pedro
Mentre dormivamo, qualcuno ha rubato le nostre biciclette dal cortile.|Bisikletler ne zaman çalınmış?|Herkes uyurken|Öğle yemeğinde;Herkes işteyken
Di solito ceno alle otto, ma ieri ho lavorato fino alle dieci e mi sono addormentata senza mangiare.|Dün akşam ne yedi?|Niente|Un panino;Una minestra`,l:`f: A che ora vi siete alzati? ~m: Alle undici! Era domenica.|Kaçta kalkmışlar?|Alle undici|Alle sette;Alle nove
m: Perché non rispondevi al telefono? ~f2: Mi facevo la doccia, scusa.|Kadın telefona neden bakmamış?|Duştaydı|Uyuyordu;Yemek yapıyordu
f: Hai stirato le camicie? ~m2: Solo una. Poi si è rotto il ferro.|Kaç gömlek ütülenmiş?|Una|Nessuna;Tutte`,y:`Erken kalktım.|Mi sono alzato presto.;Mi sono alzata presto.
Anahtarları unuttum.|Ho dimenticato le chiavi.
Genellikle birde öğle yemeği yerim.|Di solito pranzo all'una.;Pranzo di solito all'una.`,s:`Kursa geç kaldın: Alarmın çalmadığını söyle.|La sveglia non ha suonato.
Birine ne olduğunu sor.|Che cosa è successo?;Cosa è successo?;Cos'è successo?
Kanepede uyuyakaldığını söyle.|Mi sono addormentato sul divano.;Mi sono addormentata sul divano.`}});
