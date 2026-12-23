K({k:"city",name:"Şehir ve yol sorma",story:"Derya'nın Trattoria Da Gino'da iş görüşmesi var. Lokanta kemerli sokakların arasında bir yerde, telefonunun şarjı da bitti. Bu konuda yol sormayı ve şehirde gezmeyi öğreneceksin.",
can:["Yol tarifi veren bir mesajı anlarsın.","Sokakta yol tarif eden birini anlarsın.","Yol sorar ve bir yerin nerede olduğunu söylersin.","Evine nasıl gelineceğini kısaca yazarsın."],
w:`Şehirde neler var?|Derya haritaya bakıyor.
la città|şehir|Bologna è una bella città.|Bologna güzel bir şehir.
il paese|ülke; kasaba|Il paese è piccolo.|Kasaba küçük.
il centro|merkez|Il centro è bello.|Merkez güzel.
la strada|yol, cadde|La strada è lunga.|Yol uzun.
la via|sokak (adreslerde)|La via è piccola.|Sokak küçük.
la piazza|meydan|In piazza c'è un bar.|Meydanda bir kafe var.
la chiesa|kilise|La chiesa è vecchia.|Kilise eski.
il museo|müze|Il museo è chiuso il lunedì.|Müze pazartesi kapalı.
il ponte|köprü|Il ponte è molto vecchio.|Köprü çok eski.
il parco|park|Leo gioca nel parco.|Leo parkta oynuyor.
il cinema|sinema|Stasera vado al cinema.|Bu akşam sinemaya gidiyorum.
il bar|kafe, bar|Il bar è aperto.|Kafe açık.

Nerede bu yer?|Sokakta bir kadın yolu tarif ediyor.
la banca|banka|La banca è in via Roma.|Banka Via Roma'da.
la posta|postane; posta|La posta è chiusa.|Postane kapalı.
la farmacia|eczane|Cerco una farmacia.|Bir eczane arıyorum.
l'ospedale|hastane|L'ospedale è lontano.|Hastane uzak.
vicino|yakın|Il parco è vicino.|Park yakın.
lontano|uzak|Il mare è lontano.|Deniz uzak.
davanti|önünde|Sono davanti alla chiesa.|Kilisenin önündeyim.
dietro|arkasında|Il museo è dietro la banca.|Müze bankanın arkasında.
accanto|yanında, bitişiğinde|La posta è accanto al bar.|Postane kafenin yanında.
la destra|sağ|La farmacia è sulla destra.|Eczane sağda.
la sinistra|sol|Il cinema è sulla sinistra.|Sinema solda.
dritto|düz, dosdoğru|Vada sempre dritto.|Hep düz gidin.
girare|dönmek (yön)|Deve girare qui.|Buradan dönmeniz gerekiyor.

Otobüsle mi, yürüyerek mi?|Lokanta sandığından uzak çıktı.
Scusi!|Affedersiniz! (resmî)|Scusi! Dov'è la stazione?|Affedersiniz! İstasyon nerede?
andare|gitmek|Vorrei andare in centro.|Merkeze gitmek istiyorum.
l'autobus|otobüs|L'autobus arriva tra poco.|Otobüs birazdan geliyor.
la metropolitana|metro|A Milano c'è la metropolitana.|Milano'da metro var.
la fermata|durak|La fermata è davanti alla posta.|Durak postanenin önünde.
a|-e; -de (şehir)|Vado a scuola.|Okula gidiyorum.
chiedere|sormak; istemek (rica)|Posso chiedere una cosa?|Bir şey sorabilir miyim?
sapere|bilmek (bilgi, beceri)|Non so dove siamo.|Nerede olduğumuzu bilmiyorum.
come|nasıl; gibi|Come arrivo al museo?|Müzeye nasıl giderim?
secondo|ikinci|Prenda la strada dopo il secondo ponte.|İkinci köprüden sonraki yola girin.
alto|yüksek; uzun boylu|Quel ponte è molto alto.|Şu köprü çok yüksek.`,
g:{title:"al, alla ve vado, vai, va",scene:"Derya nereye gittiğini söyleyecek.",rules:[
{h:"Bankanın yakınında: vicino alla banca",p:"a edatı artikelle birleşir: a + il = al, a + la = alla, a + l' = all'. Yer bildiren vicino, davanti, accanto hep a ister. Dietro ise a almaz: dietro la chiesa.",t:[["a + il → al bar","","kafeye, kafede"],["a + la → alla banca","","bankaya, bankada"],["a + l' → all'ospedale","","hastaneye, hastanede"],["vicino al parco","","parkın yakınında"]],ex:[["Il bar è davanti alla chiesa.","Kafe kilisenin önünde."],["Vado al cinema.","Sinemaya gidiyorum."]],
gaps:[["La posta è vicino ___ banca.","alla",["al","la"],"Postane bankanın yakınında.","a + la = alla."],["Il bar è davanti ___ museo.","al",["alla","il"],"Kafe müzenin önünde.","a + il = al."],["Vado ___ ospedale.","all'",["al","alla"],"Hastaneye gidiyorum.","Ünlüden önce all'."],["Il parco è dietro ___ chiesa.","la",["alla","al"],"Park kilisenin arkasında.","dietro a almaz."],["L'autobus arriva ___ fermata.","alla",["al","all'"],"Otobüs durağa geliyor.","fermata dişil: alla."]]},
{h:"Gidiyorum: andare",p:"andare düzensizdir, ezberlemek gerekir. Şehir adından önce a (a Bologna), ülkeden önce in (in Italia) gelir. Araçla gitmek in ile söylenir: in autobus. Yürüyerek a piedi. Tanımadığın kişi sana yol tarif ederken vada (gidin) der.",t:[["(io) vado","","gidiyorum"],["(tu) vai","","gidiyorsun"],["(lui / lei) va","","gidiyor"],["(noi) andiamo","","gidiyoruz"],["(loro) vanno","","gidiyorlar"]],ex:[["Vado in centro a piedi.","Merkeze yürüyerek gidiyorum."],["Marta va a Rimini.","Marta Rimini'ye gidiyor."]],
gaps:[["Io ___ al lavoro in autobus.","vado",["va","vanno"],"İşe otobüsle gidiyorum.","Io: vado."],["Dove ___, Pedro?","vai",["vado","va"],"Nereye gidiyorsun Pedro?","Tu: vai."],["Domani andiamo ___ Roma.","a",["in","al"],"Yarın Roma'ya gidiyoruz.","Şehir: a."],["Mia madre vive ___ Turchia.","in",["a","alla"],"Annem Türkiye'de yaşıyor.","Ülke: in."]]}]},
c:{title:"Yol sor",scene:"Derya bir kadını durduruyor.",b:`Scusi, dov'è la stazione?|Affedersiniz, istasyon nerede?
La banca è vicino al parco.|Banka parkın yakınında.
Vado in centro in autobus.|Merkeze otobüsle gidiyorum.
Come arrivo al museo?|Müzeye nasıl giderim?
Vada dritto e poi a destra.|Düz gidin, sonra sağa.
La fermata è davanti alla chiesa.|Durak kilisenin önünde.`,y:`Eczane nerede?|Dov'è la farmacia?;Scusi, dov'è la farmacia?|nerede = dov'è
Sinemaya gidiyorum.|Vado al cinema.|a + il = al
Park uzak mı?|È lontano il parco?;Il parco è lontano?|uzak = lontano
Kafe bankanın yanında.|Il bar è accanto alla banca.;Il bar è vicino alla banca.|a + la = alla`},
r:{title:"Lokantaya yol",scene:"Gino, görüşme için Derya'ya yolu yazmış.",intro:"Bir mesaj okuyorsun. Önce bir kez baştan sona oku.",gloss:"colloquio=iş görüşmesi;scenda=inin;attraversi=karşıya geçin;insegna=tabela;in anticipo=erkenden",text:["Buongiorno Derya,","il colloquio è domani alle tre. La trattoria è in via del Pratello 40, non è lontano dal centro.","Prenda l'autobus 21 e scenda alla terza fermata, davanti alla farmacia. Poi vada dritto e giri a sinistra dopo la chiesa.","La trattoria è sulla destra, accanto a un piccolo cinema. L'insegna è rossa.","In piazza la metropolitana non c'è! A domani, Gino"],qs:`Görüşme kaçta?|Alle tre|Alle quattro;Alle due|il colloquio è domani alle tre.
Derya neyle gidecek?|In autobus|In metropolitana;In macchina|Prenda l'autobus 21 e scenda alla terza fermata, davanti alla farmacia.
Durak nerenin önünde?|Della farmacia|Della chiesa;Del cinema|Prenda l'autobus 21 e scenda alla terza fermata, davanti alla farmacia.
Kiliseden sonra ne yapacak?|Gira a sinistra.|Gira a destra.;Va dritto.|Poi vada dritto e giri a sinistra dopo la chiesa.
Lokantanın yanında ne var?|Un cinema|Una banca;Un parco|La trattoria è sulla destra, accanto a un piccolo cinema.`},
l:{title:"Affedersiniz!",scene:"Derya yanlış durakta inmiş.",lines:`Derya f: Scusi, signora! Dov'è via del Pratello?|Affedersiniz hanımefendi! Via del Pratello nerede?
Signora f2: Via del Pratello? È un po' lontano da qui.|Via del Pratello mu? Buradan biraz uzak.
Derya f: Posso andare a piedi?|Yürüyerek gidebilir miyim?
Signora f2: Sì, sono quindici minuti. Vada dritto fino alla piazza.|Evet, on beş dakika. Meydana kadar düz gidin.
Derya f: E poi?|Sonra?
Signora f2: Poi giri a destra, vicino alla banca.|Sonra bankanın oradan sağa dönün.
Derya f: A destra. La trattoria Da Gino è lì?|Sağa. Da Gino lokantası orada mı?
Signora f2: Ah, Gino! Sì, è dietro la chiesa. Si mangia bene!|Ah, Gino! Evet, kilisenin arkasında. Orada yemekler güzel!
Derya f: Grazie mille!|Çok teşekkürler!
Signora f2: Prego! Buona giornata!|Rica ederim! İyi günler!`,qs:`Derya nasıl gidiyor?|A piedi|In autobus;In macchina|3
Yol kaç dakika sürüyor?|Quindici|Cinque;Cinquanta|3
Meydandan sonra nereye dönecek?|A destra|A sinistra;Non gira|5
Dönüşte ne var?|Una banca|Un museo;Una farmacia|5
Lokanta nerede?|Dietro la chiesa|Davanti alla chiesa;Accanto alla posta|7`},
s:{title:"Yol sor",scene:"Yabancı bir şehirdesin, müzeyi arıyorsun.",rep:`Scusi, dov'è il museo?|Affedersiniz, müze nerede?
È lontano da qui?|Buradan uzak mı?
Vada dritto e giri a destra.|Düz gidin ve sağa dönün.
La fermata è davanti alla posta.|Durak postanenin önünde.
Vado al parco a piedi.|Parka yürüyerek gidiyorum.`,me:"Turist",other:"Yoldan geçen",g:"m",role:`Buongiorno! Prego?|Scusi, dov'è il museo?|Özür dile ve müzenin nerede olduğunu sor.
Il museo è in centro.|È lontano?|Uzak olup olmadığını sor.
Sì, un po'. C'è l'autobus.|Dov'è la fermata?|Durağın nerede olduğunu sor.
È davanti alla banca.|Che autobus prendo?|Hangi otobüse bineceğini sor.
Prenda il numero 13.|Grazie mille! Arrivederci!|Çok teşekkür et, vedalaş.`,own:["Oturduğun mahalleyi anlat. Yaklaşık 30 saniye konuş ve bunları söyle:",["Nerede oturduğun","Yakında ne olduğu","Neyin uzak olduğu","İşe ya da okula nasıl gittiğin"],["Abito in via …","Vicino a casa mia c'è …","Il centro è …","Vado al lavoro …"],"Abito in una via piccola, vicino al centro. Davanti a casa mia c'è un parco e accanto c'è una farmacia. L'ospedale è lontano. Vado al lavoro in autobus. La fermata è dietro la posta."]},
y:{title:"Bana böyle gel",scene:"Pedro akşam yemeğe gelecek ama evi bilmiyor.",order:["Ciao Pedro,","prendi l'autobus 14 dalla stazione.","La fermata è davanti alla posta.","Poi vai dritto e giri a sinistra.","La casa è accanto al bar. A che ora arrivi?","Derya"],task:"Şimdi bir arkadaşına evine nasıl geleceğini yaz. En az 5 cümle, 30 kelime civarı.",points:["Selam ver","Hangi araca bineceğini yaz","Nereden döneceğini yaz","Evin neyin yanında olduğunu yaz","Bir soru sor"],starts:["Ciao Pedro,","Prendi l'autobus …","Poi vai …","La casa è vicino a …","A che ora …?"],must:[["autobus|treno|metro|piedi|macchina","Nasıl geleceğini yazdın"],["vicino|davanti|accanto|dietro|destra|sinistra","Yeri tarif ettin"]],sample:"Ciao Marta,\n\nprendi l'autobus 5 in piazza. La fermata è davanti alla farmacia. Poi vai dritto e giri a destra dopo il parco. La mia casa è accanto a un bar piccolo. Abito al secondo piano.\n\nA che ora arrivi?\n\nDeniz"},
t:{scene:"Derya görüşmeye tam vaktinde yetişti.",r:`Il museo è in piazza, accanto alla chiesa. È aperto fino alle sei.|Müze nerede?|Accanto alla chiesa|Dietro la chiesa;Accanto alla banca
Vado al lavoro a piedi. L'autobus è sempre in ritardo.|İşe nasıl gidiyor?|A piedi|In autobus;In macchina
Per l'ospedale: prenda l'autobus 11 davanti alla posta.|11 numara nereden kalkıyor?|Davanti alla posta|Davanti all'ospedale;Dietro la posta`,l:`f: Scusi, c'è una farmacia qui? ~m: Sì, vada dritto. È sulla sinistra.|Eczane hangi tarafta?|Solda|Sağda;Arkada
m: Vai in centro in autobus? ~f: No, vado in bicicletta.|Kadın neyle gidiyor?|Bisikletle|Otobüsle;Yürüyerek
f: È lontano il cinema? ~m2: No, cinque minuti a piedi.|Sinema kaç dakika?|Beş|On beş;Elli`,y:`İstasyon nerede?|Dov'è la stazione?
Müzeye gidiyorum.|Vado al museo.
Banka uzak.|La banca è lontana.;È lontana la banca.;La banca è lontano.`,s:`Durağın yerini sor.|Dov'è la fermata?
Merkeze otobüsle gittiğini söyle.|Vado in centro in autobus.
Parka nasıl gidildiğini sor.|Come arrivo al parco?`}});
