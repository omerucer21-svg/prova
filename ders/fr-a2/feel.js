K({k:"feel",name:"Duygular ve görüşler",story:"15 haziran, Bayan Roche'un altmışıncı evlilik yıl dönümü. Avluda bir örtünün altında kırmızı bir şey duruyor, kapının arkasında ise iri yarı bir adamın dizleri titriyor. Bu konuda duygularını ve görüşünü söylemeyi, birini ya da bir şeyi tarif etmeyi öğreneceksin.",
can:["Duygu dolu bir mektubu anlarsın.","Bir görüş ayrılığını anlarsın.","Ne hissettiğini ve ne düşündüğünü söylersin.","Özür ya da teşekkür mektubu yazarsın."],
w:`İçinden geçenler|Avluda kimse konuşmuyor, herkes örtüye bakıyor.
le sentiment|duygu, his|C’est un sentiment bizarre.|Tuhaf bir duygu.
heureux|mutlu|Karim est heureux ce matin.|Karim bu sabah mutlu.
malheureux|mutsuz|Il était très malheureux à quinze ans.|On beş yaşında çok mutsuzdu.
fâché|kızgın|Tu es encore fâché ?|Hâlâ kızgın mısın?
inquiet|endişeli|Hugo est inquiet pour Maurice.|Hugo, Maurice için endişeli.
nerveux|gergin, heyecanlı|Je suis toujours nerveux avant un examen.|Sınavdan önce hep gerginimdir.
surpris|şaşırmış|Tomasz est surpris par la nouvelle.|Tomasz habere şaşırdı.
déçu|hayal kırıklığına uğramış|Le garçon est déçu par son cadeau.|Çocuk hediyesinden dolayı hayal kırıklığına uğradı.
fier|gururlu|Je suis fier de toi.|Seninle gurur duyuyorum.
jaloux|kıskanç|Moka est jaloux du nouveau chat.|Moka yeni kediyi kıskanıyor.
la peur|korku|La peur l’a suivi toute sa vie.|Korku onu bütün hayatı boyunca izledi.
la joie|sevinç|Elle pleure de joie.|Sevinçten ağlıyor.

Yüzler|Selim fotoğraf çekmek istiyor, Ceyda makineyi elinden alıyor.
pleurer|ağlamak|J’ai envie de pleurer.|Ağlamak istiyorum.
rire|gülmek|Ce film m’a fait rire.|Bu film beni güldürdü.
sourire|gülümsemek|Tu devrais sourire plus souvent.|Daha sık gülümsesen iyi olur.
embrasser|öpmek|Elle veut embrasser tout le monde.|Herkesi öpmek istiyor.
crier|bağırmak|Il ne faut pas crier la nuit.|Gece bağırmamak gerekir.
détester|nefret etmek|On ne peut pas détester un chat pareil.|Böyle bir kediden nefret edilemez.
plaire|hoşuna gitmek|Ce cadeau va lui plaire.|Bu hediye hoşuna gidecek.
manquer|eksik olmak; özlenmek|Tu vas me manquer.|Seni özleyeceğim.
s’inquiéter|endişelenmek|Elle a tort de s’inquiéter.|Endişelenmekte haksız.

Kim haklı?|Karim ile Hugo tartışıyor: elli dört yıl sonra özür dilenir mi?
espérer|ummak|On peut toujours espérer.|İnsan her zaman umabilir.
croire|inanmak; sanmak|Je ne peux pas croire cette histoire.|Bu hikâyeye inanamıyorum.
être d’accord|aynı fikirde olmak|Nous ne pouvons pas toujours être d’accord.|Her zaman aynı fikirde olamayız.
avoir raison|haklı olmak|Tu ne peux pas toujours avoir raison.|Her zaman haklı olamazsın.
avoir tort|haksız olmak|Hugo n’aime pas avoir tort.|Hugo haksız olmayı sevmez.
se tromper|yanılmak|Tout le monde peut se tromper.|Herkes yanılabilir.
un avis|görüş|Je voudrais ton avis.|Görüşünü almak isterim.
une idée|fikir|C’est une très bonne idée.|Bu çok iyi bir fikir.
le problème|sorun|Le problème, c’est l’heure.|Sorun, saat.
dommage|yazık|Tu ne viens pas ? C’est dommage !|Gelmiyor musun? Yazık!`,
g:{title:"ça me plaît, tu me manques ve qui, que, où",scene:"Maurice mektubunu üçüncü kez yazıyor.",rules:[
{h:"Hoşuma gidiyor, seni özlüyorum: ça me plaît, tu me manques",p:"Plaire ve manquer fiillerinde Türkçedekinin tersine bakılır: özne hoşa giden ya da özlenen şeydir. Ce film me plaît “bu film hoşuma gidiyor”, Tu me manques “seni özlüyorum” (kelimesi kelimesine “sen bana eksiksin”). Çoğulda fiil de çoğul olur: Mes amis me manquent. Duygu sıfatla être ister: Je suis fier; korku ise avoir ile: J’ai peur.",t:[["Il me plaît.","Hoşuma gidiyor."],["Tu me manques.","Seni özlüyorum."],["Elle lui manque.","Onu özlüyor."],["Vous nous manquez.","Sizi özlüyoruz."],["Mes parents me manquent.","Annemle babamı özlüyorum."]],ex:[["Cette idée me plaît beaucoup.","Bu fikir çok hoşuma gidiyor."],["Est-ce que la Turquie te manque ?","Türkiye'yi özlüyor musun?"]],
gaps:[["Ma sœur est loin. Elle ___ manque.","me",["la","moi"],"Kız kardeşim uzakta. Onu özlüyorum.","Özleyen benim: me manque."],["Tes chansons me ___ beaucoup.","plaisent",["plaît","plais"],"Şarkıların çok hoşuma gidiyor.","Özne çoğul: plaisent."],["Marcel est mort il y a dix ans et il ___ manque encore, à Jeanne.","lui",["la","elle"],"Marcel on yıl önce öldü ve Jeanne onu hâlâ özlüyor.","à Jeanne → lui."],["Maurice ___ peur de parler à Jeanne.","a",["est","fait"],"Maurice, Jeanne ile konuşmaktan korkuyor.","Korku: avoir peur."]]},
{h:"… olan, … dığım, … dığı yer: qui, que, où",p:"Bir ismi cümleyle tarif ederken: isim, tarif cümlesinin öznesiyse qui (l’homme qui parle “konuşan adam”), nesnesiyse que (le vélo que j’ai réparé “onardığım bisiklet”), yer ya da zaman ise où (la ville où j’habite “oturduğum şehir”, le jour où … “…dığı gün”). Que ünlüden önce qu' olur, qui hiç kısalmaz.",t:[["la dame qui rit","","gülen hanım"],["la dame que je connais","","tanıdığım hanım"],["la rue où elle habite","","oturduğu sokak"],["le jour où il est parti","","gittiği gün"]],ex:[["C’est un sentiment que je connais bien.","İyi bildiğim bir duygu."],["Voilà l’homme qui a trouvé le tandem.","İşte tandemi bulan adam."]],
gaps:[["C’est Inès ___ a eu l’idée.","qui",["que","où"],"Fikir Inès'ten çıktı.","a eu'nün öznesi: qui."],["La lettre ___ j’ai lue est très belle.","que",["qui","où"],"Okuduğum mektup çok güzel.","Nesne: que."],["Voici la cave ___ était le tandem.","où",["que","qui"],"İşte tandemin durduğu bodrum.","Yer: où."],["Les gens ___ s’inquiètent dorment mal.","qui",["que","où"],"Endişelenen insanlar kötü uyur.","Özne: qui."],["Tu te souviens du jour ___ nous nous sommes rencontrés ?","où",["que","qui"],"Tanıştığımız günü hatırlıyor musun?","Zaman: le jour où."]]}]},
c:{title:"Avluda söylenenler",scene:"Herkes aynı anda konuşuyor, sonra herkes susuyor.",b:`Je ne suis pas d’accord avec toi.|Seninle aynı fikirde değilim.
C’est l’homme qui a trouvé le tandem.|Tandemi bulan adam bu.
Ma famille me manque beaucoup ici.|Burada ailemi çok özlüyorum.
Le cadeau que tu m’as donné est magnifique.|Bana verdiğin hediye harika.
À mon avis, il a raison.|Bence o haklı.
J’avais peur, mais maintenant je suis heureux.|Korkuyordum ama şimdi mutluyum.`,y:`Seni özlüyorum.|Tu me manques.|özne: tu
Haklısın.|Tu as raison.;Vous avez raison.|avoir raison
Burada çalışan kadın çok nazik.|La femme qui travaille ici est très gentille.;La dame qui travaille ici est très gentille.|qui: özne
Oturduğum sokak sakin.|La rue où j’habite est tranquille.;La rue où j’habite est calme.|où: yer`},
r:{title:"Elli dört yıl geciken mektup",scene:"Maurice mektubu yüksek sesle okuyamadı. Onun yerine Ceyda okudu.",intro:"Mektubu oku. Maurice elli dört yıl önce ne yapmıştı?",gloss:"voler=çalmak;freiner=fren yapmak;honte=utanç;pardonner=affetmek;repeint=yeniden boyanmış",text:["Madame Roche,","Je m’appelle Maurice Kerven. Vous ne me connaissez pas, mais je pense à vous depuis cinquante-quatre ans.","En juillet 1974, j’avais quinze ans et j’étais malheureux. J’ai vu un tandem rouge dans une cave ouverte. Il me plaisait tellement ! Je l’ai pris pour une nuit, une seule. Mais j’ai eu peur de le rendre. En septembre, j’ai voulu freiner sur le quai et je suis tombé dans la rivière avec lui.","Le jour où j’ai lu votre annonce dans le journal, j’ai pleuré. Vous écriviez : “Ce vélo n’est pas cher, mais il est toute notre vie.” J’ai eu honte et je n’ai rien dit. Je suis devenu plongeur pour le trouver. J’ai trouvé tous les vélos de Nantes, sauf celui que je cherchais.","Le voilà. Ceyda l’a réparé, je l’ai repeint. Vous avez le droit d’être fâchée. Je suis l’homme qui a volé votre tandem, et je vous demande pardon. Maurice"],qs:`Maurice tandemi önce ne kadar süre için almış?|Bir gece için|Bir yaz için;Hep kendinde kalsın diye|Je l’ai pris pour une nuit, une seule.
Maurice neden geri vermemiş?|Il avait peur.|Il était malade.;Il a oublié.|Mais j’ai eu peur de le rendre.
Tandem suya nasıl düşmüş?|Maurice fren yaparken düşmüş|Arkadaşları itmiş;Fırtına götürmüş|j’ai voulu freiner sur le quai et je suis tombé dans la rivière avec lui
Maurice neden dalgıç olmuş?|Tandemi bulmak için|Para kazanmak için;Balıkları sevdiği için|Je suis devenu plongeur pour le trouver.
Tandemi kim yeniden boyamış?|Maurice|Ceyda;Jeanne|Ceyda l’a réparé, je l’ai repeint.`},
l:{title:"J + M",scene:"Örtü kalkıyor. Tandem kırmızı, gövdesinde iki harf. Avluda çıt yok.",lines:`Madame Roche f2: C’est lui. C’est mon tandem.|Bu o. Bu benim tandemim.
Maurice m2: Vous êtes fâchée ?|Kızgın mısınız?
Madame Roche f2: J’étais très fâchée, en 1974. Marcel criait et moi, je pleurais.|1974'te çok kızgındım. Marcel bağırıyordu, ben ağlıyordum.
Maurice m2: Je suis désolé, madame.|Çok üzgünüm hanımefendi.
Madame Roche f2: Cinquante-quatre ans pour rendre un vélo ! Vous êtes l’homme le plus lent de France.|Bir bisikleti geri vermek için elli dört yıl! Siz Fransa'nın en yavaş adamısınız.
Ceyda f: Madame Roche ? Vous riez ou vous pleurez ?|Bayan Roche? Gülüyor musunuz, ağlıyor musunuz?
Madame Roche f2: Les deux. Combien d’enfants ont un vélo grâce à lui ?|İkisi de. Onun sayesinde kaç çocuğun bisikleti var?
Ceyda f: Plus de quatre cents.|Dört yüzden fazla.
Madame Roche f2: Alors Marcel est d’accord avec moi. Monsieur Maurice, vous savez pédaler ?|O zaman Marcel de benimle aynı fikirde. Maurice Bey, pedal çevirmeyi bilir misiniz?
Maurice m2: Oui…|Evet…
Madame Roche f2: Parfait. Montez derrière. Mais cette fois, c’est moi qui freine !|Harika. Arkaya binin. Ama bu sefer freni ben tutuyorum!`,qs:`1974'te Bayan Roche nasıl hissetmiş?|Çok kızgın|Mutlu;Kıskanç|2
Bayan Roche Maurice'e takılıp ne diyor?|Fransa'nın en yavaş adamı|Limanın en kötü dalgıcı;Fransa'nın en utangaç adamı|4
Bayan Roche şimdi ne yapıyor?|Hem gülüyor hem ağlıyor|Maurice'e bağırıyor;Avludan gidiyor|6
Kaç çocuğun bisikleti olmuş?|Dört yüzden fazla|Elli dört;Yirmi dört|7
Fren kimde olacak?|Bayan Roche'da|Maurice'te;Ceyda'da|10`},
s:{title:"Ne düşünüyorsun?",scene:"Bir arkadaşın büyük bir karar vermiş, sana soruyor.",rep:`Je suis vraiment fier de toi.|Seninle gerçekten gurur duyuyorum.
À mon avis, tu as raison.|Bence haklısın.
Tu vas me manquer.|Seni özleyeceğim.
Je ne suis pas d’accord avec lui.|Onunla aynı fikirde değilim.
Ne t’inquiète pas, tout ira bien.|Endişelenme, her şey iyi olacak.`,me:"Sen",other:"Tomasz",g:"m",role:`J’ai trouvé un emploi à Lyon. Je pars en août !|C’est une bonne nouvelle, je suis heureux pour toi.|İyi haber olduğunu, onun adına mutlu olduğunu söyle.
Merci. Mais je suis un peu inquiet.|Pourquoi ? Tu as peur de quoi ?|Nedenini ve neden korktuğunu sor.
Je ne connais personne là-bas.|Ne t’inquiète pas, tu es très sympa.|Endişelenmemesini, çok cana yakın olduğunu söyle.
Alors, à ton avis, c’est une bonne idée ?|Oui, à mon avis, tu as raison.|Evet de, bence haklı olduğunu söyle.
Tu viendras me voir ?|Bien sûr ! Tu vas me manquer.|Elbette de, onu özleyeceğini söyle.`,own:["Güçlü bir duygu yaşadığın bir günü anlat. Yaklaşık 45 saniye konuş ve bunları söyle:",["Ne zaman ve nerede olduğu","Ne olduğu","Ne hissettiğin","Yanındaki biri (… qui …)","Şimdi bu konuda ne düşündüğün"],["Je me souviens du jour où …","J’étais …","C’est … qui …","J’avais peur / j’étais fier …","À mon avis, …"],"Je me souviens du jour où j’ai quitté ma famille. J’étais à l’aéroport et j’avais vingt ans. Ma mère pleurait et mon père regardait ses chaussures. J’avais peur, mais j’étais aussi très fière. C’est ma petite sœur qui m’a fait rire : elle voulait venir dans ma valise ! Aujourd’hui, ils me manquent encore, mais je crois que c’était une bonne idée."]},
y:{title:"Bir özür, bir teşekkür",scene:"Bayan Roche, Maurice'e cevap yazıyor.",order:["Cher Maurice,","J’ai lu votre lettre trois fois.","Je ne suis plus fâchée : j’ai perdu un tandem, mais j’ai trouvé un ami.","L’homme qui rend un vélo à quatre cents enfants n’est pas un voleur.","Dimanche, je voudrais aller à la mer, comme en 1968.","Est-ce que vous savez nager ? Je plaisante !","Jeanne"],task:"Birine özür ya da teşekkür mektubu yaz. En az 5 cümle, 45 kelime civarı.",points:["Selam ver, neden yazdığını söyle","Ne olduğunu anlat (geçmiş)","Ne hissettiğini yaz","Birini ya da bir şeyi qui, que ya da où ile tarif et","Bir öneri ya da soru yaz"],starts:["Cher … / Chère …,","Je t’écris parce que …","J’étais …","Le jour où …","Est-ce que tu veux … ?"],must:[["\\bqui\\b|\\bque\\b|\\bqu.|\\boù","qui, que, où ile tarif ettin"],["heureu|fâché|inquiet|inquièt|nerveu|déçu|fier|fière|peur|joie|triste|désolé|manqu|malheureu|surpris","Duygunu yazdın"]],sample:"Chère Zoé,\n\nJe t’écris parce que je suis vraiment désolée. Samedi, j’ai oublié ton anniversaire et je n’ai même pas téléphoné. J’étais fatiguée et inquiète pour mon travail, mais ce n’est pas une excuse. Tu es l’amie qui m’aide toujours, et tu me manques. J’ai acheté le livre que tu cherchais depuis longtemps.\n\nEst-ce que je peux t’inviter au restaurant vendredi ?\n\nJe t’embrasse.\n\nDeniz"},
t:{scene:"Tandem sokağın sonunda küçülüyor. Önde Jeanne, arkada Maurice. Ceyda'nın telefonu çalıyor: sınav sonuçları.",r:`Ma chatte n’aime pas mon nouveau petit ami. Elle est jalouse et elle dort sur ses pulls pour les salir.|Kedi neden böyle yapıyor?|Kıskanıyor|Hasta;Üşüyor
Le restaurant que tu m’as conseillé était fermé. Dommage ! Nous sommes allés dans celui qui est en face.|Nerede yemek yemişler?|Karşıdaki lokantada|Önerilen lokantada;Evde
À mon avis, les enfants ne devraient pas avoir de portable avant douze ans. Mon mari n’est pas d’accord.|Koca ne düşünüyor?|Karısıyla aynı fikirde değil|Karısını haklı buluyor;Fikri yok`,l:`f: Tu as peur de l’avion ? ~m: Non, mais je suis nerveux avant le départ.|Adam nasıl hissediyor?|Gergin|Korkmuş;Kızgın
m2: Le film t’a plu ? ~f2: Oui, j’ai beaucoup ri, et à la fin, j’ai pleuré.|Kadın filmi nasıl bulmuş?|Beğenmiş|Sıkılmış;Kızmış
f: C’est qui, la dame qui parle avec Hugo ? ~m: C’est sa mère.|Hugo kiminle konuşuyor?|Avec sa mère|Avec sa sœur;Avec sa patronne`,y:`Ailemi özlüyorum.|Ma famille me manque.
Bence haksızsın.|À mon avis, tu as tort.;À mon avis, vous avez tort.
Okuduğum kitap ilginç.|Le livre que je lis est intéressant.;Le livre que j’ai lu est intéressant.`,s:`Aynı fikirde olmadığını söyle.|Je ne suis pas d’accord.;Je ne suis pas d’accord avec toi.
Bir arkadaşına endişelenmemesini söyle.|Ne t’inquiète pas.;Ne t’inquiète pas !
Bu fikrin hoşuna gittiğini söyle.|Cette idée me plaît.;L’idée me plaît.;Cette idée me plaît beaucoup.`}});
