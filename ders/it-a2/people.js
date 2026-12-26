K({k:"people",name:"İnsanlar ve aile",story:"Bologna'da ikinci yıl. Derya lokantanın dolabını temizlerken eski bir düğün fotoğrafı buluyor. Gino genç, yanında sarışın bir kadın gülüyor. Kim bu kadın? Bu konuda insanları tarif etmeyi ve ailelerin hikâyesini anlatmayı öğreneceksin.",
can:["Bir aile hikâyesini anlatan metni anlarsın.","Bir fotoğraf üzerine yapılan konuşmayı anlarsın.","Birinin görünüşünü ve huyunu anlatırsın.","Aileni tanıtan bir mesaj yazarsın."],
w:`Büyük aile|Fotoğrafta en az otuz kişi var.
il nipote|torun; yeğen (erkek)|Il nipote di Gino studia a Roma.|Gino'nun yeğeni Roma'da okuyor.
i parenti|akrabalar|Tutti i parenti sono venuti alla festa.|Bütün akrabalar partiye geldi.
il suocero|kayınpeder|Il suocero di Luca è medico.|Luca'nın kayınpederi doktor.
la suocera|kayınvalide|Mia suocera cucina benissimo.|Kayınvalidem çok güzel yemek yapar.
il cognato|kayınbirader, enişte|Mio cognato abita a Milano.|Eniştem Milano'da oturuyor.
il fidanzato|nişanlı, erkek arkadaş|Il fidanzato di Marta è simpatico.|Marta'nın nişanlısı sevimli.
la coppia|çift|Sono una bella coppia.|Güzel bir çiftler.
il matrimonio|evlilik; düğün|Il matrimonio è stato in maggio.|Düğün mayıstaydı.
la nascita|doğum|Hanno festeggiato la nascita della bambina.|Kızlarının doğumunu kutladılar.
nascere|doğmak|Mia nonna è nata nel 1948.|Ninem 1948'de doğdu.
sposarsi|evlenmek|Vogliono sposarsi in estate.|Yazın evlenmek istiyorlar.
separato|ayrı yaşayan (eşinden)|Mio zio è separato da due anni.|Amcam iki yıldır eşinden ayrı yaşıyor.

Nasıl biri?|Marta fotoğraftaki kadını inceliyor.
il carattere|karakter, huy|Ha un carattere difficile.|Zor bir huyu var.
timido|utangaç|Da bambino Pedro era timido.|Pedro çocukken utangaçtı.
allegro|neşeli|Luca è sempre allegro.|Luca hep neşelidir.
serio|ciddi|Sul lavoro Gino è molto serio.|Gino işte çok ciddidir.
pigro|tembel|Il mio gatto è pigro.|Kedim tembel.
onesto|dürüst|È un uomo onesto.|Dürüst bir adam.
educato|terbiyeli, görgülü|Un ragazzo educato saluta sempre.|Terbiyeli bir genç hep selam verir.
antipatico|sevimsiz, itici|Il nuovo vicino è un po' antipatico.|Yeni komşu biraz itici.
magro|zayıf (vücut)|Mio fratello è alto e magro.|Erkek kardeşim uzun boylu ve zayıf.
grasso|şişman; yağlı|Questo prosciutto è troppo grasso.|Bu jambon fazla yağlı.
biondo|sarışın|Da giovane mio padre era biondo.|Babam gençken sarışındı.
assomigliare|benzemek|Derya assomiglia a sua madre.|Derya annesine benziyor.
sembrare|görünmek, gibi gelmek|In questa foto sembri tua zia!|Bu fotoğrafta teyzene benziyorsun!

Zaman geçince|Kırk yılda insan ne kadar değişir?
il vicino|komşu|Il vicino suona il piano di notte.|Komşu geceleri piyano çalıyor.
l'adulto|yetişkin|Il biglietto per un adulto costa otto euro.|Yetişkin bileti sekiz avro.
celibe|bekâr (erkek)|Gino è rimasto celibe.|Gino bekâr kaldı.
crescere|büyümek|È bello crescere in un paese piccolo.|Küçük bir kasabada büyümek güzeldir.
morire|ölmek|Mio nonno è morto cinque anni fa.|Dedem beş yıl önce öldü.
ricordare|hatırlamak; hatırlatmak|Non ricordo il suo nome.|Adını hatırlamıyorum.
diverso|farklı|Mia sorella ha un carattere diverso.|Kız kardeşimin huyu farklı.
uguale|aynı, eşit|Il tuo sorriso è uguale al suo.|Gülüşün onunkiyle aynı.
ricco|zengin|Suo nonno era ricco.|Dedesi zengindi.
povero|fakir; zavallı|Povero Pedro, ha sempre fame!|Zavallı Pedro, hep aç!
forte|güçlü, kuvvetli|La nonna è una donna forte.|Nine güçlü bir kadın.`,
g:{title:"è nato, si è sposata ve i miei zii",scene:"Derya fotoğraftakilerin hikâyesini çözmeye çalışıyor.",rules:[
{h:"Doğdu, evlendi: è nato, si è sposata",p:"Geçmişte çoğu fiil avere alır: ha lavorato. Gidiş geliş fiilleri, nascere, morire, crescere, diventare ve dönüşlü fiiller essere alır. essere ile kurunca sondaki harf özneye uyar: Gino è nato, Marta è nata, i nonni sono nati.",t:[["Gino è nato a Bologna.","Gino Bologna'da doğdu."],["Mia zia è nata a Rimini.","Teyzem Rimini'de doğdu."],["Si sono sposati nel 2015.","2015'te evlendiler."],["Hanno avuto due figli.","İki çocukları oldu."]],ex:[["Dove sei nato?","Nerede doğdun?"],["Mia sorella si è sposata a giugno.","Kız kardeşim haziranda evlendi."]],
gaps:[["Mia nonna è ___ in un piccolo paese.","nata",["nato","nati"],"Ninem küçük bir kasabada doğdu.","essere ile: nonna dişil, -a."],["I miei genitori si ___ sposati nel 1990.","sono",["hanno","è"],"Annemle babam 1990'da evlendi.","Dönüşlü fiil, çoğul: si sono."],["Marta ___ avuto un cane.","ha",["è","si è"],"Marta'nın bir köpeği oldu.","avere fiili avere alır: ha avuto."],["Mio zio è ___ in Germania.","cresciuto",["cresciuta","crescere"],"Amcam Almanya'da büyüdü.","zio eril: cresciuto."],["I nonni di Luca sono ___ molti anni fa.","morti",["morto","morte"],"Luca'nın dedesiyle ninesi yıllar önce öldü.","Karışık grup: eril çoğul -i."]]},
{h:"Amcam, amcalarım: mio zio, i miei zii",p:"İyelik normalde artikelle gelir: il mio amico. Ama tekil aile üyesinde artikel düşer: mio zio, tua sorella. Çoğulda geri gelir: i miei zii. loro ile artikel hep kalır: la loro madre. fidanzato ve ragazzo da artikel ister: il mio fidanzato.",t:[["mio fratello","i miei fratelli"],["tua cugina","le tue cugine"],["suo nipote","i suoi nipoti"],["il loro figlio","i loro figli"]],ex:[["I miei zii abitano in campagna.","Amcamlar kırsalda oturuyor."],["Il suo fidanzato è molto timido.","Nişanlısı çok utangaç."]],
gaps:[["___ suocera è simpatica.","Mia",["La mia","Le mie"],"Kayınvalidem sevimli.","Tekil aile üyesi: artikel yok."],["___ parenti vivono in Turchia.","I miei",["Miei","Mio"],"Akrabalarım Türkiye'de yaşıyor.","Çoğul: artikel geri gelir."],["Come si chiama ___ fidanzato?","il tuo",["tuo","i tuoi"],"Nişanlının adı ne?","fidanzato artikel ister."],["Paolo e Anna escono con ___ figlia.","la loro",["loro","sua"],"Paolo'yla Anna kızlarıyla çıkıyor.","loro ile artikel hep kalır."]]}]},
c:{title:"Fotoğraftaki insanlar",scene:"Derya fotoğrafı Marta'ya anlatıyor.",b:`Gino è nato a Bologna nel 1955.|Gino 1955'te Bologna'da doğdu.
La donna bionda ha un sorriso allegro.|Sarışın kadının neşeli bir gülüşü var.
Mia sorella assomiglia a nostro padre.|Kız kardeşim babamıza benziyor.
I miei cugini si sono sposati in estate.|Kuzenlerim yazın evlendi.
Hai un carattere molto diverso dal mio.|Benimkinden çok farklı bir huyun var.
Non ricordo il nome di quella donna.|O kadının adını hatırlamıyorum.`,y:`Annem Ankara'da doğdu.|Mia madre è nata ad Ankara.;Mia madre è nata a Ankara.|è nata …
Kardeşim utangaç ama kibar.|Mio fratello è timido ma educato.;Mio fratello è timido ma gentile.;Mio fratello è timido, ma educato.|artikelsiz: mio fratello
Teyzem geçen yıl evlendi.|Mia zia si è sposata l'anno scorso.;L'anno scorso mia zia si è sposata.|si è sposata
Kime benziyorsun?|A chi assomigli?;Tu a chi assomigli?|assomigliare a`},
r:{title:"Fotoğrafın arkası",scene:"Derya kız kardeşi Ceren'e yazıyor.",intro:"Derya'nın e-postasını oku. Fotoğraf hakkında neler biliyor, neler bilmiyor?",gloss:"dietro=arkasında;firma=imza;quaderno=defter;arrossire=kızarmak;mistero=gizem",text:["Cara Ceren,","ieri ho trovato una vecchia foto in un armadio della trattoria. È la foto di un matrimonio, credo del 1981. Ci sono almeno trenta persone: i parenti, i bambini, un cane magro e perfino un prete molto serio.","A destra c'è Gino. È giovane, ha i capelli lunghi e non è ancora grasso! Accanto a lui c'è una ragazza bionda con un sorriso bellissimo. Non è la sposa, perché ha un vestito verde. Sembrano una coppia, ma Gino non si è mai sposato: è celibe.","Dietro la foto c'è scritto: “Con affetto, A.F.” Ho chiesto a Gino chi è. È diventato tutto rosso e ha detto solo: “Una persona che lavorava qui”. Poi è tornato in cucina.","Marta dice che la ragazza assomiglia a qualcuno, ma non ricorda a chi. È un mistero! Tu che cosa pensi?","Un bacio, Derya"],qs:`Derya fotoğrafı nerede buldu?|In un armadio|In cantina;In un libro|ieri ho trovato una vecchia foto in un armadio della trattoria
Fotoğraf hangi günden?|Bir düğünden|Bir doğum gününden;Bir cenazeden|È la foto di un matrimonio, credo del 1981.
Derya sarışın kızın gelin olmadığını nereden anlıyor?|Dal vestito verde|Dai capelli;Dal nome|Non è la sposa, perché ha un vestito verde.
Gino soruya nasıl tepki veriyor?|Diventa rosso.|Ride molto.;Racconta tutto.|È diventato tutto rosso e ha detto solo: “Una persona che lavorava qui”.
Marta ne düşünüyor?|Kız birine benziyor|Kız çok ünlü biri;Fotoğraf sahte|Marta dice che la ragazza assomiglia a qualcuno, ma non ricorda a chi.`},
l:{title:"Kim bu kadın?",scene:"Akşam. Fotoğraf mutfak masasında duruyor.",lines:`Marta f2: Fammi vedere ancora la foto. Quanti anni ha questa ragazza?|Fotoğrafı bir daha göster. Bu kız kaç yaşında?
Derya f: Venticinque, forse. È alta e magra.|Yirmi beş belki. Uzun boylu ve zayıf.
Marta f2: E sembra molto allegra. Gino invece è serio.|Çok da neşeli görünüyor. Gino ise ciddi.
Derya f: Gino era timido da giovane! Me l'ha detto suo nipote.|Gino gençken utangaçmış! Yeğeni söyledi.
Marta f2: Suo nipote? Quello che studia a Roma?|Yeğeni mi? Roma'da okuyan mı?
Derya f: Sì, Tommaso. È venuto ieri a pranzo.|Evet, Tommaso. Dün öğle yemeğine geldi.
Marta f2: E lui conosce la ragazza?|O kızı tanıyor mu?
Derya f: No. Dice solo che suo zio non parla mai di lei.|Hayır. Yalnızca amcasının ondan hiç söz etmediğini söylüyor.
Marta f2: A.F. … Anna? Alice? Forse si è sposata e ha cambiato città.|A.F. … Anna? Alice? Belki evlenip şehir değiştirmiştir.
Derya f: O forse abita ancora qui, a due passi da noi.|Ya da belki hâlâ burada, iki adım ötemizde oturuyordur.`,qs:`Fotoğraftaki kız nasıl biri gibi görünüyor?|Allegra|Seria;Triste|2
Gino gençken nasılmış?|Timido|Pigro;Antipatico|3
Tommaso kim?|Il nipote di Gino|Il fratello di Gino;Il vicino di Marta|5
Tommaso kız hakkında ne biliyor?|Kim olduğunu bilmiyor|Adını biliyor;Adresini biliyor|7
Derya sonunda ne düşünüyor?|Kadın yakında oturuyor olabilir|Kadın ölmüş olabilir;Kadın Roma'da olabilir|9`},
s:{title:"Birini anlat",scene:"Bir arkadaşın aile fotoğrafına bakıyor.",rep:`Mia madre è nata ad Ankara.|Annem Ankara'da doğdu.
Mio fratello è alto e magro.|Erkek kardeşim uzun boylu ve zayıf.
I miei zii si sono sposati nel 2010.|Amcamlar 2010'da evlendi.
Assomiglio molto a mia nonna.|Nineme çok benziyorum.
Ha un carattere allegro.|Neşeli bir huyu var.`,me:"Sen",other:"Marta",g:"f2",role:`Che bella foto! Chi è questo ragazzo?|È mio cugino. È molto simpatico.|Kuzenin olduğunu, çok sevimli olduğunu söyle.
È sposato?|Sì, si è sposato l'anno scorso.|Evet de, geçen yıl evlendiğini söyle.
E questa signora?|È mia nonna. È nata nel 1945.|Ninen olduğunu, 1945'te doğduğunu söyle.
Tu assomigli a lei!|Sì, ma ho un carattere diverso.|Evet de, ama huyunun farklı olduğunu söyle.
Hai anche fratelli?|Sì, mia sorella è molto timida.|Evet de, kız kardeşinin çok utangaç olduğunu söyle.`,own:["Ailenden birini anlat. Yaklaşık 45 saniye konuş ve bunları söyle:",["Kim olduğu ve nerede doğduğu","Görünüşü","Huyu","Hayatında olan önemli bir şey","Sana benzeyip benzemediği"],["Vi parlo di …","È nato / nata a …","È alto, magro …","Ha un carattere …","Si è sposato / sposata …"],"Vi parlo di mio zio Kemal. È nato a Izmir nel 1960. È alto e un po' grasso e ha i capelli grigi. Ha un carattere molto allegro e racconta sempre storie. Si è sposato due volte e ha quattro figli. Io assomiglio a lui: anche io parlo troppo!"]},
y:{title:"Ailemi tanıtıyorum",scene:"İtalyan bir aile seni bir haftalığına ağırlayacak ve ailen hakkında bilgi istiyor.",order:["Gentile famiglia Neri,","mi chiamo Pedro e sono nato in Portogallo.","Ho due sorelle: Ana è sposata, Rita è ancora a scuola.","Ho un carattere allegro, ma la mattina sono pigro!","E voi, quanti siete in famiglia?","Pedro"],task:"Şimdi kendi aileni yaz. En az 5 cümle, 45 kelime civarı.",points:["Selam ver, nerede doğduğunu yaz","Ailenden iki kişiyi yaz","Birinin görünüşünü ya da huyunu yaz","Kendi huyunu yaz","Onlara bir soru sor"],starts:["Gentile famiglia …,","sono nato / nata a …","Mio fratello è …","I miei genitori …","Ho un carattere …"],must:[["nat[oa]\\b|nati","Doğum yerini yazdın"],["mi[ao]|miei|mie","İyelik kullandın"]],sample:"Gentile famiglia Neri,\n\nmi chiamo Deniz e sono nato ad Ankara trent'anni fa. I miei genitori vivono ancora lì. Mia sorella si è sposata a maggio: suo marito è alto, biondo e molto timido. Io invece ho un carattere allegro e parlo con tutti. Non sono pigro: la mattina preparo sempre il caffè!\n\nE voi? Avete animali in casa?\n\nCordiali saluti\nDeniz"},
t:{scene:"Fotoğraf artık Derya'nın buzdolabında asılı. Sarışın kız her sabah ona gülüyor.",r:`Mio cognato è nato in Argentina, ma i suoi genitori sono italiani. È venuto in Italia a vent'anni.|Enişte nerede doğmuş?|In Argentina|In Italia;In Spagna
Le due sorelle sono uguali di viso, ma Sara è timida e seria, mentre Lia è allegra e parla con tutti.|Kardeşlerin farkı ne?|Il carattere|Il viso e gli occhi;L'età
I nonni di Luca si sono conosciuti a una festa di matrimonio e si sono sposati sei mesi dopo.|Nerede tanışmışlar?|Bir düğünde|Okulda;Tatilde`,l:`f: Il tuo fidanzato è biondo? ~f2: No, il mio fidanzato è bruno. Quello biondo è mio fratello.|Sarışın kim?|Il fratello|Il fidanzato;Il cugino
m: Tua suocera è simpatica? ~f: Mia suocera sì, ma mio suocero è un po' antipatico.|Kadın kimden hoşlanmıyor?|Dal suocero|Dalla suocera;Dal cognato
f2: Quando è nata tua figlia? ~m: A marzo, il giorno del compleanno di mia madre!|Kız ne zaman doğmuş?|A marzo|A maggio;Ad agosto`,y:`Babam İzmir'de doğdu.|Mio padre è nato a Izmir.
Nişanlım çok utangaç.|Il mio fidanzato è molto timido.;La mia fidanzata è molto timida.
Akrabalarım Türkiye'de yaşıyor.|I miei parenti vivono in Turchia.;I miei parenti abitano in Turchia.`,s:`Annene benzediğini söyle.|Assomiglio a mia madre.
Kardeşinin geçen yıl evlendiğini söyle.|Mia sorella si è sposata l'anno scorso.;Mio fratello si è sposato l'anno scorso.
Birine nerede doğduğunu sor.|Dove sei nato?;Dove sei nata?;Dove è nato?`}});
