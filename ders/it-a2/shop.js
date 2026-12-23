K({k:"shop",name:"Alışveriş ve giyim",story:"Haziranda Borgo San Pietro'da büyük bir makarna yarışması var. Derya adını yazdırdı bile! Ama şef ceketi yok, çizmesi delik ve indirim cumartesi bitiyor. Bu konuda alışverişte seçmeyi, değiştirmeyi ve iade etmeyi öğreneceksin.",
can:["İndirim duyurularını ve iade kurallarını anlarsın.","Mağazada geçen bir konuşmayı anlarsın.","Bir şeyi dener, değiştirmek istersin.","Aldığın bir şey hakkında yazarsın."],
w:`İndirim zamanı|Alışveriş merkezinin kapısında kuyruk var.
lo sconto|indirim|C'è uno sconto del trenta per cento.|Yüzde otuz indirim var.
i saldi|indirim dönemi|I saldi finiscono sabato.|İndirim dönemi cumartesi bitiyor.
l'offerta|teklif, kampanya|Questa offerta vale solo oggi.|Bu kampanya yalnız bugün geçerli.
il cliente|müşteri|Il cliente aspetta da mezz'ora.|Müşteri yarım saattir bekliyor.
la cassa|kasa|Può pagare alla cassa.|Kasada ödeyebilirsiniz.
il contante|nakit|Non accettiamo il contante.|Nakit kabul etmiyoruz.
il resto|para üstü; geri kalan|Ecco il resto, due euro.|Buyurun para üstünüz, iki avro.
spendere|harcamak|Non voglio spendere troppo.|Çok harcamak istemiyorum.
vendere|satmak|Hanno deciso di vendere la macchina.|Arabayı satmaya karar verdiler.
gratis|bedava|Il secondo paio è gratis.|İkinci çift bedava.
il centro commerciale|alışveriş merkezi|Il centro commerciale chiude alle nove.|Alışveriş merkezi dokuzda kapanıyor.

Deneme kabininde|Luca ona dürüst fikrini söylüyor. Fazla dürüst.
la maglia|kazak, triko|La maglia blu ti sta bene.|Mavi kazak sana yakışıyor.
la cravatta|kravat|Luca odia la cravatta.|Luca kravattan nefret eder.
la cintura|kemer|Mi serve una cintura nera.|Siyah bir kemere ihtiyacım var.
il cappello|şapka|Lo chef porta un cappello bianco.|Şef beyaz bir şapka takıyor.
gli stivali|çizme, bot|Con la pioggia metto gli stivali.|Yağmurda çizme giyerim.
la lana|yün|La lana è calda.|Yün sıcak tutar.
il cotone|pamuk|D'estate preferisco il cotone.|Yazın pamuğu tercih ederim.
stretto|dar|Il vestito è troppo stretto.|Elbise fazla dar.
largo|bol; geniş|Questo cappotto è un po' largo.|Bu palto biraz bol.
il camerino|deneme kabini|Il camerino è in fondo a destra.|Deneme kabini dipte, sağda.
scegliere|seçmek|Non so scegliere il colore.|Rengi seçemiyorum.

Değiştir, geri ver|Evde ışık başka, ayna başka.
cambiare|değiştirmek|Vorrei cambiare la taglia.|Bedeni değiştirmek istiyorum.
restituire|iade etmek, geri vermek|Devo restituire questi stivali.|Bu çizmeleri iade etmem gerekiyor.
il parrucchiere|kuaför|Vado dal parrucchiere ogni mese.|Her ay kuaföre giderim.
la libreria|kitapçı; kitaplık|La libreria è accanto al cinema.|Kitapçı sinemanın yanında.
il panificio|ekmek fırını, fırıncı|Il panificio apre alle sei.|Ekmek fırını altıda açılıyor.
prestare|ödünç vermek|Mi puoi prestare venti euro?|Bana yirmi avro ödünç verebilir misin?
alcuni|bazı|In alcuni negozi non c'è lo sconto.|Bazı mağazalarda indirim yok.
qualcosa|bir şey|Cerco qualcosa per mia madre.|Annem için bir şey arıyorum.
oppure|yoksa, veya|Paga con la carta oppure in contanti?|Kartla mı, yoksa nakit mi ödüyorsunuz?
però|ama, yalnız (vurgulu)|È bello, però costa troppo.|Güzel, ama fazla pahalı.`,
g:{title:"lo, la, li, le ve quel, quella",scene:"Derya askıların arasında kararsız.",rules:[
{h:"Onu alıyorum: lo, la, li, le",p:"“Onu” derken ismi tekrarlamaz, fiilin önüne lo (eril), la (dişil), li (eril çoğul), le (dişil çoğul) koyarsın: La maglia? La prendo. Yalın fiilde sona yapışır: Vorrei provarla. Geçmişte lo ve la kısalır, sondaki harf uyar: L'ho comprata.",t:[["il cappello","Lo prendo.","Onu alıyorum."],["la maglia","La prendo.","Onu alıyorum."],["gli stivali","Li prendo.","Onları alıyorum."],["le scarpe","Le prendo.","Onları alıyorum."]],ex:[["Ti piace questa giacca? Sì, la provo.","Bu ceketi beğendin mi? Evet, deniyorum."],["Dove hai comprato la borsa? L'ho comprata qui.","Çantayı nereden aldın? Buradan aldım."]],
gaps:[["Che bel cappello! ___ compro.","Lo",["La","Li"],"Ne güzel şapka! Onu alıyorum.","cappello eril, tekil: lo."],["Gli stivali sono stretti, ___ cambio.","li",["le","lo"],"Çizmeler dar, onları değiştiriyorum.","stivali eril çoğul: li."],["Le scarpe rosse? Non ___ voglio.","le",["li","la"],"Kırmızı ayakkabılar mı? Onları istemiyorum.","scarpe dişil çoğul: le."],["La maglia è bella. Posso ___?","provarla",["provarlo","la provare"],"Kazak güzel. Deneyebilir miyim?","Yalın fiilde sona yapışır, dişil: -la."],["La cintura? L'ho ___ ieri.","comprata",["comprato","comprate"],"Kemer mi? Dün aldım.","la ile sondaki harf uyar: -a."]]},
{h:"Şu ceket, şu çizmeler: quella, quegli",p:"“Şu, o” sıfatı il artikeli gibi değişir: il → quel, lo → quello, la → quella, l' → quell', i → quei, gli → quegli, le → quelle. Tek başına kullanınca yalnız dört biçim vardır: quello, quella, quelli, quelle: Preferisco quello.",t:[["il cappello","quel cappello","şu şapka"],["lo specchio","quello specchio","şu ayna"],["i pantaloni","quei pantaloni","şu pantolon"],["gli stivali","quegli stivali","şu çizmeler"]],ex:[["Quanto costa quella giacca?","Şu ceket ne kadar?"],["Questo no, vorrei quello nero.","Bu değil, şu siyah olanı istiyorum."]],
gaps:[["Mi fa vedere ___ maglione?","quel",["quello","quella"],"Şu kazağı gösterir misiniz?","il maglione → quel."],["___ stivali sono in offerta.","Quegli",["Quei","Quelle"],"Şu çizmeler kampanyada.","gli stivali → quegli."],["Quale borsa vuoi? ___ rossa.","Quella",["Quel","Quello"],"Hangi çantayı istiyorsun? Kırmızı olanı.","borsa dişil, tek başına: quella."],["___ pantaloni sono troppo larghi.","Quei",["Quegli","Quelli"],"Şu pantolon fazla bol.","i pantaloni → quei."]]}]},
c:{title:"Mağazada",scene:"Luca saatine bakıyor, Derya hâlâ kabinde.",b:`Vorrei provare quella giacca bianca.|Şu beyaz ceketi denemek istiyorum.
Gli stivali sono belli, li prendo.|Çizmeler güzel, onları alıyorum.
Questa maglia è di lana oppure di cotone?|Bu kazak yün mü, yoksa pamuk mu?
Non l'ho comprata, era troppo cara.|Onu almadım, fazla pahalıydı.
Posso cambiare la taglia senza scontrino?|Fişsiz beden değiştirebilir miyim?
Mi serve qualcosa per il matrimonio.|Düğün için bir şeye ihtiyacım var.`,y:`Şu şapka ne kadar?|Quanto costa quel cappello?|il → quel
Kazak dar, onu değiştiriyorum.|La maglia è stretta, la cambio.;La maglia è stretta, e la cambio.|dişil: la
Ayakkabıları iade etmek istiyorum.|Vorrei restituire le scarpe.;Voglio restituire le scarpe.|vorrei + fiil
Bu şapka değil, şu siyah olan.|Non questo cappello, quello nero.;Non questo cappello, ma quello nero.|tek başına: quello`},
r:{title:"İade kuralları",scene:"Derya eve dönünce çizmelerin dar olduğunu anlıyor ve fişin arkasını okuyor.",intro:"Mağazanın kurallarını oku. Çizmeleri geri verebilir mi?",gloss:"scontrino=fiş;entro=içinde (süre);capi=giysiler;buono=hediye çeki;difetto=kusur",text:["Gentile cliente, grazie per il Suo acquisto da Moda Porta Nuova!","Non è contento? Può cambiare o restituire i Suoi vestiti entro 14 giorni. Deve portare lo scontrino e i capi devono essere nuovi, quindi non può averli usati fuori casa.","Se restituisce qualcosa, Le ridiamo i soldi sulla carta. Se ha pagato in contanti, li può avere subito alla cassa. Attenzione: durante i saldi non restituiamo i soldi, ma può scegliere un'altra taglia oppure ricevere un buono. Il buono vale un anno.","Non cambiamo cappelli, calze e costumi da bagno. Se invece un capo ha un difetto, lo ripariamo gratis, anche dopo due anni.","I nostri camerini sono al primo piano. Li trova accanto alla scala. A presto!"],qs:`Giysiler kaç gün içinde değiştirilebilir?|14 gün|Bir yıl;İki yıl|Può cambiare o restituire i Suoi vestiti entro 14 giorni.
Nakit ödeyen parasını nereden alır?|Alla cassa|Sulla carta;In banca|Se ha pagato in contanti, li può avere subito alla cassa.
İndirim döneminde ne yapılamaz?|Riavere i soldi|Cambiare taglia;Ricevere un buono|durante i saldi non restituiamo i soldi
Ne hiç değiştirilmiyor?|I cappelli|Gli stivali;Le giacche|Non cambiamo cappelli, calze e costumi da bagno.
Kusurlu bir giysi için ne yapılıyor?|Ücretsiz onarım|Yarı fiyat;Yeni bir tane|Se invece un capo ha un difetto, lo ripariamo gratis, anche dopo due anni.`},
l:{title:"Çizmeler",scene:"Derya elinde bir kutuyla mağazaya dönüyor.",lines:`Commessa f2: Buongiorno! Posso aiutarla?|İyi günler! Yardım edebilir miyim?
Derya f: Sì, vorrei restituire questi stivali. Li ho comprati sabato.|Evet, bu çizmeleri iade etmek istiyorum. Cumartesi aldım.
Commessa f2: Che problema c'è? Il colore?|Sorun ne? Rengi mi?
Derya f: No, il colore mi piace. Sono stretti.|Hayır, rengini beğeniyorum. Darlar.
Commessa f2: Li ha usati fuori?|Dışarıda giydiniz mi?
Derya f: No, solo in casa. Ecco lo scontrino.|Hayır, yalnız evde. Buyurun fişi.
Commessa f2: Mi dispiace, ci sono i saldi. Non posso ridarle i soldi, però può cambiarli.|Üzgünüm, indirim dönemindeyiz. Paranızı geri veremem ama değiştirebilirsiniz.
Derya f: Avete il trentanove?|Otuz dokuz var mı?
Commessa f2: Sì, ma solo in marrone. Li vuole provare?|Evet, ama yalnız kahverengi. Denemek ister misiniz?
Derya f: Mmm… Sì, li provo. In cucina il colore non conta!|Hımm… Evet, deniyorum. Mutfakta renk önemli değil!`,qs:`Derya çizmeleri ne zaman almış?|Sabato|Ieri;Lunedì|1
Çizmelerin sorunu ne?|Darlar|Çirkinler;Kırıklar|3
Derya çizmeleri nerede giymiş?|Solo in casa|Al lavoro;Sotto la pioggia|5
Neden para iade edilmiyor?|İndirim dönemi|Fiş yok;Çok geç kaldı|6
39 numara hangi renk?|Marrone|Nero;Bianco|8`},
s:{title:"Değiştirmek istiyorum",scene:"Dün aldığın kazak bol geldi.",rep:`Vorrei cambiare questa maglia.|Bu kazağı değiştirmek istiyorum.
L'ho comprata ieri.|Onu dün aldım.
Quella giacca mi piace, la provo.|Şu ceketi beğendim, deniyorum.
Avete una taglia più piccola?|Daha küçük bedeni var mı?
Pago con la carta oppure in contanti?|Kartla mı, yoksa nakit mi ödeyeyim?`,me:"Müşteri",other:"Tezgâhtar",g:"m2",role:`Buongiorno, mi dica!|Vorrei cambiare questa maglia.|Bu kazağı değiştirmek istediğini söyle.
Che problema c'è?|È troppo larga.|Fazla bol olduğunu söyle.
Quando l'ha comprata?|L'ho comprata ieri.|Onu dün aldığını söyle.
Abbiamo questa più piccola, ma è verde.|Va bene, la provo.|Tamam de, onu denediğini söyle.
Allora, come va?|Mi sta bene, la prendo!|Sana yakıştığını, aldığını söyle.`,own:["Son aldığın bir giysiyi anlat. Yaklaşık 45 saniye konuş ve bunları söyle:",["Ne aldığın ve nereden","Rengi ve neden yapıldığı","Kaç para olduğu","Denediğinde nasıl olduğu","Memnun olup olmadığın"],["La settimana scorsa ho comprato …","L'ho comprato / comprata …","È di lana / di cotone …","Costava …, però …","L'ho provato / provata …"],"La settimana scorsa ho comprato un cappotto. L'ho comprato in un piccolo negozio in centro. È grigio e di lana. Costava centoventi euro, però c'era uno sconto del quaranta per cento. L'ho provato due volte, perché il primo era stretto. Sono contento, ma adesso mi serve anche una sciarpa!"]},
y:{title:"Ne aldın?",scene:"Derya alışverişten sonra Ceren'e yazıyor.",order:["Cara Ceren,","sabato sono andata ai saldi con Luca.","Ho comprato una giacca bianca, l'ho pagata solo trenta euro!","Gli stivali invece erano stretti e li ho cambiati.","Tu che cosa hai comprato per il matrimonio di Elif?","Derya"],task:"Bir arkadaşına son alışverişini yaz. En az 5 cümle, 45 kelime civarı.",points:["Nereye, kiminle gittiğini yaz","Ne aldığını yaz (l'ho comprato …)","Fiyatını ya da indirimi yaz","Bir sorunu ya da beğenmediğin bir şeyi yaz","Bir soru sor"],starts:["Caro / Cara …,","sabato sono andato / andata …","Ho comprato …","L'ho pagato …","però …"],must:[["comprat|pres[oaie]\\b","Ne aldığını yazdın"],["\\b(lo|la|li|le) \\w+|l'ho","lo, la, li, le kullandın"]],sample:"Cara Marta,\n\nsabato sono andata al centro commerciale con mia sorella. Ho comprato una maglia di cotone e un cappello. La maglia era in offerta e l'ho pagata solo quindici euro! Il cappello invece non mi piace più: a casa sembrava diverso. Lo voglio restituire domani.\n\nTu hai già comprato qualcosa ai saldi?\n\nDeniz"},
t:{scene:"Bir ceket, bir çift kahverengi çizme, sıfır avro. Yarışmaya hazır.",r:`Solo questa settimana: compri due magliette e la terza è gratis! L'offerta non vale per le maglie di lana.|Kampanya ne için geçerli değil?|Le maglie di lana|Le magliette;Tutto il negozio
Ho restituito il telefono perché non funzionava. Il negozio mi ha ridato i soldi dopo tre settimane.|Telefon neden iade edilmiş?|Çalışmıyordu|Pahalıydı;Rengi kötüydü
Il panificio accanto alla libreria vende alcuni dolci del giorno prima a metà prezzo.|Yarı fiyatına ne satılıyor?|Dünkü tatlılar|Eski kitaplar;Taze ekmek`,l:`f: Prendi la cravatta rossa? ~m: No, prendo quella blu.|Adam hangi kravatı alıyor?|Blu|Rossa;Nera
m2: Sono dodici euro e cinquanta. ~f: Ecco venti euro. Tenga pure il resto.|Kadın para üstünü ne yapıyor?|Bırakıyor|Sayıyor;Bekliyor
f2: Come mi sta questo vestito? ~f: Bene, però è un po' largo.|Elbise nasıl?|Biraz bol|Biraz dar;Fazla kısa`,y:`Şu ceketi denemek istiyorum.|Vorrei provare quella giacca.;Voglio provare quella giacca.
Çizmeler dar, onları almıyorum.|Gli stivali sono stretti, non li prendo.;Gli stivali sono stretti, non li compro.
Fazla harcadım.|Ho speso troppo.`,s:`Deneme kabininin yerini sor.|Dov'è il camerino?
Bu kazağı değiştirmek istediğini söyle.|Vorrei cambiare questa maglia.
İndirim olup olmadığını sor.|C'è uno sconto?;C'è lo sconto?`}});
