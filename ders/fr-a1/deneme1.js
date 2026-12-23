E({n:1,title:"Yeni komşular",r:[
{t:["Bonjour ! Nous sommes la famille Duarte, vos nouveaux voisins. Je m’appelle Inès et mon mari s’appelle Rui. Nous sommes de Porto. Nous avons une fille, Marta : elle a neuf ans.","Nous habitons au quatrième étage, à côté de monsieur Gil. Dimanche, à six heures, nous faisons une fête dans le jardin. Il y a du gâteau pour tous et du jus pour les enfants. Vous pouvez venir !"],q:`Inès nereli?|De Porto|De Paris;De Nantes
Marta kim?|La fille d’Inès|La sœur d’Inès;La femme de Rui
Aile kaçıncı katta oturuyor?|Au quatrième|Au premier;Au neuvième
Parti ne zaman?|Dimanche à six heures|Dimanche à sept heures;Samedi à six heures`},
{t:["Bibliothèque du Marché. Nous sommes ouverts du mardi au vendredi, de neuf heures à sept heures. Le samedi, nous fermons à deux heures. Le dimanche et le lundi, la bibliothèque est fermée.","Les ordinateurs sont au premier étage. Vous ne pouvez pas manger ici et vous ne pouvez pas téléphoner. Il y a un café à côté de la porte."],q:`Kütüphane cumartesi kaçta kapanıyor?|À deux heures|À sept heures;À neuf heures
Pazartesi açık mı?|Hayır|Evet;Yalnız sabah
Bilgisayarlar nerede?|Au premier étage|Dans le café;À côté de la porte
Burada ne yasak?|Téléphoner|Lire;Prendre un ordinateur`},
{t:["Cher Paul, bonjour de la montagne ! Je suis ici avec mon frère. L’hôtel est petit, mais la chambre est très jolie. De la fenêtre, je vois la rivière.","Aujourd’hui, il pleut et il fait froid. Mon frère lit et moi, j’écris. Demain, nous allons nous promener à la campagne. Nous rentrons jeudi en train. À bientôt ! Élise"],q:`Élise kiminle tatilde?|Avec son frère|Avec Paul;Avec sa mère
Bugün hava nasıl?|Il pleut.|Il fait beau.;Il neige.
Élise bugün ne yapıyor?|Elle écrit.|Elle lit.;Elle se promène.
Eve neyle dönüyorlar?|En train|En bus;En voiture`}],
l:[{t:`Inès f: Bonjour ! C’est votre chat ?|Merhaba! Bu sizin kediniz mi?
Monsieur Gil m2: Oui, il s’appelle Charbon. Il est très gentil.|Evet, adı Charbon. Çok uysaldır.
Inès f: Il est très beau ! Il a quel âge ?|Çok güzel! Kaç yaşında?
Monsieur Gil m2: Il a six ans. Vous aussi, vous avez un animal ?|Altı yaşında. Sizin de hayvanınız var mı?
Inès f: Oui, un chien. Mais il n’aime pas les chats !|Evet, bir köpek. Ama kedileri sevmez!`,q:`Charbon kaç yaşında?|Six ans|Sept ans;Dix ans
Inès'in neyi var?|Un chien|Un chat;Un oiseau
Köpek neyi sevmiyor?|Les chats|Les enfants;L’eau`},
{t:`Serveur m: Bonsoir ! Qu’est-ce que vous prenez ?|İyi akşamlar! Ne alırsınız?
Élise f2: Je voudrais le poisson avec des pommes de terre, s’il vous plaît.|Patatesli balık istiyorum lütfen.
Serveur m: Désolé, il n’y a pas de poisson aujourd’hui. Nous avons du poulet ou du riz avec des légumes.|Üzgünüm, bugün balık yok. Tavuk ya da sebzeli pilav var.
Élise f2: Alors le riz. Et de l’eau, s’il vous plaît.|O zaman pilav. Bir de su lütfen.
Serveur m: Très bien.|Çok iyi.
Élise f2: Pardon, je peux payer par carte ?|Affedersiniz, kartla ödeyebilir miyim?
Serveur m: Oui, bien sûr.|Evet, elbette.`,q:`Bugün ne yok?|Du poisson|Du poulet;Du riz
Élise ne yiyor?|Du riz|Des pommes de terre;Du poulet
Ne içiyor?|De l’eau|Du vin;Du jus
Nasıl ödüyor?|Par carte|En argent liquide;Par téléphone`},
{t:`Paul m: Salut, Élise ! Tu es libre demain ?|Selam Élise! Yarın müsait misin?
Élise f2: Non, le matin, j’ai un examen et l’après-midi, je travaille.|Hayır, sabah sınavım var, öğleden sonra çalışıyorum.
Paul m: Et vendredi ?|Peki cuma?
Élise f2: Vendredi soir, c’est parfait. Où ?|Cuma akşamı harika. Nerede?
Paul m: À huit heures, devant le cinéma.|Sekizde sinemanın önünde.`,q:`Élise yarın sabah ne yapıyor?|Elle a un examen.|Elle travaille.;Elle se repose.
Hangi gün buluşuyorlar?|Vendredi|Jeudi;Demain
Nerede buluşuyorlar?|Devant le cinéma|Dans un café;À la gare`}],
y:`Kız kardeşim evli.|Ma sœur est mariée.
Bir çay istiyorum.|Je voudrais un thé.;Je voudrais un thé, s’il vous plaît.;Un thé, s’il vous plaît.
Banyo nerede?|Où est la salle de bains ?;La salle de bains est où ?
Bugün hava soğuk.|Aujourd’hui, il fait froid.;Il fait froid aujourd’hui.
Yarın çalışıyorum.|Demain, je travaille.;Je travaille demain.`,
m:{task:"Yeni komşuna kendini tanıtan bir mesaj yaz. En az 5 cümle, 30 kelime civarı.",points:["Adın ve nereli olduğun","Ailen","Evin","Komşuna bir soru"],must:[["m.appelle|mon (pré)?nom|\\bje suis\\b","Kendini tanıttın"],["mère|père|parents|frère|s(œ|oe)ur|mari|femme|fils|fille|enfant|famille","Ailenden söz ettin"]],sample:"Bonjour !\n\nJe m’appelle Deniz et je suis d’Ankara. Je suis marié et j’ai deux enfants. Nous habitons au premier étage. L’appartement est petit, mais très joli. Je travaille dans un bureau au centre-ville.\n\nVous aussi, vous avez des enfants ?\n\nDeniz"},
s:`Adını ve nereli olduğunu söyle: Deniz, Ankara.|Je m’appelle Deniz et je suis d’Ankara.;Je suis Deniz et je suis d’Ankara.
Bir kahve iste.|Un café, s’il vous plaît.;Je voudrais un café, s’il vous plaît.
Başının ağrıdığını söyle.|J’ai mal à la tête.
İstasyonun yerini sor.|Où est la gare ?;Où est la gare, s’il vous plaît ?
Cumartesi çalışmadığını söyle.|Samedi, je ne travaille pas.;Je ne travaille pas samedi.;Je ne travaille pas le samedi.
Ceketin fiyatını sor.|Combien coûte la veste ?;C’est combien, la veste ?;La veste coûte combien ?`});
