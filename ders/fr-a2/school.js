K({k:"school",name:"Eğitim ve kurs",story:"Inès okuluna bir afiş asıyor: “Bisikletini kendin onar!” Ceyda, hayatında ilk kez Fransızca ders verecek. Sınıfta gözü bir öğrencinin sarı bisikletine takılıyor: onu eylülde kendi elleriyle onarmıştı! Bu konuda okulundan, ne zamandır öğrendiğinden ve nedenlerden söz etmeyi öğreneceksin.",
can:["Bir kurs duyurusunu ve kayıt bilgilerini anlarsın.","Bir ders üzerine konuşmayı anlarsın.","Ne zamandır ve neden öğrendiğini anlatırsın.","Bir kursa kayıt mesajı yazarsın."],
w:`Lisede|Zil çalıyor, koridor bir anda doluyor.
le lycée|lise|Inès va au lycée à vélo.|Inès liseye bisikletle gidiyor.
la matière|ders, konu|Quelle est ta matière préférée ?|En sevdiğin ders hangisi?
une histoire|tarih; hikâye|Raconte-moi une histoire !|Bana bir hikâye anlat!
la géographie|coğrafya|Le cours de géographie est à dix heures.|Coğrafya dersi saat onda.
les mathématiques|matematik|Je suis nul en mathématiques.|Matematikte çok kötüyüm.
la note|not|La note est sur la dernière page.|Not son sayfada.
le diplôme|diploma|Mon diplôme est dans un cadre.|Diplomam çerçevede duruyor.
un exemple|örnek|Donnez-moi un exemple.|Bana bir örnek verin.
un exercice|alıştırma|Il y a un exercice pour demain.|Yarına bir alıştırma var.
une erreur|hata|Il y a une erreur dans ce texte.|Bu metinde bir hata var.
la règle|kural; cetvel|Cette règle est simple.|Bu kural basit.
le tableau|tahta; tablo|Écrivez la date au tableau.|Tarihi tahtaya yazın.

Sınav telaşı|Ceyda A2 sınavına yazılıyor. Sınav haziranda.
passer un examen|sınava girmek|Ceyda va passer un examen en juin.|Ceyda haziranda sınava girecek.
réussir|başarmak, (sınavı) geçmek|Tu vas réussir, j’en suis sûre.|Başaracaksın, eminim.
rater|kaçırmak; (sınavdan) kalmak|Je ne veux pas rater le bus.|Otobüsü kaçırmak istemiyorum.
réviser|tekrar etmek, çalışmak|Il faut réviser les verbes.|Fiilleri tekrar etmek gerekiyor.
s’inscrire|kaydolmak|On peut s’inscrire en ligne.|İnternetten kaydolunabilir.
une inscription|kayıt|L’inscription est gratuite.|Kayıt ücretsiz.
la rentrée|okul açılışı|La rentrée est le premier septembre.|Okul bir eylülde açılıyor.
le niveau|seviye|Mon niveau est A2.|Seviyem A2.
le progrès|ilerleme|C’est un grand progrès.|Bu büyük bir ilerleme.
facilement|kolayca|Elle apprend facilement les langues.|Dilleri kolayca öğreniyor.
possible|mümkün|Il est possible de payer en deux fois.|İki seferde ödemek mümkün.
il y a deux ans|iki yıl önce|J’ai commencé il y a deux ans.|İki yıl önce başladım.

Dil sınıfı|“Kadro” Fransızcada ne demek? “Cadre”. Hem çerçeve hem bisiklet gövdesi.
expliquer|açıklamak|Vous pouvez expliquer cette règle ?|Bu kuralı açıklayabilir misiniz?
corriger|düzeltmek|Camille aime corriger mes erreurs.|Camille hatalarımı düzeltmeyi seviyor.
traduire|çevirmek|C’est difficile à traduire.|Çevirmesi zor.
le dictionnaire|sözlük|Le dictionnaire est sur l’étagère.|Sözlük rafta.
la prononciation|telaffuz|Sa prononciation est très bonne.|Telaffuzu çok iyi.
répéter|tekrarlamak|Vous pouvez répéter, s’il vous plaît ?|Tekrarlar mısınız lütfen?
répondre|cevap vermek|Personne ne veut répondre.|Kimse cevap vermek istemiyor.
oublier|unutmak|Je vais oublier ce mot demain.|Bu kelimeyi yarın unutacağım.
se souvenir de|hatırlamak|Il ne peut pas se souvenir de mon nom.|Adımı hatırlayamıyor.
pendant|boyunca, sırasında|Il a dormi pendant le cours.|Ders sırasında uyudu.
car|çünkü|Je pars, car il est tard.|Gidiyorum, çünkü geç oldu.
donc|o hâlde, bu yüzden|Il pleut, donc je prends le tram.|Yağmur yağıyor, bu yüzden tramvaya biniyorum.`,
g:{title:"depuis, il y a, pendant ve car, donc",scene:"Öğrenciler Ceyda'ya art arda soru soruyor.",rules:[
{h:"Ne zamandır, ne kadar önce, ne süre: depuis, il y a, pendant",p:"Hâlâ süren iş için şimdiki zaman + depuis: J’apprends le français depuis un an “bir yıldır öğreniyorum”. Bir olayın ne kadar önce olduğunu il y a söyler: J’ai commencé il y a un an “bir yıl önce başladım”. Bitmiş bir süre için pendant: J’ai révisé pendant deux heures “iki saat boyunca tekrar yaptım”. Soru: Depuis quand ?",t:[["depuis un an","","bir yıldır (sürüyor)"],["il y a un an","","bir yıl önce (olay)"],["pendant un an","","bir yıl boyunca (bitti)"],["depuis quand ?","","ne zamandan beri?"]],ex:[["Elle habite à Nantes depuis la rentrée.","Okul açıldığından beri Nantes'ta oturuyor."],["Il a eu son diplôme il y a cinq ans.","Diplomasını beş yıl önce aldı."]],
gaps:[["J’étudie le français ___ six mois.","depuis",["il y a","dans"],"Altı aydır Fransızca çalışıyorum.","Hâlâ sürüyor, şimdiki zaman: depuis."],["Elle a réussi son examen ___ deux semaines.","il y a",["depuis","pour"],"Sınavını iki hafta önce geçti.","Geçmişte bir an: il y a."],["Hier, nous avons révisé ___ trois heures.","pendant",["depuis","il y a"],"Dün üç saat boyunca tekrar yaptık.","Bitmiş süre: pendant."],["___ quand est-ce que tu connais Inès ?","Depuis",["Pendant","Il y a"],"Inès'i ne zamandan beri tanıyorsun?","Hâlâ sürüyor: depuis quand."],["Je ___ ici depuis septembre.","travaille",["ai travaillé","travaillerai"],"Eylülden beri burada çalışıyorum.","depuis + süren iş: şimdiki zaman."]]},
{h:"Çünkü, bu yüzden: parce que, car, donc, alors",p:"Neden söylemek için parce que ya da daha çok yazıda car kullanılır. Pourquoi sorusuna parce que ile cevap verilir, car cümle başına gelmez. Sonuç için donc ve konuşmada alors dersin. Parce que ünlüden önce parce qu' olur: parce qu’il pleut.",t:[["… parce que je suis fatigué","","… çünkü yorgunum"],["… car je suis fatigué","","… çünkü yorgunum (yazı dili)"],["… donc je reste ici","","… bu yüzden burada kalıyorum"],["… alors je reste ici","","… o yüzden burada kalıyorum"]],ex:[["J’ai raté l’examen parce que j’étais malade.","Hasta olduğum için sınavdan kaldım."],["Il y a une erreur, donc je corrige.","Bir hata var, bu yüzden düzeltiyorum."]],
gaps:[["Pourquoi tu ris ? — ___ tu as écrit “cheveux” et pas “chevaux” !","Parce que",["Car","Donc"],"Neden gülüyorsun? — Çünkü “atlar” değil “saçlar” yazmışsın!","Pourquoi sorusuna parce que."],["Le bus est en retard, ___ je vais rater le cours.","donc",["car","parce que"],"Otobüs gecikti, bu yüzden dersi kaçıracağım.","Sonuç: donc."],["Je révise beaucoup, ___ l’examen est dans une semaine.","car",["donc","alors"],"Çok tekrar yapıyorum, çünkü sınav bir hafta sonra.","Neden: car."],["Elle apprend le turc parce ___ son mari est d’Izmir.","que",["qui","quoi"],"Türkçe öğreniyor çünkü kocası İzmirli.","parce que tek kalıptır."]]}]},
c:{title:"Sınıfta konuşulanlar",scene:"Ceyda ilk dersinde tahtaya üç kelime yazdı, ikisi yanlıştı.",b:`J’apprends le français depuis un an.|Bir yıldır Fransızca öğreniyorum.
Il a eu son diplôme il y a deux ans.|Diplomasını iki yıl önce aldı.
Nous avons révisé pendant toute la soirée.|Bütün akşam boyunca tekrar yaptık.
Vous pouvez expliquer cette règle, s’il vous plaît ?|Bu kuralı açıklar mısınız lütfen?
J’ai oublié mon dictionnaire au lycée.|Sözlüğümü lisede unuttum.
Je suis fatigué, donc je rentre maintenant.|Yorgunum, bu yüzden şimdi eve dönüyorum.`,y:`Üç yıldır burada oturuyorum.|J’habite ici depuis trois ans.|depuis + şimdiki zaman
Bir ay önce kaydoldum.|Je me suis inscrit il y a un mois.;Je me suis inscrite il y a un mois.;Il y a un mois, je me suis inscrit.;Il y a un mois, je me suis inscrite.|il y a + être
Sınavı geçtim!|J’ai réussi l’examen !;J’ai réussi mon examen !|réussir → réussi
Tekrar ediyorum çünkü yarın bir sınavım var.|Je révise parce que j’ai un examen demain.;Je révise car j’ai un examen demain.;Je révise parce que demain j’ai un examen.|parce que`},
r:{title:"Bisiklet atölyesi, 104 numaralı sınıf",scene:"Lisenin panosundaki afiş ve altındaki kurallar.",intro:"Afişi oku. Kurs kimin için ve ne zaman?",gloss:"élève=öğrenci;prêté=ödünç verilmiş;pneu=lastik;crever=patlamak;casque=kask",text:["RÉPARE TON VÉLO TOI-MÊME ! Atelier gratuit au lycée Jules-Verne, salle 104, tous les mercredis de 14 h à 16 h, du 8 mars au 31 mai.","Le cours est pour tous les élèves, débutants compris. Ceyda répare des vélos depuis dix ans. Elle vous expliquera tout, lentement, car elle apprend encore le français. Vous pouvez corriger ses erreurs : elle corrigera vos freins !","Il faut s’inscrire avant le 1er mars au bureau de madame Garnier. Il n’y a que douze places. Apportez votre vélo et de vieux vêtements. Les outils sont prêtés.","Vous n’avez pas de vélo ? Parlez-en à madame Garnier. Depuis vingt ans, chaque mois, un monsieur nous laisse des vélos réparés pour les élèves sans argent. Il ne veut pas donner son nom."],qs:`Atölye haftanın hangi günü?|Le mercredi|Le lundi;Le vendredi|tous les mercredis de 14 h à 16 h
Ceyda neden yavaş anlatacak?|Fransızcayı hâlâ öğreniyor|Öğrenciler çok küçük;Konu çok zor|lentement, car elle apprend encore le français
Öğrenci ne getirmeli?|Eski kıyafet|Alet;Para|Apportez votre vélo et de vieux vêtements.
Kaç kişi katılabilir?|Douze|Sept;Quatorze|Il n’y a que douze places.
Bisikletleri bırakan adam ne istemiyor?|Adını vermek|Para ödemek;Öğrencileri görmek|Il ne veut pas donner son nom.`},
l:{title:"Sarı bisikletin yolu",scene:"İlk dersin sonu. Sınıf boşalmış, köşede sarı bir bisiklet duruyor.",lines:`Ceyda f: Madame Garnier, ce petit vélo jaune, il est à qui ?|Madame Garnier, bu küçük sarı bisiklet kimin?
Madame Garnier f2: À la petite sœur d’un élève. Elle l’a depuis septembre.|Bir öğrencinin küçük kız kardeşinin. Eylülden beri onda.
Ceyda f: Je connais ce vélo ! Je l’ai réparé il y a six mois !|Bu bisikleti tanıyorum! Altı ay önce ben onardım!
Madame Garnier f2: C’est possible. Un monsieur âgé nous les apporte.|Olabilir. Yaşlı bir bey getiriyor bize.
Ceyda f: Maurice ?|Maurice mi?
Madame Garnier f2: J’ai promis de ne rien dire. Il venait déjà ici quand j’étais jeune professeure.|Bir şey söylememeye söz verdim. Ben genç bir öğretmenken de gelirdi buraya.
Ceyda f: Mais pourquoi est-ce qu’il ne dit pas son nom ?|Ama neden adını söylemiyor?
Madame Garnier f2: Je lui ai posé la question. Il a répondu : “Parce que je dois un vélo à quelqu’un.”|Ona sordum. “Çünkü birine bir bisiklet borçluyum” diye cevap verdi.`,qs:`Sarı bisiklet şimdi kimde?|Bir öğrencinin kardeşinde|Madame Garnier'de;Inès'te|1
Ceyda bisikleti ne zaman onarmış?|Il y a six mois|Il y a un an;Il y a sept ans|2
Madame Garnier neden fazla konuşmuyor?|Söz verdi|Bir şey bilmiyor;Acelesi var|5
Adam okula ne zamandır geliyor?|Çok uzun zamandır|Eylülden beri;Bir aydır|5
Adam kendini nasıl anlatıyor?|Birine bisiklet borçlu|Bisikletlerden bıkmış;Okula para borçlu|7`},
s:{title:"Kursa kayıt",scene:"Bir dil okulunun danışmasındasın.",rep:`Je voudrais m’inscrire au cours de français.|Fransızca kursuna kaydolmak istiyorum.
J’apprends le français depuis un an.|Bir yıldır Fransızca öğreniyorum.
Mon niveau est A2.|Seviyem A2.
Vous pouvez répéter, s’il vous plaît ?|Tekrar eder misiniz lütfen?
Je vais passer un examen en juin.|Haziranda bir sınava gireceğim.`,me:"Sen",other:"Sekreter",g:"f2",role:`Bonjour ! Je peux vous aider ?|Oui, je voudrais m’inscrire à un cours.|Evet de, bir kursa kaydolmak istediğini söyle.
Depuis quand apprenez-vous le français ?|J’apprends le français depuis dix mois.|On aydır öğrendiğini söyle.
Vous avez déjà passé un examen ?|Oui, j’ai réussi l’examen A1 il y a trois mois.|Evet de, A1 sınavını üç ay önce geçtiğini söyle.
Bravo ! Pourquoi apprenez-vous le français ?|Parce que je travaille ici.|Burada çalıştığın için olduğunu söyle.
Le cours commence lundi à six heures.|Pardon, vous pouvez répéter ?|Özür dile, tekrarlamasını iste.`,own:["Dil öğrenme hikâyeni anlat. Yaklaşık 45 saniye konuş ve bunları söyle:",["Ne zamandır öğrendiğin (depuis …)","Neden öğrendiğin (parce que …)","Nasıl çalıştığın","Zorlandığın bir şey","Ne zaman, ne yaptığın önemli bir an (il y a …)"],["J’apprends … depuis …","J’ai commencé parce que …","Tous les jours, je …","Je trouve … difficile.","Il y a …, j’ai …"],"J’apprends le français depuis un an et demi. J’ai commencé parce que ma sœur habite à Lyon. Tous les jours, je révise dix mots dans le bus et j’écoute des chansons. Je trouve la prononciation très difficile et j’oublie souvent les articles. Il y a deux mois, j’ai téléphoné à un médecin en français et il a tout compris. J’étais très fière !"]},
y:{title:"Kayıt mesajı",scene:"Ceyda sınav merkezine yazıyor.",order:["Madame, Monsieur,","Je voudrais m’inscrire à l’examen A2 du mois de juin.","J’apprends le français depuis un an et demi.","J’ai réussi l’examen A1 il y a un an, dans votre école.","Est-ce qu’il est possible de payer en deux fois ?","Ceyda Aksoy"],task:"Bir kurs ya da sınav için okula yaz. En az 5 cümle, 45 kelime civarı.",points:["Resmî selam ver, ne istediğini yaz","Ne zamandır öğrendiğini yaz (depuis …)","Neden bu kursu istediğini yaz (parce que, car …)","Ne zaman uygun olduğunu yaz","Bir soru sor"],starts:["Madame, Monsieur,","Je voudrais m’inscrire …","J’apprends … depuis …","… parce que …","Est-ce qu’il est possible de … ?"],must:[["depuis|il y a|pendant","Süre anlattın"],["parce qu|\\bcar\\b|donc","Neden ya da sonuç yazdın"]],sample:"Madame, Monsieur,\n\nJe voudrais m’inscrire à votre cours du soir. J’apprends le français depuis dix mois et mon niveau est A2. J’ai choisi votre école parce que mon collègue a étudié chez vous l’année dernière et il a fait beaucoup de progrès. Je travaille jusqu’à cinq heures, donc le cours de six heures est parfait pour moi.\n\nEst-ce qu’il y a encore une place ?\n\nMerci d’avance.\n\nDeniz Kaya"},
t:{scene:"Ders bitti. On iki öğrenci, on iki temiz zincir, bir sürü siyah parmak izi.",r:`Examen d’histoire : la salle a changé. Les élèves de madame Garnier vont dans la salle 210, car la 104 est occupée.|Neden salon değişti?|Eski salon dolu|Öğretmen hasta;Sınav uzun
J’ai commencé le piano à sept ans et j’ai arrêté à douze. J’ai recommencé il y a un mois : mes doigts se souviennent de tout !|Yazar piyanoya ne zaman geri dönmüş?|Bir ay önce|On iki yaşında;Yedi yıl önce
Les inscriptions pour la rentrée sont ouvertes du 2 au 20 juin. Après cette date, il ne sera plus possible de s’inscrire.|25 haziranda ne olur?|Kayıt kapalı olur|Okul açılır;Kayıt başlar`,l:`f: Tu apprends le turc depuis longtemps ? ~m: Depuis trois semaines seulement !|Adam ne zamandır Türkçe öğreniyor?|Depuis trois semaines|Depuis trois mois;Depuis trois ans
m2: Alors, cet examen de géographie ? ~f2: Raté. J’ai confondu Nice et Nantes.|Sınav nasıl geçmiş?|Kötü|İyi;Ertelenmiş
f: Pourquoi tu n’as pas répondu ? ~m: Parce que je n’ai pas compris la question.|Adam neden cevap vermemiş?|Soruyu anlamamış|Duymamış;Unutmuş`,y:`İki yıldır burada çalışıyorum.|Je travaille ici depuis deux ans.
Bu kelimeyi unuttum.|J’ai oublié ce mot.
Bir hafta önce geldim.|Je suis arrivé il y a une semaine.;Je suis arrivée il y a une semaine.;Je suis venu il y a une semaine.;Je suis venue il y a une semaine.`,s:`Kaydolmak istediğini söyle.|Je voudrais m’inscrire.;Je veux m’inscrire.;Je voudrais m’inscrire au cours.
Sınavı geçtiğini söyle.|J’ai réussi l’examen.;J’ai réussi mon examen.
Öğretmenden kuralı açıklamasını iste.|Vous pouvez expliquer la règle ?;Vous pouvez expliquer la règle, s’il vous plaît ?;Pouvez-vous expliquer la règle ?;Vous pouvez expliquer cette règle ?;Vous pouvez m’expliquer la règle ?`}});
