K({k:"people",name:"İnsanlar ve aile",story:"Derya Ankara'dan Bologna'ya taşındı. Bugün ev arkadaşı Marta'yla tanışıyor. Bu konuda selam vermeyi, kendini ve aileni tanıtmayı öğreneceksin.",
can:["Birinin kendini ve ailesini tanıttığı kısa mesajı anlarsın.","İki kişinin tanışma konuşmasını anlarsın.","Kendini ve aileni sesli tanıtır, basit soru sorarsın.","Kendini tanıtan kısa bir mesaj yazarsın."],
w:`Merhaba!|Derya kapıyı çalıyor. Marta açıyor.
Ciao!|Selam! Hoşça kal!|Ciao! Io sono Derya.|Selam! Ben Derya.
Buongiorno!|Günaydın! İyi günler!|Buongiorno, signora Bassi!|İyi günler Bayan Bassi!
Buonasera!|İyi akşamlar!|Buonasera! Sono Marta.|İyi akşamlar! Ben Marta.
Arrivederci!|Görüşmek üzere! (kibar)|Grazie e arrivederci!|Teşekkürler, görüşmek üzere!
Piacere!|Memnun oldum!|Sono Luca. Piacere!|Ben Luca. Memnun oldum!
Come stai?|Nasılsın?|Ciao Marta, come stai?|Selam Marta, nasılsın?
Come sta?|Nasılsınız? (resmî)|Buongiorno, signora, come sta?|İyi günler hanımefendi, nasılsınız?
grazie|teşekkürler|Bene, grazie. E tu?|İyiyim, teşekkürler. Ya sen?
sì|evet|Sì, sono di Ankara.|Evet, Ankaralıyım.
no|hayır|No, non sono Marta.|Hayır, ben Marta değilim.
chiamarsi|adı … olmak|Mi chiamo Derya.|Adım Derya.
essere|olmak|Siamo a Bologna.|Bologna'dayız.
avere|sahip olmak|Ho due valigie.|İki bavulum var.

Anne, baba, kardeş|Marta mutfakta bir aile fotoğrafı gösteriyor.
la famiglia|aile|La mia famiglia è grande.|Ailem büyük.
la madre|anne|Mia madre è di Bologna.|Annem Bolognalı.
il padre|baba|Mio padre è in Turchia.|Babam Türkiye'de.
i genitori|anne baba, ebeveynler|I miei genitori sono ad Ankara.|Annemle babam Ankara'da.
il fratello|erkek kardeş, ağabey|Ho un fratello.|Bir erkek kardeşim var.
la sorella|kız kardeş, abla|Mia sorella si chiama Ceren.|Kız kardeşimin adı Ceren.
il marito|koca|Mio marito è italiano.|Kocam İtalyan.
la moglie|karı (eş)|Sua moglie è turca.|Karısı Türk.
il figlio|oğul|Mio figlio ha tre anni.|Oğlum üç yaşında.
la figlia|kız evlat|Sua figlia ha cinque anni.|Kızı beş yaşında.
sposato|evli|Luca è sposato.|Luca evli.
chi|kim|Chi è lui?|O kim?

Dede, kuzen, arkadaş|Fotoğraftaki herkes sırayla anlatılıyor.
il nonno|dede|Mio nonno ha ottanta anni.|Dedem seksen yaşında.
la nonna|büyükanne|Mia nonna si chiama Rosa.|Büyükannemin adı Rosa.
lo zio|amca, dayı|Mio zio è a Milano.|Amcam Milano'da.
la zia|teyze, hala|La zia Carla è sposata.|Carla teyze evli.
il cugino|kuzen (erkek)|Mio cugino è a Roma.|Kuzenim Roma'da.
l'amico|arkadaş (erkek)|Pedro è un amico.|Pedro bir arkadaş.
l'amica|arkadaş (kadın)|Marta è una mia amica.|Marta benim bir arkadaşım.
il bambino|küçük çocuk (erkek)|Il bambino si chiama Leo.|Çocuğun adı Leo.
il ragazzo|genç erkek, delikanlı|Chi è quel ragazzo?|Şu genç kim?
la ragazza|genç kız|La ragazza è turca.|Genç kız Türk.
giovane|genç|Mio padre è ancora giovane.|Babam hâlâ genç.
vecchio|eski; yaşlı|Il nonno è molto vecchio.|Dede çok yaşlı.

Kim bu insanlar?|Apartmanda tanımadığı çok kişi var.
l'uomo|adam, erkek|L'uomo è il signor Bassi.|Adam, Bay Bassi.
la donna|kadın|La donna si chiama Anna.|Kadının adı Anna.
la persona|kişi|Luca è una persona simpatica.|Luca cana yakın bir insan.
la gente|insanlar, halk (tekil kullanılır)|La gente qui è gentile.|Buradaki insanlar kibar.
il nome|ad, isim|Il mio nome è Derya.|Benim adım Derya.
il cognome|soyadı|Il mio cognome è Kaya.|Soyadım Kaya.
il signore|bey, beyefendi|Il signore è di Napoli.|Beyefendi Napolili.
la signora|hanım, hanımefendi|La signora è gentile.|Hanımefendi kibar.
gentile|kibar, nazik|Marta è molto gentile.|Marta çok kibar.
simpatico|sevimli, cana yakın|Luca è simpatico.|Luca cana yakın.
vivere|yaşamak|Vivo a Bologna.|Bologna'da yaşıyorum.`,
g:{title:"essere ve avere",scene:"Derya kendini ve ailesini tanıtacak.",rules:[
{h:"Ben …im: essere fiili",p:"Türkçedeki -im, -sin, -dir eklerinin yerini essere tutar ve kişiye göre tamamen değişir. Fiil kişiyi gösterdiği için io, tu çoğu zaman söylenmez. Olumsuzda fiilin önüne non gelir.",t:[["(io) sono","","ben …im"],["(tu) sei","","sen …sin"],["(lui / lei) è","","o …dir"],["(noi) siamo","","biz …iz"],["(loro) sono","","onlar …dir"]],ex:[["Sono Derya.","Ben Derya."],["Sei di Roma?","Romalı mısın?"],["Luca non è turco.","Luca Türk değil."]],
gaps:[["Io ___ Derya.","sono",["sei","è"],"Ben Derya.","Io ile sono gelir."],["Tu ___ molto gentile.","sei",["sono","è"],"Çok kibarsın.","Tu ile sei gelir."],["Marta ___ di Bologna.","è",["sei","siamo"],"Marta Bolognalı.","Marta = lei, tek kişi: è."],["Noi ___ a Bologna.","siamo",["sono","è"],"Bologna'dayız.","Noi ile siamo gelir."],["Mio zio ___ è italiano.","non",["no","sì"],"Amcam İtalyan değil.","Olumsuzda fiilin önüne non gelir."]]},
{h:"Kardeşim var, 26 yaşındayım: avere",p:"“Var, sahibim” demek için avere kullanılır. İtalyancada yaş da avere ile söylenir: Ho ventisei anni, kelimesi kelimesine “yirmi altı yılım var”. Baştaki h okunmaz.",t:[["(io) ho","","benim … var"],["(tu) hai","","senin … var"],["(lui / lei) ha","","onun … var"],["(noi) abbiamo","","bizim … var"],["(loro) hanno","","onların … var"]],ex:[["Ho un fratello.","Bir erkek kardeşim var."],["Quanti anni hai?","Kaç yaşındasın?"]],
gaps:[["Io ___ una sorella.","ho",["ha","sono"],"Bir kız kardeşim var.","Io ile ho gelir."],["Quanti anni ___ tu?","hai",["sei","ha"],"Kaç yaşındasın?","Yaş avere ile söylenir: hai."],["Mio nonno ___ ottanta anni.","ha",["è","ho"],"Dedem seksen yaşında.","Yaşta essere değil avere: ha."],["Noi ___ due figli.","abbiamo",["siamo","hanno"],"İki çocuğumuz var.","Noi ile abbiamo gelir."]]}]},
c:{title:"Kendini tanıt",scene:"Derya kurstaki ilk gününe hazırlanıyor.",b:`Mi chiamo Derya.|Adım Derya.
Sono di Ankara.|Ankaralıyım.
Ho ventisei anni.|Yirmi altı yaşındayım.
Mia sorella si chiama Ceren.|Kız kardeşimin adı Ceren.
Come ti chiami?|Adın ne?
I miei genitori sono in Turchia.|Annemle babam Türkiye'de.`,y:`Bir erkek kardeşim var.|Ho un fratello.;Io ho un fratello.|var = ho
Luca evli.|Luca è sposato.|lui / lei è
Kaç yaşındasın?|Quanti anni hai?;Tu quanti anni hai?|Yaş avere ile: hai
Marta kim?|Chi è Marta?|kim = chi`},
r:{title:"Marta'nın mesajı",scene:"Taşınmadan önce Marta Derya'ya yazmıştı.",intro:"Bir mesaj okuyorsun. Önce bir kez baştan sona oku.",gloss:"studio=okuyorum, öğrenciyim;medicina=tıp;anche=de, da;con=ile;a presto=yakında görüşürüz",text:["Ciao Derya,","mi chiamo Marta e ho ventiquattro anni. Sono di Rimini, ma vivo a Bologna. Studio medicina.","La mia famiglia è a Rimini. Mio padre si chiama Paolo e mia madre si chiama Silvia. Ho un fratello, Luca. Anche lui vive a Bologna, con la moglie. Hanno un bambino: Leo ha due anni.","E tu? Hai fratelli?","A presto! Marta"],qs:`Marta nereli?|Di Rimini|Di Bologna;Di Roma|Sono di Rimini, ma vivo a Bologna.
Silvia kim?|La madre di Marta|La sorella di Marta;La moglie di Luca|Mio padre si chiama Paolo e mia madre si chiama Silvia.
“Luca vive a Rimini.” Doğru mu, yanlış mı?|Falso (yanlış)|Vero (doğru);Non si sa (belli değil)|Anche lui vive a Bologna, con la moglie.
Luca evli mi?|Evet|Hayır;Söylenmiyor|Anche lui vive a Bologna, con la moglie.
Leo kaç yaşında?|Due anni|Dodici anni;Quattro anni|Leo ha due anni.`},
l:{title:"Kapıda tanışma",scene:"Derya bavullarıyla kapının önünde.",lines:`Marta f2: Ciao! Sei Derya?|Selam! Sen Derya mısın?
Derya f: Sì, sono Derya. Piacere!|Evet, ben Derya. Memnun oldum!
Marta f2: Piacere, Marta. Come stai?|Ben de memnun oldum, Marta. Nasılsın?
Derya f: Bene, grazie. E tu?|İyiyim, teşekkürler. Ya sen?
Marta f2: Bene! Sei di Istanbul?|İyiyim! İstanbullu musun?
Derya f: No, sono di Ankara.|Hayır, Ankaralıyım.
Marta f2: Lui è mio fratello Luca.|Bu, erkek kardeşim Luca.
Luca m: Ciao, Derya! Hai fratelli o sorelle?|Selam Derya! Kardeşin var mı?
Derya f: Sì, ho una sorella. Si chiama Ceren e ha sedici anni.|Evet, bir kız kardeşim var. Adı Ceren, on altı yaşında.
Luca m: Benvenuta a Bologna!|Bologna'ya hoş geldin!`,qs:`Derya nasıl?|Bene|Male;Söylenmiyor|3
Derya nereli?|Di Ankara|Di Istanbul;Di Bologna|5
Luca kim?|Il fratello di Marta|Il marito di Marta;Il padre di Marta|6
Ceren kim?|La sorella di Derya|La figlia di Luca;L'amica di Marta|8
Ceren kaç yaşında?|Sedici|Sei;Sessanta|8`},
s:{title:"Tanış",scene:"Kursta yanına biri oturdu. Tanışıyorsunuz.",rep:`Ciao! Mi chiamo Derya.|Selam! Adım Derya.
Sono di Ankara.|Ankaralıyım.
Come ti chiami?|Adın ne?
Ho una sorella.|Bir kız kardeşim var.
Bene, grazie. E tu?|İyiyim, teşekkürler. Ya sen?`,me:"Yeni kursiyer",other:"Pedro",g:"m2",role:`Ciao! Come stai?|Bene, grazie. E tu?|İyi olduğunu söyle, teşekkür et ve ona sor.
Bene! Io sono Pedro. E tu?|Mi chiamo Derya. Piacere!|Adının Derya olduğunu ve memnun olduğunu söyle.
Piacere! Io sono di Lisbona. E tu?|Sono di Ankara.|Ankaralı olduğunu söyle.
Hai fratelli?|Sì, ho una sorella.|Evet de, bir kız kardeşin olduğunu söyle.
Quanti anni ha?|Ha sedici anni.|On altı yaşında olduğunu söyle.`,own:["Kendini tanıt. Yaklaşık 30 saniye konuş ve bunları söyle:",["Adın","Nereli olduğun","Yaşın","Ailenden iki kişi"],["Mi chiamo …","Sono di …","Ho … anni.","Mia madre si chiama …","Ho un fratello / una sorella."],"Ciao! Mi chiamo Deniz e sono di Ankara. Ho trenta anni e sono sposato. Mia moglie si chiama Ela. Abbiamo una figlia. I miei genitori sono in Turchia."]},
y:{title:"Kendini tanıt",scene:"Kursun mesaj grubunda herkes kendini tanıtıyor.",order:["Ciao a tutti,","mi chiamo Derya e sono di Ankara.","Ho ventisei anni.","I miei genitori e mia sorella sono in Turchia.","E voi? Di dove siete?","Derya"],task:"Şimdi kendi mesajını yaz. En az 5 cümle, 30 kelime civarı.",points:["Selam ver","Adını ve nereli olduğunu yaz","Yaşını yaz","Ailenden söz et","Bir soru sor"],starts:["Ciao a tutti,","Mi chiamo …","Sono di …","Ho … anni.","Mia madre …"],must:[["\\bmi chiamo\\b|\\bil mio nome\\b|\\bsono\\b","Kendini tanıttın"],["madre|padre|genitori|fratell|sorell|moglie|marito|figli|famiglia","Ailenden söz ettin"]],sample:"Ciao a tutti,\n\nmi chiamo Deniz e sono di Ankara. Ho trenta anni. Sono sposato. Mia moglie si chiama Ela e abbiamo una figlia. Lei ha quattro anni. I miei genitori sono in Turchia.\n\nE voi? Avete figli?\n\nDeniz"},
t:{scene:"Derya artık herkesi tanıyor.",r:`Mi chiamo Pedro. Sono di Lisbona, ma vivo a Bologna.|Pedro nereli?|Di Lisbona|Di Bologna;Di Rimini
La signora Bassi è sposata. Ha due figlie.|Bayan Bassi'nin kaç kızı var?|Due|Una;Tre
Lui è Leo. È il figlio di Luca.|Leo kim?|Il figlio di Luca|Il fratello di Luca;Il padre di Luca`,l:`m: Lei è tua sorella? ~f: No, è una mia amica.|Fotoğraftaki kim?|Arkadaşı|Kız kardeşi;Annesi
f: Buonasera, signor Bassi! ~m2: Buonasera, Derya!|Günün hangi vakti?|Akşam|Sabah;Öğle
m: Quanti anni ha tuo figlio? ~f: Ha sette anni.|Çocuk kaç yaşında?|Yedi|Altı;On yedi`,y:`Adım Derya.|Mi chiamo Derya.;Sono Derya.;Il mio nome è Derya.
Kız kardeşim Ankara'da.|Mia sorella è ad Ankara.;Mia sorella è a Ankara.
Yirmi yaşındayım.|Ho venti anni.;Ho vent'anni.`,s:`Birine adını sor.|Come ti chiami?
Bir erkek kardeşin olduğunu söyle.|Ho un fratello.
İyi olduğunu söyle ve teşekkür et.|Bene, grazie.;Sto bene, grazie.`}});
