K({k:"city",name:"Şehir ve yerler",story:"Görüşme günü. Ceyda atölyenin adresini biliyor ama Liman Sokağı haritada iki tane! Bu konuda yol sormayı ve bir yerin nerede olduğunu söylemeyi öğreneceksin.",
can:["Kısa bir yol tarifini anlarsın.","Sokakta yol anlatan birini anlarsın.","Yol sorar, bir yeri tarif edersin.","Mahalleni anlatan kısa bir mesaj yazarsın."],
w:`Şehirde neler var?|Ceyda tramvay penceresinden bakıyor.
la ville|şehir|Nantes est une belle ville.|Nantes güzel bir şehir.
la rue|sokak, cadde|J’habite dans une petite rue.|Küçük bir sokakta oturuyorum.
la place|meydan; yer|Le café est sur la place.|Kafe meydanda.
le centre-ville|şehir merkezi|Le centre-ville est joli.|Şehir merkezi hoş.
la banque|banka|La banque ferme à cinq heures.|Banka beşte kapanıyor.
la pharmacie|eczane|Je cherche une pharmacie.|Bir eczane arıyorum.
la poste|postane|La poste est fermée.|Postane kapalı.
un hôpital|hastane|Camille travaille dans un hôpital.|Camille bir hastanede çalışıyor.
une église|kilise|Il y a une église sur la place.|Meydanda bir kilise var.
le musée|müze|Le musée est gratuit aujourd’hui.|Müze bugün ücretsiz.
le parc|park|On mange dans le parc ?|Parkta mı yiyelim?
la mairie|belediye binası|La mairie est très vieille.|Belediye binası çok eski.
le pont|köprü|Le pont est long.|Köprü uzun.
la bibliothèque|kütüphane|Tomasz travaille à la bibliothèque.|Tomasz kütüphanede çalışıyor.

Nerede tam olarak?|Haritada iki Liman Sokağı var.
à droite|sağda, sağa|La poste est à droite.|Postane sağda.
à gauche|solda, sola|Tournez à gauche.|Sola dönün.
tout droit|dümdüz|Continuez tout droit.|Dümdüz devam edin.
près de|yakınında|J’habite près de la gare.|Garın yakınında oturuyorum.
loin de|uzağında|C’est loin de l’hôtel.|Otelden uzak.
devant|önünde|Le vélo est devant la porte.|Bisiklet kapının önünde.
derrière|arkasında|Le parc est derrière l’église.|Park kilisenin arkasında.
à côté de|yanında|La banque est à côté de la poste.|Banka postanenin yanında.
en face de|karşısında|Le musée est en face de la mairie.|Müze belediyenin karşısında.
entre|arasında|Le café est entre la banque et la poste.|Kafe bankayla postanenin arasında.
jusqu’à|-e kadar|Continuez jusqu’à la place.|Meydana kadar devam edin.
là-bas|orada|Le pont est là-bas.|Köprü orada.
premier|birinci, ilk|J’habite au premier étage.|Birinci katta oturuyorum.
deuxième|ikinci|C’est la deuxième rue à droite.|Sağdan ikinci sokak.

Affedersiniz!|Ceyda bir yaya durduruyor.
pardon|pardon, affedersiniz|Pardon, où est le musée ?|Affedersiniz, müze nerede?
excusez-moi|affedersiniz|Excusez-moi, je cherche la gare.|Affedersiniz, garı arıyorum.
désolé|üzgünüm|Désolé, je ne sais pas.|Üzgünüm, bilmiyorum.
bien sûr|elbette|Oui, bien sûr !|Evet, elbette!
aller|gitmek|Je voudrais aller au musée.|Müzeye gitmek istiyorum.
chercher|aramak|Vous cherchez une rue ?|Bir sokak mı arıyorsunuz?
trouver|bulmak|Je ne trouve pas la rue.|Sokağı bulamıyorum.
demander|sormak; istemek|On peut demander à un policier.|Bir polise sorabiliriz.
à pied|yürüyerek|Je vais au cours à pied.|Kursa yürüyerek gidiyorum.
le plan|şehir planı|Vous avez un plan de la ville ?|Şehir planınız var mı?
le restaurant|restoran|Ce restaurant est très bon.|Bu restoran çok iyi.
le cinéma|sinema|On va au cinéma ce soir ?|Bu akşam sinemaya gidelim mi?
le village|köy|C’est un petit village.|Küçük bir köy.`,
g:{title:"aller ve du, au",scene:"Ceyda yolu soracak, sonra da anlatacak.",rules:[
{h:"Müzeye gidiyorum: aller, au, à la",p:"aller en sık kullanılan düzensiz fiildir: je vais, tu vas. “-e” ve “-de” için à dersin. À + le birleşip au olur, à + les aux; à la ve à l' değişmez.",t:[["je vais","","gidiyorum"],["tu vas","","gidiyorsun"],["il / elle / on va","","gidiyor / gidiyoruz"],["nous allons","","gidiyoruz"],["vous allez","","gidiyorsunuz"],["ils vont","","gidiyorlar"]],ex:[["Je vais au marché.","Pazara gidiyorum."],["On va à la bibliothèque ?","Kütüphaneye gidelim mi?"]],
gaps:[["Je ___ à la poste.","vais",["vas","va"],"Postaneye gidiyorum.","Je: vais."],["Nous ___ au cinéma.","allons",["allez","vont"],"Sinemaya gidiyoruz.","Nous: allons."],["Camille va ___ musée.","au",["à la","à le"],"Camille müzeye gidiyor.","à + le = au."],["Tu vas ___ pharmacie ?","à la",["au","à l'"],"Eczaneye mi gidiyorsun?","pharmacie dişil: à la."],["Vous allez ___ hôpital ?","à l'",["au","à la"],"Hastaneye mi gidiyorsunuz?","Ünlü sesten önce: à l'."]]},
{h:"Bankanın yanında: à côté de la banque",p:"Yer söylerken être ile près de, à côté de, en face de kullanılır. De + le birleşip du olur, de + les ise des; de la ve de l' değişmez. Devant, derrière ve entre'den sonra de gelmez.",t:[["à côté du parc","","parkın yanında"],["à côté de la banque","","bankanın yanında"],["à côté de l’église","","kilisenin yanında"],["devant le musée","","müzenin önünde"]],ex:[["Le café est en face du cinéma.","Kafe sinemanın karşısında."],["La poste est derrière l’église.","Postane kilisenin arkasında."]],
gaps:[["La banque est à côté ___ musée.","du",["de la","de le"],"Banka müzenin yanında.","de + le = du."],["J’habite près ___ gare.","de la",["du","la"],"Garın yakınında oturuyorum.","gare dişil: de la."],["Le parc est derrière ___ mairie.","la",["de la","du"],"Park belediyenin arkasında.","derrière'den sonra de gelmez."],["L’hôtel est en face ___ église.","de l'",["du","de la"],"Otel kilisenin karşısında.","Ünlüden önce: de l'."]]}]},
c:{title:"Yol tarifi",scene:"Ceyda yolu tekrar ediyor.",b:`Excusez-moi, où est la poste ?|Affedersiniz, postane nerede?
Je vais au musée à pied.|Müzeye yürüyerek gidiyorum.
La banque est à côté du cinéma.|Banka sinemanın yanında.
Continuez tout droit jusqu’à la place.|Meydana kadar dümdüz devam edin.
Il y a une pharmacie près d’ici ?|Buraya yakın bir eczane var mı?
C’est la deuxième rue à gauche.|Soldan ikinci sokak.`,y:`Müze nerede?|Où est le musée ?;Le musée est où ?|Où est …
Kütüphaneye gidiyorum.|Je vais à la bibliothèque.|je vais à la …
Kafe bankanın karşısında.|Le café est en face de la banque.|en face de …
Sinemaya gidiyoruz.|On va au cinéma.;Nous allons au cinéma.|à + le = au`},
r:{title:"Karim'in tarifi",scene:"Karim atölyenin yolunu mesajla göndermiş.",intro:"Bir yol tarifi okuyorsun. Önce bir kez baştan sona oku.",gloss:"tramway=tramvay;prenez=binin;traversez=karşıya geçin;atelier=atölye;vert=yeşil",text:["Bonjour Ceyda,","Attention, il y a deux rues du Port à Nantes ! L’atelier n’est pas au centre-ville, il est sur l’île.","Prenez le tramway jusqu’à la place de la mairie. Traversez le pont à pied. Après le pont, il y a une église. Continuez tout droit et tournez à droite dans la deuxième rue.","L’atelier est entre une boulangerie et une pharmacie. La porte est verte.","À cet après-midi ! Karim"],qs:`Nantes'ta kaç tane Liman Sokağı var?|Deux|Une;Trois|Attention, il y a deux rues du Port à Nantes !
Atölye nerede?|Sur l’île|Au centre-ville;Près de la gare|L’atelier n’est pas au centre-ville, il est sur l’île.
Köprüden nasıl geçiliyor?|À pied|En tramway;En bus|Traversez le pont à pied.
Hangi sokağa dönülüyor?|La deuxième à droite|La première à droite;La deuxième à gauche|Continuez tout droit et tournez à droite dans la deuxième rue.
Atölyenin yanında ne var?|Une boulangerie|Une école;Une banque|L’atelier est entre une boulangerie et une pharmacie.`},
l:{title:"Yanlış sokak",scene:"Saat ikiye çeyrek var. Ceyda mesajı okumadan yola çıkmış.",lines:`Ceyda f: Excusez-moi, madame ! Je cherche la rue du Port.|Affedersiniz hanımefendi! Liman Sokağı'nı arıyorum.
Dame f2: C’est ici, la rue du Port.|Liman Sokağı burası.
Ceyda f: Mais je ne trouve pas l’atelier vélo.|Ama bisiklet atölyesini bulamıyorum.
Dame f2: Ah, l’atelier de Karim ? Il est sur l’île !|Ha, Karim'in atölyesi mi? O adada!
Ceyda f: Oh non ! C’est loin d’ici ?|Eyvah! Buradan uzak mı?
Dame f2: Non, dix minutes à pied. Vous voyez le pont, là-bas ?|Hayır, yürüyerek on dakika. Şuradaki köprüyü görüyor musunuz?
Ceyda f: Oui, derrière la bibliothèque.|Evet, kütüphanenin arkasında.
Dame f2: Voilà. Après le pont, c’est la deuxième rue à droite.|İşte o. Köprüden sonra sağdan ikinci sokak.
Ceyda f: La deuxième à droite. Merci beaucoup, madame !|Sağdan ikinci. Çok teşekkürler hanımefendi!
Dame f2: De rien. Et bonjour à Karim !|Rica ederim. Karim'e de selam!`,qs:`Ceyda ne arıyor?|L’atelier vélo|La gare;La bibliothèque|2
Atölye nerede?|Sur l’île|Dans cette rue;Derrière l’église|3
Yürüyerek kaç dakika?|Dix|Deux;Six|5
Köprü nerede?|Derrière la bibliothèque|Devant la mairie;À côté du parc|6
Köprüden sonra hangi sokak?|La deuxième à droite|La deuxième à gauche;La première à droite|7`},
s:{title:"Yol sor",scene:"Yeni bir şehirdesin. Birini durduruyorsun.",rep:`Excusez-moi, je cherche la gare.|Affedersiniz, garı arıyorum.
C’est loin d’ici ?|Buradan uzak mı?
Tournez à droite après le pont.|Köprüden sonra sağa dönün.
Je vais au musée à pied.|Müzeye yürüyerek gidiyorum.
La poste est en face du parc.|Postane parkın karşısında.`,me:"Turist",other:"Yaya",g:"m2",role:`Bonjour ! Vous cherchez quelque chose ?|Oui, je cherche le musée.|Evet de, müzeyi aradığını söyle.
Le musée ? C’est à côté de la mairie.|C’est loin d’ici ?|Buradan uzak olup olmadığını sor.
Non, cinq minutes à pied. Continuez tout droit.|Tout droit jusqu’à la place ?|Meydana kadar dümdüz mü, diye sor.
Oui, et après, tournez à gauche.|D’accord, à gauche. Merci beaucoup !|Tamam, sola de ve çok teşekkür et.
De rien. Vous allez aussi au parc ?|Non, je vais à la bibliothèque après.|Hayır de, sonra kütüphaneye gittiğini söyle.`,own:["Mahalleni anlat. Yaklaşık 30 saniye konuş ve bunları söyle:",["Nerede oturduğun","Yakınında ne olduğu","Bir yerin tam konumu","Nereye yürüyerek gittiğin"],["J’habite …","Près de chez moi, il y a …","La banque est à côté de …","Je vais … à pied."],"J’habite à Ankara, dans une petite rue. Près de l’appartement, il y a un parc et une boulangerie. La boulangerie est en face de la banque. Je vais au supermarché à pied. Le cinéma est loin, au centre-ville."]},
y:{title:"Mahallen",scene:"Defne ablasının nerede yaşadığını merak ediyor.",order:["Salut Defne !","J’habite près du centre-ville.","Dans la rue, il y a une boulangerie et une petite place.","Le parc est derrière l’église.","Je vais au cours à pied. Et toi, tu vas à l’école en bus ?","Ceyda"],task:"Şimdi kendi mahalleni yaz. En az 5 cümle, 30 kelime civarı.",points:["Selam ver","Nerede oturduğunu yaz","Yakındaki iki yeri yaz","Birinin konumunu yaz (yanında, karşısında …)","Bir soru sor"],starts:["Salut !","J’habite …","Il y a …","… est à côté de …","Je vais …"],must:[["près d|à côté d|en face d|devant|derrière|entre","Bir yerin konumunu yazdın"],["\\bvais\\b|\\bva\\b|allons","aller fiilini kullandın"]],sample:"Salut Tomasz !\n\nJ'habite près de la gare. Dans la rue, il y a une pharmacie et un petit restaurant. La pharmacie est à côté de la poste. Le parc est en face de l’église. Je vais au supermarché à pied.\n\nEt toi, tu habites au centre-ville ?\n\nDeniz"},
t:{scene:"Ceyda görüşmeye tam zamanında yetişti.",r:`Le musée est en face de la mairie, à côté d’un petit parc.|Müzenin yanında ne var?|Un parc|La mairie;Une banque
Pour aller à la poste, continuez tout droit et tournez à gauche après le pont.|Köprüden sonra ne tarafa?|À gauche|À droite;Tout droit
Tomasz va à la bibliothèque le matin et au cinéma le soir.|Tomasz akşam nereye gidiyor?|Au cinéma|À la bibliothèque;Au musée`,l:`f: Pardon, la pharmacie, c’est loin ? ~m: Non, c’est là, à droite.|Eczane nerede?|Sağda|Solda;Uzakta
m: Tu vas où ? ~f: À la banque et après au marché.|Kadın önce nereye gidiyor?|Bankaya|Pazara;Postaneye
f2: Où est le restaurant ? ~m: Entre le cinéma et l’église.|Restoran nerede?|Sinemayla kilisenin arasında|Sinemanın arkasında;Kilisenin karşısında`,y:`Banka nerede?|Où est la banque ?;La banque est où ?
Müzeye gidiyorum.|Je vais au musée.
Postane sağda.|La poste est à droite.`,s:`Eczaneyi aradığını söyle.|Je cherche la pharmacie.;Je cherche une pharmacie.
Sinemaya gittiğini söyle.|Je vais au cinéma.
Kafenin bankanın yanında olduğunu söyle.|Le café est à côté de la banque.`}});
