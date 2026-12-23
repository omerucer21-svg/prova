K({k:"travel",name:"Seyahat ve otel",story:"Nisanda uzun bir hafta sonu var. Camille adaya gitmek istiyor: önce tren, sonra otobüs, sonra tekne. Ceyda ise teknede hep hastalanıyor. Bu konuda bilet almayı, oda sormayı ve planlarından söz etmeyi öğreneceksin.",
can:["Bir otel ilanını ve yolculuk bilgisini anlarsın.","Gişede ve otelde geçen konuşmayı anlarsın.","Bilet alır, oda sorarsın.","Tatilden kısa bir mesaj yazarsın."],
w:`Gişede|Ceyda ve Camille garda.
le voyage|yolculuk, gezi|Le voyage est très long.|Yolculuk çok uzun.
voyager|seyahat etmek|J’aime voyager en train.|Trenle seyahat etmeyi severim.
le train|tren|Le train arrive à midi.|Tren öğlen varıyor.
le bus|otobüs|Je vais au travail en bus.|İşe otobüsle gidiyorum.
la gare|tren istasyonu|La gare est au centre-ville.|Gar şehir merkezinde.
le quai|peron|Le quai trois est là-bas.|Üçüncü peron orada.
le billet|bilet; kâğıt para|Je voudrais un billet pour Paris.|Paris'e bir bilet istiyorum.
un arrêt|durak|C’est un arrêt de bus.|Burası bir otobüs durağı.
la valise|bavul|Ta valise est trop grande !|Bavulun fazla büyük!
partir|ayrılmak, yola çıkmak|Le train va partir.|Tren kalkmak üzere.
arriver|varmak, gelmek|On va arriver à deux heures.|İkide varacağız.
prendre|almak; (araca) binmek|Vous pouvez prendre le bus.|Otobüse binebilirsiniz.
rapide|hızlı|Ce train est très rapide.|Bu tren çok hızlı.

Tatil planı|Kim neyle gitmek ister?
les vacances|tatil|Les vacances sont courtes.|Tatil kısa.
un avion|uçak|Je vais prendre un avion demain.|Yarın uçağa bineceğim.
un aéroport|havalimanı|Il y a un aéroport près de Nantes.|Nantes'ın yakınında bir havalimanı var.
la voiture|araba|La voiture de Karim est vieille.|Karim'in arabası eski.
le vélo|bisiklet|Sur l’île, on prend le vélo.|Adada bisiklete biniyoruz.
le taxi|taksi|Le taxi est devant l’hôtel.|Taksi otelin önünde.
le bateau|gemi, tekne|Le bateau part à onze heures.|Tekne on birde kalkıyor.
le métro|metro|Il y a un métro à Paris.|Paris'te metro var.
une île|ada|C’est une île calme.|Sakin bir ada.
la mer|deniz|La mer est froide en avril.|Nisanda deniz soğuktur.
le touriste|turist|Le touriste cherche son hôtel.|Turist otelini arıyor.
visiter|gezmek (yer)|On va visiter le musée.|Müzeyi gezeceğiz.
peut-être|belki|Je vais peut-être venir.|Belki gelirim.

Otelde|Resepsiyonda kimse yok, sonra bir ses geliyor.
un hôtel|otel|Je cherche un hôtel près de la mer.|Denize yakın bir otel arıyorum.
la réservation|rezervasyon|Vous avez une réservation ?|Rezervasyonunuz var mı?
le passeport|pasaport|Où est mon passeport ?|Pasaportum nerede?
libre|boş, serbest|Vous avez une chambre libre ?|Boş odanız var mı?
ouvert|açık|Le restaurant est ouvert ce soir.|Restoran bu akşam açık.
fermé|kapalı|L’hôtel est fermé en janvier.|Otel ocakta kapalı.
entrer|girmek|On peut entrer maintenant ?|Şimdi girebilir miyiz?
rentrer|eve dönmek|On va rentrer dimanche.|Pazar döneceğiz.
à bientôt|yakında görüşürüz|Merci et à bientôt !|Teşekkürler, yakında görüşürüz!`,
g:{title:"je vais partir ve je prends, je pars",scene:"Ceyda ve Camille hafta sonunu planlıyor.",rules:[
{h:"Yapacağım: je vais + fiil",p:"Yakında yapacağın işi aller + yalın fiil ile söylersin: je vais voyager “seyahat edeceğim”. Yalnız aller değişir, ikinci fiil hep yalın kalır. Olumsuzda ne … pas, aller'yi sarar: Je ne vais pas partir.",t:[["je vais voyager","","seyahat edeceğim"],["tu vas voyager","","seyahat edeceksin"],["on va voyager","","seyahat edeceğiz"],["nous allons voyager","","seyahat edeceğiz"],["ils vont voyager","","seyahat edecekler"]],ex:[["Samedi, on va aller à la mer.","Cumartesi denize gideceğiz."],["Tu vas venir en train ?","Trenle mi geleceksin?"]],
gaps:[["Demain, je ___ visiter Paris.","vais",["va","suis"],"Yarın Paris'i gezeceğim.","Je: vais + fiil."],["Camille va ___ un billet.","acheter",["achète","achetez"],"Camille bir bilet alacak.","aller'den sonra yalın fiil."],["Nous ___ rentrer dimanche.","allons",["vont","sommes"],"Pazar döneceğiz.","Nous: allons."],["Je ne vais ___ prendre l’avion.","pas",["ne","non"],"Uçağa binmeyeceğim.","ne … pas, aller'yi sarar."]]},
{h:"Biniyorum, çıkıyorum, geliyorum: prendre, partir, venir",p:"Bu üç fiil düzensizdir ama tekilde aynı ses çıkar: je pars, tu pars, il part. Araç için en kullanılır: en train, en bus, en bateau, en voiture; ama à vélo ve à pied. Biletin yönü için pour dersin.",t:[["je prends / pars / viens","","biniyorum / çıkıyorum / geliyorum"],["tu prends / pars / viens","","biniyorsun / çıkıyorsun / geliyorsun"],["il prend / part / vient","","biniyor / çıkıyor / geliyor"],["nous prenons / partons / venons","","biniyoruz / çıkıyoruz / geliyoruz"],["vous prenez / partez / venez","","biniyorsunuz / çıkıyorsunuz / geliyorsunuz"]],ex:[["Je pars à huit heures.","Sekizde çıkıyorum."],["Vous venez en voiture ?","Arabayla mı geliyorsunuz?"]],
gaps:[["Je ___ le train de neuf heures.","prends",["prend","prenez"],"Dokuz trenine biniyorum.","Je: prends."],["Tomasz ___ avec nous ?","vient",["viens","venons"],"Tomasz bizimle geliyor mu?","Il: vient."],["Nous ___ demain matin.","partons",["partez","part"],"Yarın sabah yola çıkıyoruz.","Nous: partons."],["On va sur l’île ___ bateau.","en",["à","sur"],"Adaya tekneyle gidiyoruz.","Araçla: en bateau."],["Un billet ___ Lyon, s’il vous plaît.","pour",["en","chez"],"Lyon'a bir bilet lütfen.","Biletin yönü: pour."]]}]},
c:{title:"Bilet al",scene:"Gişede sıra Ceyda'da.",b:`Je voudrais deux billets pour Auray.|Auray'e iki bilet istiyorum.
Le train part du quai trois.|Tren üçüncü perondan kalkıyor.
Vous avez une chambre pour deux personnes ?|İki kişilik odanız var mı?
On va voyager en bateau.|Tekneyle yolculuk edeceğiz.
Nous rentrons à Nantes dimanche soir.|Pazar akşamı Nantes'a dönüyoruz.
Je ne vais pas prendre le taxi.|Taksiye binmeyeceğim.`,y:`Rezervasyonum var.|J’ai une réservation.|var = j’ai
Bizimle geliyor musun?|Tu viens avec nous ?;Est-ce que tu viens avec nous ?;Viens-tu avec nous ?|tu viens
Tren onda kalkıyor.|Le train part à dix heures.|il part
Yarın Paris'e gideceğim.|Demain, je vais aller à Paris.;Je vais aller à Paris demain.;Demain, je vais à Paris.;Je vais à Paris demain.|je vais + fiil`},
r:{title:"Hangi otel?",scene:"Camille internette iki otel bulmuş.",intro:"İki kısa ilan okuyorsun. Önce bir kez baştan sona oku.",gloss:"plage=plaj;la nuit=gecesi;petit déjeuner compris=kahvaltı dâhil;parking=otopark;gratuitement=ücretsiz olarak",text:["Hôtel de la Mer, Belle-Île. Nous sommes en face de la plage ! Chambre pour deux personnes : 95 euros la nuit, petit déjeuner compris. Toutes les chambres ont une télévision. Il n’y a pas de parking.","Chez Annick, petit hôtel dans un village calme, à dix minutes de la plage à vélo. Chambre pour deux personnes : 55 euros la nuit, sans petit déjeuner. Vous pouvez prendre nos vélos gratuitement et manger dans le jardin.","En hiver, l’hôtel Chez Annick est ouvert seulement le week-end."],qs:`Hangi otel plajın karşısında?|Hôtel de la Mer|Chez Annick;Les deux hôtels|Nous sommes en face de la plage !
Hôtel de la Mer'de ne yok?|Un parking|Une télévision;Un petit déjeuner|Il n’y a pas de parking.
Chez Annick'ten plaja on dakikada nasıl gidiliyor?|À vélo|En métro;En bateau|Chez Annick, petit hôtel dans un village calme, à dix minutes de la plage à vélo.
Chez Annick'te ne ücretsiz?|Les vélos|Le petit déjeuner;Le taxi|Vous pouvez prendre nos vélos gratuitement et manger dans le jardin.
Chez Annick kışın ne zaman açık?|Le week-end|Tous les jours;Le lundi|En hiver, l’hôtel Chez Annick est ouvert seulement le week-end.`},
l:{title:"Otele giriş",scene:"Ceyda ve Camille, Chez Annick'e geliyor. Ceyda'nın yüzü bembeyaz.",lines:`Réceptionniste m: Bonsoir, mesdames ! Bienvenue.|İyi akşamlar hanımlar! Hoş geldiniz.
Ceyda f: Bonsoir. Nous avons une réservation. Mon nom est Aksoy.|İyi akşamlar. Rezervasyonumuz var. Soyadım Aksoy.
Réceptionniste m: Aksoy… Oui, une chambre pour deux nuits. Ça va, madame ?|Aksoy… Evet, iki gecelik bir oda. İyi misiniz hanımefendi?
Ceyda f: Oui, oui. C’est le bateau…|Evet, evet. Tekneden…
Camille f2: La chambre est à quel étage ?|Oda kaçıncı katta?
Réceptionniste m: Au deuxième. Voilà la clé, numéro 24.|İkincide. Buyurun anahtar, 24 numara.
Camille f2: On peut manger ici ce soir ?|Bu akşam burada yemek yiyebilir miyiz?
Réceptionniste m: Désolé, le restaurant est fermé le vendredi.|Üzgünüm, restoran cumaları kapalı.
Camille f2: Et dimanche, le bateau part à quelle heure ?|Peki pazar günü tekne kaçta kalkıyor?
Réceptionniste m: À quatre heures et demie. Bonne nuit, mesdames !|Dört buçukta. İyi geceler hanımlar!`,qs:`Kaç gece kalıyorlar?|Deux|Trois;Quatre|2
Ceyda neden iyi değil?|Tekne yolculuğundan|Yemekten;Merdivenlerden|3
Oda numarası kaç?|24|14;42|5
Bugün hangi gün?|Vendredi|Samedi;Dimanche|7
Pazar teknesi kaçta?|À 4 h 30|À 5 h 30;À 4 h 00|9`},
s:{title:"Gişede ve otelde",scene:"Hafta sonu için yola çıkıyorsun.",rep:`Un billet pour Lyon, s’il vous plaît.|Lyon'a bir bilet lütfen.
Le train part à quelle heure ?|Tren kaçta kalkıyor?
J’ai une réservation.|Rezervasyonum var.
Demain, on va visiter l’île.|Yarın adayı gezeceğiz.
Vous avez une chambre libre ?|Boş odanız var mı?`,me:"Yolcu",other:"Gişe memuru",g:"m2",role:`Bonjour ! Vous allez où ?|Je voudrais un billet pour Lyon.|Lyon'a bir bilet istediğini söyle.
Vous voulez partir quand ?|Je voudrais partir demain matin.|Yarın sabah yola çıkmak istediğini söyle.
Il y a un train à neuf heures.|C’est combien ?|Ne kadar olduğunu sor.
Cinquante-deux euros.|D’accord. Je peux payer par carte ?|Tamam de, kartla ödeyip ödeyemeyeceğini sor.
Bien sûr. Voilà votre billet.|Merci. Le train part de quel quai ?|Teşekkür et, trenin hangi perondan kalktığını sor.`,own:["Bir sonraki tatilini anlat. Yaklaşık 30 saniye konuş ve bunları söyle:",["Nereye gideceğin","Neyle gideceğin","Kiminle gideceğin","Orada ne yapacağın"],["Je vais aller à …","Je vais prendre …","Je pars avec …","On va visiter …"],"En juillet, je vais aller à Izmir avec ma famille. On va prendre la voiture. On part le samedi matin. On va habiter dans un petit hôtel près de la mer. Je vais visiter la ville et manger beaucoup de poisson."]},
y:{title:"Adadan mesaj",scene:"Ceyda Bayan Roche'a adadan yazıyor.",order:["Chère madame Roche,","nous sommes à Belle-Île, dans un petit hôtel.","La mer est froide, mais l’île est très belle.","Demain, nous allons visiter un village à vélo.","Et vous ? Vous allez bien ?","Ceyda"],task:"Şimdi kendi tatil mesajını yaz. En az 5 cümle, 30 kelime civarı.",points:["Selam ver","Nerede olduğunu yaz","Neyle geldiğini ya da oteli yaz","Yarın ne yapacağını yaz (je vais …)","Bir soru sor"],starts:["Salut !","Je suis à …","L’hôtel est …","Demain, je vais …"],must:[["\\b(vais|va|allons|vont)\\b","Yarının planını yazdın"],["h.tel|train|bus|avion|bateau|voiture","Oteli ya da aracı yazdın"]],sample:"Salut Tomasz !\n\nJe suis à Izmir avec mes amis. Nous avons un petit hôtel près de la mer. La chambre est belle et le petit déjeuner est très bon. Demain, on va prendre un bateau et visiter une île.\n\nEt toi ? Tu vas partir en vacances en août ?\n\nDeniz"},
t:{scene:"Pazar akşamı. Ceyda dönüşte teknede hiç hastalanmadı.",r:`Le train pour Paris part à huit heures du quai cinq et arrive à dix heures vingt.|Tren Paris'e kaçta varıyor?|À 10 h 20|À 8 h 05;À 12 h 10
Camille va prendre le bus, mais Tomasz va venir à vélo.|Tomasz neyle geliyor?|À vélo|En bus;En train
L’hôtel est fermé en janvier et en février. Il est ouvert de mars à décembre.|Otel hangi ay kapalı?|En février|En mars;En décembre`,l:`m: Vous avez une chambre pour ce soir ? ~f: Désolée, monsieur, il n’y a pas de chambre libre.|Otelde ne yok?|Boş oda|Kahvaltı;Asansör
f: Tu pars quand ? ~m: Je vais partir vendredi matin.|Adam ne zaman yola çıkacak?|Cuma sabahı|Cuma akşamı;Pazar sabahı
f2: On prend un taxi ? ~m: Non, on va à pied, c’est près.|Nasıl gidiyorlar?|Yürüyerek|Taksiyle;Otobüsle`,y:`Paris'e bir bilet lütfen.|Un billet pour Paris, s’il vous plaît.;Je voudrais un billet pour Paris, s’il vous plaît.
Yarın yola çıkıyorum.|Je pars demain.;Demain, je pars.
Müzeyi gezeceğiz.|On va visiter le musée.;Nous allons visiter le musée.`,s:`Trenin kaçta kalktığını sor.|Le train part à quelle heure ?;À quelle heure part le train ?
Rezervasyonun olduğunu söyle.|J’ai une réservation.
Pazar günü döneceğini söyle.|Je vais rentrer dimanche.;Je rentre dimanche.`}});
