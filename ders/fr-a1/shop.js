K({k:"shop",name:"Alışveriş ve giyim",story:"Nantes'ta yağmur hiç durmuyor ve Ceyda'nın ince ceketi sırılsıklam. Cumartesi Camille'le bit pazarına gidiyor. Bu konuda fiyat sormayı, beden ve renk söylemeyi öğreneceksin.",
can:["Bir mağaza duyurusunu ve fiyatları anlarsın.","Pazarda geçen konuşmayı anlarsın.","Fiyat ve beden sorar, denemek istediğini söylersin.","Ne almak istediğini kısaca yazarsın."],
w:`Çarşıda|Ceyda önce dükkânları öğreniyor.
le magasin|dükkân, mağaza|Le magasin ferme à sept heures.|Mağaza yedide kapanıyor.
le supermarché|süpermarket|Le supermarché est très grand.|Süpermarket çok büyük.
le marché|pazar (yer)|Il y a un marché le samedi.|Cumartesileri pazar var.
la boulangerie|fırın, ekmekçi|La boulangerie est ouverte.|Fırın açık.
l’argent|para (eril)|Je n’ai pas d’argent.|Param yok.
un euro|avro|Le café coûte un euro.|Kahve bir avro.
le prix|fiyat|Quel est le prix du sac ?|Çantanın fiyatı ne?
la carte|kart; harita; menü|Vous payez par carte ?|Kartla mı ödüyorsunuz?
acheter|satın almak|Je voudrais acheter une veste.|Bir ceket satın almak istiyorum.
vendre|satmak|Hugo veut vendre sa guitare.|Hugo gitarını satmak istiyor.
payer|ödemek|Je peux payer par carte ?|Kartla ödeyebilir miyim?
coûter|fiyatı … olmak|Ce pull peut coûter cher.|Bu kazak pahalı olabilir.
cher|pahalı|Ce manteau est trop cher.|Bu palto fazla pahalı.

Giysiler|Bit pazarında her şey var.
le vêtement|giysi|Ce vêtement est vieux.|Bu giysi eski.
la chemise|gömlek|La chemise est petite.|Gömlek küçük.
le tee-shirt|tişört|Ce tee-shirt coûte cinq euros.|Bu tişört beş avro.
le pantalon|pantolon|Je cherche un pantalon.|Bir pantolon arıyorum.
la jupe|etek|Cette jupe est jolie.|Bu etek hoş.
la robe|elbise|Camille achète une robe.|Camille bir elbise alıyor.
la veste|ceket|J’aime cette veste.|Bu ceketi beğendim.
le manteau|palto, mont|Ceyda cherche un manteau.|Ceyda bir mont arıyor.
la chaussure|ayakkabı|Cette chaussure est petite.|Bu ayakkabı küçük.
le pull|kazak|Ce pull est chaud.|Bu kazak sıcak tutuyor.
le sac|çanta|L’argent est dans le sac.|Para çantada.
la taille|beden (giysi); boy|C’est quelle taille ?|Bu kaç beden?
porter|giymek; taşımak|Hugo aime porter ce pull.|Hugo bu kazağı giymeyi sever.
essayer|denemek|Je peux essayer la robe ?|Elbiseyi deneyebilir miyim?

Hangi renk?|Camille sarıyı, Ceyda maviyi seviyor.
blanc|beyaz|Le tee-shirt est blanc.|Tişört beyaz.
noir|siyah|Karim porte un pull noir.|Karim siyah bir kazak giyiyor.
rouge|kırmızı|Je voudrais le sac rouge.|Kırmızı çantayı istiyorum.
bleu|mavi|Le vélo est bleu.|Bisiklet mavi.
vert|yeşil|J’ai un pantalon vert.|Yeşil bir pantolonum var.
jaune|sarı|Le manteau jaune est beau.|Sarı mont güzel.
gris|gri|Mon pull est gris.|Kazağım gri.
marron|kahverengi|Il a des chaussures marron.|Kahverengi ayakkabıları var.
long|uzun|Ce pantalon est trop long.|Bu pantolon fazla uzun.
court|kısa|Le manteau est court.|Mont kısa.
trop|fazla, aşırı|C’est trop petit pour moi.|Bana fazla küçük.
quel|hangi, ne|Vous aimez quel manteau ?|Hangi montu beğendiniz?
vouloir|istemek|Tu veux un sac ?|Çanta ister misin?
pouvoir|-ebilmek|On peut entrer ?|Girebilir miyiz?

Ne kadar?|Büyük sayılar, küçük cüzdan.
combien|ne kadar, kaç|C’est combien ?|Bu ne kadar?
quarante|kırk|La robe coûte quarante euros.|Elbise kırk avro.
cinquante|elli|Il y a cinquante personnes ici.|Burada elli kişi var.
soixante-dix|yetmiş|Ce manteau coûte soixante-dix euros.|Bu mont yetmiş avro.
quatre-vingts|seksen|Elle a quatre-vingts ans.|Seksen yaşında.
quatre-vingt-dix|doksan|Le film dure quatre-vingt-dix minutes.|Film doksan dakika sürüyor.
cent|yüz|Le vélo coûte cent euros.|Bisiklet yüz avro.
mille|bin|Le canapé coûte mille euros.|Kanepe bin avro.
gratuit|ücretsiz|Le sac est gratuit.|Çanta ücretsiz.`,
g:{title:"ce, cette ve vouloir, pouvoir",scene:"Ceyda tezgâhtaki satıcıyla konuşacak.",rules:[
{h:"Bu mont, bu elbiseler: ce, cette, ces",p:"“Bu” ve “şu” için eril isimde ce, dişil isimde cette, çoğulda ces dersin. Ünlüyle başlayan eril isimde ce, cet olur: cet immeuble. Hangi diye sorarken quel (eril), quelle (dişil) kullanılır; okunuşları aynıdır.",t:[["ce pull","quel pull ?","bu kazak · hangi kazak?"],["cette robe","quelle robe ?","bu elbise · hangi elbise?"],["cet hôtel","quel hôtel ?","bu otel · hangi otel?"],["ces chaussures","quelles chaussures ?","bu ayakkabılar · hangileri?"]],ex:[["Ce manteau est trop court.","Bu mont fazla kısa."],["Vous aimez cette couleur ?","Bu rengi beğendiniz mi?"]],
gaps:[["Je voudrais ___ veste.","cette",["ce","ces"],"Bu ceketi istiyorum.","veste dişil: cette."],["___ pantalon coûte vingt euros.","Ce",["Cette","Ces"],"Bu pantolon yirmi avro.","pantalon eril: ce."],["___ chaussures sont chères.","Ces",["Cette","Ce"],"Bu ayakkabılar pahalı.","Çoğul: ces."],["___ appartement est grand.","Cet",["Ce","Cette"],"Bu daire büyük.","Eril ve ünlüyle başlıyor: cet."],["Vous faites ___ taille ?","quelle",["quel","quels"],"Kaç beden giyiyorsunuz?","taille dişil: quelle."]]},
{h:"İstiyorum, deneyebilir miyim: vouloir, pouvoir",p:"Bu iki fiil birbirine benzer: je veux, je peux. Arkalarından isim ya da yalın fiil gelir. Dükkânda je veux kaba kaçar; kibarı je voudrais (istiyorum, rica ederim).",t:[["je veux / peux","","istiyorum / -ebilirim"],["tu veux / peux","","istiyorsun / -ebilirsin"],["il veut / peut","","istiyor / -ebilir"],["nous voulons / pouvons","","istiyoruz / -ebiliriz"],["vous voulez / pouvez","","istiyorsunuz / -ebilirsiniz"]],ex:[["Je voudrais ce sac, s’il vous plaît.","Bu çantayı istiyorum lütfen."],["Je peux essayer ?","Deneyebilir miyim?"]],
gaps:[["Je ___ essayer cette robe ?","peux",["peut","pouvez"],"Bu elbiseyi deneyebilir miyim?","Je: peux."],["Tu ___ un café ?","veux",["veut","voulez"],"Kahve ister misin?","Tu: veux."],["Camille ___ acheter une jupe.","veut",["veux","voulons"],"Camille bir etek almak istiyor.","Elle: veut."],["Vous ___ payer par carte.","pouvez",["pouvons","peuvent"],"Kartla ödeyebilirsiniz.","Vous: pouvez."]]}]},
c:{title:"Tezgâhta",scene:"Ceyda gözüne sarı bir mont kestirdi.",b:`Je voudrais essayer ce manteau.|Bu montu denemek istiyorum.
Cette robe coûte quarante euros.|Bu elbise kırk avro.
Je peux payer par carte ?|Kartla ödeyebilir miyim?
Ce pantalon est trop long.|Bu pantolon fazla uzun.
Vous avez ce pull en bleu ?|Bu kazağın mavisi var mı?
Camille veut acheter une jupe.|Camille bir etek almak istiyor.`,y:`Bu ne kadar?|C’est combien ?;Ça coûte combien ?;Combien ça coûte ?|… combien
Bu montu istiyorum.|Je voudrais ce manteau.;Je voudrais ce manteau, s’il vous plaît.|kibarca: je voudrais
Bu elbise güzel.|Cette robe est belle.;Cette robe est jolie.|robe dişil
Deneyebilir miyim?|Je peux essayer ?;Est-ce que je peux essayer ?|je peux + fiil`},
r:{title:"İkinci el dükkânı",scene:"Camille Ceyda'ya bir dükkânın sayfasını gönderiyor.",intro:"Bir dükkân tanıtımı okuyorsun. Önce bir kez baştan sona oku.",gloss:"d’occasion=ikinci el;en bon état=iyi durumda;à partir de=-den başlayan;cabine=deneme kabini;du lundi au samedi=pazartesiden cumartesiye",text:["Chez Lili, vêtements d’occasion en bon état. Nous vendons des manteaux, des robes, des pulls et des chaussures, de la taille 34 à la taille 48.","Les prix : tee-shirts 4 euros, pantalons 9 euros, manteaux à partir de 25 euros. Cette semaine, pour deux pulls, le troisième est gratuit !","Le magasin est ouvert du lundi au samedi, de dix heures à sept heures. Vous pouvez essayer : il y a deux cabines. Vous ne pouvez pas payer par carte."],qs:`Dükkân ne satıyor?|Des vêtements|Des vélos;Des livres|Chez Lili, vêtements d’occasion en bon état.
Pantolon ne kadar?|9 euros|4 euros;25 euros|Les prix : tee-shirts 4 euros, pantalons 9 euros, manteaux à partir de 25 euros.
Bu hafta ne zaman kazak bedava?|İki kazak alınca|Bir mont alınca;Cumartesi günü|Cette semaine, pour deux pulls, le troisième est gratuit !
Dükkân kaçta açılıyor?|À dix heures|À sept heures;À neuf heures|Le magasin est ouvert du lundi au samedi, de dix heures à sept heures.
Nasıl ödeniyor?|En argent liquide|Par carte;Par téléphone|Vous ne pouvez pas payer par carte.`},
l:{title:"Sarı mont",scene:"Bit pazarı. Ceyda bir tezgâhın önünde duruyor.",lines:`Vendeur m: Bonjour ! Je peux vous aider ?|Merhaba! Yardım edebilir miyim?
Ceyda f: Oui, je cherche un manteau pour la pluie.|Evet, yağmur için bir mont arıyorum.
Vendeur m: Ce manteau gris est très bien. C’est du 38.|Bu gri mont çok iyi. 38 beden.
Ceyda f: Mmm, il est un peu triste. Et ce manteau jaune ?|Hımm, biraz iç karartıcı. Peki bu sarı mont?
Camille f2: Oh oui ! Il est très beau !|Aa evet! Çok güzel!
Ceyda f: C’est combien ?|Ne kadar?
Vendeur m: Quarante euros.|Kırk avro.
Ceyda f: C’est trop cher pour moi. Trente ?|Bana fazla pahalı. Otuz?
Vendeur m: Trente-cinq, avec ce petit sac noir.|Otuz beş, şu küçük siyah çantayla birlikte.
Ceyda f: D’accord ! Je peux payer par carte ?|Tamam! Kartla ödeyebilir miyim?`,qs:`Ceyda ne arıyor?|Un manteau|Un pull;Un pantalon|1
Gri mont kaç beden?|38|48;35|2
Ceyda hangi montu seçiyor?|Le jaune|Le gris;Le noir|3
Ceyda kaç avro ödüyor?|35|40;30|8
Montla birlikte ne alıyor?|Un sac|Une robe;Des chaussures|8`},
s:{title:"Mağazada",scene:"Bir kazak arıyorsun. Satıcı yanına geliyor.",rep:`Je cherche un pull bleu.|Mavi bir kazak arıyorum.
C’est combien ?|Bu ne kadar?
Je peux essayer ce pantalon ?|Bu pantolonu deneyebilir miyim?
Cette veste est trop petite.|Bu ceket fazla küçük.
Je voudrais payer par carte.|Kartla ödemek istiyorum.`,me:"Müşteri",other:"Satıcı",g:"f2",role:`Bonjour ! Je peux vous aider ?|Bonjour ! Je cherche un pull.|Selam ver, kazak aradığını söyle.
Oui. Quelle couleur ?|Je voudrais un pull bleu.|Mavi bir kazak istediğini söyle.
Voilà un pull bleu, taille M.|Je peux essayer ?|Deneyip deneyemeyeceğini sor.
Bien sûr ! Alors, ça va ?|Oui. C’est combien ?|Evet de, fiyatını sor.
Il coûte trente euros.|D’accord. Je peux payer par carte ?|Tamam de, kartla ödeyip ödeyemeyeceğini sor.`,own:["Giysilerini anlat. Yaklaşık 30 saniye konuş ve bunları söyle:",["Bugün ne giydiğin","Rengi","Ne almak istediğin","Nereden aldığın"],["Aujourd’hui, je porte …","Mon pull est …","Je voudrais acheter …","J’achète … au marché."],"Aujourd’hui, je porte un pantalon noir et un pull gris. Mes chaussures sont blanches. Je voudrais acheter une veste verte, mais les vestes sont chères. J’achète souvent des tee-shirts au marché. J’aime le bleu."]},
y:{title:"Ne alalım?",scene:"Ceyda kız kardeşi Defne'ye bir şey almak istiyor ve ona yazıyor.",order:["Salut Defne !","Je suis au marché avec Camille.","Il y a une robe rouge et un pull vert.","La robe coûte quinze euros et le pull coûte dix euros.","Tu veux quelle couleur ?","Ceyda"],task:"Bir arkadaşına ne almak istediğini yaz. En az 5 cümle, 30 kelime civarı.",points:["Selam ver","Ne almak istediğini yaz","Rengini ya da bedenini yaz","Fiyatını yaz","Bir soru sor"],starts:["Salut !","Je voudrais acheter …","J’aime ce / cette …","Il coûte … euros."],must:[["voudrais|veux|cherche|acheter","Ne istediğini yazdın"],["euro","Fiyat yazdın"]],sample:"Salut Camille !\n\nJe cherche un manteau pour la pluie. J’aime ce manteau bleu, taille 40. Il coûte trente euros. Il y a aussi une veste noire, mais elle est trop courte. Le magasin ferme à sept heures.\n\nTu aimes le bleu ?\n\nDeniz"},
t:{scene:"Yağmur sürüyor, ama Ceyda artık sarı bir montun içinde.",r:`Ce week-end, les robes coûtent quinze euros et les jupes douze euros.|Etek ne kadar?|12 euros|15 euros;20 euros
Le pull vert est trop grand. Le pull gris est parfait, mais il est cher.|Gri kazağın sorunu ne?|Il est cher.|Il est grand.;Il est vieux.
La boulangerie ferme à une heure, mais le supermarché est ouvert jusqu’à neuf heures.|Akşam sekizde nereye gidilebilir?|Au supermarché|À la boulangerie;Hiçbiri açık değil`,l:`f: C’est combien, ce sac ? ~m: Soixante-dix euros.|Çanta ne kadar?|70 euros|60 euros;16 euros
m: Vous voulez la veste noire ? ~f: Non, la bleue, s’il vous plaît.|Kadın hangi ceketi istiyor?|Mavi|Siyah;Beyaz
f: Ça va, le pantalon ? ~m: Non, il est trop court.|Pantolonun sorunu ne?|Kısa|Uzun;Pahalı`,y:`Bu ne kadar?|C’est combien ?;Ça coûte combien ?;Combien ça coûte ?
Bir çanta istiyorum.|Je voudrais un sac.;Je veux un sac.;Je voudrais un sac, s’il vous plaît.
Bu mont güzel.|Ce manteau est beau.;Ce manteau est joli.`,s:`Deneyip deneyemeyeceğini sor.|Je peux essayer ?;Est-ce que je peux essayer ?
Bunun fazla pahalı olduğunu söyle.|C’est trop cher.
Mavi bir kazak aradığını söyle.|Je cherche un pull bleu.`}});
