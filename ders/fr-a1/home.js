K({k:"home",name:"Ev ve eşyalar",story:"Ceyda'nın odası küçük ama aydınlık. Aşağıda, bodrumda ise herkesin unuttuğu eski bir şey duruyor. Bu konuda evini anlatmayı ve eşyaların yerini söylemeyi öğreneceksin.",
can:["Kısa bir kira ilanını anlarsın.","Evi gezdiren birini anlarsın.","Evini anlatır, bir eşyanın yerini sorarsın.","Odanı anlatan kısa bir mesaj yazarsın."],
w:`Evin odaları|Camille evi gezdiriyor.
la maison|ev|La maison de Karim est à Nantes.|Karim'in evi Nantes'ta.
un appartement|daire|C’est un appartement au centre.|Burası merkezde bir daire.
la pièce|oda (evin bölümü)|La pièce est grande.|Oda büyük.
la chambre|yatak odası|Ma chambre est à gauche.|Odam solda.
la cuisine|mutfak|Camille est dans la cuisine.|Camille mutfakta.
la salle de bains|banyo|La salle de bains est petite.|Banyo küçük.
les toilettes|tuvalet|Les toilettes sont à droite.|Tuvalet sağda.
le salon|salon, oturma odası|Le canapé est dans le salon.|Kanepe salonda.
le jardin|bahçe|Le chat est dans le jardin.|Kedi bahçede.
habiter|oturmak, yaşamak|J’habite à Nantes.|Nantes'ta oturuyorum.
grand|büyük; uzun boylu|Le salon est grand.|Salon büyük.
petit|küçük; kısa boylu|C’est un petit jardin.|Küçük bir bahçe.
ici|burada|Moka dort toujours ici.|Moka hep burada uyur.
où|nerede, nereye|Tu habites où ?|Nerede oturuyorsun?

Eşyalar nerede?|Ceyda bavulunu boşaltıyor.
la porte|kapı|La porte est fermée.|Kapı kapalı.
la fenêtre|pencere|La fenêtre est grande.|Pencere büyük.
la table|masa|Le pain est sur la table.|Ekmek masanın üstünde.
la chaise|sandalye|Il y a une chaise ici.|Burada bir sandalye var.
le lit|yatak|Le lit est confortable.|Yatak rahat.
le canapé|kanepe|Moka est sur le canapé.|Moka kanepenin üstünde.
une armoire|dolap|Il y a une armoire blanche.|Beyaz bir dolap var.
la lampe|lamba|La lampe est sur la table.|Lamba masanın üstünde.
le frigo|buzdolabı|Le lait est dans le frigo.|Süt buzdolabında.
la douche|duş|La douche est froide !|Duş soğuk!
dans|içinde|Il y a un lit dans la chambre.|Odada bir yatak var.
sur|üstünde|Le livre est sur la chaise.|Kitap sandalyenin üstünde.
sous|altında|Le chat est sous le lit.|Kedi yatağın altında.
vieux|eski; yaşlı|C’est un vieux vélo.|Bu eski bir bisiklet.

Apartmanda|Kapının dışında da tanınacak bir dünya var.
un étage|kat|C’est à quel étage ?|Kaçıncı katta?
un ascenseur|asansör|Il y a un ascenseur ?|Asansör var mı?
la clé|anahtar|La clé est sur la porte.|Anahtar kapının üstünde.
le loyer|kira|Le loyer est de 380 euros.|Kira 380 avro.
le voisin|komşu|Le voisin est très gentil.|Komşu çok iyi kalpli.
un immeuble|bina, apartman|C’est un immeuble de quatre étages.|Dört katlı bir bina.
nouveau|yeni|Le canapé est nouveau.|Kanepe yeni.
beau|güzel, yakışıklı|Le jardin est très beau.|Bahçe çok güzel.
joli|hoş, şirin|Le salon est joli.|Salon hoş.
ouvrir|açmak|Camille aime ouvrir la fenêtre.|Camille pencereyi açmayı sever.
fermer|kapatmak|Madame Roche ferme la porte.|Bayan Roche kapıyı kapatıyor.
cuisiner|yemek pişirmek|J’aime cuisiner le soir.|Akşamları yemek pişirmeyi severim.`,
g:{title:"il y a ve sıfatlar",scene:"Ceyda annesine evi anlatacak.",rules:[
{h:"Var ve yok: il y a / il n’y a pas de",p:"“Bir şey var” demek için il y a dersin; tekilde de çoğulda da aynıdır. “Yok” il n’y a pas de olur (ünlüden önce d'). Belli bir şeyin yerini ise être ile söylersin: La clé est sur la table.",t:[["il y a un lit","","bir yatak var"],["il y a deux lits","","iki yatak var"],["il n’y a pas de lit","","yatak yok"],["le lit est ici","","yatak burada"]],ex:[["Il y a une lampe sur la table.","Masanın üstünde bir lamba var."],["Il n’y a pas d’ascenseur.","Asansör yok."]],
gaps:[["Dans ma chambre, il y ___ un lit.","a",["est","ont"],"Odamda bir yatak var.","Kalıp hep il y a."],["Il n’y a pas ___ jardin.","de",["un","le"],"Bahçe yok.","Yok: pas de."],["Il y a deux ___ dans la cuisine.","chaises",["chaise","la chaise"],"Mutfakta iki sandalye var.","İkiden itibaren isim -s alır."],["La clé ___ sur la table.","est",["il y a","a"],"Anahtar masanın üstünde.","Belli bir şeyin yeri: est."]]},
{h:"Sıfat isme uyar: petit, petite",p:"Sıfat dişil isimle çoğunlukla -e, çoğulla -s alır. Sonu zaten -e olan sıfat dişilde değişmez: jeune. Birkaçı özeldir: beau / belle, nouveau / nouvelle, vieux / vieille, bon / bonne. Bu kısa sıfatlar ismin önüne gelir: une petite cuisine.",t:[["petit, grand","petite, grande","küçük, büyük"],["joli","jolie","hoş"],["beau, nouveau","belle, nouvelle","güzel, yeni"],["vieux","vieille","eski"]],ex:[["C’est une belle maison.","Güzel bir ev."],["Les chambres sont petites.","Odalar küçük."]],
gaps:[["La cuisine est ___.","petite",["petit","petits"],"Mutfak küçük.","cuisine dişil: petite."],["C’est une ___ table.","vieille",["vieux","vieil"],"Bu eski bir masa.","table dişil: vieille."],["Le salon est ___.","grand",["grande","grandes"],"Salon büyük.","salon eril: grand."],["J’ai une ___ lampe.","nouvelle",["nouveau","nouveaux"],"Yeni bir lambam var.","lampe dişil: nouvelle."],["Les fenêtres sont ___.","grandes",["grande","grands"],"Pencereler büyük.","Dişil çoğul: grandes."]]}]},
c:{title:"Evi anlat",scene:"Annesi telefonda soruyor.",b:`Il y a un lit dans ma chambre.|Odamda bir yatak var.
Il n’y a pas d’ascenseur.|Asansör yok.
La cuisine est petite et jolie.|Mutfak küçük ve hoş.
Où est la salle de bains ?|Banyo nerede?
Le chat est sous la table.|Kedi masanın altında.
J’habite avec une amie.|Bir arkadaşla oturuyorum.`,y:`Nantes'ta oturuyorum.|J’habite à Nantes.|j’habite
Masanın üstünde bir lamba var.|Il y a une lampe sur la table.;Sur la table, il y a une lampe.|il y a …
Bahçe yok.|Il n’y a pas de jardin.|pas de …
Salon büyük.|Le salon est grand.|salon eril`},
r:{title:"İki ilan",scene:"Kurs arkadaşı Tomasz oda arıyor. Ceyda ona iki ilan gönderiyor.",intro:"İki kısa ilan okuyorsun. Önce bir kez baştan sona oku.",gloss:"à louer=kiralık;meublé=eşyalı;charges comprises=giderler dâhil;calme=sakin;arrêt de tram=tramvay durağı",text:["Chambre à louer dans un grand appartement au centre. La chambre est petite, mais elle est meublée : un lit, une armoire et une table. Il y a trois personnes dans l’appartement. Loyer : 390 euros.","Petit appartement à louer : une pièce, une cuisine et une douche. Il n’y a pas de lit et il n’y a pas d’ascenseur : l’appartement est au quatrième étage. L’immeuble est vieux et calme. Loyer : 520 euros, charges comprises.","L’arrêt de tram est devant l’immeuble."],qs:`Merkezdeki oda nasıl?|Petite|Grande;Vieille|La chambre est petite, mais elle est meublée : un lit, une armoire et une table.
O dairede kaç kişi var?|Trois|Une;Quatre|Il y a trois personnes dans l’appartement.
Küçük dairede ne yok?|Un lit|Une douche;Une cuisine|Il n’y a pas de lit et il n’y a pas d’ascenseur : l’appartement est au quatrième étage.
Küçük dairenin kirası ne kadar?|520 euros|390 euros;250 euros|Loyer : 520 euros, charges comprises.
Durak nerede?|Devant l’immeuble|Au centre;Dans le jardin|L’arrêt de tram est devant l’immeuble.`},
l:{title:"Bodrumda",scene:"Bayan Roche'un ampulü patlamış. Ceyda ona yardım etmek için aşağı iniyor.",lines:`Ceyda f: Où est la lampe, madame Roche ?|Lamba nerede Bayan Roche?
Madame Roche f2: À gauche, sous la petite fenêtre.|Solda, küçük pencerenin altında.
Ceyda f: Ah oui, merci. Et là, qu’est-ce que c’est ?|Ah evet, teşekkürler. Peki şuradaki ne?
Madame Roche f2: Derrière l’armoire ? C’est mon vieux vélo.|Dolabın arkasındaki mi? Benim eski bisikletim.
Ceyda f: Il est très beau ! Il est bleu !|Çok güzel! Maviymiş!
Madame Roche f2: Oui, mais il a cinquante ans.|Evet ama elli yaşında.
Ceyda f: Il y a un problème ?|Bir sorunu mu var?
Madame Roche f2: Il n’y a pas de freins et la chaîne est vieille.|Frenleri yok, zinciri de eski.
Ceyda f: J’aime beaucoup les vieux vélos !|Eski bisikletleri çok severim!
Madame Roche f2: Alors voilà la clé de la cave.|O zaman al bakalım bodrumun anahtarını.`,qs:`Lamba nerede?|Sous la fenêtre|Sur la table;Dans l’armoire|1
Dolabın arkasında ne var?|Un vélo|Un chat;Une chaise|3
Bisiklet ne renk?|Mavi|Beyaz;Kırmızı|4
Bisiklette ne yok?|Fren|Zincir;Tekerlek|7
Bayan Roche Ceyda'ya ne veriyor?|Une clé|Une lampe;Un café|9`},
s:{title:"Evi gez",scene:"Bir oda bakmaya geldin. Ev sahibi kapıyı açıyor.",rep:`Où est la cuisine ?|Mutfak nerede?
Il y a un ascenseur ?|Asansör var mı?
La chambre est petite.|Oda küçük.
Il n’y a pas de lit.|Yatak yok.
J’habite au centre.|Merkezde oturuyorum.`,me:"Kiracı adayı",other:"Ev sahibi",g:"f2",role:`Bonjour ! Voilà la chambre.|Elle est grande et belle !|Büyük ve güzel olduğunu söyle.
Merci ! Il y a un lit et une armoire.|Il y a une table ?|Masa olup olmadığını sor.
Non, il n’y a pas de table.|Où est la salle de bains ?|Banyonun yerini sor.
À droite, là. Il y a une question ?|Il y a un ascenseur ?|Asansör olup olmadığını sor.
Oui ! Et le loyer est de 400 euros.|C’est bien, merci madame.|İyi olduğunu söyle ve teşekkür et.`,own:["Evini anlat. Yaklaşık 30 saniye konuş ve bunları söyle:",["Nerede oturduğun","Kaç oda olduğu","Odanda neler olduğu","Neyin olmadığı"],["J’habite à …","Il y a … pièces.","Dans ma chambre, il y a …","Il n’y a pas de …"],"J’habite à Ankara, dans un grand appartement. Il y a trois pièces, une cuisine et une salle de bains. Dans ma chambre, il y a un lit et une vieille armoire. Il n’y a pas de jardin. J’aime ma maison."]},
y:{title:"Yeni odan",scene:"Ceyda annesine odasını yazıyor.",order:["Bonjour maman !","Voilà ma chambre : elle est petite et jolie.","Il y a un lit, une table et une chaise.","Il n’y a pas d’armoire.","La fenêtre est grande. Tu aimes la photo ?","Ceyda"],task:"Şimdi kendi odanı ya da evini yaz. En az 5 cümle, 30 kelime civarı.",points:["Selam ver","Nerede oturduğunu yaz","Odandaki üç eşyayı yaz","Neyin olmadığını yaz","Bir soru sor"],starts:["Bonjour !","J’habite …","Dans ma chambre, il y a …","Il n’y a pas de …"],must:[["il y a","il y a kullandın"],["n.y a pas","Neyin olmadığını yazdın"]],sample:"Salut Camille !\n\nJ'habite à Ankara avec ma famille. L’appartement est au premier étage. Dans ma chambre, il y a un lit, une petite table et une lampe. Il n’y a pas d’armoire. La cuisine est grande.\n\nEt toi, tu habites où ?\n\nDeniz"},
t:{scene:"Kutular boşaldı. Ceyda artık evinde.",r:`Dans le salon, il y a un canapé et deux chaises. La table est dans la cuisine.|Masa nerede?|Dans la cuisine|Dans le salon;Dans la chambre
L’immeuble a quatre étages, mais il n’y a pas d’ascenseur.|Binada ne yok?|Un ascenseur|Une porte;Des étages
Moka n’est pas sur le lit. Il est sous l’armoire !|Kedi nerede?|Sous l’armoire|Sur le lit;Dans l’armoire`,l:`f: Où est la clé ? ~m: Sur la table, dans le salon.|Anahtar nerede?|Masada|Kapıda;Buzdolabında
m: Ta chambre est grande ? ~f: Non, mais elle est jolie.|Oda nasıl?|Küçük ama hoş|Büyük ama eski;Büyük ve hoş
f2: Il y a une douche ? ~m: Oui, à côté de la cuisine.|Duş nerede?|Mutfağın yanında|Yatak odasında;Dışarıda`,y:`Mutfak küçük.|La cuisine est petite.
Asansör yok.|Il n’y a pas d’ascenseur.
Kedi yatağın altında.|Le chat est sous le lit.`,s:`Banyonun yerini sor.|Où est la salle de bains ?
Odanda bir yatak olduğunu söyle.|Il y a un lit dans ma chambre.;Dans ma chambre, il y a un lit.
Nantes'ta oturduğunu söyle.|J’habite à Nantes.`}});
