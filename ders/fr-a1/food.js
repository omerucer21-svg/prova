K({k:"food",name:"Yiyecek ve içecek",story:"Evde sırayla yemek yapılıyor. Bu akşam sıra Ceyda'da, ama Camille et yemiyor. Bu konuda ne sevdiğini söylemeyi, liste yapmayı ve kafede sipariş vermeyi öğreneceksin.",
can:["Kısa bir notu ve alışveriş listesini anlarsın.","Kafede verilen siparişi anlarsın.","Yiyecek ve içecek ister, ne sevdiğini söylersin.","Ne yiyip içtiğini kısaca yazarsın."],
w:`Kahvaltı|Ceyda mutfakta ilk kahvaltısını hazırlıyor.
le pain|ekmek|J’aime le pain chaud.|Sıcak ekmeği severim.
le beurre|tereyağı|Le beurre est sur la table.|Tereyağı masada.
le lait|süt|Le chat aime le lait.|Kedi sütü sever.
le café|kahve; kafe|Le café est très bon.|Kahve çok güzel.
le thé|çay|Ceyda aime le thé.|Ceyda çayı sever.
le sucre|şeker|Un thé avec du sucre ?|Şekerli bir çay mı?
un œuf|yumurta|Je mange un œuf le matin.|Sabahları bir yumurta yerim.
le fromage|peynir|Il mange du fromage.|Peynir yiyor.
le jus|meyve suyu|Le jus de pomme est froid.|Elma suyu soğuk.
l’eau|su (dişil)|Je bois de l’eau.|Su içiyorum.
le petit déjeuner|kahvaltı|Le petit déjeuner est à huit heures.|Kahvaltı sekizde.
aimer|sevmek|J’aime les fraises.|Çileği severim.
ou|ya da|Thé ou café ?|Çay mı, kahve mi?

Alışveriş listesi|Camille et yemiyor. O zaman ne pişecek?
la viande|et|Camille ne mange pas de viande.|Camille et yemiyor.
le poisson|balık|Le poisson est bon ici.|Burada balık güzel.
le poulet|tavuk|Hugo aime le poulet.|Hugo tavuk sever.
le riz|pirinç, pilav|Je mange du riz.|Pilav yiyorum.
les pâtes|makarna|Louis aime les pâtes.|Louis makarna sever.
la pomme de terre|patates|Je mange une pomme de terre avec du sel.|Tuzlu bir patates yiyorum.
la tomate|domates|La tomate est un fruit.|Domates bir meyvedir.
le légume|sebze|Camille aime un légume : la tomate.|Camille bir sebze sever: domates.
le fruit|meyve|Je mange un fruit.|Bir meyve yiyorum.
la pomme|elma|Noé mange une pomme.|Noé bir elma yiyor.
la fraise|çilek|Une fraise pour toi ?|Sana bir çilek?
le sel|tuz|La soupe est sans sel.|Çorba tuzsuz.
beaucoup de|çok (sayı, miktar)|Il mange beaucoup de légumes.|Çok sebze yiyor.
un peu de|biraz|Un peu de lait, merci.|Biraz süt, teşekkürler.

Kafede|Hugo bir kafede garson. Ceyda ve Camille ona uğruyor.
la salade|salata|Pour moi, une salade.|Bana bir salata.
le gâteau|pasta, kek|Le gâteau est au chocolat.|Pasta çikolatalı.
la bière|bira|Une bière pour monsieur.|Beyefendiye bir bira.
le vin|şarap|Le vin est français.|Şarap Fransız.
le déjeuner|öğle yemeği|Le déjeuner est à midi.|Öğle yemeği on ikide.
le dîner|akşam yemeği|Le dîner est bon.|Akşam yemeği güzel.
manger|yemek (fiil)|Nous mangeons avec Hugo.|Hugo'yla yemek yiyoruz.
boire|içmek|Tu bois un café ?|Kahve içer misin?
une addition|hesap|Voilà l’addition, monsieur.|Buyurun hesabınız beyefendi.
s’il vous plaît|lütfen (resmî, çoğul)|Un café, s’il vous plaît.|Bir kahve lütfen.
de rien|rica ederim|Merci ! – De rien.|Teşekkürler! – Rica ederim.
avec|ile|Un thé avec du lait.|Sütlü bir çay.
sans|-siz, olmadan|Un café sans sucre.|Şekersiz bir kahve.
bon|iyi; lezzetli|C’est très bon !|Çok lezzetli!`,
g:{title:"Artikeller",scene:"Ceyda alışveriş listesini yazıyor.",rules:[
{h:"Bir kahve, kahveyi severim: un, une / le, la, les",p:"Fransızcada her isim eril ya da dişildir. Sayılan bir şeyde eril için un, dişil için une dersin. Belli bir şeyden ya da genel olarak sevdiğinden söz ederken eril le, dişil la, çoğul les gelir. Ünlüden önce le ve la, l' olur. İsimleri artikeliyle ezberle.",t:[["un café","le café","kahve (eril)"],["une pomme","la pomme","elma (dişil)"],["un œuf","l’œuf","yumurta (ünlüyle başlıyor)"],["des fraises","les fraises","çilekler (çoğul)"]],ex:[["J’aime la salade.","Salatayı severim."],["Un thé et une pomme, s’il vous plaît.","Bir çay ve bir elma lütfen."]],
gaps:[["___ café, s’il vous plaît.","Un",["Une","Des"],"Bir kahve lütfen.","café eril: un."],["Noé mange ___ pomme.","une",["un","des"],"Noé bir elma yiyor.","pomme dişil: une."],["Camille aime ___ fraises.","les",["la","le"],"Camille çileği sever.","Genel sevgi, çoğul: les."],["___ eau est froide.","L'",["La","Le"],"Su soğuk.","Ünlüden önce l' gelir."]]},
{h:"Biraz ekmek, hiç et: du, de la, des / pas de",p:"Miktarı belli olmayan yiyecekte eril için du, dişil için de la, ünlüden önce de l', çoğul için des kullanılır. Olumsuzda hepsi tek bir de olur (ünlüden önce d'). Aimer'den sonra ise le, la, les kalır: Je n’aime pas le café. Yemek ve içmek: je mange, tu manges, il mange / je bois, tu bois, il boit.",t:[["du pain","","(biraz) ekmek"],["de la viande","","(biraz) et"],["de l’eau","","(biraz) su"],["des pâtes","","makarna"],["pas de pain","","ekmek yok / ekmek değil"]],ex:[["Je mange du fromage.","Peynir yiyorum."],["Elle ne mange pas de viande.","Et yemiyor."]],
gaps:[["Je mange ___ pain.","du",["de la","des"],"Ekmek yiyorum.","pain eril: du."],["Il boit ___ eau.","de l'",["du","des"],"Su içiyor.","Ünlüden önce de l'."],["Nous mangeons ___ pâtes.","des",["du","de la"],"Makarna yiyoruz.","Çoğul: des."],["Camille ne mange pas ___ viande.","de",["de la","la"],"Camille et yemiyor.","Olumsuzda yalnız de kalır."],["Karim n’aime pas ___ thé.","le",["de","du"],"Karim çay sevmez.","aimer'den sonra le kalır."]]}]},
c:{title:"Sofrada",scene:"Herkes ne istediğini söylüyor.",b:`J’aime beaucoup le fromage.|Peyniri çok severim.
Je bois du thé sans sucre.|Şekersiz çay içerim.
Camille ne mange pas de viande.|Camille et yemiyor.
L’addition, s’il vous plaît.|Hesap lütfen.
Nous mangeons du poisson avec du riz.|Pilavla balık yiyoruz.
Tu aimes les légumes ?|Sebze sever misin?`,y:`Bir kahve lütfen.|Un café, s’il vous plaît.;Un café s’il vous plaît.|café eril
Çay severim.|J’aime le thé.|aimer + le
Ekmek yiyorum.|Je mange du pain.|biraz ekmek = du pain
Et yemiyorum.|Je ne mange pas de viande.|pas de …`},
r:{title:"Buzdolabındaki not",scene:"Camille sabah erken çıkmış, kapağa bir not bırakmış.",intro:"Bir not okuyorsun. Önce bir kez baştan sona oku.",gloss:"ce soir=bu akşam;le frigo=buzdolabı;la liste=liste;merci d’avance=şimdiden teşekkürler;dessert=tatlı",text:["Salut Ceyda !","Ce soir, nous sommes quatre : toi, moi, Hugo et Tomasz. Le dîner est à huit heures.","Attention : je ne mange pas de viande et Tomasz n’aime pas le poisson. Hugo ? Il mange beaucoup de tout !","La liste : un kilo de tomates, du riz, des œufs, du fromage et du pain. Le lait et le beurre sont dans le frigo.","Pour le dessert, Tomasz a un gâteau aux fraises.","Merci d’avance ! Camille"],qs:`Akşam kaç kişiler?|Quatre|Trois;Huit|Ce soir, nous sommes quatre : toi, moi, Hugo et Tomasz.
Camille ne yemiyor?|La viande|Le poisson;Le fromage|Attention : je ne mange pas de viande et Tomasz n’aime pas le poisson.
Balığı kim sevmiyor?|Tomasz|Hugo;Camille|Attention : je ne mange pas de viande et Tomasz n’aime pas le poisson.
Evde ne var?|Du lait|Du riz;Des œufs|Le lait et le beurre sont dans le frigo.
Tatlı ne?|Un gâteau|Des pommes;Du fromage|Pour le dessert, Tomasz a un gâteau aux fraises.`},
l:{title:"Kafede",scene:"Öğle vakti. Hugo tepsisiyle geliyor.",lines:`Hugo m: Bonjour, mesdames !|Merhaba hanımlar!
Camille f2: Salut, Hugo ! Pour moi, une salade avec du fromage.|Selam Hugo! Bana peynirli bir salata.
Hugo m: Très bien. Et toi, Ceyda ?|Çok iyi. Ya sen Ceyda?
Ceyda f: Le poulet, c’est avec des pâtes ?|Tavuk makarnayla mı?
Hugo m: Non, avec du riz et des légumes.|Hayır, pilav ve sebzeyle.
Ceyda f: C’est parfait. Le poulet, s’il te plaît.|Harika. Tavuk lütfen.
Hugo m: Et pour boire ? Du vin ? Une bière ?|İçecek? Şarap? Bira?
Camille f2: De l’eau pour nous deux.|İkimize de su.
Hugo m: Un gâteau après ? Il est au chocolat !|Sonra pasta? Çikolatalı!
Ceyda f: Oui, un gâteau pour deux et un café sans sucre.|Evet, iki kişiye bir pasta ve şekersiz bir kahve.`,qs:`Camille ne yiyor?|Une salade|Le poulet;Des pâtes|1
Tavuk neyle geliyor?|Avec du riz|Avec des pâtes;Avec du pain|4
Ne içiyorlar?|De l’eau|Du vin;De la bière|7
Kaç pasta istiyorlar?|Un|Deux;Trois|9
Ceyda kahvesini nasıl içiyor?|Sans sucre|Avec du lait;Avec du sucre|9`},
s:{title:"Sipariş ver",scene:"Bir kafedesin. Garson yanına geliyor.",rep:`Un thé, s’il vous plaît.|Bir çay lütfen.
J’aime beaucoup le poisson.|Balığı çok severim.
Je ne mange pas de viande.|Et yemiyorum.
Un café sans sucre.|Şekersiz bir kahve.
L’addition, s’il vous plaît.|Hesap lütfen.`,me:"Müşteri",other:"Garson",g:"m2",role:`Bonjour ! Pour vous ?|Bonjour ! Une salade, s’il vous plaît.|Selam ver ve bir salata iste.
Avec du poulet ?|Non, je ne mange pas de viande.|Hayır de, et yemediğini söyle.
Avec du fromage, alors ?|Oui, j’aime le fromage.|Evet de, peynir sevdiğini söyle.
Très bien. Et pour boire ?|De l’eau, s’il vous plaît.|Su iste.
Voilà ! Un café après ?|Non, merci. L’addition, s’il vous plaît.|Hayır, teşekkürler de ve hesabı iste.`,own:["Ne yiyip içtiğini anlat. Yaklaşık 30 saniye konuş ve bunları söyle:",["Kahvaltıda ne yediğin","Ne içtiğin","Sevdiğin iki şey","Sevmediğin bir şey"],["Le matin, je mange …","Je bois …","J’aime …","Je n’aime pas …"],"Le matin, je mange du pain avec du fromage et un œuf. Je bois du thé sans sucre. J’aime les fraises et le poisson. Je n’aime pas le lait. Le dîner est à huit heures avec ma famille."]},
y:{title:"Ne seversin?",scene:"Camille misafirlerine soruyor: “Tu aimes quoi ?”",order:["Salut Camille !","J’aime le poisson et les légumes.","Je ne mange pas de fromage.","Je bois de l’eau ou du thé.","Et toi, tu aimes les fraises ?","Tomasz"],task:"Şimdi kendi cevabını yaz. En az 5 cümle, 30 kelime civarı.",points:["Selam ver","Sevdiğin iki şeyi yaz","Sevmediğin ya da yemediğin bir şeyi yaz","Ne içtiğini yaz","Bir soru sor"],starts:["Salut Camille !","J’aime …","Je n’aime pas …","Je mange …","Je bois …"],must:[["aime","Ne sevdiğini yazdın"],["\\bpas\\b","Olumsuz cümle kurdun"]],sample:"Salut Camille !\n\nJ'aime les légumes et j’aime beaucoup le poisson. Je ne mange pas de viande. Le matin, je mange du pain avec du beurre. Je bois du café avec un peu de lait.\n\nEt toi ? Tu aimes les pâtes ?\n\nDeniz"},
t:{scene:"Mutfak toplandı, herkes doydu.",r:`Le petit déjeuner : du pain, du beurre, un jus de pomme et un café ou un thé.|Kahvaltıda ne yok?|Un œuf|Du beurre;Un jus
Hugo aime la viande et le poisson. Il n’aime pas les légumes.|Hugo neyi sevmiyor?|Les légumes|La viande;Le poisson
Le thé est pour Ceyda et la bière est pour Tomasz.|Ceyda ne içiyor?|Du thé|De la bière;De l’eau`,l:`m: Un café avec du lait ? ~f: Non, sans lait, s’il vous plaît.|Kadın kahvesini nasıl istiyor?|Sütsüz|Sütlü;Şekerli
f: Tu manges du poulet ? ~m: Non, je mange du poisson.|Adam ne yiyor?|Balık|Tavuk;Et
f2: C’est bon ? ~m: Oui, mais c’est sans sel !|Yemekte ne eksik?|Tuz|Şeker;Peynir`,y:`Bir çay lütfen.|Un thé, s’il vous plaît.;Un thé s’il vous plaît.
Peynir severim.|J’aime le fromage.
Su içiyorum.|Je bois de l’eau.`,s:`Hesabı iste.|L’addition, s’il vous plaît.
Et yemediğini söyle.|Je ne mange pas de viande.
Şekersiz bir kahve iste.|Un café sans sucre, s’il vous plaît.;Un café sans sucre.`}});
