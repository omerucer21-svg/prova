K({k:"food",name:"Yemek ve mutfak",story:"Ceyda bu kez nöbet tutmuyor, tuzak kuruyor: pazar gecesi kapının önüne bir tabak kek ve bir termos kahve bırakıyor. Sabah tabak boş, yanında da bir tarif var. Bu konuda yemek tarif etmeyi, restoranda sipariş vermeyi ve “onu, ondan” demeyi öğreneceksin.",
can:["Bir yemek tarifini anlarsın.","Restorandaki bir konuşmayı anlarsın.","Sipariş verir, bir yemeğin nasıl yapıldığını anlatırsın.","Bir arkadaşına tarif yazarsın."],
w:`Sofra kuruluyor|Çekmecede beş çatal, üç bıçak var. Masada sekiz kişi.
le repas|öğün, yemek|Le repas est à huit heures.|Yemek sekizde.
une assiette|tabak|Il y a une assiette vide devant la porte.|Kapının önünde boş bir tabak var.
le verre|bardak; cam|Je voudrais un verre d’eau.|Bir bardak su istiyorum.
la tasse|fincan|Karim boit une tasse de thé.|Karim bir fincan çay içiyor.
la bouteille|şişe|La bouteille est sur la table.|Şişe masanın üstünde.
le couteau|bıçak|Ce couteau est très bon pour le pain.|Bu bıçak ekmek için çok iyi.
la fourchette|çatal|Je n’ai pas de fourchette.|Çatalım yok.
la cuillère|kaşık|Une cuillère de sucre, pas plus !|Bir kaşık şeker, fazlası yok!
la casserole|tencere|Il y a de la soupe dans la casserole.|Tencerede çorba var.
la poêle|tava|Mets du beurre dans la poêle.|Tavaya tereyağı koy.
plein|dolu|Le frigo est plein.|Buzdolabı dolu.
apporter|getirmek|Tu peux apporter le pain ?|Ekmeği getirebilir misin?

Tarif|M.'nin tarifi yağ lekeleriyle dolu, sayılar zor okunuyor.
la recette|yemek tarifi|C’est la recette de ma mère.|Bu annemin tarifi.
couper|kesmek|Il faut couper les légumes.|Sebzeleri kesmek gerekiyor.
mélanger|karıştırmak|Tu dois mélanger les œufs et le lait.|Yumurtayla sütü karıştırman gerekiyor.
ajouter|eklemek|On peut ajouter du sel.|Tuz eklenebilir.
goûter|tadına bakmak|Je peux goûter la sauce ?|Sosun tadına bakabilir miyim?
une huile|yağ (sıvı)|Cette huile vient de Turquie.|Bu yağ Türkiye'den geliyor.
la farine|un|Il faut un kilo de farine.|Bir kilo un gerekiyor.
un oignon|soğan|Coupe un oignon, s’il te plaît.|Bir soğan kes lütfen.
un ail|sarımsak|Cette soupe sent l’ail.|Bu çorba sarımsak kokuyor.
la carotte|havuç|Moka n’aime pas la carotte.|Moka havuç sevmez.
le champignon|mantar|Ce champignon est dangereux !|Bu mantar tehlikeli!
le citron|limon|Un thé au citron, s’il vous plaît.|Limonlu bir çay lütfen.
la cerise|kiraz|Il y a une cerise sur le gâteau.|Pastanın üstünde bir kiraz var.
la soupe|çorba|La soupe est très chaude.|Çorba çok sıcak.

Lokantada|Karim'in doğum günü, hesap ortak.
commander|sipariş etmek|Vous êtes prêts à commander ?|Sipariş vermeye hazır mısınız?
le plat|yemek, tabak (menüde)|Le plat du jour, c’est du poisson.|Günün yemeği balık.
le jambon|jambon|Karim ne mange pas de jambon.|Karim jambon yemez.
le bœuf|sığır eti|Le bœuf est avec des carottes.|Sığır eti havuçla geliyor.
le dessert|tatlı|Et comme dessert ?|Peki tatlı olarak?
la glace|dondurma; buz|Une glace au chocolat pour Noé.|Noé'ye çikolatalı bir dondurma.
la carte des vins|şarap menüsü|Vous avez la carte des vins ?|Şarap menünüz var mı?
le pourboire|bahşiş|Hugo laisse toujours un pourboire.|Hugo hep bahşiş bırakır.
délicieux|lezzetli|Ce gâteau est délicieux.|Bu kek çok lezzetli.
plutôt|daha ziyade, oldukça|Je vais prendre plutôt du poisson.|Ben daha çok balık alayım.`,
g:{title:"le, la, les, en ve coupe, ajoutez",scene:"Ceyda tarifi yüksek sesle okuyor, Camille karıştırıyor.",rules:[
{h:"Onu, onları, ondan: le, la, les, en",p:"Belli bir şeyin yerine le (eril), la (dişil), l' (ünlüden önce), les (çoğul) gelir: La soupe ? Je la goûte. Du, de la, des ya da bir sayıyla söylenen şeyin yerine en gelir: Du pain ? J’en veux. Bu kelimeler fiilin önünde durur. İki fiil varsa ikincinin önüne geçer: Je vais la goûter.",t:[["Le gâteau ? Je le mange.","Keki mi? Onu yiyorum."],["La recette ? Je l’ai.","Tarif mi? Bende."],["Les carottes ? Je les coupe.","Havuçlar mı? Onları kesiyorum."],["Du sel ? J’en ajoute.","Tuz mu? Ekliyorum (ondan)."],["Des œufs ? J’en ai trois.","Yumurta mı? Üç tane var."]],ex:[["Cette glace, je la prends !","Bu dondurmayı alıyorum!"],["Du café ? Merci, je n’en bois pas.","Kahve mi? Teşekkürler, içmiyorum."]],
gaps:[["La soupe ? Je ___ mange chaude.","la",["le","en"],"Çorba mı? Onu sıcak içerim.","Belli, dişil, tekil: la."],["Les champignons, tu ___ aimes ?","les",["en","le"],"Mantarları sever misin?","Belli, çoğul: les."],["Du pain ? Oui, j’___ veux bien.","en",["le","les"],"Ekmek mi? Evet, isterim.","du pain → en."],["Combien d’oignons ? Il y ___ a deux.","en",["les","le"],"Kaç soğan? İki tane var.","Sayıyla: en."],["Le dessert ? Nous allons ___ commander.","le",["la","en"],"Tatlıyı mı? Onu sipariş edeceğiz.","İkinci fiilin önünde: le commander."]]},
{h:"Kes, ekleyin: coupe, ajoutez",p:"Tarif verirken emir kullanılır, özne düşer. Tu ile -er fiillerinde sondaki -s de düşer: tu coupes → Coupe ! Vous ile -ez gelir: Coupez ! Düzensizler: mettre → mets, mettez; faire → fais, faites. Olumluda zamir fiilin arkasına bağlanır: Goûte-la ! Olumsuzda öne döner: Ne la goûte pas !",t:[["coupe / coupez","","kes / kesin"],["mets / mettez","","koy / koyun"],["prends / prenez","","al / alın"],["fais / faites","","yap / yapın"]],ex:[["Mélange la farine et les œufs.","Unla yumurtayı karıştır."],["N’ajoutez pas trop de sel.","Fazla tuz eklemeyin."]],
gaps:[["Camille, ___ les carottes, s’il te plaît.","coupe",["coupes","couper"],"Camille, havuçları kes lütfen.","tu, -er fiili: -s düşer."],["Madame, ___ la sauce !","goûtez",["goûte","goûter"],"Hanımefendi, sosun tadına bakın!","vous: -ez."],["___ l’eau dans la casserole, Hugo.","Mets",["Met","Mettre"],"Suyu tencereye koy Hugo.","mettre, tu: mets."],["Le citron ? Coupe-___ en deux.","le",["la","en"],"Limonu mu? Onu ikiye kes.","Olumluda arkada: coupe-le."]]}]},
c:{title:"Mutfakta emirler",scene:"Camille şef, geri kalan herkes çırak.",b:`Coupe les oignons et mets l’huile.|Soğanları kes ve yağı koy.
Ajoutez un verre de lait à la farine.|Una bir bardak süt ekleyin.
Cette recette, je l’ai trouvée ce matin.|Bu tarifi bu sabah buldum.
Du sucre ? Non, je n’en prends pas.|Şeker mi? Hayır, almıyorum.
Je voudrais commander le plat du jour.|Günün yemeğini sipariş etmek istiyorum.
Le repas était délicieux, merci beaucoup.|Yemek çok lezzetliydi, çok teşekkürler.`,y:`Çorba mı? Onun tadına bakıyorum.|La soupe ? Je la goûte.|la + fiil
Tuz ekle.|Ajoute du sel.;Ajoute le sel.|tu: ajoute
Bir bardak su, lütfen.|Un verre d’eau, s’il vous plaît.;Un verre d’eau, s’il te plaît.|un verre de
Elma mı? Üç tane alıyorum.|Des pommes ? J’en prends trois.;Les pommes ? J’en prends trois.|en + sayı`},
r:{title:"M.'nin tarifi",scene:"Boş tabağın altından çıkan kâğıt. Yazı büyük ve eğri.",intro:"Tarifi oku. M. neden bu tarifi yolluyor?",gloss:"beurre=tereyağı;pâte=hamur;cuire=pişmek;pincée=tutam;ouvrier=işçi;port=liman",text:["Mademoiselle,","Merci pour le gâteau. Je l’ai mangé à cinq heures et demie, assis sur le trottoir. Il était bon, mais il y avait trop de sucre. Voici une vraie recette d’ici. Nous la faisions au port, le matin, pour les ouvriers.","Mélangez 250 grammes de farine et deux œufs dans une grande assiette. Ajoutez lentement un demi-litre de lait et une pincée de sel. Attendez une heure. C’est long, je sais, mais ne vous dépêchez pas !","Mettez un peu de beurre dans la poêle. Elle doit être très chaude. Versez une petite tasse de pâte. Après une minute, tournez la crêpe. Mangez-la tout de suite, avec du citron. Du chocolat ? N’en mettez pas, c’est pour les touristes.","Le café était parfait. La semaine prochaine, j’en veux bien deux tasses. M."],qs:`M. keki nasıl bulmuş?|Trop sucré|Trop petit;Délicieux|Il était bon, mais il y avait trop de sucre.
M. bu tarifi nereden biliyor?|Du port|De sa mère;D’un restaurant|Nous la faisions au port, le matin, pour les ouvriers.
Süt ekledikten sonra ne yapmalı?|Bir saat beklemeli|Hemen pişirmeli;Şeker koymalı|Attendez une heure.
M. krepi neyle yer?|Avec du citron|Avec du chocolat;Avec du beurre|Mangez-la tout de suite, avec du citron.
M. gelecek hafta ne istiyor?|Daha çok kahve|Yeni bir kek;Bir tabak çorba|j’en veux bien deux tasses`},
l:{title:"Karim'in doğum günü",scene:"Küçük bir balık lokantası, yan masada büyük bir gürültü.",lines:`Serveur m: Bonsoir ! Vous avez choisi ?|İyi akşamlar! Seçtiniz mi?
Karim m2: Oui. Pour moi, le bœuf aux carottes.|Evet. Bana havuçlu sığır eti.
Serveur m: Désolé, nous n’en avons plus.|Üzgünüm, kalmadı.
Karim m2: Oh. Alors le plat du jour. Il y a du jambon dedans ?|Ya. O zaman günün yemeği. İçinde jambon var mı?
Serveur m: Non, c’est du poisson avec des champignons.|Hayır, mantarlı balık.
Ceyda f: Je le prends aussi. Et une bouteille d’eau, s’il vous plaît.|Onu ben de alıyorum. Bir şişe de su lütfen.
Serveur m: Très bien. Vous voulez la carte des vins ?|Çok iyi. Şarap menüsünü ister misiniz?
Karim m2: Non, merci, nous n’en buvons pas.|Hayır, teşekkürler, içmiyoruz.
Ceyda f: Et le dessert, vous pouvez l’apporter avec une bougie ? C’est son anniversaire !|Tatlıyı da mumla getirebilir misiniz? Bugün onun doğum günü!
Karim m2: Ceyda, non ! Tout le monde me regarde !|Ceyda, hayır! Herkes bana bakıyor!`,qs:`Karim önce ne istiyor?|Du bœuf|Du poisson;Du jambon|1
Bu yemek neden gelmiyor?|Bitmiş|Çok pahalı;İçinde jambon var|2
Günün yemeğinde ne var?|Des champignons|Des carottes;Du jambon|4
Ne içiyorlar?|De l’eau|Du vin;Du café|5
Ceyda tatlıyı nasıl istiyor?|Avec une bougie|Avec une glace;Avec du citron|8`},
s:{title:"Sipariş ver",scene:"Bir lokantadasın, garson masana geliyor.",rep:`Je voudrais commander, s’il vous plaît.|Sipariş vermek istiyorum lütfen.
Je prends le plat du jour.|Günün yemeğini alıyorum.
Du pain ? Oui, j’en veux bien.|Ekmek mi? Evet, isterim.
La soupe est délicieuse.|Çorba çok lezzetli.
Coupe les légumes et ajoute de l’huile.|Sebzeleri kes ve yağ ekle.`,me:"Müşteri",other:"Garson",g:"f2",role:`Bonjour ! Vous avez choisi ?|Oui, je prends la soupe et le poisson.|Evet de, çorbayı ve balığı aldığını söyle.
Et pour boire ?|Une bouteille d’eau, s’il vous plaît.|Bir şişe su iste.
Vous voulez du pain ?|Oui, j’en veux bien, merci.|Evet, ondan istediğini söyle ve teşekkür et.
Et comme dessert ?|Une glace au citron, s’il vous plaît.|Limonlu bir dondurma iste.
Tout était bon ?|Oui, c’était délicieux.|Evet de, çok lezzetli olduğunu söyle.`,own:["Sevdiğin bir yemeği ve nasıl yapıldığını anlat. Yaklaşık 45 saniye konuş ve bunları söyle:",["Yemeğin adı ve ne zaman yediğin","İçinde ne olduğu","Üç adımda nasıl yapıldığı (coupez, ajoutez …)","Yanında ne içildiği ya da yendiği","Kiminle yediğin"],["Ma recette préférée, c’est …","Il faut …","D’abord, coupez …","Ensuite, ajoutez …","On la mange avec …"],"Ma recette préférée, c’est la soupe de ma grand-mère. J’en mange souvent en hiver. Il faut des tomates, un oignon, de l’ail et du riz. D’abord, coupez les légumes et mettez-les dans une casserole avec de l’huile. Ensuite, ajoutez de l’eau et attendez vingt minutes. À la fin, ajoutez un peu de citron. Nous la mangeons avec du pain chaud, en famille."]},
y:{title:"Bir tarif gönder",scene:"Ceyda, M.'ye cevap olarak kendi tarifini bırakıyor.",order:["Cher M.,","Merci pour les crêpes, je les ai faites hier et elles étaient délicieuses.","Voici ma recette de soupe turque.","Coupez un oignon et mettez-le dans la casserole avec de l’huile.","Ajoutez ensuite de l’eau et un verre de riz.","Vous aimez le citron dans la soupe ?","Ceyda"],task:"Bir arkadaşına kolay bir tarif yaz. En az 5 cümle, 45 kelime civarı.",points:["Selam ver, yemeğin adını yaz","Gereken malzemeleri yaz (il faut …)","Emirle üç adım yaz","Neyle yendiğini yaz","Bir soru sor"],starts:["Cher … / Chère …,","Voici la recette de …","Il faut …","Coupe … et ajoute …","Tu aimes … ?"],must:[["coupe|ajoute|m[eé]lange|mets|mettez|fais|faites|prends|prenez|attend","Emirle adım yazdın"],["farine|œuf|oeuf|sel|sucre|huile|beurre|oignon|tomate|lait|riz|ail|citron|viande|légume","Malzemeleri yazdın"]],sample:"Chère Nora,\n\nVoici la recette de mon gâteau au citron. Il faut deux verres de farine, un verre de sucre, trois œufs et un citron. Mélange les œufs et le sucre, puis ajoute la farine. Coupe le citron et mets le jus dans la pâte. Laisse le gâteau quarante minutes au four. Mange-le froid, avec un thé.\n\nTu veux le faire avec moi samedi ?\n\nDeniz"},
t:{scene:"Pazartesi: iki fincan kahve bitmiş, yanında zincirsiz bir çocuk bisikleti.",r:`Restaurant du Port : plat du jour et dessert, 14 euros. Le café n’est pas compris. Fermé le lundi soir.|14 avroya ne dâhil değil?|Le café|Le dessert;Le plat du jour
Ajoutez les champignons à la fin. Ne les laissez pas plus de cinq minutes dans la poêle.|Mantarlar ne zaman konuyor?|En sonda|En başta;Soğandan önce
Il n’y a plus d’œufs. J’en ai pris quatre pour le gâteau de Noé. Achètes-en six, s’il te plaît. Papa|Kaç yumurta alınacak?|Six|Quatre;Dix`,l:`f: Tu mets de l’ail dans la sauce ? ~m: Non, je n’en mets jamais.|Adam sosa ne koymaz?|De l’ail|Du sel;De l’huile
m2: Vous prenez un dessert ? ~f2: Non, plutôt un café.|Kadın ne istiyor?|Un café|Un dessert;Une glace
f: Où sont les fourchettes ? ~m: Je les ai laissées dans la machine.|Çatallar nerede?|Makinede|Masada;Çekmecede`,y:`Soğanı kes.|Coupe l’oignon.;Coupez l’oignon.
Çay mı? İçmiyorum.|Du thé ? Je n’en bois pas.;Le thé ? Je n’en bois pas.
Bu tatlı çok lezzetli.|Ce dessert est délicieux.`,s:`Günün yemeğini sipariş et.|Je prends le plat du jour.;Je voudrais le plat du jour.;Je voudrais le plat du jour, s’il vous plaît.;Le plat du jour, s’il vous plaît.
Arkadaşına tuz eklemesini söyle.|Ajoute du sel.;Ajoute le sel.
Yemeğin çok lezzetli olduğunu söyle.|C’est délicieux.;Le repas est délicieux.;C’était délicieux.;Le repas était délicieux.`}});
