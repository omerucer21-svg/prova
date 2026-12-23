K({k:"body",name:"Vücut ve sağlık",story:"Bir müşterinin bisikletini denerken Ceyda ıslak yolda düşüyor. Dizi şişiyor, kolu ağrıyor ama o işe dönmek istiyor. Bu konuda nerenin ağrıdığını söylemeyi ve randevu almayı öğreneceksin.",
can:["Kısa bir sağlık notunu anlarsın.","Muayenehanedeki konuşmayı anlarsın.","Nerenin ağrıdığını söyler, randevu alırsın.","Hasta olduğunu bildiren kısa bir mesaj yazarsın."],
w:`Baştan ayağa|Hemşirelik öğrencisi Camille soruyor: neresi?
la tête|baş, kafa|J’ai mal à la tête.|Başım ağrıyor.
le visage|yüz (organ)|Son visage est tout blanc.|Yüzü bembeyaz.
un œil|göz|Il ferme un œil.|Bir gözünü kapatıyor.
le nez|burun|J’ai le nez froid.|Burnum üşüdü.
la bouche|ağız|Ouvrez la bouche, s’il vous plaît.|Ağzınızı açın lütfen.
une oreille|kulak|J’ai mal à une oreille.|Bir kulağım ağrıyor.
la dent|diş|J’ai mal à une dent.|Bir dişim ağrıyor.
les cheveux|saç|Ceyda a les cheveux noirs.|Ceyda'nın saçları siyah.
la gorge|boğaz|Noé a mal à la gorge.|Noé'nin boğazı ağrıyor.
la main|el|Elle met la main sur son genou.|Elini dizine koyuyor.
le bras|kol|J’ai mal au bras.|Kolum ağrıyor.
la jambe|bacak|Ma jambe est rouge.|Bacağım kızarmış.
le pied|ayak|Il a un grand pied !|Büyük bir ayağı var!
le dos|sırt|Karim a mal au dos.|Karim'in sırtı ağrıyor.

Neyin var?|Ceyda kanepede, dizinde buz.
le genou|diz|Mon genou est tout rouge.|Dizim kıpkırmızı.
le ventre|karın|Le bébé a mal au ventre.|Bebeğin karnı ağrıyor.
le corps|vücut|Le sport est bon pour le corps.|Spor vücuda iyi gelir.
la fièvre|ateş (hastalık)|Tu as de la fièvre ?|Ateşin var mı?
malade|hasta|Je suis malade aujourd’hui.|Bugün hastayım.
fatigué|yorgun|Hugo est très fatigué.|Hugo çok yorgun.
avoir mal à|(bir yeri) ağrımak|Tu vas avoir mal à la jambe !|Bacağın ağrıyacak!
la faim|açlık|J’ai faim, on mange ?|Acıktım, yiyelim mi?
la soif|susuzluk|Tu as soif ?|Susadın mı?
le sommeil|uyku|Le bébé a sommeil.|Bebeğin uykusu var.
dormir|uyumak|Je veux dormir.|Uyumak istiyorum.
chaud|sıcak|Le thé est trop chaud.|Çay fazla sıcak.
froid|soğuk|Mon café est froid.|Kahvem soğuk.

Doktor ne diyor?|Kısa bir reçete, uzun bir öğüt.
la santé|sağlık|Les légumes sont bons pour la santé.|Sebze sağlığa iyi gelir.
le médicament|ilaç|Prenez ce médicament le soir.|Bu ilacı akşamları alın.
depuis|-den beri|J’ai mal depuis lundi.|Pazartesiden beri ağrım var.
mal|kötü (zarf)|Je dors très mal.|Çok kötü uyuyorum.
comment|nasıl|Comment allez-vous ?|Nasılsınız?
s’il te plaît|lütfen (samimi)|Un verre d’eau, s’il te plaît.|Bir bardak su lütfen.
mauvais|kötü|Le café est mauvais ici.|Burada kahve kötü.
parce que|çünkü|Je dors parce que je suis fatigué.|Uyuyorum çünkü yorgunum.`,
g:{title:"j’ai mal, j’ai faim ve emir",scene:"Ceyda doktora neyi olduğunu anlatacak.",rules:[
{h:"Dizim ağrıyor, acıktım: j’ai mal au, j’ai faim",p:"Ağrıyı avoir mal à ile söylersin; à, artikelle birleşir: au dos, à la tête, aux dents. Açlık, susuzluk, uyku ve üşüme de avoir ile söylenir: j’ai faim, j’ai froid. Ama yorgun ve hasta sıfattır, être ister: je suis fatigué, kadın söylüyorsa yazıda fatiguée.",t:[["j’ai mal au dos","","sırtım ağrıyor"],["j’ai mal à la tête","","başım ağrıyor"],["j’ai mal aux dents","","dişlerim ağrıyor"],["j’ai faim / soif / sommeil","","acıktım / susadım / uykum var"],["je suis malade / fatigué","","hastayım / yorgunum"]],ex:[["J’ai mal au genou depuis lundi.","Pazartesiden beri dizim ağrıyor."],["Tu as froid ?","Üşüdün mü?"]],
gaps:[["J’ai mal ___ tête.","à la",["au","de la"],"Başım ağrıyor.","tête dişil: à la."],["Karim a mal ___ dos.","au",["à la","du"],"Karim'in sırtı ağrıyor.","dos eril: à + le = au."],["Vous avez mal ___ pieds ?","aux",["au","à les"],"Ayaklarınız mı ağrıyor?","Çoğul: à + les = aux."],["Tu ___ soif ?","as",["es","est"],"Susadın mı?","Susuzluk avoir ile söylenir: tu as."],["Je ___ fatigué.","suis",["ai","as"],"Yorgunum.","Sıfat être ister."]]},
{h:"Çok su için: buvez, prenez",p:"Birine ne yapacağını söylerken özneyi atarsın: Vous prenez → Prenez ! -er fiillerinde tu için sondaki -s de düşer: Tu manges → Mange ! “Yapma” derken ne … pas fiili sarar: Ne travaillez pas !",t:[["Prends / Prenez","","al / alın"],["Bois / Buvez","","iç / için"],["Mange / Mangez","","ye / yiyin"],["Ne travaille pas / Ne travaillez pas","","çalışma / çalışmayın"]],ex:[["Buvez beaucoup d’eau.","Çok su için."],["Ferme la porte, s’il te plaît.","Kapıyı kapat lütfen."]],
gaps:[["___ ce médicament, madame.","Prenez",["Prends","Prenons"],"Bu ilacı alın hanımefendi.","madame ile vous: prenez."],["___ de l’eau, Noé !","Bois",["Buvez","Boit"],"Su iç Noé!","Tu: bois."],["Ne ___ pas demain, monsieur.","travaillez",["travailler","travaille"],"Yarın çalışmayın beyefendi.","monsieur ile vous: travaillez."],["Camille, ___ la fenêtre !","ferme",["fermes","fermez"],"Camille, pencereyi kapat!","Tu: sondaki -s düşer."]]}]},
c:{title:"Neyin var?",scene:"Camille not alıyor.",b:`J’ai mal au genou depuis lundi.|Pazartesiden beri dizim ağrıyor.
Vous avez de la fièvre ?|Ateşiniz var mı?
Je suis malade et très fatigué.|Hastayım ve çok yorgunum.
Prenez ce médicament le soir.|Bu ilacı akşamları alın.
Je voudrais un rendez-vous pour demain.|Yarın için bir randevu istiyorum.
Ne travaillez pas cette semaine.|Bu hafta çalışmayın.`,y:`Başım ağrıyor.|J’ai mal à la tête.|à la + dişil
Susadım.|J’ai soif.|avoir soif
Bugün hastayım.|Aujourd’hui, je suis malade.;Je suis malade aujourd’hui.|être malade
Çok su için.|Buvez beaucoup d’eau.|vous, öznesiz`},
r:{title:"Camille'in notu",scene:"Camille hastaneye giderken buzdolabına bir not yapıştırmış.",intro:"Bir not okuyorsun. Önce bir kez baştan sona oku.",gloss:"glace=buz;comprimé=tablet;repas=yemek (öğün);soupe=çorba;ne marche pas=yürüme",text:["Ma chère Ceyda,","Tu as mal au genou, alors ne travaille pas aujourd’hui ! Ne marche pas trop et mets de la glace sur ton genou.","Le médicament est sur la table de la cuisine. Prends un comprimé le matin et un comprimé le soir, après le repas.","Tu as faim ? Il y a une soupe de légumes dans le frigo. Tu as rendez-vous chez le docteur Lambert à quatre heures.","Et ne prends pas ton vélo : Hugo vient avec sa voiture à trois heures et demie. Camille"],qs:`Ceyda'nın neresi ağrıyor?|Le genou|Le dos;La tête|Tu as mal au genou, alors ne travaille pas aujourd’hui !
Dizine ne koymalı?|De la glace|Un médicament;De l’eau chaude|Ne marche pas trop et mets de la glace sur ton genou.
Günde kaç tablet almalı?|Deux|Un;Quatre|Prends un comprimé le matin et un comprimé le soir, après le repas.
Doktor randevusu kaçta?|À 4 h 00|À 3 h 30;À 4 h 30|Tu as rendez-vous chez le docteur Lambert à quatre heures.
Doktora neyle gidiyor?|En voiture|À vélo;En bus|Et ne prends pas ton vélo : Hugo vient avec sa voiture à trois heures et demie.`},
l:{title:"Doktorda",scene:"Doktor Lambert'in muayenehanesi. Ceyda topallayarak giriyor.",lines:`Docteur m2: Bonjour, madame. Qu’est-ce que vous avez ?|İyi günler hanımefendi. Neyiniz var?
Ceyda f: Bonjour, docteur. J’ai mal au genou.|İyi günler doktor. Dizim ağrıyor.
Docteur m2: Depuis quand ?|Ne zamandan beri?
Ceyda f: Depuis lundi. Et j’ai aussi un peu mal au bras.|Pazartesiden beri. Kolum da biraz ağrıyor.
Docteur m2: Je regarde… Ce n’est pas cassé. Vous faites quoi comme travail ?|Bakıyorum… Kırık değil. Ne iş yapıyorsunuz?
Ceyda f: Je répare des vélos. Je suis toujours debout.|Bisiklet onarıyorum. Hep ayaktayım.
Docteur m2: Alors ne travaillez pas pendant cinq jours.|O zaman beş gün çalışmayın.
Ceyda f: Cinq jours ? Mais mon patron…|Beş gün mü? Ama patronum…
Docteur m2: Reposez-vous. Et prenez ce médicament le soir.|Dinlenin. Bu ilacı da akşamları alın.
Ceyda f: D’accord. Merci, docteur.|Tamam. Teşekkürler doktor.`,qs:`Ceyda'nın ne zamandan beri ağrısı var?|Depuis lundi|Depuis samedi;Depuis dimanche|3
Dizinden başka neresi ağrıyor?|Le bras|Le dos;Le pied|3
Dizi kırık mı?|Hayır|Evet;Doktor bilmiyor|4
Kaç gün çalışmamalı?|Cinq|Deux;Sept|6
İlacı ne zaman almalı?|Le soir|Le matin;À midi|8`},
s:{title:"Randevu al",scene:"Kendini iyi hissetmiyorsun. Doktoru arıyorsun.",rep:`J’ai mal à la gorge.|Boğazım ağrıyor.
J’ai de la fièvre depuis lundi.|Pazartesiden beri ateşim var.
Je suis malade aujourd’hui.|Bugün hastayım.
Je voudrais un rendez-vous.|Bir randevu istiyorum.
Je dois prendre un médicament ?|İlaç almam gerekiyor mu?`,me:"Hasta",other:"Sekreter",g:"f2",role:`Cabinet du docteur Lambert, bonjour !|Bonjour ! Je voudrais un rendez-vous.|Selam ver, bir randevu istediğini söyle.
Oui. Qu’est-ce que vous avez ?|J’ai mal à la gorge.|Boğazının ağrıdığını söyle.
Vous avez de la fièvre ?|Oui, depuis dimanche.|Evet de, pazardan beri olduğunu söyle.
Vous pouvez venir à trois heures ?|Oui, à trois heures, c’est parfait.|Evet de, üçün harika olduğunu söyle.
Très bien. Buvez du thé chaud !|D’accord. Merci, madame.|Tamam de ve teşekkür et.`,own:["Hasta olduğun bir günü anlat. Yaklaşık 30 saniye konuş ve bunları söyle:",["Nerenin ağrıdığı","Ne zamandan beri","Ne içtiğin ya da aldığın","Ne yapmadığın"],["Je suis …","J’ai mal …","Depuis …","Je bois …","Je ne … pas."],"Aujourd’hui, je suis malade. J’ai mal à la tête et à la gorge depuis lundi. J’ai un peu de fièvre. Je bois du thé chaud et je prends un médicament le soir. Je ne travaille pas. Je veux seulement dormir."]},
y:{title:"Hastayım",scene:"Ceyda Karim'e yazıyor.",order:["Bonjour Karim,","désolée, je ne peux pas travailler cette semaine.","J’ai mal au genou et au bras.","Le docteur dit : cinq jours à la maison.","Je peux écrire les mails d’ici ?","Ceyda"],task:"Şimdi patronuna ya da öğretmenine hasta olduğunu yaz. En az 5 cümle, 30 kelime civarı.",points:["Selam ver","Hasta olduğunu yaz","Nerenin ağrıdığını yaz","Ne zaman geleceğini yaz","Bir soru sor"],starts:["Bonjour …,","Je suis malade …","J’ai mal …","Je ne peux pas …","Je vais venir …"],must:[["\\bmal\\b|malade|fi.vre","Neyin olduğunu yazdın"],["\\bpas\\b","Neyi yapamadığını yazdın"]],sample:"Bonjour madame,\n\nje suis malade et je ne peux pas venir au cours aujourd’hui. J’ai mal à la gorge et j’ai de la fièvre depuis lundi. J’ai un rendez-vous chez le médecin à midi. Je vais peut-être venir jeudi.\n\nQu'est-ce que je dois faire pour jeudi ?\n\nDeniz"},
t:{scene:"Beş gün geçti. Ceyda'nın dizi iyileşti, Hugo'nun yemekleri ise hâlâ kötü.",r:`Noé ne va pas à l’école aujourd’hui. Il a mal au ventre et il dort beaucoup.|Noé'nin neresi ağrıyor?|Le ventre|La tête;La gorge
Prenez ce médicament trois fois par jour, avant le repas.|İlaç ne zaman alınmalı?|Yemekten önce|Yemekten sonra;Yatmadan önce
Camille est très fatiguée parce qu’elle travaille la nuit.|Camille neden yorgun?|Gece çalışıyor.|Hasta oldu.;Çok spor yapıyor.`,l:`m: Tu as faim ? ~f: Non, mais j’ai très soif.|Kadın ne istiyor?|İçecek bir şey|Yiyecek bir şey;Biraz uyumak
f: Qu’est-ce que vous avez ? ~m: J’ai mal aux dents.|Adamın neresi ağrıyor?|Dişleri|Kulakları;Gözleri
f2: Tu as froid ? ~m: Oui, ferme la fenêtre, s’il te plaît.|Adam ne istiyor?|Pencerenin kapanmasını|Pencerenin açılmasını;Sıcak bir çay`,y:`Sırtım ağrıyor.|J’ai mal au dos.
Acıktım.|J’ai faim.
Yorgunum.|Je suis fatigué.;Je suis fatiguée.`,s:`Boğazının ağrıdığını söyle.|J’ai mal à la gorge.
Bir randevu istediğini söyle.|Je voudrais un rendez-vous.;Je voudrais prendre rendez-vous.
Ateşin olduğunu söyle.|J’ai de la fièvre.`}});
