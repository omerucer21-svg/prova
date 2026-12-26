K({k:"office",name:"Resmî daireler ve belgeler",story:"Derya'nın oturma izninin süresi doluyor, o da bir taşla iki kuş vuruyor: önce emniyet, sonra belediye arşivi. Eski bir ruhsatta beklenmedik bir şey yazıyor. Bu konuda dairelerde işini halletmeyi, “-ilir” demeyi ve “onu bana” demeyi öğreneceksin.",
can:["Resmî bir duyurudaki kuralları ve süreleri anlarsın.","Gişede geçen bir konuşmayı izlersin.","Bir belgenin nasıl alındığını adım adım anlatırsın.","Bir daireye bilgi isteyen bir e-posta yazarsın."],
w:`Nereye gidilir?|Sabah 7.40, kapıda çoktan otuz kişi var.
il comune|belediye|Il comune apre alle otto e mezza.|Belediye sekiz buçukta açılıyor.
la questura|emniyet müdürlüğü|La questura è vicino alla stazione.|Emniyet müdürlüğü garın yakınında.
il consolato|konsolosluk|Il consolato risponde solo al mattino.|Konsolosluk yalnız sabahları cevap veriyor.
lo sportello|gişe|Lo sportello cinque è chiuso.|Beş numaralı gişe kapalı.
la coda|kuyruk, sıra|La coda arriva fino alla strada.|Kuyruk sokağa kadar uzanıyor.
bisogna|gerekir|Prima bisogna prendere un numero.|Önce numara almak gerekir.
la richiesta|talep, başvuru|La richiesta si fa online.|Başvuru internetten yapılıyor.
la denuncia|şikâyet, suç duyurusu|Dopo il furto ha fatto denuncia.|Hırsızlıktan sonra suç duyurusunda bulundu.
la multa|para cezası|Per il parcheggio ho preso una multa.|Park yüzünden ceza yedim.
la tassa|vergi, harç|La tassa si paga alla posta.|Harç postanede ödeniyor.

Belgeler|Derya'nın dosyası: sekiz kâğıt, üç fotoğraf, bir umut.
il permesso di soggiorno|oturma izni|Il permesso di soggiorno arriva in tre mesi.|Oturma izni üç ayda geliyor.
la cittadinanza|vatandaşlık|Per la cittadinanza servono dieci anni.|Vatandaşlık için on yıl gerekiyor.
la carta d'identità|kimlik kartı|La carta d'identità è nel portafoglio.|Kimlik kartı cüzdanda.
il certificato|belge, sertifika|Il certificato vale sei mesi.|Belge altı ay geçerli.
la residenza|ikametgâh|Ho la residenza a Bologna.|İkametgâhım Bologna'da.
il codice fiscale|vergi numarası (İtalya)|Il codice fiscale ha sedici caratteri.|Vergi numarası on altı karakterden oluşur.
la fotocopia|fotokopi|Basta una fotocopia del passaporto.|Pasaportun bir fotokopisi yeter.
la scadenza|son tarih, bitiş süresi|La scadenza è vicina.|Son tarih yaklaştı.
valido|geçerli|Il documento è valido fino a marzo.|Belge marta kadar geçerli.
obbligatorio|zorunlu|Il numero di telefono non è obbligatorio.|Telefon numarası zorunlu değil.

Ne yapılır?|Memurun kaşı bir kez kalktı mı, bir belge eksik demektir.
compilare|doldurmak (form)|Deve compilare questo modulo.|Bu formu doldurmanız gerekiyor.
consegnare|teslim etmek|Può consegnare tutto domani.|Hepsini yarın teslim edebilirsiniz.
allegare|eklemek (belge, dosya)|Non dimentichi di allegare la foto.|Fotoğrafı eklemeyi unutmayın.
rinnovare|yenilemek|Devo rinnovare il passaporto.|Pasaportumu yenilemem lazım.
scadere|süresi dolmak|Il visto sta per scadere.|Vizenin süresi dolmak üzere.
controllare|kontrol etmek|Vorrei controllare la data.|Tarihi kontrol etmek istiyorum.
ottenere|elde etmek|È difficile ottenere un appuntamento.|Randevu almak zor.
rifiutare|reddetmek|L'ufficio può rifiutare la domanda.|Daire başvuruyu reddedebilir.

Kolay mı, zor mu?|Koridorda herkesin bir fikri var.
semplice|basit, sade|Il modulo sembra semplice.|Form basit görünüyor.
complicato|karmaşık|Il sistema è complicato anche per noi.|Sistem bizim için bile karmaşık.
inutile|yararsız|È inutile arrivare dopo le undici.|On birden sonra gelmek yararsız.
perciò|bundan dolayı|Manca una firma, perciò bisogna tornare.|Bir imza eksik, bundan dolayı yine gelmek gerekiyor.
cioè|yani|Torni tra una settimana, cioè il nove.|Bir hafta sonra, yani ayın dokuzunda gelin.`,
g:{title:"si paga, si pagano ve glielo do",scene:"Memur anlatıyor, Derya not alıyor, kalem bitiyor.",rules:[
{h:"Yapılır, ödenir: si paga, si pagano",p:"Kimin yaptığı önemli değilse, genel bir kural söylüyorsan si + fiil kullanılır. Arkadan gelen isim tekilse fiil tekil, çoğulsa çoğul olur: Si compila il modulo, si compilano i moduli. Si può, si deve ve bisogna'dan sonra yalın fiil gelir: Qui non si può fumare. si può'nun arkasındaki isim çoğulsa si possono olur: Si possono pagare le tasse online.",t:[["Si entra da qui.","Buradan girilir."],["Si paga la tassa.","Harç ödenir."],["Si pagano le tasse.","Vergiler ödenir."],["Come si scrive?","Nasıl yazılır?"]],ex:[["Allo sportello tre si consegnano i documenti.","Üç numaralı gişede belgeler teslim edilir."],["In archivio non si può mangiare.","Arşivde yemek yenmez."]],
gaps:[["Dove ___ le fotocopie?","si fanno",["si fa","fanno"],"Fotokopiler nerede çekilir?","fotocopie çoğul: si fanno."],["Il modulo ___ in stampatello.","si compila",["si compilano","compila"],"Form büyük harfle doldurulur.","modulo tekil: si compila."],["In questo ufficio non ___ telefonare.","si può",["si possono","si deve"],"Bu dairede telefon edilmez.","Genel yasak: non si può + yalın fiil."],["I certificati ___ al secondo piano.","si ritirano",["si ritira","ritirano"],"Belgeler ikinci kattan alınır.","certificati çoğul: si ritirano."]]},
{h:"Onu bana, onu ona: me lo, te la, glielo",p:"“Onu bana” gibi iki kısa kelime yan yana gelince kişi önce, eşya sonra gelir ve mi, ti, ci, vi değişir: me lo, te la, ce li, ve le. gli “ona (erkek)”, le “ona (kadın)” ve Le “size” ise hepsi glie- olur ve bitişik yazılır: glielo do “onu ona / size veriyorum”. Yalın fiilde ve arkadaşça emirde sona yapışırlar: può darmelo?, dammelo!",t:[["Me lo dai?","Onu bana verir misin?"],["Te la mando domani.","Onu sana yarın gönderirim."],["Glieli porto subito.","Onları size hemen getiriyorum."],["Può ripetermelo?","Onu bana tekrarlar mısınız?"]],ex:[["Il certificato? Ve lo mandiamo a casa.","Belge mi? Onu size eve gönderiyoruz."],["Gino voleva la copia e gliel'ho data.","Gino kopyayı istiyordu, ona verdim."]],
gaps:[["Hai la penna? ___ presti un momento?","Me la",["Mi la","Me lo"],"Kalemin var mı? Onu bana bir an ödünç verir misin?","mi + la = me la."],["La signora aspetta il modulo. ___ porto io.","Glielo",["Gliela","Lo le"],"Hanım formu bekliyor. Ona ben götürürüm.","le + lo (il modulo) = glielo."],["Vi servono le chiavi? ___ do subito.","Ve le",["Vi le","Ve li"],"Anahtarlar mı lazım? Onları size hemen veriyorum.","vi + le (le chiavi) = ve le."],["Non ho capito l'indirizzo. Può ___?","scrivermelo",["scrivermi lo","mi lo scrivere"],"Adresi anlamadım. Onu bana yazar mısınız?","Yalın fiile yapışır: scriver + me + lo."],["Luca ha chiesto la foto e io ___ ho mandata.","gliel'",["l'","gli"],"Luca fotoğrafı istedi, ben de ona gönderdim.","gli + la + ho = gliel'ho."]]}]},
c:{title:"Üç numaralı gişe",scene:"Derya annesine telefonda dairelerin nasıl işlediğini anlatıyor.",b:`I documenti si consegnano allo sportello tre.|Belgeler üç numaralı gişeye teslim edilir.
Il certificato te lo mando domani.|Belgeyi sana yarın gönderiyorum.
Bisogna rinnovare il permesso prima della scadenza.|İzni süresi dolmadan önce yenilemek gerekir.
Qui non si possono fare fotocopie.|Burada fotokopi çekilemez.
Manca una firma, perciò devo tornare.|Bir imza eksik, bundan dolayı yine gelmem gerekiyor.
Mi scusi, me lo può ripetere?|Affedersiniz, onu bana tekrarlayabilir misiniz?`,y:`Harç nerede ödenir?|Dove si paga la tassa?|si + tekil
Onu size hemen veriyorum. (formu)|Glielo do subito.;Ve lo do subito.;Glielo do immediatamente.|Le + lo = glielo
Numara almak gerekiyor.|Bisogna prendere un numero.;Bisogna prendere il numero.|bisogna + yalın fiil
Onu bana gönderir misin? (fotoğrafı)|Me la mandi?;Me la puoi mandare?;Puoi mandarmela?|mi + la = me la`},
r:{title:"Archivio storico: come funziona",scene:"Belediyenin arşivinin kapısında bir duyuru, altına elle eklenmiş bir not.",intro:"Derya'nın Nilde'nin belgelerine bakabilmesi için ne yapması gerekiyor?",gloss:"consultare=başvurmak, incelemek;licenza=ruhsat;guanti=eldiven;restituire=geri vermek;archivista=arşiv görevlisi",text:["L'Archivio storico del comune conserva i documenti della città dal 1860 al 1990: licenze dei negozi, certificati, mappe e fotografie. Tutti possono consultarli, anche chi non ha la cittadinanza italiana. Non si paga niente, ma bisogna prenotare con almeno tre giorni di anticipo.","Come si fa la richiesta? Si compila il modulo sul sito e si allega una fotocopia di un documento valido. Se cercate una persona, scriveteci il nome, il cognome e, se lo sapete, l'anno di nascita. Attenzione: i certificati di persone nate meno di cento anni fa si danno solo ai parenti.","In sala si lavora in silenzio. Le borse si lasciano all'ingresso; si possono portare solo una matita, un quaderno e il computer. I documenti si toccano con i guanti, che vi diamo noi. Le fotografie senza flash sono permesse, le fotocopie invece no: la luce rovina la carta.","Ogni persona può chiedere cinque documenti al giorno. Quando avete finito, restituiteli all'archivista e non lasciateli sul tavolo.","(A mano, in rosso:) Il giovedì l'archivista è uno solo, cioè io. Perciò vi chiedo un po' di pazienza. Se mi portate un caffè, non posso accettarlo in sala, ma in corridoio sì. Dott. Neri"],qs:`Arşivi kimler kullanabilir?|Anche gli stranieri|Solo i cittadini italiani;Solo gli studenti|Tutti possono consultarli, anche chi non ha la cittadinanza italiana.
Başvuruya ne eklenir?|La copia di un documento|Una tassa di tre euro;Il certificato di nascita|si allega una fotocopia di un documento valido
Gino'nun belgesini (1954 doğumlu) kim alabilir?|Solo la sua famiglia|Chiunque ha prenotato;Nessuno|si danno solo ai parenti
Belgelerin kopyası nasıl alınır?|Con una foto senza flash|Con la fotocopiatrice;Con una richiesta scritta|Le fotografie senza flash sono permesse
Dott. Neri notunda ne demek istiyor?|Il caffè lo beve volentieri, ma fuori.|Non vuole regali.;Il giovedì l'archivio è chiuso al pubblico.|non posso accettarlo in sala, ma in corridoio sì`},
l:{title:"Una data che non torna",scene:"Perşembe, arşiv. Derya'nın elinde koridorda içilmiş bir kahvenin boş bardağı.",lines:`Dott. Neri m2: Dunque, Lei cerca la licenza della trattoria Da Gino. Ce l'ho qui.|Evet, siz Da Gino lokantasının ruhsatını arıyorsunuz. Burada bende.
Derya f: Che bello! Me la può far vedere?|Ne güzel! Bana gösterebilir misiniz?
Dott. Neri m2: Prima i guanti. Ecco. Marzo 1946, titolare: Nilde Serra, ventidue anni.|Önce eldiven. İşte. Mart 1946, ruhsat sahibi: Nilde Serra, yirmi iki yaşında.
Derya f: Ma qui c'è scritto “Trattoria Da Nilde”, non “Da Gino”.|Ama burada “Da Nilde Lokantası” yazıyor, “Da Gino” değil.
Dott. Neri m2: All'inizio sì. Il nome è cambiato dopo. Guardi il secondo foglio.|Başta öyle. Ad sonra değişmiş. İkinci kâğıda bakın.
Derya f: “La titolare chiede di cambiare il nome in Da Gino. 14 marzo 1949.” Millenovecentoquarantanove?|“Ruhsat sahibi adın Da Gino olarak değiştirilmesini talep eder. 14 Mart 1949.” Bin dokuz yüz kırk dokuz mu?
Dott. Neri m2: Sì, perché? C'è un problema?|Evet, neden? Bir sorun mu var?
Derya f: Gino è nato nel 1954.|Gino 1954'te doğdu.
Dott. Neri m2: Allora non è lui. Di Gino, in Italia, ce ne sono tanti.|O zaman o değil. İtalya'da Gino çok.
Derya f: Lui dice a tutti che sua madre l'ha chiamata così per lui!|O herkese annesinin lokantaya onun için bu adı verdiğini söylüyor!
Dott. Neri m2: Vuole una foto del documento? Senza flash, mi raccomando.|Belgenin fotoğrafını ister misiniz? Flaşsız, aman.
Derya f: Sì. Ma non so se gliela faccio vedere. Lui ci tiene molto.|Evet. Ama ona gösterir miyim bilmiyorum. Bu onun için çok önemli.`,qs:`Lokantanın ilk adı neydi?|Da Nilde|Da Gino;Da Serra|3
Ad ne zaman değişti?|Tre anni dopo|Nel 1954;Subito dopo la guerra|5
Derya neden şaşırıyor?|Gino non era ancora nato.|Il documento è falso.;Manca la firma di Nilde.|7
Arşivci fotoğraf için ne istiyor?|Niente flash|Un caffè;Una tassa|10
Derya'nın kararsızlığı ne?|Se dirlo a Gino|Se pagare la copia;Se tornare giovedì|11`},
s:{title:"Gişede",scene:"Sıra numaran yandı: 87. Memur gözlüğünün üstünden bakıyor.",rep:`Devo rinnovare il permesso di soggiorno.|Oturma iznimi yenilemem lazım.
Dove si consegnano questi documenti?|Bu belgeler nereye teslim edilir?
Il modulo l'ho già compilato, glielo do subito.|Formu doldurdum bile, size hemen veriyorum.
Può spiegarmelo ancora una volta?|Onu bana bir kez daha açıklar mısınız?
Quando scade questo certificato?|Bu belgenin süresi ne zaman doluyor?`,me:"Sen",other:"Impiegata",g:"f2",role:`Buongiorno, mi dica.|Buongiorno, devo rinnovare il permesso di soggiorno.|Selam ver, oturma iznini yenilemen gerektiğini söyle.
Ha già compilato il modulo?|Sì, eccolo. Glielo do subito.|Evet de, işte olduğunu ve hemen verdiğini söyle.
Bene. Però manca una fotocopia del passaporto.|Dove si fanno le fotocopie?|Fotokopilerin nerede çekildiğini sor.
Al bar di fronte. Poi bisogna pagare la tassa.|Dove si paga la tassa?|Harcın nerede ödendiğini sor.
Alla posta. La ricevuta me la porta domani.|Va bene, gliela porto domani mattina.|Tamam de, onu yarın sabah getireceğini söyle.`,own:["Ülkende bir belgenin (pasaport, ehliyet, kimlik) nasıl alındığını anlat. Yaklaşık 1 dakika:",["Hangi belge, ne işe yarar","Nereye gidilir, randevu gerekir mi (bisogna)","Ne doldurulur, ne eklenir (si …)","Ne kadar sürer, ne kadar tutar","Senin başına gelen bir şey"],["Per ottenere … bisogna …","Prima si compila …, poi si …","Si paga …","Ci vogliono circa …","Una volta …"],"Vi spiego come si ottiene il passaporto in Turchia. Prima bisogna prendere un appuntamento su internet. Si porta la carta d'identità, si allega una foto e si paga una tassa piuttosto alta. All'ufficio si danno anche le impronte delle dita. Non è complicato: il passaporto arriva a casa in una settimana. Una volta, però, avevo dimenticato la foto. L'impiegato mi ha detto: “La può fare qui vicino”. Sono corso dal fotografo e gliel'ho portata dopo dieci minuti. Nella foto sono rosso come un pomodoro, e devo tenerla per dieci anni!"]},
y:{title:"Daireye e-posta",scene:"Bir belgeye ihtiyacın var ama sitede hiçbir şey anlaşılmıyor.",task:"Belediyeye bilgi isteyen resmî bir e-posta yaz. En az 7 cümle, 80 kelime civarı.",points:["Kendini tanıt, hangi belge lazım ve neden","Şimdiye kadar ne yaptın","Neyin anlaşılmadığı (si ile en az bir soru)","Belgeyi nasıl göndereceğin ya da alacağın (me lo / glielo …)","Süre: ne zamana kadar gerekiyor"],starts:["Gentili signori,","mi chiamo … e ho bisogno di …","Sul sito ho letto che …, ma …","Dove si …?","Potete mandarmelo …?","Cordiali saluti"],must:[["\\bsi (pag|consegn|compil|fa|fanno|ritir|pu|poss|dev|alleg|prenot|ott)","si ile genel bir kural ya da soru yazdın"],["(\\b(me|te|ce|ve) (lo|la|li|le)\\b|\\bglie|mel[oaie]\\b|cel[oaie]\\b|vel[oaie]\\b)","İki zamiri birlikte kullandın"],["\\b(certificato|permesso|carta|passaporto|residenza|documento|documenti|codice)\\b","Belgeyi yazdın"]],sample:"Gentili signori,\n\nmi chiamo Deniz Kaya, sono turco e abito a Bologna da gennaio. Ho bisogno di un certificato di residenza, perché devo rinnovare il permesso di soggiorno. La scadenza è il 30 aprile.\n\nHo già compilato il modulo online e ho allegato la fotocopia del passaporto. Sul sito, però, non ho trovato due informazioni: dove si paga la tassa e quanto tempo ci vuole? Inoltre non capisco se il certificato si ritira allo sportello. Potete mandarmelo per posta?\n\nSe manca un documento, scrivetemi e ve lo mando subito.\n\nCordiali saluti\nDeniz Kaya"},
t:{scene:"Derya telefonundaki fotoğrafa bakıyor: 14 Mart 1949. Gino mutfakta şarkı söylüyor.",r:`Avviso: lo sportello stranieri è chiuso per tutto il mese. Le richieste urgenti si consegnano in questura, al primo piano, con il numero verde.|Acil başvurusu olan ne yapmalı?|Andare in questura|Aspettare un mese;Telefonare al comune
La multa si può pagare entro cinque giorni con il trenta per cento di sconto. Dopo sessanta giorni, invece, l'importo raddoppia.|Ne zaman ödemek en iyisi?|Subito|Dopo due mesi;Dopo sessanta giorni
Ho passato la mattina in coda per un certificato che, mi hanno detto alla fine, non è più obbligatorio dal 2019.|Yazan neden kızgın?|Ha perso tempo per niente.|Ha pagato troppo.;Ha dimenticato un documento.`,l:`f2: Le serve la ricevuta? ~m: Sì, grazie. Me la può mandare per e-mail?|Adam ne istiyor?|La ricevuta via e-mail|Un altro modulo;La password
f: Il passaporto è valido? ~m2: Sì, scade tra due anni. Ma ho perso la carta d'identità.|Adamın sorunu ne?|Non trova un documento|Il passaporto è scaduto;Ha preso una multa
m: Come si arriva all'archivio? ~f: Si scende al piano meno uno. Però il venerdì non si può entrare.|Cuma günü durum ne?|L'archivio è chiuso|Si entra gratis;Si entra da un'altra porta`,y:`Burada sigara içilmez.|Qui non si fuma.;Qui non si può fumare.;Non si fuma qui.;Non si può fumare qui.
Onu sana yarın veriyorum. (kitabı)|Te lo do domani.;Domani te lo do.
Belgeler nereye teslim edilir?|Dove si consegnano i documenti?`,s:`Oturma iznini yenilemen gerektiğini söyle.|Devo rinnovare il permesso di soggiorno.;Devo rinnovare il mio permesso di soggiorno.
Harcın nerede ödendiğini sor.|Dove si paga la tassa?
Memurdan onu sana tekrarlamasını kibarca iste.|Può ripetermelo?;Me lo può ripetere?;Può ripetermelo, per favore?;Me lo può ripetere, per favore?`}});
