K({k:"health",name:"Sağlık ve tedavi",story:"Gino bir kasım sabahı mutfakta yere yığılıyor. Ambulans, uzun bir koridor, bir ameliyat. Uyanırken babasından söz ediyor: her pazar eve iki ekmekle gelirmiş. Bu konuda belirtileri anlatmayı, öğüt vermeyi ve “bence öyle”yi doğru kurmayı öğreneceksin.",
can:["Bir sağlık yazısındaki öğütleri ve nedenlerini anlarsın.","Doktorla hasta arasındaki konuşmayı izlersin.","Bir belirtiyi anlatır, öğüt ister ve verirsin.","Hasta bir arkadaşına öğüt dolu bir mesaj yazarsın."],
w:`Bir şeyler ters|Gino tencereyi bırakıp duvara tutunuyor.
il sintomo|belirti|Il primo sintomo è il mal di testa.|İlk belirti baş ağrısı.
la pressione|tansiyon; basınç|La pressione è troppo alta.|Tansiyon çok yüksek.
la stanchezza|yorgunluk|Questa stanchezza dura da un mese.|Bu yorgunluk bir aydır sürüyor.
lo stress|stres|Lo stress non è un segno di successo.|Stres bir başarı işareti değildir.
svenire|bayılmak|Ho avuto paura di svenire.|Bayılmaktan korktum.
tossire|öksürmek|Non smette di tossire da ieri.|Dünden beri öksürmeyi kesmiyor.
respirare|nefes almak|Provi a respirare lentamente.|Yavaşça nefes almayı deneyin.
misurare|ölçmek|Bisogna misurare la febbre ogni sera.|Her akşam ateşi ölçmek gerekiyor.
allergico|alerjik|Marta è allergica alle noci, io sono allergico al lunedì.|Marta cevize alerjik, ben pazartesiye.
improvviso|ani|Ha sentito un dolore improvviso.|Ani bir ağrı hissetti.

Hastanede|Koridorun sonunda bir kahve makinesi, önünde üç kişi.
la sala d'attesa|bekleme odası|La sala d'attesa era piena.|Bekleme odası doluydu.
lo specialista|uzman doktor|Lo specialista riceve il giovedì.|Uzman perşembe günü hasta kabul ediyor.
il ricovero|hastaneye yatış|Il ricovero durerà una settimana.|Yatış bir hafta sürecek.
l'intervento|ameliyat; müdahale|L'intervento è andato bene.|Ameliyat iyi geçti.
la cura|tedavi; bakım|La cura comincia domani.|Tedavi yarın başlıyor.
curare|tedavi etmek|Si può curare senza operazione.|Ameliyatsız tedavi edilebilir.
il farmaco|ilaç (tıbbi)|Questo farmaco si prende a stomaco pieno.|Bu ilaç tok karnına alınır.
la vaccinazione|aşılama|La vaccinazione è gratuita per gli anziani.|Aşı yaşlılar için ücretsiz.
la gravidanza|gebelik|Durante la gravidanza non si beve alcol.|Gebelik sırasında alkol içilmez.
incinta|hamile|La figlia del dottore è incinta.|Doktorun kızı hamile.

Kendine bakmak|Doktorun listesi uzun, Gino'nun kaşları çatık.
la dieta|diyet|Odio la parola dieta.|Diyet kelimesinden nefret ediyorum.
l'alimentazione|beslenme|L'alimentazione conta più dei farmaci.|Beslenme ilaçtan daha önemli.
ingrassare|kilo almak|Non voglio ingrassare di nuovo.|Yeniden kilo almak istemiyorum.
evitare|kaçınmak|Deve evitare il sale.|Tuzdan kaçınmanız gerekiyor.
rilassarsi|gevşemek, rahatlamak|Per lui rilassarsi è un lavoro.|Onun için rahatlamak bir iş.
abituarsi|alışmak|È difficile abituarsi al silenzio.|Sessizliğe alışmak zor.
migliorare|iyileşmek, gelişmek|La situazione può solo migliorare.|Durum ancak iyiye gidebilir.
profondo|derin|Ha fatto un sonno profondo.|Derin bir uyku uyudu.

Öğüt ve merak|Lokantadan her saat başı biri arıyor.
consigliare|tavsiye etmek|Mi può consigliare un buon medico?|Bana iyi bir doktor tavsiye edebilir misiniz?
il consiglio|tavsiye|È il consiglio di un amico.|Bu bir arkadaş tavsiyesi.
preoccuparsi|endişelenmek|Non deve preoccuparsi per noi.|Bizim için endişelenmenize gerek yok.
finché|-diği sürece, -e kadar|Finché tossisce, resta a letto.|Öksürdüğü sürece yatakta kalıyor.
comunque|her hâlükârda, yine de|Non ho febbre, comunque resto a casa.|Ateşim yok, yine de evde kalıyorum.`,
g:{title:"Penso che sia",scene:"Koridorda herkes doktor olmuş, herkesin bir teşhisi var.",rules:[
{h:"Bence öyle: penso che sia, credo che abbia",p:"Kesin bilgi değil de düşünce, tahmin, umut ya da korku söylüyorsan che'den sonra fiil congiuntivo olur: penso che, credo che, mi sembra che, spero che, ho paura che. En sık gerekenler düzensizdir: essere → sia, siano; avere → abbia, abbiano; stare → stia, stiano. Tekilde üç kişi de aynıdır: che io / tu / lui sia. Kesin bilgide ise normal fiil kalır: So che è malato, sono sicuro che è malato.",t:[["Penso che sia stanco.","Bence yorgun."],["Credo che abbiano ragione.","Bence haklılar."],["Spero che tu stia meglio.","Umarım daha iyisindir."],["So che è in ospedale.","Hastanede olduğunu biliyorum."]],ex:[["Mi sembra che la pressione sia alta.","Bana tansiyon yüksek gibi geliyor."],["Ho paura che non abbia voglia di mangiare.","Yemek istemeyeceğinden korkuyorum."]],
gaps:[["Penso che Gino ___ molto stanco.","sia",["è","sta"],"Bence Gino çok yorgun.","penso che + congiuntivo: sia."],["Credo che i medici ___ ragione.","abbiano",["hanno","abbia"],"Bence doktorlar haklı.","i medici çoğul: abbiano."],["So che l'intervento ___ difficile.","è",["sia","stia"],"Ameliyatın zor olduğunu biliyorum.","so che kesin bilgi: è."],["Spero che voi ___ bene.","stiate",["state","stiano"],"Umarım iyisinizdir.","sperare che, voi: stiate."]]},
{h:"Dinlenmesi lazım: è meglio che riposi, bisogna che vada",p:"bisogna che, è meglio che, è importante che, voglio che gibi ifadelerden sonra da congiuntivo gelir ve kişi değişir. Ekler: -are fiillerinde -i (riposi, riposino), -ere ve -ire fiillerinde -a (prenda, prendano; dorma, dormano). noi hep -iamo, voi hep -iate. Düzensizler: vada, faccia, venga, possa, debba, dica. Genel konuşuyorsan che'siz, yalın fiille kalır: Bisogna riposare.",t:[["È meglio che tu riposi.","Dinlensen iyi olur."],["Bisogna che prenda la medicina.","İlacı alması lazım."],["Voglio che Lei venga domani.","Yarın gelmenizi istiyorum."],["È importante dormire.","Uyumak önemlidir. (genel)"]],ex:[["È importante che i nonni facciano la vaccinazione.","Büyüklerin aşı olması önemli."],["Non voglio che vi preoccupiate.","Endişelenmenizi istemiyorum."]],
gaps:[["È meglio che tu ___ a casa oggi.","resti",["resta","restare"],"Bugün evde kalsan iyi olur.","-are fiilinde tu: -i."],["Bisogna che Gino ___ questo farmaco ogni sera.","prenda",["prende","prendi"],"Gino'nun bu ilacı her akşam alması lazım.","-ere fiilinde -a: prenda."],["Il medico vuole che lui ___ una dieta.","faccia",["fa","fare"],"Doktor onun diyet yapmasını istiyor.","fare → faccia."],["È importante ___ molta acqua.","bere",["beva","beve"],"Çok su içmek önemlidir.","Kişi yok, genel: yalın fiil."],["È meglio che loro ___ domani mattina.","vengano",["vengono","venga"],"Yarın sabah gelseler iyi olur.","loro: vengano."]]}]},
c:{title:"Koridorda öğütler",scene:"Ada, Franco ve Derya aynı anda konuşuyor.",b:`Penso che lo stress sia il vero problema.|Bence asıl sorun stres.
È meglio che tu eviti il caffè.|Kahveden kaçınsan iyi olur.
Bisogna che lo specialista veda questi esami.|Uzmanın bu tahlilleri görmesi lazım.
Spero che l'intervento non sia troppo lungo.|Umarım ameliyat çok uzun değildir.
Non voglio che lei si preoccupi.|Onun endişelenmesini istemiyorum.
Finché tossisci, non puoi uscire.|Öksürdüğün sürece dışarı çıkamazsın.`,y:`Bence haklı. (kadın)|Penso che abbia ragione.;Penso che lei abbia ragione.;Credo che abbia ragione.;Credo che lei abbia ragione.|penso che + abbia
Umarım daha iyisindir.|Spero che tu stia meglio.|spero che + stia
Bugün dinlensen iyi olur.|È meglio che tu riposi oggi.;È meglio che oggi tu riposi.;Oggi è meglio che tu riposi.|è meglio che + -i
Ani bir ağrı hissettim.|Ho sentito un dolore improvviso.;Ho avuto un dolore improvviso.|improvviso isimden sonra`},
r:{title:"Il cuore non suona la campana",scene:"Bekleme odasındaki sehpada eski bir sağlık dergisi, bu sayfası çok okunmuş.",intro:"Kalp doktorunun yazısını oku. Ne zaman beklememek gerekiyor?",gloss:"infarto=kalp krizi;mascella=çene;sottovalutare=hafife almak;abitudine=alışkanlık;colpevole=suçlu",text:["Di solito i miei pazienti si scusano. “Dottoressa, credo che non sia niente, però mia moglie vuole che venga da Lei.” Ringrazio sempre queste mogli: spesso hanno salvato una vita.","Molti pensano che l'infarto arrivi all'improvviso, come nei film. Non è così. In metà dei casi il corpo aveva parlato già da settimane: una stanchezza strana, il respiro corto sulle scale, un dolore alla schiena o alla mascella. Le donne, soprattutto, spesso non hanno nessun dolore al petto. Per questo sottovalutano i sintomi e arrivano tardi.","Che cosa consiglio? È importante che dopo i cinquant'anni ognuno conosca la propria pressione, come conosce il numero di telefono. Bisogna che l'alimentazione sia varia e che il sale resti sul tavolo dei vicini. E poi si cammini: mezz'ora al giorno vale più di molti farmaci.","Lo stress? Non credo che si possa eliminare. Ma ci si può fermare. Un mio paziente, cuoco, ogni giorno alle quattro si siede davanti alla porta con una sedia e non fa niente per dieci minuti. All'inizio si sentiva colpevole. Adesso dice che è l'unico appuntamento a cui arriva puntuale.","Se invece il dolore è forte e dura più di cinque minuti, non leggete articoli: chiamate il 112. Dott.ssa Paola Righi, cardiologa"],qs:`Doktor neden eşlere teşekkür ediyor?|Mandano i mariti dal medico.|Cucinano senza sale.;Conoscono i sintomi del cuore.|spesso hanno salvato una vita
Pek çok insan neyde yanılıyor?|L'infarto dà spesso segnali prima.|L'infarto colpisce solo gli uomini.;L'infarto fa sempre male.|In metà dei casi il corpo aveva parlato già da settimane
Kadınlar neden geç geliyor?|I loro sintomi sono diversi.|Hanno paura del medico.;Non hanno tempo.|spesso non hanno nessun dolore al petto
Doktora göre stres için ne yapılabilir?|Fare una pausa ogni giorno|Eliminarlo del tutto;Prendere un farmaco|Ma ci si può fermare.
Güçlü ağrı beş dakikadan uzun sürerse ne yapmalı?|Telefonare subito|Sedersi e aspettare;Misurare la pressione|chiamate il 112`},
l:{title:"Due pani, la domenica",scene:"Ameliyattan iki saat sonra. Gino'nun gözleri yarı açık.",lines:`Dottoressa f2: Signor Rinaldi, mi sente? L'intervento è andato bene.|Bay Rinaldi, beni duyuyor musunuz? Ameliyat iyi geçti.
Gino m2: Chi ha chiuso il gas?|Gazı kim kapattı?
Dottoressa f2: Credo che la cucina sia in buone mani. Adesso pensi a Lei.|Sanırım mutfak emin ellerde. Şimdi kendinizi düşünün.
Gino m2: Ho sognato mio padre. La domenica tornava a casa con due pani. Sempre due.|Rüyamda babamı gördüm. Pazarları eve iki ekmekle dönerdi. Hep iki.
Dottoressa f2: Una bella abitudine. Eravate in tanti?|Güzel alışkanlık. Kalabalık mıydınız?
Gino m2: No, in tre. Il secondo pane nessuno lo mangiava. Lui lo metteva davanti a mia madre e rideva.|Yok, üç kişi. İkinci ekmeği kimse yemezdi. Annemin önüne koyar, gülerdi.
Dottoressa f2: E Lei non ha mai chiesto perché?|Siz de nedenini hiç sormadınız mı?
Gino m2: Pensavo a uno scherzo tra loro. Quando posso tornare al lavoro?|Aralarında bir şaka sanıyordum. Ne zaman işe dönebilirim?
Dottoressa f2: È meglio che ne parliamo tra un mese. Niente sale, niente scale, niente rabbia.|Bunu bir ay sonra konuşsak iyi olur. Tuz yok, merdiven yok, öfke yok.
Gino m2: Senza rabbia io non so cucinare!|Ben öfkesiz yemek yapamam!
Dottoressa f2: Allora bisogna che impari. In corridoio c'è una ragazza che piange da quattro ore. È Sua figlia?|O zaman öğrenmeniz lazım. Koridorda dört saattir ağlayan bir kız var. Kızınız mı?
Gino m2: No. Cioè, sì. La faccia entrare.|Hayır. Yani, evet. İçeri alın.`,qs:`Gino uyanınca ilk neyi düşünüyor?|La cucina|Suo padre;Il dolore|1
Babası pazarları ne yapardı?|Portava due pani.|Cucinava per tutti.;Andava al mercato con lui.|3
İkinci ekmek neden dikkat çekici?|Non serviva a nessuno.|Era per i vicini.;Era più grande.|5
Doktor işe dönüş için ne diyor?|È troppo presto per decidere.|Può tornare domani.;Non tornerà mai.|8
Gino'nun son cevabı ne gösteriyor?|Vuole bene a Derya come a una figlia.|Non riconosce Derya.;È arrabbiato con Derya da molti giorni.|11`},
s:{title:"Doktorda",scene:"Bekleme odasında bir saat, içeride on dakika.",rep:`Ho la pressione alta e respiro male.|Tansiyonum yüksek ve zor nefes alıyorum.
Penso che sia lo stress.|Bence stres.
Quale farmaco mi consiglia?|Bana hangi ilacı tavsiye edersiniz?
È meglio che Lei eviti il sale.|Tuzdan kaçınsanız iyi olur.
Spero che non sia niente di grave.|Umarım ciddi bir şey değildir.`,me:"Sen",other:"Dottore",g:"m2",role:`Buongiorno. Quali sintomi ha?|Ho sempre mal di testa e dormo male.|Hep başının ağrıdığını, kötü uyuduğunu söyle.
Da quanto tempo?|Da tre settimane. Penso che sia lo stress.|Üç haftadır de, bence stres olduğunu söyle.
È possibile. Prende qualche farmaco?|No, nessuno. Sono allergico all'aspirina.|Hayır de, aspirine alerjin olduğunu söyle.
Capisco. È meglio che faccia un esame del sangue.|Va bene. Spero che non sia niente di grave.|Tamam de, umarım ciddi bir şey olmadığını söyle.
Non credo. Intanto dorma di più!|Mi può consigliare qualcosa per dormire?|Uyumak için bir şey tavsiye edip edemeyeceğini sor.`,own:["Sağlıklı yaşamak hakkında ne düşündüğünü anlat. Yaklaşık 1 dakika:",["Bugünlerde nasıl hissediyorsun","İnsanları en çok ne hasta ediyor (penso che …)","Sen ne yapıyorsun, neden kaçınıyorsun","Zor gelen bir alışkanlık","Bir arkadaşına öğüdün (è meglio che …)"],["In questo periodo mi sento …","Penso che … sia …","Io evito …","Non riesco ad abituarmi a …","È meglio che tu …"],"In questo periodo mi sento bene, anche se dormo poco. Penso che lo stress sia il problema più grande: molte persone lavorano dieci ore e poi guardano il telefono fino a mezzanotte. Io evito il caffè dopo le tre e vado al lavoro a piedi, così cammino quaranta minuti al giorno. Non riesco ad abituarmi, invece, alla cena leggera: mia madre crede che un piatto vuoto sia un'offesa! A un amico stanco direi: è meglio che tu esca, veda qualcuno e spenga il telefono. Il riposo è una cura gratuita."]},
y:{title:"Geçmiş olsun",scene:"Arkadaşın Marco üç haftadır hep yorgun ve hâlâ doktora gitmedi.",task:"Marco'ya öğüt veren sıcak bir mesaj yaz. En az 7 cümle, 80 kelime civarı.",points:["Haberi nasıl aldın, ne hissettin","Sence nedeni ne (penso che / credo che)","İki öğüt (è meglio che / bisogna che)","Senin ya da bir tanıdığının deneyimi","Umudun (spero che) ve bir soru"],starts:["Caro Marco,","ho saputo che …","Penso che …","È meglio che tu …","Anch'io l'anno scorso …","Spero che …"],must:[["\\b(penso|credo|spero|sembra|paura|meglio|importante|bisogna|voglio|vorrei) che\\b","che ile düşünce ya da öğüt kurdun"],["\\b(sia|siano|abbia|abbiano|stia|vada|faccia|prenda|riposi|eviti|resti|dorma|venga|possa|chiami|parli|veda|mangi|smetta|beva)\\b","Congiuntivo kullandın"],["\\b(medico|dottore|dottoressa|farmaco|sintomo|sintomi|riposo|stanchezza|stress|cura|esame|esami|pressione)\\b","Sağlıktan söz ettin"]],sample:"Caro Marco,\n\nho saputo da Giulia che sei sempre stanco e che ieri stavi per svenire in ufficio. Mi sono preoccupato molto! Penso che tu lavori troppo e credo che lo stress abbia la sua parte.\n\nL'anno scorso anch'io avevo gli stessi sintomi e dicevo sempre: “Domani vado”. Poi il medico ha misurato la pressione e non ha riso. È meglio che tu prenda subito un appuntamento. Inoltre bisogna che tu mangi qualcosa a pranzo: un caffè non è un pasto!\n\nSpero che non sia niente di grave. Vuoi che venga con te?\n\nUn abbraccio\nDeniz"},
t:{scene:"Odada Gino uyuyor. Derya telefonuna bir not yazıyor: “Due pani. La domenica. Sempre due.” Altına bir soru işareti koyuyor.",r:`Attenzione: questo farmaco può dare sonno. È meglio che non guidiate finché non sapete come reagite. Non prendetelo durante la gravidanza.|Kim bu ilacı hiç almamalı?|Una donna incinta|Chi ha la patente;Chi dorme male
Il medico mi ha consigliato una dieta e molto movimento. Dopo un mese sono ingrassato di due chili: credo che il gelato non sia una verdura.|Yazan neden kilo aldı?|Non ha seguito il consiglio.|Il farmaco era sbagliato.;Ha camminato troppo.
La vaccinazione è gratuita per chi ha più di sessant'anni e per chi lavora in ospedale. Per gli altri costa venti euro. Non serve l'appuntamento.|45 yaşındaki bir öğretmen ne yapmalı?|Pagare|Prenotare;Portare una ricetta`,l:`f: Hai chiamato lo specialista? ~m: Sì, ma prima di gennaio non c'è posto. Spero che il dolore passi da solo.|Adamın sorunu ne?|L'attesa è lunga|Il medico è caro;Non ha più dolore
m2: Secondo te Gino mangia di nascosto? ~f2: Non lo penso. Lo so: ho trovato il salame!|Kadın nasıl emin?|Ha una prova|Gliel'ha detto Gino;L'ha visto mangiare
f: Dottore, posso tornare in palestra? ~m: Meglio che aspetti due settimane.|Doktor ne diyor?|Non ancora|Sì, subito;Mai più`,y:`Bence hasta. (erkek)|Penso che sia malato.;Credo che sia malato.;Penso che lui sia malato.;Credo che lui sia malato.
Doktora gitsen iyi olur.|È meglio che tu vada dal medico.;È meglio che tu vada dal dottore.
Umarım ameliyat iyi geçer.|Spero che l'intervento vada bene.`,s:`Tansiyonunun yüksek olduğunu söyle.|Ho la pressione alta.
Bence nedenin stres olduğunu söyle.|Penso che sia lo stress.;Credo che sia lo stress.;Penso che la causa sia lo stress.;Credo che la causa sia lo stress.
Arkadaşına evde kalmasının iyi olacağını söyle.|È meglio che tu resti a casa.;È meglio che tu rimanga a casa.;È meglio che tu stia a casa.`}});
