K({k:"time",name:"Sayılar ve saat",story:"Derya'nın ilk haftası dolu: kurs, iş görüşmesi, Pedro'yla kahve. Saatleri karıştırmaması gerek. Bu konuda saymayı, saati ve gününü söylemeyi öğreneceksin.",
can:["Kısa bir günlük programı anlarsın.","Buluşma saatini konuşan iki kişiyi anlarsın.","Saati sorar ve bir buluşma ayarlarsın.","Bir gününü kısaca yazarsın."],
w:`Birden on ikiye|Asansörsüz evde Derya merdivenleri sayıyor.
uno|bir|Il numero è uno.|Numara bir.
due|iki|Ho due amici qui.|Burada iki arkadaşım var.
tre|üç|Tre caffè, per favore.|Üç kahve lütfen.
quattro|dört|Ci sono quattro sedie.|Dört sandalye var.
cinque|beş|Il bambino ha cinque anni.|Çocuk beş yaşında.
sei|altı|La cena è alle sei.|Akşam yemeği altıda.
sette|yedi|Ho sette euro.|Yedi avrom var.
otto|sekiz|Il corso è alle otto.|Kurs sekizde.
nove|dokuz|Sono le nove.|Saat dokuz.
dieci|on|Aspetto dieci minuti.|On dakika bekliyorum.
undici|on bir|Leo dorme fino alle undici.|Leo on bire kadar uyuyor.
dodici|on iki|Ceren ha dodici amiche.|Ceren'in on iki arkadaşı var.

Saat kaç?|Derya telefonuna bakıyor: geç mi kaldı?
l'ora|saat (süre, vakit)|Che ora è?|Saat kaç?
il minuto|dakika|Un minuto, per favore!|Bir dakika lütfen!
il mezzogiorno|öğlen, saat on iki|È mezzogiorno.|Saat öğlen on iki.
il quarto|çeyrek|Sono le tre e un quarto.|Saat üçü çeyrek geçiyor.
mezzo|yarım|Compro mezzo chilo di pane.|Yarım kilo ekmek alıyorum.
venti|yirmi|Sono le due e venti.|Saat ikiyi yirmi geçiyor.
trenta|otuz|Il treno parte tra trenta minuti.|Tren otuz dakika sonra kalkıyor.
adesso|şimdi|Adesso sono a casa.|Şimdi evdeyim.
presto|erken; yakında|È ancora presto.|Daha erken.
tardi|geç|È tardi, vado a casa.|Geç oldu, eve gidiyorum.
quando|ne zaman|Quando comincia il film?|Film ne zaman başlıyor?
cominciare|başlamak|Il corso comincia alle nove.|Kurs dokuzda başlıyor.
finire|bitmek; bitirmek|La lezione finisce a mezzogiorno.|Ders öğlen bitiyor.

Sabahtan geceye|Derya'nın bir günü nasıl geçiyor?
la mattina|sabah|La mattina bevo un caffè.|Sabahları kahve içerim.
il pomeriggio|öğleden sonra|Il pomeriggio lavoro.|Öğleden sonra çalışıyorum.
la sera|akşam|La sera mangio con Marta.|Akşam Marta'yla yemek yerim.
la notte|gece|La notte dormo bene.|Gece iyi uyurum.
Buonanotte!|İyi geceler!|Sono stanca. Buonanotte!|Yorgunum. İyi geceler!
oggi|bugün|Oggi non lavoro.|Bugün çalışmıyorum.
domani|yarın|Domani ho lezione.|Yarın dersim var.
prima|önce|Prima mangio, poi studio.|Önce yemek yerim, sonra ders çalışırım.
dopo|sonra|Dopo la lezione torno a casa.|Dersten sonra eve dönerim.
sempre|her zaman|Marta studia sempre.|Marta hep ders çalışıyor.
spesso|sık sık|Luca telefona spesso.|Luca sık sık telefon eder.
lavorare|çalışmak|Mi piace lavorare la mattina.|Sabahları çalışmayı severim.`,
g:{title:"Saat ve -are fiilleri",scene:"Derya haftasını planlıyor.",rules:[
{h:"Saat üç, saat üçte: sono le, alle",p:"Saat kaç? Che ora è? diye sorulur. Cevap sono le + sayı; yalnız bir için è l'una. “Saat kaçta?” A che ora?, cevap alle + sayı (bir için all'una). Buçuk e mezza, çeyrek geçe e un quarto, kala meno.",t:[["Sono le tre.","","Saat üç."],["È l'una.","","Saat bir."],["Sono le tre e mezza.","","Saat üç buçuk."],["Sono le tre meno dieci.","","Saat üçe on var."],["alle tre","","saat üçte"]],ex:[["Che ora è? Sono le otto.","Saat kaç? Saat sekiz."],["A che ora comincia il corso? Alle nove.","Kurs saat kaçta başlıyor? Dokuzda."]],
gaps:[["___ le cinque.","Sono",["È","Alle"],"Saat beş.","Birden büyük saatler: sono le."],["___ l'una.","È",["Sono","Ho"],"Saat bir.","Yalnız “bir” için è l'una."],["Il film comincia ___ otto.","alle",["le","sono"],"Film sekizde başlıyor.","Saat …de = alle."],["Sono le due e ___.","mezza",["mezzo giorno","metà"],"Saat iki buçuk.","Buçuk = e mezza."],["Sono le quattro ___ dieci.","meno",["e un","prima"],"Saat dörde on var.","Kala = meno."]]},
{h:"Her günkü işler: -are fiilleri",p:"lavorare, parlare, mangiare, studiare gibi fiillerde -are atılır, kişinin eki gelir. İtalyancanın en kalabalık fiil grubu budur.",t:[["(io) lavoro","","çalışıyorum"],["(tu) lavori","","çalışıyorsun"],["(lui / lei) lavora","","çalışıyor"],["(noi) lavoriamo","","çalışıyoruz"],["(loro) lavorano","","çalışıyorlar"]],ex:[["Marta studia la sera.","Marta akşam ders çalışıyor."],["A che ora mangiamo?","Kaçta yemek yiyoruz?"]],
gaps:[["Io ___ la mattina.","lavoro",["lavora","lavori"],"Sabahları çalışıyorum.","Io: -o."],["Marta ___ medicina.","studia",["studio","studiano"],"Marta tıp okuyor.","Lei: -a."],["Tu ___ italiano?","parli",["parla","parlo"],"İtalyanca konuşuyor musun?","Tu: -i."],["Noi ___ alle otto.","mangiamo",["mangiano","mangia"],"Sekizde yemek yiyoruz.","Noi: -iamo."]]}]},
c:{title:"Saat kaçta?",scene:"Derya ve Pedro buluşma ayarlıyor.",b:`Sono le sette e mezza.|Saat yedi buçuk.
Il corso comincia alle nove.|Kurs dokuzda başlıyor.
La mattina bevo un caffè.|Sabahları kahve içerim.
A che ora mangiamo?|Saat kaçta yemek yiyoruz?
Oggi lavoro fino alle sei.|Bugün altıya kadar çalışıyorum.
Domani ho lezione.|Yarın dersim var.`,y:`Saat kaç?|Che ora è?;Che ore sono?|Che ora …?
Saat beş.|Sono le cinque.|Sono le …
Kurs sekizde başlıyor.|Il corso comincia alle otto.|…de = alle
Akşam ders çalışıyorum.|La sera studio.;Studio la sera.|io: -o`},
r:{title:"Pedro'nun günü",scene:"Pedro Derya'ya gününü yazmış. Bir boşluk bulacaklar.",intro:"Bir mesaj okuyorsun. Önce bir kez baştan sona oku.",gloss:"mi alzo=kalkıyorum;poi=sonra;fino a=-e kadar;libero=boş, müsait;bar=kafe",text:["Ciao Derya!","Oggi ho una giornata lunga. Mi alzo alle sette e mangio un po' di pane. Il corso comincia alle nove e finisce a mezzogiorno.","Dopo il corso mangio un panino. Il pomeriggio lavoro in un bar, dalle due fino alle sei e mezza.","La sera sono libero! Prendiamo un caffè alle sette? O è tardi per te? Domani invece lavoro la mattina.","Pedro"],qs:`Pedro kaçta kalkıyor?|Alle sette|Alle nove;Alle sei|Mi alzo alle sette e mangio un po' di pane.
Kurs ne zaman bitiyor?|A mezzogiorno|Alle nove;Alle due|Il corso comincia alle nove e finisce a mezzogiorno.
Pedro öğleden sonra ne yapıyor?|Lavora.|Studia.;Dorme.|Il pomeriggio lavoro in un bar, dalle due fino alle sei e mezza.
Pedro ne zaman müsait?|La sera|La mattina;Il pomeriggio|La sera sono libero!
Pedro yarın ne zaman çalışıyor?|La mattina|La sera;La notte|Domani invece lavoro la mattina.`},
l:{title:"Kahve ne zaman?",scene:"Derya Pedro'yu arıyor.",lines:`Pedro m2: Pronto! Ciao, Derya.|Alo! Selam Derya.
Derya f: Ciao, Pedro! Che ora è adesso?|Selam Pedro! Şimdi saat kaç?
Pedro m2: Sono le cinque e un quarto.|Beşi çeyrek geçiyor.
Derya f: Allora, il caffè alle sette?|Peki, kahve yedide mi?
Pedro m2: Mmm, finisco alle sei e mezza. Alle sette va bene.|Hımm, altı buçukta bitiriyorum. Yedi olur.
Derya f: Ah no, scusa! Alle sette mangio con Marta.|Ah hayır, pardon! Yedide Marta'yla yemek yiyorum.
Pedro m2: Allora dopo cena. Alle nove?|O zaman yemekten sonra. Dokuzda?
Derya f: Alle nove è tardi. Alle otto e mezza?|Dokuz geç. Sekiz buçuk?
Pedro m2: Va bene! Dove?|Olur! Nerede?
Derya f: Al bar in piazza. Ciao!|Meydandaki kafede. Hoşça kal!`,qs:`Şimdi saat kaç?|5:15|5:30;4:45|2
Pedro işi kaçta bitiriyor?|Alle 6:30|Alle 7:00;Alle 6:00|4
Derya yedide ne yapıyor?|Mangia con Marta.|Lavora al bar.;Studia con Pedro.|5
Kaçta buluşuyorlar?|Alle 8:30|Alle 9:00;Alle 7:00|7
Nerede buluşuyorlar?|Al bar|A casa di Marta;Al corso|9`},
s:{title:"Buluşma ayarla",scene:"Bir arkadaşınla kahve içmek istiyorsun.",rep:`Che ora è?|Saat kaç?
Sono le quattro e mezza.|Saat dört buçuk.
A che ora comincia il film?|Film saat kaçta başlıyor?
Alle otto va bene.|Sekiz olur.
Domani lavoro fino alle sei.|Yarın altıya kadar çalışıyorum.`,me:"Sen",other:"Marta",g:"f2",role:`Prendiamo un caffè domani?|Sì, a che ora?|Evet de, saat kaçta olduğunu sor.
Alle quattro?|No, lavoro fino alle cinque.|Hayır de, beşe kadar çalıştığını söyle.
Allora alle sei?|Sì, alle sei va bene.|Evet de, altının uygun olduğunu söyle.
Al bar in piazza?|Va bene. A domani!|Tamam de, yarın görüşürüz de.
Scusa, che ora è adesso?|Sono le tre e mezza.|Saatin üç buçuk olduğunu söyle.`,own:["Bir gününü anlat. Yaklaşık 30 saniye konuş ve bunları söyle:",["Sabah ne yaptığın","Saat kaçta başladığın","Öğleden sonra ne yaptığın","Akşam ne yaptığın"],["La mattina …","Comincio alle …","Il pomeriggio …","La sera …","Dopo …"],"La mattina mangio alle otto e bevo un tè. Comincio a lavorare alle nove. A mezzogiorno mangio un panino. Il pomeriggio lavoro fino alle cinque. La sera cucino e parlo con mia madre."]},
y:{title:"Bir günün",scene:"Öğretmen ödev verdi: “La mia giornata.”",order:["Ciao Marta,","oggi comincio il corso alle nove.","A mezzogiorno mangio con Pedro.","Il pomeriggio studio a casa.","La sera cucino io! A che ora mangiamo?","Derya"],task:"Şimdi kendi gününü yaz. En az 5 cümle, 30 kelime civarı.",points:["Selam ver","Sabah ne yaptığını yaz","En az iki saat yaz","Akşam ne yaptığını yaz","Bir soru sor"],starts:["Ciao Marta,","La mattina …","Alle nove …","Il pomeriggio …","La sera …"],must:[["\\balle\\b|all['’]una|mezzogiorno","Saat yazdın"],["mattina|pomeriggio|sera","Günün bölümlerini yazdın"]],sample:"Ciao Marta,\n\nla mattina mangio alle sette e mezza. Alle nove comincio a lavorare. A mezzogiorno mangio con un'amica. Il pomeriggio lavoro fino alle cinque. La sera studio italiano e guardo un film.\n\nE tu? A che ora finisci oggi?\n\nDeniz"},
t:{scene:"Hafta bitti, Derya hiç geç kalmadı.",r:`Il corso comincia alle dieci e finisce all'una.|Kurs kaçta bitiyor?|All'una|Alle dieci;A mezzogiorno
La farmacia è aperta la mattina dalle otto e mezza.|Eczane ne zaman açılıyor?|Alle 8:30|Alle 9:30;Alle 8:00
Prima studio, poi mangio con Luca.|Önce ne yapıyor?|Studia.|Mangia.;Dorme.`,l:`f: Scusi, che ora è? ~m: Sono le dieci meno dieci.|Saat kaç?|9:50|10:10;9:10
m: Lavori domani? ~f: Sì, ma solo il pomeriggio.|Kadın yarın ne zaman çalışıyor?|Öğleden sonra|Sabah;Akşam
f: Il film comincia alle nove? ~m2: No, alle otto e mezza.|Film kaçta?|8:30|9:00;9:30`,y:`Saat dokuz.|Sono le nove.
Bugün çalışıyorum.|Oggi lavoro.;Lavoro oggi.
Sekizde yemek yiyoruz.|Mangiamo alle otto.;Alle otto mangiamo.`,s:`Saati sor.|Che ora è?;Che ore sono?
Saatin üç olduğunu söyle.|Sono le tre.
Filmin kaçta başladığını sor.|A che ora comincia il film?`}});
