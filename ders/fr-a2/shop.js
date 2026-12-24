K({k:"shop",name:"Alışveriş ve hizmetler",story:"M. bu hafta bir hata yaptı: zarfın içinde bir kasa fişi unuttu. Bir spor mağazasından kauçuk çizme, tam 47 numara. Ceyda ile Hugo mağazaya gidiyor. Bu konuda bir şeyi değiştirmeyi, iade etmeyi, bedenini söylemeyi ve ne aldığını anlatmayı öğreneceksin.",
can:["Mağaza kurallarını ve fişleri anlarsın.","Mağazadaki bir konuşmayı anlarsın.","Bir ürünü değiştirmek ya da iade etmek istersin.","Bir mağazaya şikâyet mesajı yazarsın."],
w:`Kasada|Fişin üstünde bir tarih, bir saat ve bir adres var.
la caisse|kasa|Payez à la caisse, s’il vous plaît.|Lütfen kasada ödeyin.
la monnaie|bozuk para, para üstü|Vous avez de la monnaie ?|Bozuk paranız var mı?
la pièce de monnaie|madenî para|Il a trouvé une pièce de monnaie dans la rue.|Sokakta bir madenî para buldu.
le billet de banque|kâğıt para|Ce billet de banque est très vieux.|Bu kâğıt para çok eski.
en espèces|nakit|Je paie en espèces.|Nakit ödüyorum.
le ticket de caisse|kasa fişi|Gardez bien le ticket de caisse.|Kasa fişini iyi saklayın.
les soldes|indirim dönemi|J’attends les soldes de janvier.|Ocak indirimlerini bekliyorum.
la promotion|promosyon, indirim; terfi|Le café est en promotion.|Kahve promosyonda.
la réduction|indirim|Il y a une réduction pour les étudiants.|Öğrencilere indirim var.
rembourser|parasını geri vermek|Le magasin peut vous rembourser.|Mağaza paranızı geri verebilir.
échanger|değiştirmek, takas etmek|Je voudrais échanger ces bottes.|Bu çizmeleri değiştirmek istiyorum.
le client|müşteri|Le client attend depuis dix minutes.|Müşteri on dakikadır bekliyor.
faire la queue|sırada beklemek|Je n’aime pas faire la queue.|Sırada beklemeyi sevmem.
choisir|seçmek|Il est difficile de choisir.|Seçmek zor.

Reyonlar arasında|Hugo her şeyi deniyor, bir kravat bile takıyor.
le rayon|reyon|Le rayon sport est au premier étage.|Spor reyonu birinci katta.
la cabine d’essayage|deneme kabini|La cabine d’essayage est occupée.|Deneme kabini dolu.
la pointure|ayakkabı numarası|Quelle est votre pointure ?|Ayakkabı numaranız kaç?
la marque|marka|Je ne connais pas cette marque.|Bu markayı bilmiyorum.
la qualité|kalite|La qualité est bonne.|Kalitesi iyi.
serré|dar, sıkı|Ce pantalon est trop serré.|Bu pantolon fazla dar.
large|geniş, bol|Cette veste est un peu large.|Bu ceket biraz bol.
léger|hafif|Je cherche un manteau léger.|Hafif bir mont arıyorum.
la chaussette|çorap|J’ai perdu une chaussette.|Bir çorabımı kaybettim.
la cravate|kravat|Hugo porte une cravate rouge.|Hugo kırmızı bir kravat takıyor.
la ceinture|kemer|Cette ceinture est trop petite.|Bu kemer fazla küçük.
les lunettes|gözlük|Où sont les lunettes de Karim ?|Karim'in gözlüğü nerede?
le bijou|mücevher, takı|C’est un bijou de ma grand-mère.|Bu, büyükannemin bir takısı.

Kargo ve kitapçı|Atölyeye de bir koli geldi, içinden yanlış tekerlek çıktı.
la librairie|kitapçı|La librairie ferme à sept heures.|Kitapçı yedide kapanıyor.
le colis|koli, paket|Le colis est arrivé hier.|Koli dün geldi.
la livraison|teslimat|La livraison est gratuite.|Teslimat ücretsiz.
prêter|ödünç vermek|Tu peux me prêter vingt euros ?|Bana yirmi avro ödünç verir misin?
rendre|geri vermek|Je dois rendre ce livre.|Bu kitabı geri vermem gerekiyor.
riche|zengin|M. n’est pas riche.|M. zengin değil.
pauvre|fakir, zavallı|Son père était très pauvre.|Babası çok fakirdi.
vrai|doğru, gerçek|C’est un vrai bijou ?|Bu gerçek bir takı mı?
faux|yanlış, sahte|Le numéro est faux.|Numara yanlış.`,
g:{title:"j’ai pris, j’ai vu ve lequel, celui-ci",scene:"Ceyda satıcıya elindeki fişi gösterecek.",rules:[
{h:"Aldım, gördüm, ödedim: j’ai pris, j’ai vu",p:"Bitmiş işler avoir + geçmiş hâl ile söylenir. Düzenliler: payer → payé, choisir → choisi, vendre → vendu, rendre → rendu. Sık fiillerin çoğu düzensizdir: prendre → pris, mettre → mis, voir → vu, avoir → eu, être → été, recevoir → reçu, ouvrir → ouvert. Olumsuzda ne … pas yalnız avoir'ı sarar: Je n’ai pas payé.",t:[["choisir → choisi","","seçti"],["rendre → rendu","","geri verdi"],["prendre → pris","","aldı"],["mettre → mis","","koydu, giydi"],["voir → vu","","gördü"],["avoir → eu","","sahip oldu"]],ex:[["Nous avons eu une réduction.","İndirim aldık."],["Elle n’a pas vu le prix.","Fiyatı görmedi."]],
gaps:[["J’ai ___ ces bottes hier.","pris",["prendre","prenu"],"Bu çizmeleri dün aldım.","prendre → pris."],["Il n’a pas ___ son ticket de caisse.","rendu",["rendré","rendre"],"Kasa fişini geri vermedi.","-re → -u: rendu."],["Vous avez déjà ___ ?","choisi",["choisé","choisir"],"Seçtiniz mi?","-ir → -i: choisi."],["Hier, nous ___ fait la queue pendant une heure.","avons",["sommes","ont"],"Dün bir saat sırada bekledik.","faire avoir alır, nous avons."],["Elle a ___ une robe rouge pour la fête.","mis",["metté","mettu"],"Parti için kırmızı bir elbise giydi.","mettre → mis."]]},
{h:"Hangisi? Bu: lequel ? celui-ci",p:"Quel isimle birlikte gelir: Quelle taille ? İsmi tekrarlamak istemezsen lequel, laquelle, lesquels, lesquelles dersin. Cevapta celui, celle, ceux, celles kullanılır: -ci yakındakini, -là ötekini gösterir. Arkasından de de gelebilir: celui de Karim “Karim'inki”.",t:[["lequel ? — celui-ci","","eril: hangisi? — bu"],["laquelle ? — celle-ci","","dişil: hangisi? — bu"],["lesquels ? — ceux-là","","eril çoğul: hangileri? — şunlar"],["lesquelles ? — celles-là","","dişil çoğul: hangileri? — şunlar"]],ex:[["Je voudrais une veste. — Laquelle ?","Bir ceket istiyorum. — Hangisini?"],["Ces bottes sont celles de M.","Bu çizmeler M.'ninkiler."]],
gaps:[["J’aime ce pull. — ___ ? Le bleu ?","Lequel",["Laquelle","Quel"],"Bu kazağı beğendim. — Hangisini? Mavi olanı mı?","Eril, isimsiz: lequel."],["Cette cravate est chère. Prends ___-là.","celle",["celui","ceux"],"Bu kravat pahalı. Şunu al.","cravate dişil: celle-là."],["___ pointure faites-vous ?","Quelle",["Laquelle","Quel"],"Kaç numara giyiyorsunuz?","İsim var, dişil: quelle."],["Mes chaussettes sont noires, ___ de Hugo sont vertes.","celles",["ceux","celle"],"Benim çoraplarım siyah, Hugo'nunkiler yeşil.","Dişil çoğul: celles de."]]}]},
c:{title:"Mağaza macerası",scene:"Hugo dördüncü ceketi deniyor.",b:`J’ai perdu mon ticket de caisse.|Kasa fişimi kaybettim.
Je voudrais échanger ces chaussures, s’il vous plaît.|Bu ayakkabıları değiştirmek istiyorum lütfen.
Nous avons fait la queue pendant une heure.|Bir saat sırada bekledik.
Quelle veste préfères-tu, celle-ci ou celle-là ?|Hangi ceketi tercih edersin, bunu mu şunu mu?
Le magasin a remboursé tous les clients.|Mağaza bütün müşterilerin parasını geri verdi.
Ce pantalon est trop serré pour moi.|Bu pantolon bana fazla dar.`,y:`Nakit ödedim.|J’ai payé en espèces.|payer → payé
Hangi çantayı istiyorsun? Bunu.|Quel sac veux-tu ? Celui-ci.;Tu veux quel sac ? Celui-ci.;Quel sac est-ce que tu veux ? Celui-ci.|sac eril: celui-ci
Koliyi görmedim.|Je n’ai pas vu le colis.|voir → vu
Hugo bir kravat aldı.|Hugo a pris une cravate.;Hugo a acheté une cravate.|prendre → pris`},
r:{title:"47 numara çizme",scene:"Zarftan çıkan fiş ve mağazanın kapısındaki yazı.",intro:"İki metni oku. M. ne almış ve ne kadar ödemiş?",gloss:"bottes en caoutchouc=kauçuk çizme;gants=eldiven;emballage=ambalaj;corde=ip, halat;mètre=metre",text:["SPORT ET MER, quai du Port. Lundi 6 décembre, 9 h 12. Une paire de bottes en caoutchouc, pointure 47 : 39 euros. Une paire de gants, taille XL : 12 euros. Une corde de vingt mètres : 18 euros. Réduction client : 9 euros. Total : 60 euros. Payé en espèces. Merci et à lundi, monsieur !","CHERS CLIENTS : vous avez choisi trop vite ? Vous pouvez échanger un article pendant trente jours. Apportez votre ticket de caisse. Sans ticket, nous ne remboursons pas, désolés !","Vous avez déjà porté les chaussures ? Nous ne pouvons pas les reprendre. Les articles en promotion ne sont pas remboursés, mais vous pouvez les échanger. Pendant les soldes, du 12 janvier au 8 février, il n’y a qu’une seule caisse ouverte pour les échanges : celle du premier étage."],qs:`M. toplam ne kadar ödemiş?|60 euros|69 euros;39 euros|Total : 60 euros.
M. mağazaya ilk kez mi geliyor?|Hayır, hep geliyor gibi|Evet, ilk kez;Metinde belli değil|Merci et à lundi, monsieur !
Fişi olmayan müşteri ne alamaz?|Parasını|Yeni bir ürün;İndirim|Sans ticket, nous ne remboursons pas
Hangi ayakkabılar geri alınmıyor?|Giyilmiş olanlar|Pahalı olanlar;Büyük numaralar|Vous avez déjà porté les chaussures ? Nous ne pouvons pas les reprendre.
İndirimdeki ürünle ne yapılabilir?|L’échanger|Le rembourser;Le réparer|vous pouvez les échanger`},
l:{title:"Çok iyi bir müşteri",scene:"Spor mağazası. Ceyda fişi uzatıyor, Hugo aynada kravat takıyor.",lines:`Vendeuse f2: Bonjour ! C’est pour un échange ?|Merhaba! Değişim için mi?
Ceyda f: Non. J’ai trouvé ce ticket. Vous connaissez ce client ?|Hayır. Bu fişi buldum. Bu müşteriyi tanıyor musunuz?
Vendeuse f2: Pointure 47… Ah oui ! Il est venu lundi matin, comme toujours.|47 numara… Ha evet! Pazartesi sabahı geldi, her zamanki gibi.
Hugo m: Il est comment ?|Nasıl biri?
Vendeuse f2: Très grand, avec une grosse voix. Il n’a pas de voiture, il est toujours à pied.|Çok uzun boylu, kalın sesli. Arabası yok, hep yaya.
Ceyda f: Et il a dit son nom ?|Peki adını söyledi mi?
Vendeuse f2: Non. Il a pris une corde et il a payé avec des pièces de monnaie. Elles étaient mouillées !|Hayır. Bir halat aldı ve madenî parayla ödedi. Paralar ıslaktı!
Hugo m: Mouillées ? C’est bizarre.|Islak mı? Tuhaf.
Vendeuse f2: Votre cravate est très belle, monsieur. Celle-ci est en promotion.|Kravatınız çok güzel beyefendi. Bu promosyonda.
Hugo m: Ah bon ? Je la prends !|Öyle mi? Alıyorum!`,qs:`Ceyda mağazaya neden gelmiş?|Birini arıyor|Çizmeleri değiştirecek;Kravat alacak|1
Bu müşteri mağazaya ne zaman gelir?|Le lundi matin|Le lundi soir;Le vendredi matin|2
Müşteri mağazaya nasıl geliyor?|À pied|En voiture;À vélo|4
Ödediği paraların nesi tuhaftı?|Islaktı|Sahteydi;Yabancıydı|6
Hugo ne alıyor?|Une cravate|Une corde;Des bottes|9`},
s:{title:"Değiştirmek istiyorum",scene:"Dün aldığın ayakkabı küçük geldi. Mağazadasın.",rep:`J’ai acheté ces chaussures hier.|Bu ayakkabıları dün aldım.
Elles sont trop serrées.|Fazla darlar.
Je voudrais les échanger, s’il vous plaît.|Onları değiştirmek istiyorum lütfen.
J’ai gardé le ticket de caisse.|Kasa fişini sakladım.
Je préfère celles-ci.|Bunları tercih ederim.`,me:"Müşteri",other:"Satıcı",g:"m",role:`Bonjour ! Je peux vous aider ?|Oui, je voudrais échanger ces chaussures.|Evet de, bu ayakkabıları değiştirmek istediğini söyle.
Quel est le problème ?|Elles sont trop petites.|Fazla küçük olduklarını söyle.
Vous avez le ticket de caisse ?|Oui, je l’ai. Le voilà.|Evet de, sende olduğunu söyle ve uzat.
Vous faites quelle pointure ?|Je fais du quarante et un.|41 numara giydiğini söyle.
Nous avons celles-ci ou celles-là.|Je prends celles-ci, merci.|Bunları aldığını söyle ve teşekkür et.`,own:["Son alışverişini anlat. Yaklaşık 45 saniye konuş ve bunları söyle:",["Nereye ve ne zaman gittiğin","Ne aradığın","Ne aldığın ve nasıl ödediğin (j’ai pris, j’ai payé …)","Bir sorun ya da sürpriz","Memnun olup olmadığın"],["Samedi, je suis allé(e) …","Je cherchais …","J’ai essayé …","J’ai payé …","C’était …"],"Samedi, je suis allée dans un magasin du centre avec ma sœur. Je cherchais un manteau léger. J’ai essayé cinq manteaux : le premier était trop serré, le deuxième trop large. Enfin, j’ai choisi un manteau vert. J’ai fait la queue pendant vingt minutes et j’ai payé par carte. À la maison, j’ai vu le prix : j’ai eu une réduction de trente euros !"]},
y:{title:"Yanlış koli",scene:"Karim internetten bir tekerlek sipariş etti, kutudan bambaşka bir şey çıktı.",order:["Madame, Monsieur,","Le 3 décembre, j’ai commandé une roue pour vélo d’enfant.","Aujourd’hui, j’ai reçu votre colis et j’ai trouvé vingt cravates.","J’ai gardé l’emballage et le ticket.","Est-ce que vous pouvez échanger le colis ou me rembourser ?","Karim Benali"],task:"Bir mağazaya, aldığın ama sorunlu çıkan bir ürün için yaz. En az 5 cümle, 45 kelime civarı.",points:["Resmî selam ver","Ne zaman, ne aldığını yaz (j’ai acheté, j’ai commandé …)","Sorunu anlat","Fişin olduğunu yaz","Ne istediğini sor"],starts:["Madame, Monsieur,","Le …, j’ai acheté …","Malheureusement, …","J’ai gardé …","Est-ce que vous pouvez … ?"],must:[["j.ai (\\S+ )?\\S+(é|is|u|i)(?=[\\s.,])","Geçmiş zaman kullandın"],["échang|rembours","Ne istediğini yazdın"]],sample:"Madame, Monsieur,\n\nLe 10 décembre, j’ai acheté une veste bleue dans votre magasin. À la maison, j’ai vu un problème : elle est trop serrée et la qualité n’est pas bonne. Je l’ai mise une seule fois. J’ai gardé le ticket de caisse et j’ai payé en espèces.\n\nEst-ce que vous pouvez me rembourser ou échanger la veste ?\n\nMerci d’avance.\n\nDeniz Kaya"},
t:{scene:"Hugo üç gündür kravatıyla uyuyor. Ceyda'nın listesinde artık üç ipucu var: uzun boy, 47 numara, ıslak para.",r:`Librairie Plume : cette semaine, réduction de 20 % sur les romans pour les clients de moins de vingt-six ans.|İndirim kimler için?|Gençler için|Herkes için;Öğretmenler için
Votre colis est arrivé. Il est au rayon livraisons, au sous-sol. Vous avez dix jours pour venir le chercher.|Koli nerede?|Au sous-sol|À la caisse;Au premier étage
J’ai prêté mon pull noir à Zoé il y a un mois. Elle l’a rendu hier : il est maintenant gris et tout petit !|Kazağa ne olmuş?|Rengi değişmiş, küçülmüş|Kaybolmuş;Yırtılmış`,l:`f: Vous payez comment ? ~m: En espèces. Vous avez de la monnaie ?|Adam nasıl ödüyor?|En espèces|Par carte;Il ne paie pas
f2: Elles te vont bien, ces lunettes. ~m: Lesquelles ? ~f2: Les noires.|Kadın hangi gözlüğü beğeniyor?|Siyahı|Kırmızıyı;Hiçbirini
m2: J’ai perdu le ticket. ~f: Alors je peux échanger la ceinture, mais pas vous rembourser.|Adam ne yapabilir?|Kemeri değiştirebilir|Parasını alabilir;Hiçbir şey yapamaz`,y:`Fişi kaybettim.|J’ai perdu le ticket de caisse.;J’ai perdu le ticket.;J’ai perdu mon ticket de caisse.;J’ai perdu mon ticket.
Hangi ceket? Şu.|Quelle veste ? Celle-là.
Bu kemeri değiştirmek istiyorum.|Je voudrais échanger cette ceinture.;Je veux échanger cette ceinture.`,s:`Nakit ödediğini söyle (geçmiş).|J’ai payé en espèces.
Bu pantolonun fazla dar olduğunu söyle.|Ce pantalon est trop serré.
Paranı geri vermelerini iste.|Vous pouvez me rembourser ?;Vous pouvez me rembourser, s’il vous plaît ?;Est-ce que vous pouvez me rembourser ?;Pouvez-vous me rembourser ?`}});
