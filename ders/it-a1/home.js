K({k:"home",name:"Ev ve eşyalar",story:"Derya'nın odası neredeyse boş, evin eski bir kiralık daire olduğu da belli. Marta ve signora Bassi eşya bulmaya yardım ediyor. Bu konuda evi anlatmayı ve oda sormayı öğreneceksin.",
can:["Kiralık ev ilanını anlarsın.","Bir ev gezilirken geçen konuşmayı anlarsın.","Evde ne olduğunu sorar, odanı anlatırsın.","Evini anlatan kısa bir mesaj yazarsın."],
w:`Evin odaları|Marta evi gezdiriyor.
la casa|ev|La casa è in centro.|Ev merkezde.
l'appartamento|daire|L'appartamento ha tre camere.|Dairenin üç odası var.
la camera|oda (yatak odası, otel odası)|La camera di Derya è piccola.|Derya'nın odası küçük.
la cucina|mutfak|La cucina è grande.|Mutfak büyük.
il bagno|banyo, tuvalet|Dov'è il bagno?|Banyo nerede?
il soggiorno|oturma odası|Marta è nel soggiorno.|Marta oturma odasında.
la porta|kapı|La porta è bianca.|Kapı beyaz.
la finestra|pencere|In camera c'è una finestra.|Odada bir pencere var.
il giardino|bahçe|Il giardino è molto bello.|Bahçe çok güzel.
il piano|kat|Siamo al terzo piano.|Üçüncü kattayız.
l'ascensore|asansör|Non c'è l'ascensore.|Asansör yok.
dove|nerede; nereye|Scusa, dove sei?|Pardon, neredesin?
abitare|oturmak, ikamet etmek|Abito con Marta.|Marta'yla oturuyorum.

Eşyalar|Odaya ne lazım?
il letto|yatak|Il letto è nuovo.|Yatak yeni.
il tavolo|masa|Il libro è sul tavolo.|Kitap masanın üstünde.
la sedia|sandalye|C'è solo una sedia.|Yalnızca bir sandalye var.
il divano|kanepe|Il gatto dorme sul divano.|Kedi kanepede uyuyor.
l'armadio|dolap, gardırop|L'armadio è vecchio.|Dolap eski.
la lampada|lamba|La lampada è di Marta.|Lamba Marta'nın.
la doccia|duş|In bagno c'è la doccia.|Banyoda duş var.
il frigorifero|buzdolabı|Il latte è nel frigorifero.|Süt buzdolabında.
il bicchiere|bardak|Il bicchiere è pulito.|Bardak temiz.
il piatto|tabak; yemek (çeşit)|Il piatto è sul tavolo.|Tabak masada.
su|üstünde|Metto le chiavi su una sedia.|Anahtarları bir sandalyenin üstüne koyuyorum.
sotto|altında|Il gatto è sotto il letto.|Kedi yatağın altında.
in|içinde; -e (ülke)|Derya è in cucina.|Derya mutfakta.

Ev nasıl?|Derya evi annesine telefonda anlatıyor.
grande|büyük|Il soggiorno è grande.|Oturma odası büyük.
piccolo|küçük|Il bagno è piccolo.|Banyo küçük.
nuovo|yeni|Il divano è nuovo.|Kanepe yeni.
bello|güzel|L'appartamento è bello.|Daire güzel.
brutto|çirkin|Il tavolo è brutto.|Masa çirkin.
pulito|temiz|Il bagno è pulito.|Banyo temiz.
sporco|kirli|Il piatto è sporco.|Tabak kirli.
la chiave|anahtar|Ecco la chiave di casa.|İşte evin anahtarı.
l'affitto|kira|L'affitto è di 400 euro.|Kira 400 avro.
ma|ama|È piccola, ma bella.|Küçük ama güzel.
qui|burada|Il letto va qui.|Yatak buraya.
lì|orada|La lampada è lì.|Lamba orada.
Benvenuti!|Hoş geldiniz!|Benvenuti a casa nostra!|Evimize hoş geldiniz!
lavare|yıkamak|Devo lavare i piatti.|Bulaşıkları yıkamam gerek.`,
g:{title:"c'è, ci sono ve sıfatlar",scene:"Derya odasında ne olduğunu anlatacak.",rules:[
{h:"Var demek: c'è, ci sono",p:"“Bir yerde bir şey var” derken avere değil, tek şey için c'è, birden çok şey için ci sono kullanılır. Olumsuzu non c'è ve non ci sono. Soruda diziliş değişmez, yalnız ses yükselir.",t:[["C'è un letto.","","Bir yatak var."],["Ci sono due sedie.","","İki sandalye var."],["Non c'è la doccia.","","Duş yok."],["C'è un giardino?","","Bahçe var mı?"]],ex:[["In cucina c'è un tavolo.","Mutfakta bir masa var."],["Ci sono tre camere.","Üç oda var."]],
gaps:[["In camera ___ un letto.","c'è",["ci sono","è"],"Odada bir yatak var.","Tek yatak: c'è."],["In cucina ___ quattro sedie.","ci sono",["c'è","sono"],"Mutfakta dört sandalye var.","Dört sandalye: ci sono."],["___ l'ascensore.","Non c'è",["Non ci sono","Non è"],"Asansör yok.","Tek şey yok: non c'è."],["___ due finestre?","Ci sono",["C'è","Hanno"],"İki pencere var mı?","İki pencere: ci sono."],["Nel soggiorno ___ un divano nuovo.","c'è",["ci sono","ha"],"Oturma odasında yeni bir kanepe var.","Tek kanepe: c'è."]]},
{h:"Sıfat isme uyar: nuovo, nuova",p:"-o ile biten sıfat dişil isimde -a olur. Çoğulda eril -i, dişil -e gelir. -e ile bitenler (grande) tekilde hiç değişmez, çoğulda -i olur. Renkler ve çoğu sıfat isimden sonra gelir.",t:[["il tavolo nuovo → la casa nuova","","yeni masa → yeni ev"],["i tavoli nuovi → le case nuove","","yeni masalar → yeni evler"],["il letto grande → la cucina grande","","büyük yatak → büyük mutfak"]],ex:[["La sedia è vecchia.","Sandalye eski."],["I bicchieri sono puliti.","Bardaklar temiz."]],
gaps:[["La cucina è ___.","piccola",["piccolo","piccoli"],"Mutfak küçük.","cucina dişil: -a."],["Il divano è ___.","bello",["bella","belle"],"Kanepe güzel.","divano eril: -o."],["Le camere sono ___.","nuove",["nuovi","nuova"],"Odalar yeni.","Dişil çoğul: -e."],["La casa è ___.","grande",["granda","grandi"],"Ev büyük.","-e tekilde değişmez."]]}]},
c:{title:"Odanı anlat",scene:"Derya annesine evi anlatıyor.",b:`In camera c'è un letto.|Odada bir yatak var.
La cucina è molto grande.|Mutfak çok büyük.
Ci sono due finestre.|İki pencere var.
Non c'è l'ascensore.|Asansör yok.
Dov'è il bagno?|Banyo nerede?
Il gatto è sotto il tavolo.|Kedi masanın altında.`,y:`Bahçe var mı?|C'è un giardino?;C'è il giardino?|tek şey: c'è
Ev küçük ama güzel.|La casa è piccola, ma bella.;La casa è piccola ma bella.;La casa è piccola ma è bella.|casa dişil: -a
Üç sandalye var.|Ci sono tre sedie.|çoğul: ci sono
Anahtar nerede?|Dov'è la chiave?|nerede = dov'è`},
r:{title:"Kiralık oda",scene:"Pedro da oda arıyor. Signora Bassi ona bir ilan gösteriyor.",intro:"Bir ilan okuyorsun. Önce bir kez baştan sona oku.",gloss:"affittasi=kiralık;luminosa=aydınlık;al mese=ayda;vicino a=yakınında;animali=hayvanlar",text:["Affittasi camera a Bologna, via Mascarella 12.","La camera è piccola, ma luminosa. Ci sono un letto, un armadio e un tavolo. La sedia non c'è.","L'appartamento è al secondo piano, senza ascensore. La cucina è grande e il bagno è nuovo, con doccia. In casa abitano due studenti.","L'affitto è di 380 euro al mese. La casa è vicino all'università. Animali: no, grazie.","Telefono: signora Neri, 051 555 0142."],qs:`Odada ne yok?|Una sedia|Un armadio;Un tavolo|La sedia non c'è.
Daire hangi katta?|Al secondo piano|Al primo piano;Al terzo piano|L'appartamento è al secondo piano, senza ascensore.
Banyo nasıl?|Nuovo|Grande;Vecchio|La cucina è grande e il bagno è nuovo, con doccia.
Evde kim oturuyor?|Due studenti|La signora Neri;Una famiglia|In casa abitano due studenti.
Kira ne kadar?|380 euro|280 euro;390 euro|L'affitto è di 380 euro al mese.`},
l:{title:"Evi gezerken",scene:"Pedro odayı görmeye gidiyor.",lines:`Signora Neri f2: Buongiorno! Prego, entri. Questa è la cucina.|İyi günler! Buyurun, girin. Burası mutfak.
Pedro m2: È grande! C'è anche il frigorifero nuovo.|Büyükmüş! Yeni buzdolabı da var.
Signora Neri f2: Sì. E qui c'è il bagno, con la doccia.|Evet. Burada da banyo var, duşlu.
Pedro m2: Bene. Dov'è la camera?|Güzel. Oda nerede?
Signora Neri f2: Lì, a destra. È un po' piccola.|Orada, sağda. Biraz küçük.
Pedro m2: Ma è bella! Ci sono due finestre.|Ama güzel! İki pencere var.
Signora Neri f2: Sì, e il giardino è sotto la finestra.|Evet, bahçe de pencerenin altında.
Pedro m2: L'affitto è di 380 euro?|Kira 380 avro mu?
Signora Neri f2: Sì, e il wifi è gratis.|Evet, wifi de ücretsiz.
Pedro m2: Perfetto. La camera mi piace!|Harika. Odayı beğendim!`,qs:`Mutfakta yeni olan ne?|Il frigorifero|Il tavolo;La porta|1
Oda nerede?|A destra|A sinistra;Al primo piano|4
Oda nasıl?|Piccola ma bella|Grande e nuova;Piccola e brutta|5
Odada kaç pencere var?|Due|Una;Tre|5
Neye para ödenmiyor?|Il wifi|La camera;La cucina|8`},
s:{title:"Oda sor",scene:"Kiralık bir oda için ev sahibiyle konuşuyorsun.",rep:`Com'è la camera?|Oda nasıl?
C'è un armadio?|Dolap var mı?
La cucina è grande.|Mutfak büyük.
Dov'è il bagno?|Banyo nerede?
La casa mi piace.|Evi beğendim.`,me:"Oda arayan",other:"Ev sahibi",g:"f2",role:`Pronto? Chi parla?|Buongiorno, sono Derya.|İyi günler de, adını söyle (Derya).
Buongiorno! La camera è libera.|Com'è la camera?|Odanın nasıl olduğunu sor.
È piccola, ma bella.|C'è un letto?|Yatak olup olmadığını sor.
Sì, c'è un letto grande.|Quanto costa la camera?|Odanın fiyatını sor.
400 euro.|Va bene, grazie.|Tamam de, teşekkür et.`,own:["Evini ya da odanı anlat. Yaklaşık 30 saniye konuş ve bunları söyle:",["Nerede oturduğun","Kaç oda olduğu","Odandaki eşyalar","Evin nasıl olduğu"],["Abito a …","La casa ha …","In camera c'è …","Ci sono …","La casa è …"],"Abito ad Ankara, in un appartamento al terzo piano. Ci sono due camere, una cucina e un bagno. In camera c'è un letto grande e c'è un armadio vecchio. La casa è piccola, ma mi piace."]},
y:{title:"Evimi anlatıyorum",scene:"Derya kardeşi Ceren'e yeni odasını yazıyor.",order:["Ciao Ceren,","la mia camera è piccola, ma bella.","C'è un letto e c'è un armadio.","Non c'è la televisione.","E la tua camera? Com'è?","Derya"],task:"Şimdi evini ya da odanı bir arkadaşına yaz. En az 5 cümle, 30 kelime civarı.",points:["Selam ver","Evin nasıl olduğunu yaz","Odandaki eşyaları yaz","Evde olmayan bir şeyi yaz","Bir soru sor"],starts:["Ciao Ceren,","La mia casa è …","In camera c'è …","Ci sono …","Non c'è …"],must:[["c['’]è|ci sono","c'è / ci sono kullandın"],["grand|piccol|bell|brutt|nuov|vecchi","Evin nasıl olduğunu yazdın"]],sample:"Ciao Marco,\n\nabito in un appartamento nuovo. La casa è piccola, ma bella. Ci sono due camere e una cucina grande. In camera c'è un letto e ci sono due sedie. Non c'è il giardino.\n\nE la tua casa? Com'è?\n\nDeniz"},
t:{scene:"Oda artık boş değil.",r:`In cucina c'è un tavolo con sei sedie. Il frigorifero è vecchio.|Buzdolabı nasıl?|Vecchio|Nuovo;Piccolo
L'appartamento è al quarto piano. L'ascensore c'è.|Ev hangi katta?|Al quarto|Al quinto;Al primo
Le chiavi sono sotto il libro, sul tavolo.|Anahtarlar nerede?|Sotto il libro|Sotto il tavolo;Sulla sedia`,l:`m: C'è il giardino? ~f: No, ma c'è un parco vicino.|Evde ne yok?|Bahçe|Mutfak;Banyo
f: Dov'è il gatto? ~m2: È sul divano.|Kedi nerede?|Kanepede|Yatakta;Masanın altında
m: Quante camere ci sono? ~f: Tre camere e due bagni.|Kaç oda var?|Üç|İki;Beş`,y:`Bir masa var.|C'è un tavolo.
Mutfak küçük.|La cucina è piccola.
İki yatak var.|Ci sono due letti.`,s:`Banyonun yerini sor.|Dov'è il bagno?
Asansör olmadığını söyle.|Non c'è l'ascensore.
Evin büyük olduğunu söyle.|La casa è grande.`}});
