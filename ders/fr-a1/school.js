K({k:"school",name:"Okul ve dil öğrenmek",story:"Haziran geldi. Cuma günü Ceyda'nın A1 sınavı, pazar günü şehirde bisiklet bayramı var. Bayan Roche ise otuz yıldır bisiklete binmedi. Bu konuda sınıfı, sınavı ve bir yere gittiğini anlatmayı, bir şeyi neden yaptığını söylemeyi öğreneceksin.",
can:["Bir sınav duyurusunu anlarsın.","Sınavını anlatan birini anlarsın.","Nereye gittiğini ve neden gittiğini anlatırsın.","Dil öğrenme hikâyeni kısaca yazarsın."],
w:`Okulda|Ceyda sınavdan önceki son derse giriyor.
une école|okul|Noé va dans une école près d’ici.|Noé yakındaki bir okula gidiyor.
le collège|ortaokul|Defne va au collège.|Defne ortaokula gidiyor.
une université|üniversite|Tomasz travaille dans une université.|Tomasz bir üniversitede çalışıyor.
la classe|sınıf|Il y a quinze personnes dans la classe.|Sınıfta on beş kişi var.
le cours|ders, kurs|Le cours finit à huit heures.|Ders sekizde bitiyor.
un élève|öğrenci (okulda)|C’est un bon élève.|İyi bir öğrenci.
un étudiant|öğrenci (üniversitede)|Hugo n’est pas un étudiant.|Hugo öğrenci değil.
un examen|sınav|J’ai un examen vendredi.|Cuma günü bir sınavım var.
les devoirs|ev ödevi|Je fais mes devoirs le soir.|Ödevlerimi akşamları yaparım.
étudier|ders çalışmak, okumak|Je dois étudier ce soir.|Bu akşam ders çalışmam gerekiyor.
apprendre|öğrenmek|Je veux apprendre le français.|Fransızca öğrenmek istiyorum.
comprendre|anlamak|Je commence à comprendre.|Anlamaya başlıyorum.
facile|kolay|Cet exercice est facile.|Bu alıştırma kolay.
difficile|zor|Le français est difficile ?|Fransızca zor mu?

Defterde|Kelimeler, cümleler ve bitmeyen sorular.
le mot|kelime|Je ne connais pas ce mot.|Bu kelimeyi bilmiyorum.
la phrase|cümle|La phrase est trop longue.|Cümle fazla uzun.
la question|soru|J’ai une question.|Bir sorum var.
la réponse|cevap|C’est une bonne réponse.|İyi bir cevap.
la langue|dil|Le turc est une belle langue.|Türkçe güzel bir dil.
le français|Fransızca|J’aime le français.|Fransızcayı seviyorum.
le cahier|defter|Mon cahier est bleu.|Defterim mavi.
le stylo|tükenmez kalem|Tu as un stylo ?|Tükenmez kalemin var mı?
le crayon|kurşun kalem|Le crayon est sous la table.|Kurşun kalem masanın altında.
la page|sayfa|C’est à la page vingt.|Yirminci sayfada.
lire|okumak (kitap)|Tu peux lire ce mail ?|Bu e-postayı okuyabilir misin?
écrire|yazmak|Je sais écrire mon nom.|Adımı yazmayı biliyorum.
qu’est-ce que|ne (soru)|Qu’est-ce que tu lis ?|Ne okuyorsun?
pourquoi|neden|Pourquoi es-tu triste ?|Neden üzgünsün?`,
g:{title:"je suis allé ve soru sormak",scene:"Ceyda sınav sabahını anlatacak.",rules:[
{h:"Gittim, geldim: je suis allé, je suis venu",p:"Gitme, gelme, girme, çıkma bildiren fiiller geçmişte avoir değil être alır: je suis allé “gittim”. Bu durumda fiilin sonu özneye uyar: kadın için -e, çoğul için -s eklenir (Camille est allée, ils sont allés). Aynı gruptan: venir → venu, partir → parti, arriver → arrivé, rentrer → rentré.",t:[["je suis allé(e)","","gittim"],["tu es venu(e)","","geldin"],["il est parti / elle est partie","","yola çıktı"],["nous sommes arrivé(e)s","","vardık"],["ils sont rentrés","","eve döndüler"]],ex:[["Hugo est allé au cinéma.","Hugo sinemaya gitti."],["Camille est rentrée à minuit.","Camille gece yarısı eve döndü."]],
gaps:[["Karim ___ allé à la banque.","est",["a","es"],"Karim bankaya gitti.","aller, être alır: il est."],["Camille est ___ à huit heures.","partie",["parti","partir"],"Camille sekizde yola çıktı.","Kadın özne: partie."],["Je ___ arrivé en retard.","suis",["ai","est"],"Geç vardım.","arriver, être alır: je suis."],["Nous ___ mangé après l’examen.","avons",["sommes","êtes"],"Sınavdan sonra yemek yedik.","manger hareket bildirmez: avoir."],["Hugo et Tomasz sont ___ hier.","venus",["venu","venir"],"Hugo ve Tomasz dün geldi.","Çoğul özne: -s."]]},
{h:"Soru sormak: est-ce que, qu’est-ce que, pourquoi",p:"Evet/hayır sorusunda cümlenin başına est-ce que koyabilirsin; sıra değişmez. “Ne” için qu’est-ce que, “neden” için pourquoi dersin; cevap parce que ile gelir. Ünlüden önce que kısalır: est-ce qu’il, parce qu’elle.",t:[["Est-ce que tu viens ?","","Geliyor musun?"],["Qu’est-ce que tu lis ?","","Ne okuyorsun?"],["Pourquoi tu apprends le français ?","","Neden Fransızca öğreniyorsun?"],["Parce que je travaille ici.","","Çünkü burada çalışıyorum."]],ex:[["Est-ce que l’examen est difficile ?","Sınav zor mu?"],["Où est-ce que tu habites ?","Nerede oturuyorsun?"]],
gaps:[["___ tu comprends ?","Est-ce que",["Qu’est-ce que","Parce que"],"Anlıyor musun?","Evet/hayır sorusu: est-ce que."],["___ tu manges ? – Une pomme.","Qu’est-ce que",["Est-ce que","Pourquoi"],"Ne yiyorsun? – Bir elma.","Ne = qu’est-ce que."],["___ tu es fatigué ? – Parce que j’ai travaillé.","Pourquoi",["Qu’est-ce que","Où"],"Neden yorgunsun? – Çünkü çalıştım.","Cevap parce que: soru pourquoi."],["Je reste à la maison ___ je suis malade.","parce que",["pourquoi","est-ce que"],"Evde kalıyorum çünkü hastayım.","Neden bildirir: parce que."]]}]},
c:{title:"Sınavdan sonra",scene:"Herkes koridorda konuşuyor.",b:`J’apprends le français depuis six mois.|Altı aydır Fransızca öğreniyorum.
Est-ce que l’examen est difficile ?|Sınav zor mu?
Hugo est allé au travail à vélo.|Hugo işe bisikletle gitti.
Pourquoi tu apprends le français ?|Neden Fransızca öğreniyorsun?
Je ne comprends pas cette phrase.|Bu cümleyi anlamıyorum.
Nous sommes arrivés à neuf heures.|Dokuzda vardık.`,y:`Bir sorum var.|J’ai une question.|var = j’ai
Anlamıyorum.|Je ne comprends pas.|ne … pas
Hugo sinemaya gitti.|Hugo est allé au cinéma.|être + allé
Ne okuyorsun?|Qu’est-ce que tu lis ?;Tu lis quoi ?;Que lis-tu ?|qu’est-ce que`},
r:{title:"Sınav duyurusu",scene:"Kursun kapısında bir kâğıt asılı.",intro:"Bir duyuru okuyorsun. Önce bir kez baştan sona oku.",gloss:"salle=salon;pièce d’identité=kimlik;dictionnaire=sözlük;oral=sözlü sınav;résultats=sonuçlar",text:["Examen de français A1, vendredi 4 juin","L’examen commence à neuf heures dans la salle 12, au deuxième étage. Arrivez à huit heures et demie, s’il vous plaît.","Prenez un stylo bleu ou noir et une pièce d’identité. Vous ne pouvez pas écrire au crayon et vous ne pouvez pas utiliser de dictionnaire ou de téléphone.","L’oral est l’après-midi, à partir de deux heures. Il dure dix minutes.","Les résultats vont arriver par mail le 18 juin. Bon courage à tous !"],qs:`Öğrenciler kaçta gelmeli?|À 8 h 30|À 9 h 00;À 2 h 00|Arrivez à huit heures et demie, s’il vous plaît.
Sınav nerede?|Au deuxième étage|Au premier étage;Au douzième étage|L’examen commence à neuf heures dans la salle 12, au deuxième étage.
Neyle yazmalı?|Avec un stylo|Avec un crayon;Avec un ordinateur|Prenez un stylo bleu ou noir et une pièce d’identité.
Sözlü sınav ne kadar sürüyor?|Dix minutes|Deux heures;Trente minutes|Il dure dix minutes.
Sonuçlar nasıl gelecek?|Par mail|Par téléphone;Par la poste|Les résultats vont arriver par mail le 18 juin.`},
l:{title:"Bisiklet bayramı",scene:"Pazar sabahı. Sokaklar arabalara kapalı. Bayan Roche mavi bisikletinin yanında duruyor.",lines:`Madame Roche f2: Alors, Ceyda, cet examen ?|Ee Ceyda, sınav nasıldı?
Ceyda f: L’écrit, facile. Mais à l’oral, j’ai oublié le mot “chaîne” !|Yazılı kolaydı. Ama sözlüde “zincir” kelimesini unuttum!
Madame Roche f2: Toi ? Pour une question sur le vélo ?|Sen mi? Bisikletle ilgili bir soruda mı?
Ceyda f: Oui ! J’ai dit : “la chose noire du vélo”.|Evet! “Bisikletin siyah şeyi” dedim.
Karim m2: Bonjour ! Je suis venu avec quelque chose pour toi, Ceyda.|Merhaba! Sana bir şey getirdim Ceyda.
Ceyda f: Qu’est-ce que c’est ? Une lettre ?|Nedir bu? Mektup mu?
Karim m2: Un contrat. Pour un an, si tu veux.|Bir sözleşme. İstersen bir yıllık.
Ceyda f: Un an ? Oh, merci, Karim !|Bir yıl mı? Çok teşekkürler Karim!
Madame Roche f2: Bon. Moi aussi, je commence quelque chose aujourd’hui. Tenez mon sac.|Pekâlâ. Ben de bugün bir şeye başlıyorum. Çantamı tutun.
Ceyda f: Madame Roche ! Vous êtes partie sans nous !|Bayan Roche! Bizsiz yola çıktınız!`,qs:`Yazılı sınav nasılmış?|Facile|Difficile;Trop longue|1
Ceyda hangi kelimeyi unutmuş?|Chaîne|Vélo;Frein|1
Karim ne getirmiş?|Un contrat|Un gâteau;Un cadeau de sa femme|6
Sözleşme ne kadarlık?|Un an|Un mois;Six mois|6
Sonda kim bisikletle gidiyor?|Madame Roche|Karim;Ceyda|9`},
s:{title:"Sözlü sınav",scene:"Öğretmen karşında oturuyor ve sana sorular soruyor.",rep:`J’apprends le français depuis un an.|Bir yıldır Fransızca öğreniyorum.
Je ne comprends pas la question.|Soruyu anlamıyorum.
Vous pouvez répéter, s’il vous plaît ?|Tekrar edebilir misiniz lütfen?
Pourquoi vous apprenez le français ?|Neden Fransızca öğreniyorsunuz?
Hugo est allé au travail à vélo.|Hugo işe bisikletle gitti.`,me:"Öğrenci",other:"Öğretmen",g:"f2",role:`Bonjour ! Comment vous appelez-vous ?|Bonjour ! Je m’appelle Ceyda.|Selam ver, adının Ceyda olduğunu söyle.
Vous apprenez le français depuis quand ?|J’apprends le français depuis six mois.|Altı aydır öğrendiğini söyle.
Et pourquoi apprenez-vous le français ?|Parce que je travaille à Nantes.|Nantes'ta çalıştığın için olduğunu söyle.
Qu’est-ce que vous avez fait hier ?|Hier, j’ai étudié et j’ai regardé un film.|Dün ders çalıştığını ve film izlediğini söyle.
Vous préférez lire ou écrire ?|Vous pouvez répéter, s’il vous plaît ?|Tekrar etmesini rica et.`,own:["Dil öğrenme hikâyeni anlat. Yaklaşık 30 saniye konuş ve bunları söyle:",["Ne zamandan beri öğrendiğin","Neden öğrendiğin","Neyin kolay, neyin zor olduğu","Bu hafta ne yaptığın"],["J’apprends le français depuis …","Parce que …","… est facile / difficile.","Cette semaine, j’ai …"],"J’apprends le français depuis un an parce que je veux travailler en France. Lire est facile, mais écouter est difficile. Cette semaine, j’ai appris trente mots et j’ai écrit un mail. Hier, j’ai regardé un film français. Je n’ai pas tout compris, mais j’ai aimé !"]},
y:{title:"Neden Fransızca?",scene:"Yeni öğrenciler için bir duvar yazısı hazırlanıyor.",order:["Bonjour à tous !","Je m’appelle Ceyda et j’apprends le français depuis six mois.","J’apprends le français parce que je travaille ici.","Au début, je n’ai rien compris au téléphone !","Et vous, pourquoi apprenez-vous le français ?","Ceyda"],task:"Şimdi kendi hikâyeni yaz. En az 5 cümle, 30 kelime civarı.",points:["Selam ver","Ne zamandan beri öğrendiğini yaz","Neden öğrendiğini yaz (parce que …)","Bu hafta yaptığın bir şeyi yaz","Bir soru sor"],starts:["Bonjour à tous !","J’apprends le français depuis …","Parce que …","Cette semaine, j’ai …"],must:[["parce qu","Nedenini yazdın"],["depuis","depuis kullandın"]],sample:"Bonjour à tous !\n\nJe m’appelle Deniz et j’apprends le français depuis un an. J’étudie parce que ma sœur habite à Paris. Lire est facile, mais écrire est difficile. Cette semaine, j’ai appris vingt mots et j’ai fait tous mes devoirs.\n\nEt vous, est-ce que vous étudiez le soir ?\n\nDeniz"},
t:{scene:"Mavi bisiklet köprünün üstünde küçülüyor. Bayan Roche arkasına bile bakmıyor.",r:`Defne a treize ans et va au collège. Elle apprend l’anglais et un peu le français.|Defne hangi dilleri öğreniyor?|İngilizce ve Fransızca|İngilizce ve Almanca;Yalnız Fransızca
Hugo est arrivé en retard au cours parce qu’il a pris le bus.|Hugo neden geç kaldı?|Otobüse bindi.|Hastaydı.;Kötü uyudu.
Ouvrez vos livres à la page dix et écrivez cinq phrases dans votre cahier.|Nereye yazılacak?|Deftere|Kitaba;Tahtaya`,l:`m: Est-ce que l’examen est difficile ? ~f: Non, mais il est long.|Sınav nasıl?|Uzun|Zor;Kısa
f: Pourquoi tu apprends le turc ? ~m: Parce que ma femme est turque.|Adam neden Türkçe öğreniyor?|Karısı Türk.|Türkiye'de çalışıyor.;Türk müziğini seviyor.
f2: Camille est là ? ~m: Non, elle est partie à l’hôpital à huit heures.|Camille nereye gitti?|Hastaneye|Okula;Eve`,y:`Anlamıyorum.|Je ne comprends pas.
Fransızca öğreniyorum.|J’apprends le français.
Hugo eve döndü.|Hugo est rentré.;Hugo est rentré à la maison.;Hugo est rentré chez lui.`,s:`Soru sormak istediğini söyle (var …).|J’ai une question.
Birinden tekrar etmesini iste.|Vous pouvez répéter, s’il vous plaît ?;Vous pouvez répéter ?;Tu peux répéter ?;Tu peux répéter, s’il te plaît ?
Fransızca öğrendiğini söyle.|J’apprends le français.`}});
