K({k:"school",name:"Okul ve öğrenmek",story:"Derya'nın tortellinisi hâlâ yırtılıyor. Akşamları bir makarna kursuna yazılıyor ama asıl dersi başka biri veriyor: signora Bassi, mutfak masasında, gizlice. Bu konuda okul geçmişini, neyi başardığını ve neden yaptığını anlatmayı öğreneceksin.",
can:["Bir kurs programını ve okul anısını anlarsın.","Ders sırasında yapılan açıklamaları anlarsın.","Eğitimini anlatır, anlamadığını sorarsın.","Öğrendiğin bir şeyi yazarsın."],
w:`Okul yılları|Kursun kayıt formu herkesin okul geçmişini soruyor.
la scuola media|ortaokul|Mia figlia fa la scuola media.|Kızım ortaokula gidiyor.
il liceo|lise|Al liceo studiavo il latino.|Lisede Latince okurdum.
la laurea|üniversite diploması|Marta prenderà la laurea a luglio.|Marta diplomasını temmuzda alacak.
il diploma|diploma|Per questo corso non serve il diploma.|Bu kurs için diploma gerekmiyor.
l'iscrizione|kayıt|L'iscrizione costa trenta euro.|Kayıt otuz avro.
iscriversi|kaydolmak|Derya vuole iscriversi al corso serale.|Derya akşam kursuna kaydolmak istiyor.
frequentare|devam etmek (okula, kursa)|Deve frequentare almeno otto lezioni.|En az sekiz derse devam etmeniz gerekiyor.
la materia|ders (branş)|Qual era la tua materia preferita?|En sevdiğin ders hangisiydi?
la matematica|matematik|In matematica ero un disastro.|Matematikte felakettim.
la storia|tarih; hikâye|Il professore di storia era simpatico.|Tarih öğretmeni sevimliydi.
la scienza|bilim|Cucinare è una scienza.|Yemek pişirmek bir bilimdir.
il voto|not (ders); oy|Ho preso un bel voto.|İyi bir not aldım.

Masanın başında|Signora Bassi dersi kaşıkla veriyor.
il compito|ödev; görev|Il compito di oggi è difficile.|Bugünkü ödev zor.
il dizionario|sözlük|Cerca la parola nel dizionario.|Kelimeyi sözlükte ara.
la pagina|sayfa|Aprite il libro a pagina dodici.|Kitabın on ikinci sayfasını açın.
la regola|kural|La prima regola è la pazienza.|İlk kural sabırdır.
la pronuncia|telaffuz|La tua pronuncia è ottima.|Telaffuzun çok iyi.
la biblioteca|kütüphane|Studio in biblioteca, è più tranquillo.|Kütüphanede çalışıyorum, daha sakin.
la matita|kurşun kalem|Scrivi con la matita, per favore.|Kurşun kalemle yaz lütfen.
il foglio|kâğıt, yaprak|Mi dai un foglio bianco?|Bana boş bir kâğıt verir misin?
insegnare|öğretmek|Mi puoi insegnare questa ricetta?|Bana bu tarifi öğretebilir misin?
spiegare|açıklamak|Può spiegare ancora una volta?|Bir kez daha açıklayabilir misiniz?
tradurre|çevirmek (dil)|Non so tradurre questa frase.|Bu cümleyi çeviremiyorum.
correggere|düzeltmek|La maestra deve correggere trenta compiti.|Öğretmenin otuz ödev düzeltmesi gerekiyor.

Başarmak|Yirminci hamur. Yırtılmadı!
superare|geçmek (sınavı), aşmak|Devo superare l'esame scritto.|Yazılı sınavı geçmem gerekiyor.
bocciare|sınıfta, sınavda bırakmak|Non vogliono bocciare nessuno.|Kimseyi bırakmak istemiyorlar.
straniero|yabancı|Nella classe c'è uno studente straniero.|Sınıfta yabancı bir öğrenci var.
riuscire|başarmak, -ebilmek|Vorrei riuscire a dormire otto ore.|Sekiz saat uyuyabilmek isterdim.
provare a|-meyi denemek|Devi provare a farlo da sola.|Bunu tek başına yapmayı denemen gerekiyor.
finire di|-meyi bitirmek|Devo finire di scrivere una mail.|Bir e-posta yazmayı bitirmem gerekiyor.
siccome|-diği için (cümle başında)|Siccome piove, prendo l'autobus.|Yağmur yağdığı için otobüse biniyorum.
giusto|doğru; adil|È il momento giusto.|Doğru an.
sbagliato|yanlış|Hai scritto il numero sbagliato.|Yanlış numara yazmışsın.
permettere|izin vermek|Il lavoro non mi può permettere di studiare di sera.|İşim akşamları ders çalışmama izin veremiyor.`,
g:{title:"riesco a, provo a, finisco di ve siccome",scene:"Derya ne yapabildiğini, ne yapamadığını anlatıyor.",rules:[
{h:"-meyi başarmak, denemek, bitirmek: a mı, di mi?",p:"İki fiil arka arkaya gelince bazıları araya a, bazıları di ister. a: cominciare, provare, riuscire, imparare, aiutare. di: finire, smettere, cercare, decidere, dimenticare. riuscire a “başarabilmek” demektir: io riesco, tu riesci, lui riesce, noi riusciamo, loro riescono.",t:[["riesco a fare la sfoglia","hamur açabiliyorum"],["provo a capire","anlamaya çalışıyorum"],["finisco di lavorare alle sei","altıda işi bitiriyorum"],["ho deciso di iscrivermi","kaydolmaya karar verdim"]],ex:[["Non riesco a leggere questa parola.","Bu kelimeyi okuyamıyorum."],["Ho dimenticato di fare il compito.","Ödevi yapmayı unuttum."]],
gaps:[["Non riesco ___ capire la regola.","a",["di","per"],"Kuralı anlayamıyorum.","riuscire a."],["Quando finisci ___ studiare?","di",["a","da"],"Ders çalışmayı ne zaman bitiriyorsun?","finire di."],["Derya ha deciso ___ iscriversi al corso.","di",["a","per"],"Derya kursa kaydolmaya karar verdi.","decidere di."],["Pedro ___ a superare l'esame, lo so.","riuscirà",["riuscirò","riuscire"],"Pedro sınavı geçmeyi başaracak, biliyorum.","lui, gelecek: riuscirà."],["Prova ___ tradurre la frase senza dizionario.","a",["di","da"],"Cümleyi sözlüksüz çevirmeyi dene.","provare a."]]},
{h:"Neden, sonuç: siccome, perché, quindi",p:"Nedeni cümlenin başında söylüyorsan siccome, ortasında söylüyorsan perché kullanırsın: Siccome ero stanca, sono rimasta a casa. = Sono rimasta a casa perché ero stanca. Sonucu bağlamak için quindi: Ero stanca, quindi sono rimasta a casa.",t:[["Siccome + neden, sonuç","başta"],["sonuç perché + neden","ortada"],["neden, quindi + sonuç","ortada"]],ex:[["Siccome non capivo, ho fatto una domanda.","Anlamadığım için bir soru sordum."],["Ho preso un brutto voto perché studiavo poco.","Kötü not aldım çünkü az çalışıyordum."]],
gaps:[["___ la biblioteca è chiusa, studiamo al bar.","Siccome",["Quindi","Perciò"],"Kütüphane kapalı olduğu için kafede çalışıyoruz.","Neden başta: siccome."],["Non sono venuta ___ avevo la febbre.","perché",["quindi","infine"],"Gelmedim çünkü ateşim vardı.","Neden ortada: perché."],["Il corso è pieno, ___ mi iscrivo a quello di marzo.","quindi",["perché","siccome"],"Kurs dolu, bu yüzden marttakine kaydoluyorum.","Sonuç: quindi."],["Siccome Pedro ___ in ritardo, la lezione è cominciata senza di lui.","era",["sarà","essere"],"Pedro geciktiği için ders onsuz başladı.","Neden, geçmişte durum: era."]]}]},
c:{title:"Neden öğreniyorsun?",scene:"Kursun ilk akşamı herkes kendini anlatıyor.",b:`Non riesco a fare questo compito.|Bu ödevi yapamıyorum.
Siccome lavoro, frequento il corso serale.|Çalıştığım için akşam kursuna gidiyorum.
Mi può spiegare la regola, per favore?|Bana kuralı açıklar mısınız lütfen?
Ho deciso di imparare il francese.|Fransızca öğrenmeye karar verdim.
Al liceo la mia materia preferita era storia.|Lisede en sevdiğim ders tarihti.
Marta finisce di studiare a mezzanotte.|Marta ders çalışmayı gece yarısı bitiriyor.`,y:`Bu kelimeyi okuyamıyorum.|Non riesco a leggere questa parola.|riuscire a
Kursa kaydolmak istiyorum.|Vorrei iscrivermi al corso.;Voglio iscrivermi al corso.;Mi vorrei iscrivere al corso.|iscriversi → iscrivermi
Hasta olduğum için gelmedim.|Siccome ero malato, non sono venuto.;Siccome ero malata, non sono venuta.;Non sono venuto perché ero malato.;Non sono venuta perché ero malata.|siccome + neden
Sınavı geçtim!|Ho superato l'esame!;Ho passato l'esame!|superare`},
r:{title:"Akşam kursu",scene:"Derya kursun broşürünü okuyor, arkasında bir öğrencinin yazısı var.",intro:"Broşürü ve Olga'nın yazısını oku.",gloss:"mattarello=oklava;impasto=hamur;sfoglia=açılmış hamur;pazienza=sabır;posti=yerler, kontenjan",text:["Scuola di Sfoglia “Le Mani”. Corso serale per principianti: dieci lezioni, il martedì e il giovedì dalle 20 alle 22. L'iscrizione costa 180 euro e comprende la farina, le uova e il mattarello. Il diploma si riceve solo se si frequentano almeno otto lezioni.","Siccome abbiamo solo dodici posti, dovete iscrivervi entro il 5 aprile. Portate un grembiule e molta pazienza!","Che cosa dicono i nostri studenti? “Mi chiamo Olga e sono ingegnere. Al liceo ero brava in matematica e scienza, ma non sapevo cucinare un uovo. La prima sera non riuscivo a chiudere un tortellino: sembravano piccoli cappelli rotti!","La maestra non ha riso. Mi ha detto: ‘Smetti di pensare e comincia a sentire l'impasto’. All'inizio non capivo, poi le mie mani hanno capito prima di me. Adesso ogni domenica faccio la sfoglia con mio figlio. Lui prova a mangiarla cruda!”"],qs:`Kurs haftada kaç akşam?|Due|Una;Dieci|il martedì e il giovedì dalle 20 alle 22
Diploma almak için ne gerekli?|En az sekiz ders|Bir sınav;Lise diploması|Il diploma si riceve solo se si frequentano almeno otto lezioni.
Neden erken kaydolmak gerekiyor?|Yer az|Fiyat artacak;Kurs yakında başlıyor|Siccome abbiamo solo dodici posti, dovete iscrivervi entro il 5 aprile.
Olga ilk akşam neyi başaramadı?|Tortellinoyu kapatmayı|Hamuru açmayı;Yumurta pişirmeyi|La prima sera non riuscivo a chiudere un tortellino
Öğretmenin öğüdü neydi?|Düşünmeyi bırak, hisset|Daha hızlı ol;Kuralları ezberle|Smetti di pensare e comincia a sentire l'impasto`},
l:{title:"Gizli ders",scene:"Pazar öğleden sonra. Signora Bassi, Derya'nın hamuruna bakıyor ve dayanamıyor.",lines:`Signora Bassi f2: No, no, no. Così è sbagliato!|Hayır, hayır, hayır. Böyle yanlış!
Derya f: Ma la maestra ha detto di spingere forte.|Ama öğretmen kuvvetle itmemi söyledi.
Signora Bassi f2: La Sua maestra è giovane. Mi dia il mattarello.|Öğretmeniniz genç. Verin şu oklavayı.
Derya f: Come fa? È sottile come un foglio!|Nasıl yapıyorsunuz? Kâğıt gibi ince!
Signora Bassi f2: Deve guardare la luce attraverso la sfoglia. Vede la finestra?|Hamurun içinden ışığa bakmanız gerekiyor. Pencereyi görüyor musunuz?
Derya f: Sì! Ma Lei dove ha imparato?|Evet! Peki siz nerede öğrendiniz?
Signora Bassi f2: Oh… a scuola.|Ah… okulda.
Derya f: A scuola? E in quale materia?|Okulda mı? Hangi derste?
Signora Bassi f2: Fa troppe domande. Provi ancora, da sola!|Çok soru soruyorsunuz. Bir daha deneyin, tek başınıza!
Derya f: Ecco… Non si è rotta! Ci sono riuscita!|İşte… Yırtılmadı! Başardım!`,qs:`Signora Bassi'ye göre öğretmenin sorunu ne?|Genç ve deneyimsiz|Kaba;Çok yavaş|2
Signora Bassi'nin hamuru neye benziyor?|Un foglio|Un cappello;Una coperta|3
Hamurun ince olduğu nasıl anlaşılıyor?|Işık geçiyor|Sesi değişiyor;Rengi koyulaşıyor|4
Signora Bassi nerede öğrendiğini nasıl söylüyor?|Geçiştiriyor|Uzun uzun anlatıyor;Şarkıyla anlatıyor|6
Sonunda ne oluyor?|Derya riesce da sola.|La sfoglia si rompe.;La signora si arrabbia.|9`},
s:{title:"Derste sor",scene:"Kurs öğretmeni sana bir şey anlatıyor, ama hızlı.",rep:`Non riesco a seguire, mi scusi.|Takip edemiyorum, özür dilerim.
Può spiegare ancora una volta?|Bir kez daha açıklayabilir misiniz?
Ho dimenticato di fare il compito.|Ödevi yapmayı unuttum.
Siccome lavoro, studio di sera.|Çalıştığım için akşamları ders çalışıyorum.
Vorrei iscrivermi al corso di aprile.|Nisan kursuna kaydolmak istiyorum.`,me:"Öğrenci",other:"Sekreter",g:"f",role:`Buonasera! Come posso aiutarla?|Vorrei iscrivermi al corso serale.|Akşam kursuna kaydolmak istediğini söyle.
Bene! Ha già studiato l'italiano?|Sì, l'ho studiato per un anno.|Evet de, bir yıl okuduğunu söyle.
Perché vuole continuare?|Perché non riesco a capire i film.|Filmleri anlayamadığını söyle.
Può venire il martedì?|No, siccome lavoro, posso solo il giovedì.|Hayır de, çalıştığın için yalnız perşembe gelebileceğini söyle.
Va bene. Allora firmi questo foglio.|Certo. Quanto costa l'iscrizione?|Tabii de, kaydın ne kadar olduğunu sor.`,own:["Okul yıllarını ya da öğrendiğin zor bir şeyi anlat. Yaklaşık 45 saniye konuş ve bunları söyle:",["Nerede okuduğun","Sevdiğin ve sevmediğin ders","Neyi başaramadığın (non riuscivo a …)","Kimin yardım ettiği","Şimdi neyi öğrenmek istediğin"],["Ho frequentato …","La mia materia preferita era …","Non riuscivo a …","… mi ha aiutato a …","Adesso vorrei …"],"Ho frequentato il liceo ad Ankara. La mia materia preferita era storia, perché il professore raccontava benissimo. In matematica invece non riuscivo a capire niente e prendevo brutti voti. Mia zia mi ha aiutato a studiare per tre mesi e alla fine ho superato l'esame. Adesso vorrei imparare a suonare la chitarra."]},
y:{title:"Bir şey öğrendim",scene:"Kurs, öğrencilerin hikâyelerini duvara asıyor.",order:["Ciao a tutti, mi chiamo Franco.","Ho deciso di frequentare questo corso perché lavoro in cucina.","All'inizio non riuscivo a fare niente.","Siccome la maestra ha molta pazienza, adesso so fare la sfoglia.","E voi, che cosa avete imparato quest'anno?","Franco"],task:"Öğrendiğin zor bir şeyi yaz. En az 5 cümle, 45 kelime civarı.",points:["Ne öğrendiğini yaz","Neden öğrenmeye karar verdiğini yaz","Başta neyi başaramadığını yaz (non riuscivo a …)","Şimdi nasıl olduğunu yaz","Okurlara bir soru"],starts:["Ciao a tutti!","Ho deciso di …","All'inizio non riuscivo a …","Siccome …, …","E voi, …?"],must:[["riesc|riusc","riuscire kullandın"],["siccome|perché|quindi","Neden ya da sonuç yazdın"]],sample:"Ciao a tutti!\n\nDue anni fa ho deciso di imparare a nuotare, perché avevo paura dell'acqua. All'inizio non riuscivo a mettere la testa sotto. Siccome mi vergognavo un po', andavo in piscina la mattina presto. Una signora di settant'anni mi ha aiutato molto. Adesso riesco a nuotare per mezz'ora!\n\nE voi, che cosa avete imparato da adulti?\n\nDeniz"},
t:{scene:"Kırk tortellino yan yana duruyor. Hiçbiri kırık şapkaya benzemiyor.",r:`La biblioteca resterà aperta fino a mezzanotte durante gli esami. Non è permesso mangiare, ma potete portare l'acqua.|Kütüphanede ne yasak?|Mangiare|Bere acqua;Studiare di notte
Siccome il professore di matematica è malato, oggi alla quarta ora farete storia.|Dördüncü saatte hangi ders var?|Storia|Matematica;Nessuna
Ho provato a tradurre la lettera da sola, ma ci sono tre parole che non trovo nel dizionario.|Bu kişinin sorunu ne?|Üç kelimeyi bulamıyor|Sözlüğü yok;Yazdığı mektup kayboldu`,l:`f: Hai superato l'esame? ~m: Lo scritto sì, l'orale no. Devo rifarlo a settembre.|Adam neyi tekrar edecek?|L'orale|Lo scritto;Tutto
m2: Perché non ti iscrivi con me? ~f: Siccome lavoro la sera, non riesco.|Kadın neden kaydolmuyor?|Akşam çalışıyor|Parası yok;Kursu sevmiyor
f2: A che pagina siamo? ~m: Pagina trentadue, in alto.|Kaçıncı sayfadalar?|32|42;22`,y:`Bu ödevi yapamıyorum.|Non riesco a fare questo compito.
Çalışmayı altıda bitiriyorum.|Finisco di lavorare alle sei.
Tarih okudum.|Ho studiato storia.`,s:`Kaydın ne kadar olduğunu sor.|Quanto costa l'iscrizione?
Kuralı bir kez daha açıklamasını iste.|Può spiegare ancora una volta la regola?;Può spiegare la regola ancora una volta?;Mi può spiegare ancora la regola?
Lisede matematiği sevmediğini söyle.|Al liceo non mi piaceva la matematica.;Al liceo la matematica non mi piaceva.`}});
