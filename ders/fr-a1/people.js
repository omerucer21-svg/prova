K({k:"people",name:"İnsanlar ve aile",story:"Ceyda Eskişehir'den Nantes'a taşındı. Bugün ev arkadaşı Camille'le tanışıyor. Bu konuda selam vermeyi, kendini ve aileni tanıtmayı öğreneceksin.",
can:["Birinin kendini ve ailesini tanıttığı kısa mesajı anlarsın.","Birkaç kişinin tanışma konuşmasını anlarsın.","Kendini ve aileni sesli tanıtır, basit soru sorarsın.","Kendini tanıtan kısa bir mesaj yazarsın."],
w:`Bonjour !|Ceyda zile basıyor. Kapıyı Camille açıyor.
bonjour|merhaba, günaydın|Bonjour, je suis Ceyda.|Merhaba, ben Ceyda.
bonsoir|iyi akşamlar|Bonsoir, madame Roche.|İyi akşamlar Bayan Roche.
salut|selam; hoşça kal (samimi)|Salut, Hugo !|Selam Hugo!
ça va|nasılsın?; iyiyim|Salut, ça va ?|Selam, nasılsın?
merci|teşekkürler|Ça va bien, merci.|İyiyim, teşekkürler.
au revoir|hoşça kal|Au revoir, monsieur.|Hoşça kalın beyefendi.
oui|evet|Oui, je suis turque.|Evet, Türküm.
non|hayır|Non, je suis Ceyda.|Hayır, ben Ceyda.
enchanté|memnun oldum|Je suis Hugo, enchanté.|Ben Hugo, memnun oldum.
bienvenue|hoş geldiniz|Bienvenue à Nantes !|Nantes'a hoş geldin!
s’appeler|adı … olmak|Je m’appelle Ceyda.|Adım Ceyda.
être|olmak|Nous sommes de Nantes.|Biz Nantes'lıyız.
avoir|sahip olmak|J’ai une sœur.|Bir kız kardeşim var.

Anne, baba, kardeş|Camille duvardaki aile fotoğrafını gösteriyor.
la mère|anne|Ma mère s’appelle Sophie.|Annemin adı Sophie.
le père|baba|Mon père est de Paris.|Babam Parisli.
les parents|anne baba|Mes parents sont en Turquie.|Annemle babam Türkiye'de.
le frère|erkek kardeş, ağabey|J’ai un frère, Louis.|Bir erkek kardeşim var, Louis.
la sœur|kız kardeş, abla|Ma sœur a treize ans.|Kız kardeşim on üç yaşında.
le fils|oğul|Leur fils s’appelle Noé.|Oğullarının adı Noé.
la fille|kız; kız evlat|Karim a une fille.|Karim'in bir kızı var.
le mari|koca|Son mari est français.|Kocası Fransız.
la femme|kadın; karı (eş)|La femme de Karim est turque.|Karim'in karısı Türk.
le bébé|bebek|Le bébé a six mois.|Bebek altı aylık.
marié|evli|Louis est marié.|Louis evli.
célibataire|bekâr|Je suis célibataire.|Bekârım.
qui|kim|C’est qui ?|Kim bu?

Dede, kuzen, arkadaş|Fotoğraftaki herkes sırayla anlatılıyor.
le grand-père|dede|Mon grand-père s’appelle Yves.|Dedemin adı Yves.
la grand-mère|büyükanne|Ma grand-mère est de Lyon.|Büyükannem Lyonlu.
un oncle|amca, dayı|Mon oncle est célibataire.|Amcam bekâr.
la tante|teyze, hala|Ma tante a deux filles.|Teyzemin iki kızı var.
le cousin|kuzen|Hugo est mon cousin.|Hugo kuzenim.
la famille|aile|J’ai une grande famille.|Büyük bir ailem var.
un ami|arkadaş|Hugo est un ami de Karim.|Hugo, Karim'in bir arkadaşı.
un enfant|çocuk|Ils ont un enfant.|Bir çocukları var.
le garçon|erkek çocuk|Le garçon a deux ans.|Erkek çocuk iki yaşında.
jeune|genç|Ma tante est très jeune.|Teyzem çok genç.
gentil|iyi kalpli, nazik|Hugo est très gentil.|Hugo çok iyi kalplidir.
présenter|tanıştırmak, tanıtmak|Je te présente Louis.|Seni Louis'yle tanıştırayım.
et|ve|Je suis Camille et j’ai un chat.|Ben Camille ve bir kedim var.

Kim bu insanlar?|Apartmanda Ceyda'nın tanımadığı çok kişi var.
un homme|adam, erkek|C’est un homme sympa.|Cana yakın bir adam.
les gens|insanlar|Les gens ici sont gentils.|Buradaki insanlar nazik.
la personne|kişi|Nous sommes une famille de cinq personnes.|Biz beş kişilik bir aileyiz.
le nom|soyadı; ad|Mon nom est Aksoy.|Soyadım Aksoy.
le prénom|ad (ilk isim)|Mon prénom est Ceyda.|Adım Ceyda.
un âge|yaş|Quel âge as-tu ?|Kaç yaşındasın?
monsieur|bey, beyefendi|Bonjour, monsieur Petit.|Merhaba Bay Petit.
madame|hanım, hanımefendi|Merci, madame.|Teşekkürler hanımefendi.
très|çok (sıfatla)|Karim est très gentil.|Karim çok iyi kalplidir.
sympa|cana yakın|Camille est sympa.|Camille cana yakın.`,
g:{title:"être ve avoir",scene:"Ceyda kendini ve ailesini tanıtacak.",rules:[
{h:"Ben …im: être fiili",p:"Türkçedeki -im, -sin, -dir eklerinin yerini être tutar ve kişiye göre değişir. Özne hiç düşmez: je, tu, il, elle hep söylenir. Olumsuzda fiil ne … pas arasına girer; ünlüden önce ne, n' olur. Nereli olduğunu être de ile söylersin.",t:[["je suis","","ben …im"],["tu es","","sen …sin"],["il / elle est","","o …dir"],["nous sommes","","biz …iz"],["vous êtes","","siz …siniz"],["ils / elles sont","","onlar …dir"]],ex:[["Je suis de Nantes.","Nantes'lıyım."],["Tu es Ceyda ?","Sen Ceyda mısın?"],["Hugo n’est pas turc.","Hugo Türk değil."]],
gaps:[["Je ___ Ceyda.","suis",["es","est"],"Ben Ceyda.","Je ile suis gelir."],["Tu ___ très sympa.","es",["est","suis"],"Çok cana yakınsın.","Tu ile es gelir."],["Camille ___ de Nantes.","est",["es","sont"],"Camille Nantes'lı.","Camille = elle, tek kişi: est."],["Nous ___ de Turquie.","sommes",["sont","êtes"],"Biz Türkiyeliyiz.","Nous ile sommes gelir."],["Mon oncle n’est ___ marié.","pas",["ne","non"],"Amcam evli değil.","Olumsuz iki parçalıdır: ne … pas."]]},
{h:"Kardeşim var, 27 yaşındayım: avoir",p:"“Var, sahibim” demek için avoir kullanılır. Fransızcada yaş da avoir ile söylenir: J’ai vingt-sept ans, kelimesi kelimesine “yirmi yedi yılım var”. Je, ünlüden önce j' olur.",t:[["j’ai","","benim … var"],["tu as","","senin … var"],["il / elle a","","onun … var"],["nous avons","","bizim … var"],["vous avez","","sizin … var"],["ils / elles ont","","onların … var"]],ex:[["J’ai un frère.","Bir erkek kardeşim var."],["Tu as quel âge ?","Kaç yaşındasın?"]],
gaps:[["J'___ une sœur.","ai",["a","as"],"Bir kız kardeşim var.","J' ile ai gelir."],["Tu ___ quel âge ?","as",["es","a"],"Kaç yaşındasın?","Yaş avoir ile söylenir: tu as."],["Mon grand-père ___ quatre-vingts ans.","a",["est","ai"],"Dedem seksen yaşında.","Yaşta être değil avoir: a."],["Nous ___ deux enfants.","avons",["sommes","ont"],"İki çocuğumuz var.","Nous ile avons gelir."]]}]},
c:{title:"Kendini tanıt",scene:"Ceyda kurstaki ilk gününe hazırlanıyor.",b:`Je m’appelle Ceyda.|Adım Ceyda.
Je suis de Turquie.|Türkiyeliyim.
J’ai vingt-sept ans.|Yirmi yedi yaşındayım.
Ma sœur s’appelle Defne.|Kız kardeşimin adı Defne.
Comment tu t’appelles ?|Adın ne?
Mes parents sont en Turquie.|Annemle babam Türkiye'de.`,y:`Bir erkek kardeşim var.|J’ai un frère.|var = j’ai
Camille Nantes'lı.|Camille est de Nantes.|être de …
Kaç yaşındasın?|Tu as quel âge ?;Quel âge as-tu ?;Quel âge tu as ?|Yaş avoir ile: tu as
Hugo evli değil.|Hugo n’est pas marié.|n’est pas …`},
r:{title:"Camille'in mesajı",scene:"Taşınmadan önce Camille Ceyda'ya yazmıştı.",intro:"Bir mesaj okuyorsun. Önce bir kez baştan sona oku.",gloss:"étudiante infirmière=hemşirelik öğrencisi;j’habite=oturuyorum;chat=kedi;voisine=komşu (kadın);à bientôt=yakında görüşürüz",text:["Salut Ceyda !","Je m’appelle Camille et j’ai vingt-quatre ans. Je suis de Nantes. Je suis étudiante infirmière.","Mes parents sont à Lyon, avec ma grand-mère. Ma mère s’appelle Sophie et mon père s’appelle Marc. Mon frère Louis est marié. Il a un fils, Noé : il a trois ans.","J’ai aussi un cousin ici, Hugo. Il est très sympa ! La voisine s’appelle madame Roche. Elle a quatre-vingt-un ans et elle a un chat.","Et toi ? Tu as des frères et sœurs ?","À bientôt ! Camille"],qs:`Camille nereli?|De Nantes|De Lyon;De Paris|Je suis de Nantes.
Camille'in annesiyle babası nerede?|À Lyon|À Nantes;En Turquie|Mes parents sont à Lyon, avec ma grand-mère.
Noé kim?|Le fils de Louis|Le frère de Camille;Le fils de Hugo|Il a un fils, Noé : il a trois ans.
Hugo kim?|Un cousin|Un frère;Un voisin|J’ai aussi un cousin ici, Hugo.
“Madame Roche a un chat.” Doğru mu, yanlış mı?|Vrai (doğru)|Faux (yanlış);On ne sait pas (belli değil)|Elle a quatre-vingt-un ans et elle a un chat.`},
l:{title:"Kapıda tanışma",scene:"Ceyda bavuluyla kapının önünde.",lines:`Camille f2: Bonjour ! Tu es Ceyda ?|Merhaba! Sen Ceyda mısın?
Ceyda f: Oui, c’est moi. Bonjour !|Evet, benim. Merhaba!
Camille f2: Moi, c’est Camille. Bienvenue ! Ça va ?|Ben Camille. Hoş geldin! Nasılsın?
Ceyda f: Ça va bien, merci. Et toi ?|İyiyim, teşekkürler. Ya sen?
Camille f2: Très bien ! Tu es d’Istanbul ?|Çok iyiyim! İstanbullu musun?
Ceyda f: Non, je suis d’Eskişehir.|Hayır, Eskişehirliyim.
Camille f2: Je te présente Hugo, mon cousin.|Seni Hugo'yla tanıştırayım, kuzenim.
Hugo m: Salut ! Tu as des frères et sœurs ?|Selam! Kardeşin var mı?
Ceyda f: Oui, j’ai une sœur. Elle s’appelle Defne et elle a treize ans.|Evet, bir kız kardeşim var. Adı Defne, on üç yaşında.
Hugo m: Enchanté, Ceyda !|Memnun oldum Ceyda!`,qs:`Ceyda nasıl?|Bien|Mal;Söylenmiyor|3
Ceyda nereli?|D’Eskişehir|D’Istanbul;De Nantes|5
Hugo kim?|Le cousin de Camille|Le mari de Camille;Le frère de Ceyda|6
Defne kim?|La sœur de Ceyda|La mère de Ceyda;L’amie de Hugo|8
Defne kaç yaşında?|Treize ans|Trois ans;Trente ans|8`},
s:{title:"Tanış",scene:"Kursta yanına biri oturdu. Tanışıyorsunuz.",rep:`Bonjour ! Je m’appelle Ceyda.|Merhaba! Adım Ceyda.
Je suis de Turquie.|Türkiyeliyim.
Comment tu t’appelles ?|Adın ne?
J’ai une sœur.|Bir kız kardeşim var.
Ça va bien, merci. Et toi ?|İyiyim, teşekkürler. Ya sen?`,me:"Yeni kursiyer",other:"Tomasz",g:"m",role:`Salut ! Ça va ?|Ça va bien, merci. Et toi ?|İyi olduğunu söyle, teşekkür et ve ona sor.
Très bien. Moi, c’est Tomasz. Et toi ?|Je m’appelle Ceyda.|Adının Ceyda olduğunu söyle.
Enchanté ! Je suis de Cracovie. Et toi ?|Je suis de Turquie.|Türkiyeli olduğunu söyle.
Tu as des frères et sœurs ?|Oui, j’ai une sœur.|Evet de, bir kız kardeşin olduğunu söyle.
Elle a quel âge ?|Elle a treize ans.|On üç yaşında olduğunu söyle.`,own:["Kendini tanıt. Yaklaşık 30 saniye konuş ve bunları söyle:",["Adın","Nereli olduğun","Yaşın","Ailenden iki kişi"],["Je m’appelle …","Je suis de …","J’ai … ans.","Ma mère s’appelle …","J’ai un frère / une sœur."],"Bonjour ! Je m’appelle Deniz et je suis d’Ankara. J’ai trente ans et je suis marié. Ma femme s’appelle Ela. Nous avons une fille. Mes parents sont en Turquie."]},
y:{title:"Kendini tanıt",scene:"Kursun mesaj grubunda herkes kendini tanıtıyor.",order:["Bonjour à tous !","Je m’appelle Ceyda et je suis de Turquie.","J’ai vingt-sept ans.","J’ai une sœur, elle s’appelle Defne.","Et vous ? Vous êtes d’où ?","Ceyda"],task:"Şimdi kendi mesajını yaz. En az 5 cümle, 30 kelime civarı.",points:["Selam ver","Adını ve nereli olduğunu yaz","Yaşını yaz","Ailenden söz et","Bir soru sor"],starts:["Bonjour à tous !","Je m’appelle …","Je suis de …","J’ai … ans.","Ma mère …"],must:[["m.appelle|mon (pré)?nom|\\bje suis\\b","Kendini tanıttın"],["mère|père|parents|frère|sœur|soeur|mari|femme|fils|fille|enfant|famille|oncle|tante","Ailenden söz ettin"]],sample:"Bonjour à tous !\n\nJe m’appelle Deniz et je suis d’Ankara. J’ai trente ans. Je suis marié. Ma femme s’appelle Ela et nous avons une fille. Elle a quatre ans. Mes parents sont en Turquie.\n\nEt vous ? Vous avez des enfants ?\n\nDeniz"},
t:{scene:"Ceyda artık herkesi tanıyor.",r:`Je m’appelle Tomasz. Je suis de Cracovie et j’ai un frère à Nantes.|Tomasz nereli?|De Cracovie|De Nantes;De Turquie
Madame Petit est mariée. Elle a deux filles et un fils.|Bayan Petit'nin kaç kızı var?|Deux|Une;Trois
C’est Noé. C’est le fils de Louis.|Noé kim?|Le fils de Louis|Le frère de Louis;Le père de Louis`,l:`m: C’est ta sœur ? ~f: Non, c’est une amie.|Fotoğraftaki kim?|Arkadaşı|Kız kardeşi;Annesi
f: Bonsoir, madame Roche ! ~f2: Bonsoir, Ceyda !|Günün hangi vakti?|Akşam|Sabah;Öğle
m: Il a quel âge, ton fils ? ~f: Il a sept ans.|Çocuk kaç yaşında?|Yedi|Altı;On yedi`,y:`Adım Ceyda.|Je m’appelle Ceyda.;Je suis Ceyda.;Mon prénom est Ceyda.;Moi, c’est Ceyda.
Babam Parisli.|Mon père est de Paris.
Yirmi yaşındayım.|J’ai vingt ans.`,s:`Birine adını sor.|Comment tu t’appelles ?;Comment vous appelez-vous ?;Tu t’appelles comment ?
Bir erkek kardeşin olduğunu söyle.|J’ai un frère.
İyi olduğunu söyle ve teşekkür et.|Ça va bien, merci.;Très bien, merci.;Ça va, merci.`}});
