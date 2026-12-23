K({k:"work",name:"İş ve meslekler",story:"Karim atölyede bir hafta deneme veriyor. Ceyda bisikletten çok iyi anlıyor, ama telefona cevap vermekten korkuyor. Bu konuda mesleğini, işini ve ne yapman gerektiğini anlatmayı öğreneceksin.",
can:["Kısa bir iş ilanını anlarsın.","İşyerinde verilen görevleri anlarsın.","Mesleğini ve işini anlatırsın.","İşinden söz eden kısa bir mesaj yazarsın."],
w:`Kim ne iş yapıyor?|Atölyeye her meslekten müşteri geliyor.
le médecin|doktor|Le médecin a un vélo rouge.|Doktorun kırmızı bir bisikleti var.
un infirmier|hemşire|Louis est infirmier à Lyon.|Louis Lyon'da hemşire.
le cuisinier|aşçı|Le cuisinier travaille le soir.|Aşçı akşamları çalışıyor.
le professeur|öğretmen, hoca|Le professeur parle lentement.|Öğretmen yavaş konuşuyor.
le policier|polis memuru|Le policier est devant la banque.|Polis bankanın önünde.
le serveur|garson|Hugo est serveur dans un café.|Hugo bir kafede garson.
le vendeur|tezgâhtar|Le vendeur est très gentil.|Tezgâhtar çok nazik.
un avocat|avukat|Je cherche un bon avocat.|İyi bir avukat arıyorum.
un ingénieur|mühendis|Mon père est ingénieur.|Babam mühendis.
le coiffeur|kuaför|Je vais chez le coiffeur.|Kuaföre gidiyorum.
un acteur|oyuncu|Cet acteur est beau.|Bu oyuncu yakışıklı.
le directeur|müdür|Le directeur est au téléphone.|Müdür telefonda.
le collègue|iş arkadaşı|Mon collègue s’appelle Karim.|İş arkadaşımın adı Karim.
gagner|kazanmak|Il veut gagner beaucoup d’argent.|Çok para kazanmak istiyor.

İşyerinde|Tezgâhın arkasında küçük bir ofis var.
le travail|iş|J’aime mon travail.|İşimi seviyorum.
le bureau|ofis; çalışma masası|Le bureau est derrière l’atelier.|Ofis atölyenin arkasında.
une entreprise|şirket|C’est une petite entreprise.|Küçük bir şirket.
une usine|fabrika|Ma mère travaille dans une usine.|Annem bir fabrikada çalışıyor.
la réunion|toplantı|La réunion commence à dix heures.|Toplantı onda başlıyor.
le mail|e-posta|J’écris un mail.|Bir e-posta yazıyorum.
le téléphone|telefon|Où est mon téléphone ?|Telefonum nerede?
un ordinateur|bilgisayar|Karim a un vieil ordinateur.|Karim'in eski bir bilgisayarı var.
le rendez-vous|randevu, buluşma|J’ai un rendez-vous à trois heures.|Üçte bir randevum var.
le numéro|numara|Quel est votre numéro ?|Numaranız kaç?
faire|yapmak|Tu veux faire du café ?|Kahve yapmak ister misin?
aider|yardım etmek|Je peux vous aider ?|Size yardım edebilir miyim?
appeler|aramak (telefon); çağırmak|Je dois appeler madame Petit.|Bayan Petit'yi aramam gerekiyor.

Yapılacaklar|Karim'in listesi uzun.
devoir|-meli, zorunda olmak|Je dois finir ce vélo.|Bu bisikleti bitirmem gerekiyor.
parler|konuşmak|Elle peut parler avec les clients.|Müşterilerle konuşabilir.
attendre|beklemek|Vous pouvez attendre ici.|Burada bekleyebilirsiniz.
donner|vermek|Je dois donner la clé à Karim.|Anahtarı Karim'e vermem gerekiyor.
mettre|koymak; giymek|Tu peux mettre le vélo là-bas ?|Bisikleti oraya koyar mısın?
d’accord|tamam, peki|D’accord, je commence demain.|Tamam, yarın başlıyorum.
bonne journée|iyi günler (ayrılırken)|Merci, bonne journée !|Teşekkürler, iyi günler!
content|memnun, mutlu|Karim est content.|Karim memnun.
mais|ama|Le travail est long, mais j’aime ça.|İş uzun ama bunu seviyorum.
pour|için|C’est un vélo pour enfants.|Bu bir çocuk bisikleti.
seulement|sadece|Il travaille seulement le matin.|Sadece sabahları çalışıyor.
autre|başka, diğer|Vous avez un autre vélo ?|Başka bir bisikletiniz var mı?`,
g:{title:"je fais, je dois ve meslekler",scene:"Ceyda ilk iş gününü anlatacak.",rules:[
{h:"Hemşireyim, çay yapıyorum: meslekler ve faire",p:"Meslek söylerken artikel kullanılmaz: Je suis serveuse. Çoğu mesleğin dişil hâli vardır: infirmier / infirmière, vendeur / vendeuse, avocat / avocate. faire “yapmak” demektir ve çok kullanılır: Tu fais quoi ? “Ne yapıyorsun?”",t:[["je fais","","yapıyorum"],["tu fais","","yapıyorsun"],["il / elle / on fait","","yapıyor / yapıyoruz"],["nous faisons","","yapıyoruz"],["vous faites","","yapıyorsunuz"],["ils font","","yapıyorlar"]],ex:[["Camille est étudiante infirmière.","Camille hemşirelik öğrencisi."],["Vous faites quoi comme travail ?","Ne iş yapıyorsunuz?"]],
gaps:[["Hugo est ___.","serveur",["un serveur","le serveur"],"Hugo garson.","Meslekte artikel yok."],["Elle est ___ dans un magasin.","vendeuse",["vendeur","une vendeur"],"Bir mağazada tezgâhtar.","Elle: dişil hâli, vendeuse."],["Je ___ du café.","fais",["fait","faites"],"Kahve yapıyorum.","Je: fais."],["Vous ___ quoi ici ?","faites",["faisez","font"],"Burada ne yapıyorsunuz?","Vous: faites, düzensiz."]]},
{h:"Bitirmem gerek: devoir, finir, écrire",p:"“Yapmam gerek” için devoir + yalın fiil dersin: Je dois travailler. finir gibi -ir fiillerinin çoğu -is, -is, -it, -issons alır. écrire ve lire de tekilde -s, -s, -t ile biter.",t:[["je dois / finis / écris","","-meliyim / bitiriyorum / yazıyorum"],["tu dois / finis / écris","","-melisin / bitiriyorsun / yazıyorsun"],["il doit / finit / écrit","","-meli / bitiriyor / yazıyor"],["nous devons / finissons / écrivons","","-meliyiz / bitiriyoruz / yazıyoruz"],["vous devez / finissez / écrivez","","-melisiniz / bitiriyorsunuz / yazıyorsunuz"]],ex:[["Je finis à six heures.","Altıda bitiriyorum."],["Tu dois appeler le client.","Müşteriyi araman gerekiyor."]],
gaps:[["Je ___ travailler demain.","dois",["doit","devez"],"Yarın çalışmam gerekiyor.","Je: dois."],["Nous ___ à cinq heures.","finissons",["finons","finissez"],"Beşte bitiriyoruz.","Nous: -issons."],["Karim ___ un mail.","écrit",["écris","écrivez"],"Karim bir e-posta yazıyor.","Il: -t."],["Vous devez ___ ici.","attendre",["attendez","attends"],"Burada beklemeniz gerekiyor.","devoir'dan sonra yalın fiil."],["Le film ___ à dix heures.","finit",["finis","finissent"],"Film onda bitiyor.","Tek şey: finit."]]}]},
c:{title:"Atölyede",scene:"Karim görevleri söylüyor, Ceyda tekrarlıyor.",b:`Je travaille dans un atelier vélo.|Bir bisiklet atölyesinde çalışıyorum.
Je dois appeler madame Petit.|Bayan Petit'yi aramam gerekiyor.
Vous faites quoi comme travail ?|Ne iş yapıyorsunuz?
Nous finissons à six heures.|Altıda bitiriyoruz.
Vous pouvez attendre ici.|Burada bekleyebilirsiniz.
Mon collègue est très content.|İş arkadaşım çok memnun.`,y:`Bir ofiste çalışıyorum.|Je travaille dans un bureau.|dans un …
Annem öğretmen.|Ma mère est professeure.;Ma mère est professeur.;Ma mère est prof.|artikel yok
Yarın çalışmam gerekiyor.|Je dois travailler demain.;Demain, je dois travailler.|je dois + fiil
Ne yapıyorsun?|Tu fais quoi ?;Qu’est-ce que tu fais ?;Que fais-tu ?|tu fais`},
r:{title:"İki iş ilanı",scene:"Hugo ikinci bir iş arıyor. Mahalledeki panoya bakıyor.",intro:"İki kısa ilan okuyorsun. Önce bir kez baştan sona oku.",gloss:"nous cherchons=arıyoruz;par mois=ayda;expérience=deneyim;libre=müsait;envoyez=gönderin",text:["Le restaurant du Pont cherche un serveur ou une serveuse pour le soir, du mercredi au samedi, de six heures à onze heures. Vous devez parler français et un peu anglais. Vous gagnez 900 euros par mois.","Petite entreprise cherche une personne pour le bureau. Le travail : écrire des mails, répondre au téléphone et préparer les réunions. Vous travaillez seulement le matin. L’expérience n’est pas nécessaire. Envoyez un mail à la directrice, madame Morel."],qs:`Restoran kimi arıyor?|Un serveur|Un cuisinier;Un vendeur|Le restaurant du Pont cherche un serveur ou une serveuse pour le soir, du mercredi au samedi, de six heures à onze heures.
Restoranda iş kaçta bitiyor?|À onze heures|À six heures;À neuf heures|Le restaurant du Pont cherche un serveur ou une serveuse pour le soir, du mercredi au samedi, de six heures à onze heures.
Restoranda ayda ne kadar kazanılıyor?|900 euros|600 euros;1 100 euros|Vous gagnez 900 euros par mois.
Ofiste ne zaman çalışılıyor?|Le matin|Le soir;Toute la journée|Vous travaillez seulement le matin.
Ofis işi için ne gerekli değil?|L’expérience|Le téléphone;Le mail|L’expérience n’est pas nécessaire.`},
l:{title:"Telefon çalıyor",scene:"Karim dışarıda. Telefon çalıyor, Ceyda derin bir nefes alıyor.",lines:`Ceyda f: Atelier vélo, bonjour !|Bisiklet atölyesi, iyi günler!
Client m: Bonjour. Je suis Paul Morel. Mon vélo est chez vous.|İyi günler. Ben Paul Morel. Bisikletim sizde.
Ceyda f: Oui, monsieur. Il est de quelle couleur ?|Evet beyefendi. Ne renk?
Client m: Il est vert, avec un petit sac noir.|Yeşil, küçük siyah bir çantası var.
Ceyda f: Ah oui ! Je dois encore changer un frein.|Ha evet! Daha bir freni değiştirmem gerekiyor.
Client m: Vous finissez quand ?|Ne zaman bitiriyorsunuz?
Ceyda f: Ce soir, à cinq heures.|Bu akşam beşte.
Client m: Je travaille jusqu’à six heures. Vous fermez à quelle heure ?|Ben altıya kadar çalışıyorum. Kaçta kapatıyorsunuz?
Ceyda f: À sept heures, monsieur. Je peux avoir votre numéro ?|Yedide beyefendi. Numaranızı alabilir miyim?
Client m: Bien sûr. C’est le 06 20 15 40 12.|Elbette. 06 20 15 40 12.`,qs:`Bay Morel'in bisikleti ne renk?|Vert|Noir;Bleu|3
Ceyda'nın daha ne yapması gerekiyor?|Changer un frein|Laver le vélo;Appeler Karim|4
Bisiklet ne zaman bitiyor?|À cinq heures|À six heures;À sept heures|6
Atölye kaçta kapanıyor?|À sept heures|À cinq heures;À six heures|8
Ceyda Bay Morel'den ne istiyor?|Son numéro|Son adresse;Son argent|8`},
s:{title:"Ne iş yapıyorsun?",scene:"Bir yemekte yanındaki kişi işini soruyor.",rep:`Je travaille dans un bureau.|Bir ofiste çalışıyorum.
Je suis ingénieur.|Mühendisim.
Je finis à cinq heures.|Beşte bitiriyorum.
Je dois écrire un mail.|Bir e-posta yazmam gerekiyor.
Vous faites quoi comme travail ?|Ne iş yapıyorsunuz?`,me:"Sen",other:"Yeni tanıştığın kişi",g:"f2",role:`Vous faites quoi comme travail ?|Je travaille dans un atelier vélo.|Bir bisiklet atölyesinde çalıştığını söyle.
C’est super ! Vous aimez le travail ?|Oui, j’aime beaucoup mon travail.|Evet de, işini çok sevdiğini söyle.
Vous commencez à quelle heure ?|Je commence à neuf heures.|Dokuzda başladığını söyle.
Et vous finissez tard ?|Non, je finis à six heures.|Hayır de, altıda bitirdiğini söyle.
Moi, je suis avocate.|Vous travaillez dans un bureau ?|Bir ofiste mi çalıştığını sor.`,own:["İşini ya da okulunu anlat. Yaklaşık 30 saniye konuş ve bunları söyle:",["Ne iş yaptığın","Nerede çalıştığın","Saatlerin","Yapman gereken bir şey"],["Je suis …","Je travaille dans …","Je commence à …","Je dois …"],"Je suis vendeur et je travaille dans un magasin de chaussures. Je commence à dix heures et je finis à sept heures. Je dois parler avec les clients et faire des mails. Mes collègues sont sympas. J’aime mon travail."]},
y:{title:"İşinden söz et",scene:"Ceyda anne ve babasına yeni işini yazıyor.",order:["Bonjour maman, bonjour papa !","Je travaille dans un atelier vélo.","Je commence à neuf heures et je finis à six heures.","Je dois aussi parler au téléphone, c’est difficile !","Et vous ? Papa, tu travailles beaucoup ?","Ceyda"],task:"Şimdi kendi işini ya da istediğin işi yaz. En az 5 cümle, 30 kelime civarı.",points:["Selam ver","Mesleğini ve nerede çalıştığını yaz","Saatlerini yaz","Yapman gereken bir şeyi yaz","Bir soru sor"],starts:["Bonjour !","Je suis …","Je travaille dans …","Je dois …"],must:[["travail","İşinden söz ettin"],["\\bdois\\b|devons","devoir kullandın"]],sample:"Bonjour Camille !\n\nJe suis cuisinier et je travaille dans un petit restaurant. Je commence à trois heures et je finis à onze heures. Je dois préparer les légumes et la viande. Le travail est long, mais mon collègue est très gentil.\n\nEt toi, tu travailles ce soir ?\n\nDeniz"},
t:{scene:"Deneme haftası bitti. Karim gülümsüyor.",r:`Ma sœur est avocate. Elle travaille dans un grand bureau à Paris.|Kız kardeş ne iş yapıyor?|Elle est avocate.|Elle est actrice.;Elle est vendeuse.
Je travaille seulement le soir : le matin, j’ai un cours.|Bu kişi ne zaman çalışıyor?|Le soir|Le matin;L’après-midi
La réunion est à dix heures. Vous devez apporter votre ordinateur.|Toplantıya ne götürmek gerekiyor?|Un ordinateur|Un téléphone;Un café`,l:`f: Vous êtes médecin ? ~m: Non, je suis infirmier.|Adam ne iş yapıyor?|Hemşire|Doktor;Öğretmen
m: Tu finis à quelle heure ? ~f: À sept heures aujourd’hui.|Kadın kaçta bitiriyor?|Yedide|Altıda;Sekizde
m2: Tu dois écrire un mail ? ~f: Non, je dois appeler un client.|Kadının ne yapması gerekiyor?|Müşteriyi aramak|E-posta yazmak;Toplantı yapmak`,y:`Bir hastanede çalışıyorum.|Je travaille dans un hôpital.;Je travaille à l’hôpital.
Beşte bitiriyorum.|Je finis à cinq heures.
Beklemem gerekiyor.|Je dois attendre.`,s:`Bir mağazada çalıştığını söyle.|Je travaille dans un magasin.
Birine ne iş yaptığını sor.|Vous faites quoi comme travail ?;Tu fais quoi comme travail ?;Qu’est-ce que vous faites comme travail ?
Anneni araman gerektiğini söyle.|Je dois appeler ma mère.`}});
