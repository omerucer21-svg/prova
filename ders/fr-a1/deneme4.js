E({n:4,title:"İşte ve evde",r:[
{t:["Chers collègues, lundi, notre directeur fête ses soixante ans ! Nous faisons une petite fête dans la grande salle à midi. Claire achète le cadeau : donnez cinq euros à Claire avant vendredi, s’il vous plaît.","Pour le repas, chacun apporte quelque chose : une salade, du fromage ou un gâteau. Le vin et l’eau sont déjà ici. Il ne sait rien, alors ne dites rien !"],q:`Kimin doğum günü?|Du directeur|De Claire;D’une collègue
Hediyeyi kim alıyor?|Claire|Le directeur;Tous les collègues
Herkes ne getiriyor?|Quelque chose à manger|De l’eau;Du vin
Parti ne zaman?|Lundi à midi|Vendredi à midi;Lundi soir`},
{t:["Magasin de chaussures Pas à Pas cherche une vendeuse ou un vendeur pour trois jours par semaine : le jeudi, le vendredi et le samedi. Vous commencez à neuf heures et demie et vous finissez à six heures.","Vous devez être gentil avec les clients et parler un peu anglais. Vous pouvez commencer le premier octobre. Envoyez un mail ou venez au magasin, rue de la Mairie."],q:`Hangi gün çalışılmıyor?|Le mercredi|Le jeudi;Le samedi
İş kaçta başlıyor?|À 9 h 30|À 6 h 00;À 10 h 00
Hangi dil gerekli?|Un peu d’anglais|Un peu de turc;Beaucoup d’espagnol
İşe ne zaman başlanabilir?|En octobre|En septembre;En janvier`},
{t:["Salut maman ! Je suis dans mon nouvel appartement depuis samedi. Il est au troisième étage. J’ai une cuisine, une chambre et un salon, mais je n’ai pas de jardin.","Papa et Luc ont porté le canapé : maintenant, papa a mal au dos ! La vieille armoire est trop grande et je vais vendre cette armoire. Dimanche, je cuisine pour vous. Vous venez à midi ? Julie"],q:`Julie ne zamandan beri yeni evinde?|Depuis samedi|Depuis dimanche;Depuis lundi
Evde ne yok?|Un jardin|Un salon;Une cuisine
Babasının neresi ağrıyor?|Le dos|Le bras;La jambe
Julie dolabı ne yapacak?|Elle va vendre l’armoire.|Elle va porter l’armoire.;Elle va donner l’armoire à Luc.`}],
l:[{t:`Claire f: Marc, quel cadeau est-ce qu’on achète pour le directeur ?|Marc, müdüre ne hediye alıyoruz?
Marc m2: Un livre ?|Kitap?
Claire f: Il a mille livres ! Il aime la musique ?|Bin tane kitabı var! Müzik sever mi?
Marc m2: Oui, il joue de la guitare.|Evet, gitar çalıyor.
Claire f: Alors deux billets pour un concert !|O zaman konsere iki bilet!
Marc m2: Bonne idée ! C’est combien ?|İyi fikir! Ne kadar?
Claire f: Quarante euros les deux.|İkisi kırk avro.`,q:`Neden kitap almıyorlar?|Il a beaucoup de livres.|Il n’aime pas lire.;Les livres sont chers.
Müdür ne yapıyor?|Il joue de la guitare.|Il chante.;Il danse.
İki bilet toplam ne kadar?|40 euros|14 euros;80 euros`},
{t:`Cliente f2: Bonjour, je cherche des chaussures noires pour le travail.|Merhaba, iş için siyah ayakkabı arıyorum.
Vendeur m: Bien sûr. Vous faites quelle pointure ?|Elbette. Kaç numara giyiyorsunuz?
Cliente f2: Du trente-huit.|Otuz sekiz.
Vendeur m: Voilà. Vous pouvez essayer.|Buyurun. Deneyebilirsiniz.
Cliente f2: Elles sont belles, mais trop petites.|Güzeller ama fazla küçükler.
Vendeur m: J’ai le trente-neuf, mais seulement en marron.|Otuz dokuzu var ama yalnız kahverengi.
Cliente f2: Marron ? Non, merci. Bonne journée !|Kahverengi mi? Hayır, teşekkürler. İyi günler!`,q:`Kadın ne renk ayakkabı arıyor?|Noir|Marron;Blanc
Denediği ayakkabının sorunu ne?|Elles sont petites.|Elles sont chères.;Elles sont vieilles.
39 numara hangi renkte var?|Marron|Noir;Rouge
Kadın ne alıyor?|Hiçbir şey|Siyah ayakkabı;Kahverengi ayakkabı`},
{t:`Julie f: Allô, monsieur Petit ? Il n’y a pas d’eau chaude chez moi.|Alo, Bay Petit? Evimde sıcak su yok.
Monsieur Petit m2: Depuis quand ?|Ne zamandan beri?
Julie f: Depuis ce matin.|Bu sabahtan beri.
Monsieur Petit m2: Je peux venir demain, à huit heures.|Yarın sekizde gelebilirim.
Julie f: Demain matin, je travaille. L’après-midi ?|Yarın sabah çalışıyorum. Öğleden sonra?
Monsieur Petit m2: Alors à quatre heures. Votre numéro, s’il vous plaît ?|O zaman dörtte. Numaranız lütfen?
Julie f: 06 30 15 70 22.|06 30 15 70 22.`,q:`Sorun ne?|Sıcak su yok|Elektrik yok;Kapı açılmıyor
Bay Petit kaçta geliyor?|À quatre heures|À huit heures;À midi
Bay Petit ondan ne istiyor?|Son numéro|Son nom;Son argent`}],
y:`Bir ofiste çalışıyorum.|Je travaille dans un bureau.
Bu ayakkabılar fazla pahalı.|Ces chaussures sont trop chères.
Beklemem gerekiyor.|Je dois attendre.
Sırtım ağrıyor.|J’ai mal au dos.
Gitar çalıyorum.|Je joue de la guitare.`,
m:{task:"Annene ya da bir arkadaşına yeni evini anlatan bir mesaj yaz. En az 5 cümle, 30 kelime civarı.",points:["Evin nerede ve kaçıncı katta","Odaları","Evde ne yok","Birini davet et ve bir soru sor"],must:[["il y a|j.ai|pièce|chambre|cuisine","Evini anlattın"],["n.y a pas|n.ai pas|\\bpas de\\b|\\bpas d.","Neyin olmadığını yazdın"]],sample:"Bonjour maman !\n\nJ'habite dans mon nouvel appartement depuis vendredi. Il est au deuxième étage, près de la gare. Il y a deux chambres et une petite cuisine. Je n’ai pas de canapé, mais j’ai une grande table. Samedi, je fais un gâteau.\n\nTu peux venir à trois heures ?\n\nDeniz"},
s:`Siyah ayakkabı aradığını söyle.|Je cherche des chaussures noires.
Dokuzda işe başladığını söyle.|Je commence à neuf heures.;Je commence à travailler à neuf heures.
Kartla ödeyip ödeyemeyeceğini sor.|Je peux payer par carte ?;Est-ce que je peux payer par carte ?
Yarın müzeyi gezeceğini söyle.|Demain, je vais visiter le musée.;Je vais visiter le musée demain.
Birinin doğum gününü kutla.|Bon anniversaire !
Asansör olup olmadığını sor.|Il y a un ascenseur ?;Est-ce qu’il y a un ascenseur ?`});
