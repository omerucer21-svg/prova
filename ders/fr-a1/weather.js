K({k:"weather",name:"Hava, doğa ve hayvanlar",story:"Bütün gece fırtına vardı. Sabah Bayan Roche kapıyı çalıyor: kedisi Moka ortada yok! Bu konuda havadan ve hayvanlardan söz etmeyi, ayrıca bugün ve dün ne yaptığını anlatmayı öğreneceksin.",
can:["Hava durumunu ve bir kayıp ilanını anlarsın.","Bir gününü anlatan iki kişiyi anlarsın.","Havayı ve dün ne yaptığını anlatırsın.","Bir gününü geçmişte anlatan kısa bir mesaj yazarsın."],
w:`Hava nasıl?|Ceyda pencereden bakıyor: nehir taşmış.
le temps|hava; zaman|Quel temps fait-il ?|Hava nasıl?
le soleil|güneş|Il y a du soleil aujourd’hui.|Bugün güneş var.
la pluie|yağmur|Je n’aime pas la pluie.|Yağmuru sevmem.
la neige|kar|Il y a de la neige à la montagne.|Dağda kar var.
le vent|rüzgâr|Il y a beaucoup de vent.|Çok rüzgâr var.
le nuage|bulut|Il y a un gros nuage gris.|Büyük gri bir bulut var.
le ciel|gökyüzü|Le ciel est bleu.|Gökyüzü mavi.
pleuvoir|yağmur yağmak|Il va pleuvoir ce soir.|Bu akşam yağmur yağacak.
neiger|kar yağmak|Demain, il va neiger.|Yarın kar yağacak.
la montagne|dağ|La montagne est belle en hiver.|Dağ kışın güzeldir.
la campagne|kır, kırsal|Ma tante habite à la campagne.|Teyzem kırsalda oturuyor.
hier|dün|Hier, il a fait froid.|Dün hava soğuktu.

Doğa ve hayvanlar|Moka'yı ararken başka kimlere rastlanıyor?
la rivière|nehir, ırmak|La rivière est derrière le village.|Irmak köyün arkasında.
la forêt|orman|On se promène dans la forêt.|Ormanda yürüyüş yapıyoruz.
un arbre|ağaç|Il y a un oiseau dans un arbre.|Bir ağaçta kuş var.
la fleur|çiçek|Cette fleur est jaune.|Bu çiçek sarı.
un animal|hayvan|Tu as un animal ?|Hayvanın var mı?
le chien|köpek|Le chien de Karim est gentil.|Karim'in köpeği uysal.
le chat|kedi|Le chat s’appelle Moka.|Kedinin adı Moka.
un oiseau|kuş|J’ai vu un oiseau rouge.|Kırmızı bir kuş gördüm.
le cheval|at|Le cheval mange une pomme.|At elma yiyor.
la vache|inek|La vache est dans la campagne.|İnek kırda.
le lapin|tavşan|Le lapin a de grandes oreilles.|Tavşanın büyük kulakları var.
déjà|çoktan, zaten|J’ai déjà mangé.|Çoktan yedim.
triste|üzgün|Madame Roche est très triste.|Bayan Roche çok üzgün.`,
g:{title:"il fait beau ve j’ai cherché",scene:"Bir gün anlatılıyor: hava nasıldı, ne yapıldı?",rules:[
{h:"Hava: il fait, il y a, il pleut",p:"Havadan söz ederken özne hep il'dir. Genel hava için il fait + sıfat (beau, mauvais, chaud, froid), gördüğün şey için il y a du, de la, des dersin. Yağmur ve karın kendi fiili vardır: il pleut, il neige.",t:[["il fait beau / mauvais","","hava güzel / kötü"],["il fait chaud / froid","","hava sıcak / soğuk"],["il y a du vent / du soleil","","rüzgâr / güneş var"],["il pleut / il neige","","yağmur / kar yağıyor"]],ex:[["Quel temps fait-il à Nantes ?","Nantes'ta hava nasıl?"],["Il fait froid et il pleut.","Hava soğuk ve yağmur yağıyor."]],
gaps:[["Aujourd’hui, il ___ très chaud.","fait",["est","a"],"Bugün hava çok sıcak.","Hava + sıfat: il fait."],["Il y a ___ vent.","du",["de la","un"],"Rüzgâr var.","vent eril: du."],["Prends ton manteau, il ___ !","pleut",["pleuvoir","fait pluie"],"Montunu al, yağmur yağıyor!","Kendi fiili var: il pleut."],["En janvier, il ___ froid ici.","fait",["est","pleut"],"Burada ocakta hava soğuk olur.","il fait froid."]]},
{h:"Dün aradım, buldum: j’ai cherché, j’ai trouvé",p:"Geçmişte olup biten bir işi avoir + geçmiş hâl ile anlatırsın: j’ai mangé “yedim”. -er fiillerinde -é, finir gibilerde -i gelir. Birkaçı düzensizdir: faire → fait, voir → vu, prendre → pris (apprendre → appris), boire → bu, pleuvoir → plu. Olumsuzda ne … pas, avoir'ı sarar: Je n’ai pas mangé.",t:[["j’ai cherché","","aradım"],["tu as mangé","","yedin"],["il a fini","","bitirdi"],["nous avons vu","","gördük"],["vous avez fait","","yaptınız"],["ils ont pris","","aldılar"]],ex:[["Hier, il a plu toute la nuit.","Dün bütün gece yağmur yağdı."],["Tu as vu le chat ?","Kediyi gördün mü?"]],
gaps:[["J'___ cherché dans la rue.","ai",["a","suis"],"Sokakta aradım.","J' ile ai."],["Hugo a ___ le chat.","vu",["voir","voit"],"Hugo kediyi gördü.","voir → vu."],["Hier, nous ___ mangé à la campagne.","avons",["avez","sommes"],"Dün kırda yemek yedik.","Nous: avons."],["Vous avez ___ une photo ?","pris",["prendre","prenez"],"Fotoğraf çektiniz mi?","prendre → pris."],["Je n’ai pas ___ hier.","travaillé",["travaille","travailler"],"Dün çalışmadım.","-er → -é."]]}]},
c:{title:"Dün ne yaptın?",scene:"Kursta herkes hafta sonunu anlatıyor.",b:`Quel temps fait-il chez toi ?|Senin orada hava nasıl?
Aujourd’hui, il fait très beau.|Bugün hava çok güzel.
Hier, j’ai travaillé toute la journée.|Dün bütün gün çalıştım.
Nous avons vu un cheval blanc.|Beyaz bir at gördük.
Tu as déjà mangé ?|Yemek yedin mi?
Il pleut et il y a du vent.|Yağmur yağıyor ve rüzgâr var.`,y:`Bugün hava soğuk.|Aujourd’hui, il fait froid.;Il fait froid aujourd’hui.|il fait …
Bir kedi gördüm.|J’ai vu un chat.|voir → vu
Yağmur yağıyor.|Il pleut.|tek fiil
Dün ne yaptın?|Qu’est-ce que tu as fait hier ?;Tu as fait quoi hier ?;Hier, tu as fait quoi ?;Hier, qu’est-ce que tu as fait ?|faire → fait`},
r:{title:"Kayıp ilanı",scene:"Camille bu kâğıdı bütün sokağa asmış.",intro:"Bir ilan okuyorsun. Önce bir kez baştan sona oku.",gloss:"perdu=kayıp;pattes=patiler;orage=fırtına;collier=tasma;il est parti=çıkıp gitmiş;récompense=ödül",text:["CHAT PERDU","Il s’appelle Moka. C’est un petit chat noir avec les pattes blanches. Il a neuf ans et il porte un collier rouge.","Cette nuit, il y a eu un orage. Moka n’aime pas le vent. Il est parti par la fenêtre de la cuisine à minuit.","Vous avez vu Moka ? Appelez madame Roche, troisième étage, ou Camille au 06 41 22 80 15.","Moka adore le poisson et il n’aime pas les chiens. Récompense : un grand gâteau au chocolat !"],qs:`Moka ne renk?|Siyah, patileri beyaz|Beyaz, patileri siyah;Gri, patileri kırmızı|C’est un petit chat noir avec les pattes blanches.
Moka kaç yaşında?|Neuf ans|Trois ans;Dix-neuf ans|Il a neuf ans et il porte un collier rouge.
Moka evden nereden çıkmış?|Mutfak penceresinden|Kapıdan;Bahçeden|Il est parti par la fenêtre de la cuisine à minuit.
Moka neyi sevmez?|Les chiens|Le poisson;Les enfants|Moka adore le poisson et il n’aime pas les chiens.
Ödül ne?|Un gâteau|Cent euros;Du poisson|Récompense : un grand gâteau au chocolat !`},
l:{title:"Moka nerede?",scene:"Akşamüstü. Ceyda ıslanmış hâlde eve dönüyor.",lines:`Camille f2: Ceyda ! Tu as trouvé Moka ?|Ceyda! Moka'yı buldun mu?
Ceyda f: Non. J’ai cherché dans le parc et près de la rivière.|Hayır. Parkta ve ırmağın yakınında aradım.
Camille f2: Tu as demandé à la boulangerie ?|Fırına sordun mu?
Ceyda f: Oui. La dame a vu un chat, mais il est gris.|Evet. Kadın bir kedi görmüş, ama griymiş.
Hugo m: Attendez ! Qui a fermé la cave hier soir ?|Durun! Dün akşam bodrumu kim kapattı?
Ceyda f: Moi. J’ai pris une lampe et j’ai fermé la porte.|Ben. Bir lamba aldım ve kapıyı kapattım.
Hugo m: À quelle heure ?|Saat kaçta?
Ceyda f: À minuit et demi, après l’orage. Oh non !|Yarımda, fırtınadan sonra. Eyvah!
Hugo m: Écoutez… Vous avez entendu ?|Dinleyin… Duydunuz mu?
Camille f2: Oui ! Il est dans la cave ! Vite, la clé !|Evet! Bodrumda! Çabuk, anahtar!`,qs:`Ceyda nerede aramış?|Dans le parc|À l’école;Dans la forêt|1
Fırıncı kadın nasıl bir kedi görmüş?|Gri|Siyah;Beyaz|3
Dün akşam bodrumun kapısını kim kapatmış?|Ceyda|Hugo;Camille|5
Kapı kaçta kapanmış?|À 0 h 30|À 11 h 30;À 1 h 30|7
Moka nerede?|Dans la cave|Dans la rue;Chez Hugo|9`},
s:{title:"Hafta sonunu anlat",scene:"Pazartesi sabahı bir iş arkadaşınla konuşuyorsun.",rep:`Il fait beau aujourd’hui.|Bugün hava güzel.
Hier, il a plu.|Dün yağmur yağdı.
J’ai travaillé toute la journée.|Bütün gün çalıştım.
Nous avons vu un beau cheval.|Güzel bir at gördük.
Qu’est-ce que tu as fait hier ?|Dün ne yaptın?`,me:"Sen",other:"Karim",g:"m2",role:`Salut ! Quel temps ! Il pleut encore.|Oui, et il fait froid.|Evet de, havanın da soğuk olduğunu söyle.
Tu as passé un bon week-end ?|Oui, j’ai visité un village.|Evet de, bir köyü gezdiğini söyle.
Super ! Vous avez mangé là-bas ?|Oui, nous avons mangé du poisson.|Evet de, balık yediğinizi söyle.
Et le temps ?|Il a fait beau.|Havanın güzel olduğunu söyle (geçmiş).
Moi, j’ai travaillé dimanche.|Tu as fini le vélo rouge ?|Kırmızı bisikleti bitirip bitirmediğini sor.`,own:["Dün ne yaptığını anlat. Yaklaşık 30 saniye konuş ve bunları söyle:",["Havanın nasıl olduğu","Sabah ne yaptığın","Ne yediğin","Ne gördüğün ya da izlediğin"],["Hier, il a fait …","Le matin, j’ai …","J’ai mangé …","J’ai vu …"],"Hier, il a fait beau. Le matin, j’ai pris un café avec ma sœur. Nous avons visité un petit musée. À midi, j’ai mangé une salade. L’après-midi, j’ai fait du sport dans le parc et j’ai vu un très beau chien. Le soir, j’ai regardé un film."]},
y:{title:"Dün",scene:"Ceyda annesine kedili geceyi yazıyor.",order:["Bonjour maman !","Hier, il a plu toute la nuit.","Nous avons cherché le chat de la voisine.","Hugo a trouvé Moka dans la cave !","Et toi, qu’est-ce que tu as fait ce week-end ?","Ceyda"],task:"Şimdi kendi dününü yaz. En az 5 cümle, 30 kelime civarı.",points:["Selam ver","Havayı yaz","Yaptığın iki şeyi geçmişte yaz","Ne yediğini ya da gördüğünü yaz","Bir soru sor"],starts:["Bonjour !","Hier, il a fait …","J’ai visité …","J’ai mangé …","J’ai vu …"],must:[["ai \\S+|avons \\S+|\\ba \\S+","Geçmişte cümle kurdun"],["il a fait|il fait|plu|pleut|soleil|vent|neig","Havadan söz ettin"]],sample:"Bonjour Camille !\n\nHier, il a fait très beau. Le matin, j’ai travaillé dans le jardin avec mon père. À midi, nous avons mangé du poulet. L’après-midi, j’ai pris mon vélo et j’ai vu deux chevaux près de la rivière.\n\nEt toi, tu as travaillé hier ?\n\nDeniz"},
t:{scene:"Moka mutfakta balık yiyor. Bayan Roche'un pastası ise fırında.",r:`Demain, il va faire froid à Lyon. À Nantes, il y a du soleil, mais aussi du vent.|Nantes'ta hava nasıl?|Güneşli ve rüzgârlı|Soğuk ve karlı;Sıcak ve bulutlu
Hier, Tomasz a visité un village et il a pris beaucoup de photos.|Tomasz dün ne yaptı?|Bir köyü gezdi.|Bir müzeyi gezdi.;Bir fotoğraf sattı.
Mon oncle a une maison à la campagne avec deux chevaux et une vache.|Amcanın kaç atı var?|Deux|Un;Trois`,l:`f: Quel temps fait-il chez vous ? ~m: Il neige depuis ce matin !|Hava nasıl?|Kar yağıyor|Yağmur yağıyor;Güneş var
m: Tu as fait quoi hier ? ~f: J’ai dormi toute la journée.|Kadın dün ne yaptı?|Uyudu|Çalıştı;Gezdi
f2: Tu as un animal ? ~m: Oui, un vieux chien.|Adamın neyi var?|Köpeği|Kedisi;Kuşu`,y:`Bugün hava güzel.|Aujourd’hui, il fait beau.;Il fait beau aujourd’hui.
Dün çalıştım.|Hier, j’ai travaillé.;J’ai travaillé hier.
Bir kedim var.|J’ai un chat.`,s:`Yağmur yağdığını söyle (şimdi).|Il pleut.
Dün bir film izlediğini söyle.|Hier, j’ai regardé un film.;J’ai regardé un film hier.;Hier, j’ai vu un film.;J’ai vu un film hier.
Havanın nasıl olduğunu sor.|Quel temps fait-il ?;Il fait quel temps ?`}});
