K({k:"shop",name:"Alışveriş ve giyim",story:"Bologna'da hava serinledi. Derya'nın hem bir cekete hem de iş görüşmesi için düzgün bir gömleğe ihtiyacı var, parası da az. Bu konuda fiyat ve beden sormayı öğreneceksin.",
can:["Mağaza ilanını ve indirim duyurusunu anlarsın.","Mağazadaki alışveriş konuşmasını anlarsın.","Fiyat ve beden sorar, beğendiğini söylersin.","Ne aldığını anlatan kısa bir mesaj yazarsın."],
w:`Dolapta ne var?|Derya bavulunu yerleştiriyor.
la maglietta|tişört|La maglietta è nuova.|Tişört yeni.
la camicia|gömlek|La camicia è molto bella.|Gömlek çok güzel.
i pantaloni|pantolon|I pantaloni sono vecchi.|Pantolon eski.
la gonna|etek|La gonna è di Marta.|Etek Marta'nın.
il vestito|elbise; giysi|Il vestito è per la festa.|Elbise parti için.
la giacca|ceket|La giacca è piccola.|Ceket küçük.
il cappotto|palto, kaban|Il cappotto è nell'armadio.|Palto dolapta.
la scarpa|ayakkabı|Dov'è l'altra scarpa?|Öbür ayakkabı nerede?
la borsa|çanta|La borsa è sulla sedia.|Çanta sandalyede.
gli occhiali|gözlük|Dove sono gli occhiali?|Gözlük nerede?
la taglia|beden|Che taglia ha?|Kaç beden giyiyorsunuz?
lungo|uzun|Il vestito è lungo.|Elbise uzun.
corto|kısa|Il cappotto è corto.|Palto kısa.

Renkler|Hangi renk Derya'ya yakışır?
bianco|beyaz|Il vestito è bianco.|Elbise beyaz.
nero|siyah|Il cappotto è nero.|Palto siyah.
rosso|kırmızı|Mi piace il rosso.|Kırmızıyı severim.
blu|mavi, lacivert|La giacca è blu.|Ceket lacivert.
verde|yeşil|La gonna è verde.|Etek yeşil.
giallo|sarı|Il vestito giallo è bello.|Sarı elbise güzel.
grigio|gri|Il cappotto è grigio.|Palto gri.
quale|hangi|Quale colore ti piace?|Hangi rengi seversin?
provare|denemek|Posso provare la giacca?|Ceketi deneyebilir miyim?
portare|taşımak, getirmek; giymek|Oggi porto la gonna.|Bugün etek giyiyorum.

Dükkânlar|Cumartesi günü alışveriş turu.
il negozio|dükkân, mağaza|Il negozio è in piazza.|Mağaza meydanda.
il supermercato|süpermarket|Il supermercato è grande.|Süpermarket büyük.
il mercato|pazar (yeri)|Il mercato è il venerdì.|Pazar cuma günleri kuruluyor.
aperto|açık|Il negozio è aperto.|Mağaza açık.
chiuso|kapalı|Oggi il mercato è chiuso.|Bugün pazar kapalı.
comprare|satın almak|Voglio comprare una giacca.|Bir ceket almak istiyorum.
cercare|aramak|Cerco una camicia bianca.|Beyaz bir gömlek arıyorum.
trovare|bulmak|Non trovo la mia taglia.|Bedenimi bulamıyorum.
niente|hiçbir şey|Oggi non compro niente.|Bugün hiçbir şey almıyorum.
altro|başka, diğer|Vorrei un altro colore.|Başka bir renk isterim.
che cosa|ne|Che cosa cerca?|Ne arıyorsunuz?

Fiyat ve ödeme|Kasada sıra var.
il prezzo|fiyat|Il prezzo è buono.|Fiyat iyi.
i soldi|para|Non ho i soldi.|Param yok.
la carta di credito|kredi kartı|Pago con la carta di credito.|Kredi kartıyla ödüyorum.
lo scontrino|fiş|Ecco lo scontrino.|Buyurun, fiş.
pagare|ödemek|Dove posso pagare?|Nerede ödeyebilirim?
costare|(fiyatı) … olmak, tutmak|Quanto costa la borsa?|Çanta ne kadar?
caro|pahalı; sevgili|Il cappotto è molto caro.|Palto çok pahalı.
economico|ucuz, hesaplı|Il mercato è economico.|Pazar ucuz.
quanto|ne kadar; kaç|Quanto costa?|Ne kadar?
troppo|fazla, aşırı|È troppo caro.|Fazla pahalı.
cinquanta|elli|Costa cinquanta euro.|Elli avro.
cento|yüz (100)|Il cappotto costa cento euro.|Palto yüz avro.
mille|bin|Non ho mille euro!|Bin avrom yok!`,
g:{title:"Çoğul ve questo, quello",scene:"Derya vitrindekileri göstermek istiyor.",rules:[
{h:"Bir gömlek, iki gömlek: -o → -i, -a → -e",p:"Çoğulda ismin son harfi değişir: -o ve -e yerine -i, -a yerine -e gelir. Artikel de değişir: il → i, la → le. Eril isim ünlüyle ya da zor sesle başlıyorsa gli. Vurgulu son harfte (caffè) isim değişmez.",t:[["il vestito → i vestiti","","elbise → elbiseler"],["la borsa → le borse","","çanta → çantalar"],["la chiave → le chiavi","","anahtar → anahtarlar"],["l'amico → gli amici","","arkadaş → arkadaşlar"]],ex:[["Le scarpe sono nuove.","Ayakkabılar yeni."],["I pantaloni sono lunghi.","Pantolon uzun."]],
gaps:[["Compro due ___.","magliette",["maglietta","maglietti"],"İki tişört alıyorum.","-a → -e."],["___ vestiti sono belli.","I",["Il","Le"],"Elbiseler güzel.","il → i."],["___ scarpe sono care.","Le",["La","I"],"Ayakkabılar pahalı.","la → le."],["Ho tre ___.","libri",["libro","libre"],"Üç kitabım var.","-o → -i."],["___ occhiali sono qui.","Gli",["I","Le"],"Gözlük burada.","Eril ve ünlüyle başlıyor: gli."]]},
{h:"Bu ne kadar? Quanto costa questo?",p:"Yakındaki için questo, uzaktaki için quello denir ve isme uyar: questa giacca, queste scarpe. Tek şeyin fiyatı quanto costa, birden çok şeyin fiyatı quanto costano ile sorulur.",t:[["questo vestito","","bu elbise"],["questa borsa","","bu çanta"],["queste scarpe","","bu ayakkabılar"],["Quanto costano?","","(bunlar) ne kadar?"]],ex:[["Quanto costa questa giacca?","Bu ceket ne kadar?"],["Quella è troppo cara.","O fazla pahalı."]],
gaps:[["Quanto ___ la camicia?","costa",["costano","costi"],"Gömlek ne kadar?","Tek gömlek: costa."],["Quanto ___ le scarpe?","costano",["costa","costi"],"Ayakkabılar ne kadar?","Çoğul: costano."],["Prendo ___ borsa.","questa",["questo","queste"],"Bu çantayı alıyorum.","borsa dişil: questa."],["___ vestito è troppo lungo.","Questo",["Questa","Questi"],"Bu elbise fazla uzun.","vestito eril: questo."]]}]},
c:{title:"Fiyat ve beden sor",scene:"Derya satış görevlisiyle konuşuyor.",b:`Quanto costa questa giacca?|Bu ceket ne kadar?
Cerco una camicia bianca.|Beyaz bir gömlek arıyorum.
Queste scarpe sono troppo piccole.|Bu ayakkabılar fazla küçük.
Posso provare il vestito?|Elbiseyi deneyebilir miyim?
Pago con la carta di credito.|Kredi kartıyla ödüyorum.
Prendo i pantaloni neri.|Siyah pantolonu alıyorum.`,y:`Bu fazla pahalı.|È troppo caro.;Questo è troppo caro.;È troppo cara.|fazla = troppo
Çanta ne kadar?|Quanto costa la borsa?|tek şey: costa
Bir ceket arıyorum.|Cerco una giacca.|cercare → cerco
Ayakkabılar yeni.|Le scarpe sono nuove.|dişil çoğul: -e`},
r:{title:"Sonbahar indirimi",scene:"Marta Derya'ya bir mağazanın ilanını göstermiş.",intro:"Bir ilan okuyorsun. Önce bir kez baştan sona oku.",gloss:"sconti=indirimler;invece di=yerine;donna=kadın;uomo=erkek;vicino alla=yakınında",text:["Sconti d'autunno da Moda Ferri!","Giacche da donna: solo 45 euro invece di 70 euro. Camicie bianche e blu: 25 euro. Cappotti da uomo: 95 euro.","Scarpe per bambini: 20 euro. Le borse non sono in sconto.","Il negozio è aperto dalle dieci alle otto di sera. Il lunedì mattina è chiuso.","Siamo in via Indipendenza 30, vicino alla stazione. Gli sconti finiscono sabato!"],qs:`Kadın ceketi şimdi ne kadar?|45 euro|70 euro;95 euro|Giacche da donna: solo 45 euro invece di 70 euro.
Gömlekler hangi renk?|Bianco e blu|Bianco e nero;Blu e grigio|Camicie bianche e blu: 25 euro.
Neyde indirim yok?|Le borse|Le scarpe;I cappotti|Le borse non sono in sconto.
Mağaza ne zaman kapalı?|Il lunedì mattina|Il sabato;Il lunedì sera|Il lunedì mattina è chiuso.
Mağaza nerede?|Vicino alla stazione|In piazza;Vicino al mercato|Siamo in via Indipendenza 30, vicino alla stazione.`},
l:{title:"Mağazada",scene:"Derya ceketini buldu gibi.",lines:`Commessa f2: Buongiorno! Che cosa cerca?|İyi günler! Ne arıyorsunuz?
Derya f: Cerco una giacca. Quanto costa questa verde?|Bir ceket arıyorum. Bu yeşil olan ne kadar?
Commessa f2: Quella costa ottanta euro.|O seksen avro.
Derya f: Mmm, è troppo cara. E quella blu?|Hımm, fazla pahalı. Peki şu lacivert olan?
Commessa f2: La giacca blu costa solo quarantacinque euro.|Lacivert ceket yalnızca kırk beş avro.
Derya f: Bene! Posso provare la taglia 42?|Güzel! 42 bedeni deneyebilir miyim?
Commessa f2: Mi dispiace, abbiamo solo la 40 e la 44.|Üzgünüm, yalnız 40 ve 44 var.
Derya f: Allora provo la 44.|O zaman 44'ü deneyeyim.
Commessa f2: Allora? Le piace?|Nasıl? Beğendiniz mi?
Derya f: Sì, è perfetta. La prendo! Pago con la carta.|Evet, harika. Alıyorum! Kartla ödüyorum.`,qs:`Yeşil ceket ne kadar?|80 euro|45 euro;40 euro|2
Lacivert ceket neden iyi?|È economica.|È lunga.;È italiana.|4
Hangi beden yok?|La 42|La 40;La 44|6
Derya hangi bedeni deniyor?|La 44|La 42;La 40|7
Nasıl ödüyor?|Con la carta|Con i soldi;Non paga|9`},
s:{title:"Alışveriş yap",scene:"Bir mağazadasın. Satış görevlisi yanına geldi.",rep:`Quanto costano questi pantaloni?|Bu pantolon ne kadar?
È troppo caro.|Fazla pahalı.
Posso provare la camicia?|Gömleği deneyebilir miyim?
Il colore mi piace.|Rengi beğendim.
Prendo la giacca nera.|Siyah ceketi alıyorum.`,me:"Müşteri",other:"Satış görevlisi",g:"f2",role:`Buongiorno! Che cosa cerca?|Cerco un cappotto nero.|Siyah bir palto aradığını söyle.
Ecco, questo è molto bello.|Quanto costa?|Fiyatını sor.
Centoventi euro.|È troppo caro.|Fazla pahalı olduğunu söyle.
Quello grigio costa settanta euro.|Posso provare quello grigio?|Gri olanı deneyip deneyemeyeceğini sor.
Certo! Le piace?|Sì, prendo il cappotto grigio.|Evet de, gri paltoyu aldığını söyle.`,own:["Bugün ne giydiğini ve ne almak istediğini anlat. Yaklaşık 30 saniye konuş ve bunları söyle:",["Bugün ne giydiğin","Renkleri","Ne almak istediğin","Ne kadar para vereceğin"],["Oggi porto …","Le scarpe sono …","Vorrei comprare …","Costa …","Mi piace …"],"Oggi porto i pantaloni neri e una camicia bianca. Le scarpe sono grigie. Vorrei comprare una giacca blu. Nel negozio in piazza costa cinquanta euro. Mi piace molto il colore."]},
y:{title:"Ne aldın?",scene:"Ceren soruyor: “Hai una giacca nuova?”",order:["Ciao Ceren,","sì, ho una giacca nuova!","È blu e molto bella.","Costa solo quarantacinque euro.","Ti piace il blu?","Derya"],task:"Şimdi bir arkadaşına aldığın bir giysiyi yaz. En az 5 cümle, 30 kelime civarı.",points:["Selam ver","Ne aldığını yaz","Rengini ve bedenini yaz","Fiyatını yaz","Bir soru sor"],starts:["Ciao Ceren,","Ho un vestito nuovo …","È …","Costa …","Ti piace …?"],must:[["cost|euro|caro|cara|economic","Fiyattan söz ettin"],["bianc|ner|ross|blu|verd|giall|grigi","Rengini yazdın"]],sample:"Ciao Ceren,\n\nho un cappotto nuovo! È lungo e grigio. La taglia è la 48. Costa settanta euro, non è caro. Le scarpe in questo negozio invece sono troppo care. Sabato vado al mercato.\n\nTi piace il grigio?\n\nDeniz"},
t:{scene:"Alışveriş bitti, torbalar dolu.",r:`Mele: due euro al chilo. Arance: tre euro al chilo.|Elmanın kilosu ne kadar?|2 euro|3 euro;5 euro
Il supermercato è aperto anche la domenica. Il mercato è chiuso.|Pazar günü ne açık?|Il supermercato|Il mercato;Niente
La gonna è bella, ma è troppo corta.|Eteğin sorunu ne?|È corta.|È lunga.;È cara.`,l:`m: Quanto costano le scarpe? ~f: Sessanta euro.|Ayakkabılar ne kadar?|60 euro|70 euro;16 euro
f: Prendi la giacca rossa? ~m: No, prendo quella nera.|Hangi rengi alıyor?|Siyah|Kırmızı;Yeşil
m: Vuole lo scontrino? ~f: Sì, grazie.|Kadın ne istiyor?|Fiş|Çanta;Para üstü`,y:`Palto siyah.|Il cappotto è nero.
Bu ne kadar?|Quanto costa?;Quanto costa questo?;Quanto costa questa?
Ceketi alıyorum.|Prendo la giacca.;Compro la giacca.`,s:`Nerede ödeyeceğini sor.|Dove posso pagare?;Dove pago?
Kırmızıyı sevdiğini söyle.|Mi piace il rosso.
Bir gömlek aradığını söyle.|Cerco una camicia.`}});
