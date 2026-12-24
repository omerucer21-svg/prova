K({k:"health",name:"Sağlık ve acil durumlar",story:"Karim merdivenden düşüyor ve kolunu kırıyor: altı hafta çalışamayacak. Atölye artık Ceyda'nın elinde. Üstüne bir de kötü haber: pazartesi sabahı kapının önü ilk kez boş. Bu konuda bir kazayı anlatmayı, tavsiye vermeyi ve yardım çağırmayı öğreneceksin.",
can:["Sağlık talimatlarını ve reçeteyi anlarsın.","Acil bir telefon konuşmasını anlarsın.","Bir kazayı anlatır, tavsiye verirsin.","Hasta bir arkadaşına mesaj yazarsın."],
w:`Merdivenden düşünce|Raftaki tekerleğe uzanırken “çat” diye bir ses.
tomber|düşmek|Attention, tu vas tomber !|Dikkat, düşeceksin!
se blesser|yaralanmak|On peut se blesser avec ce couteau.|Bu bıçakla yaralanabilirsin.
se casser|(bir yerini) kırmak|Il est facile de se casser le bras.|İnsanın kolunu kırması kolaydır.
casser|kırmak|Qui a pu casser cette lampe ?|Bu lambayı kim kırmış olabilir?
la blessure|yara|La blessure n’est pas grave.|Yara ciddi değil.
le sang|kan|Il y a du sang sur ta main.|Elinde kan var.
la douleur|ağrı, acı|La douleur est forte la nuit.|Ağrı geceleri şiddetli.
un accident|kaza|Il y a eu un accident devant l’atelier.|Atölyenin önünde bir kaza oldu.
le danger|tehlike|Les enfants ne voient pas le danger.|Çocuklar tehlikeyi görmez.
dangereux|tehlikeli|Cet escalier est dangereux.|Bu merdiven tehlikeli.
une urgence|acil durum|Vite, c’est une urgence !|Çabuk, acil bir durum!
les pompiers|itfaiye|En France, les pompiers aident aussi les malades.|Fransa'da itfaiye hastalara da yardım eder.
le doigt|parmak|J’ai mal au doigt.|Parmağım ağrıyor.

Kış hastalıkları|Şubat geldi, tramvayda herkes öksürüyor.
la maladie|hastalık|C’est une maladie longue.|Uzun süren bir hastalık.
le rhume|nezle|J’ai un rhume depuis trois jours.|Üç gündür nezleyim.
la grippe|grip|Toute la famille a la grippe.|Bütün aile grip.
la toux|öksürük|Ce sirop est pour la toux.|Bu şurup öksürük için.
tousser|öksürmek|J’entends tousser le voisin.|Komşunun öksürdüğünü duyuyorum.
le sirop|şurup|Prenez le sirop trois fois par jour.|Şurubu günde üç kez alın.
le comprimé|tablet, hap|Un comprimé le matin, avec de l’eau.|Sabah bir tablet, suyla.
une ordonnance|reçete|Il faut une ordonnance pour ce médicament.|Bu ilaç için reçete gerekiyor.
le dentiste|diş hekimi|J’ai rendez-vous chez le dentiste.|Diş hekiminde randevum var.
le cœur|kalp|Mon cœur bat trop vite.|Kalbim çok hızlı atıyor.
un estomac|mide|J’ai mal à l’estomac.|Midem ağrıyor.
faible|zayıf, güçsüz|Je suis encore un peu faible.|Hâlâ biraz güçsüzüm.
fort|güçlü; sesli|Karim n’est pas assez fort pour travailler.|Karim çalışacak kadar güçlü değil.

İyi öğütler|Herkes Karim'e bir şey öneriyor, o kimseyi dinlemiyor.
soigner|tedavi etmek, bakmak|Camille aime soigner les gens.|Camille insanlara bakmayı seviyor.
guérir|iyileşmek|Il va guérir en six semaines.|Altı haftada iyileşecek.
le conseil|tavsiye, öğüt|Merci pour ce bon conseil.|Bu iyi öğüt için teşekkürler.
le régime|diyet|Mon oncle est au régime.|Amcam diyette.
fumer|sigara içmek|Il est interdit de fumer ici.|Burada sigara içmek yasak.
en forme|formda, zinde|Madame Roche est toujours en forme.|Bayan Roche hep zindedir.
enceinte|hamile|La nièce de Karim est enceinte.|Karim'in yeğeni hamile.
heureusement|neyse ki|Heureusement, ce n’est pas grave.|Neyse ki ciddi değil.
malheureusement|maalesef|Malheureusement, le bras est cassé.|Maalesef kol kırık.
quand même|yine de|Il est malade, mais il vient quand même.|Hasta ama yine de geliyor.`,
g:{title:"reposez-vous, ne fumez pas ve tu devrais, il faut",scene:"Doktor Karim'e, Ceyda da Karim'e kızıyor.",rules:[
{h:"Dinlenin, içmeyin: reposez-vous, ne fumez pas",p:"Emirde özne düşer: Prenez ce sirop. Olumsuzda ne … pas fiili sarar: Ne fume pas. Se'li fiillerde zamir olumlu emirde arkaya geçer, te de toi olur: Repose-toi, reposez-vous. Olumsuzda öne döner: Ne te lève pas. Être düzensizdir: sois, soyez. Avoir da öyle: aie, ayez: N’ayez pas peur.",t:[["Repose-toi !","","Dinlen!"],["Reposez-vous !","","Dinlenin!"],["Ne te lève pas !","","Kalkma!"],["Ne vous levez pas !","","Kalkmayın!"],["Sois calme. / Soyez calme.","","Sakin ol. / Sakin olun."]],ex:[["Couche-toi tôt ce soir.","Bu akşam erken yat."],["Ne prenez pas ce médicament sans ordonnance.","Bu ilacı reçetesiz almayın."]],
gaps:[["Monsieur, asseyez-___ ici.","vous",["toi","se"],"Beyefendi, buraya oturun.","vous ile emir: -vous."],["Karim, repose-___ un peu !","toi",["te","tu"],"Karim, biraz dinlen!","Olumlu emirde te → toi."],["Ne ___ pas dans la chambre, docteur !","fumez",["fumer","fumons"],"Odada sigara içmeyin doktor!","vous: -ez."],["Ne ___ lève pas, tu es malade.","te",["toi","se"],"Kalkma, hastasın.","Olumsuzda öne: ne te lève pas."],["___ prudent, la route est dangereuse.","Sois",["Es","Être"],"Dikkatli ol, yol tehlikeli.","être, tu: sois."]]},
{h:"Yapman gerekirdi, gerek: tu devrais, il faut",p:"Kibar tavsiye için devoir'ın özel bir biçimi kullanılır: tu devrais, vous devriez “-sen iyi olur”. Arkasından çekimsiz fiil gelir. Genel kural için il faut + çekimsiz fiil dersin; hiç değişmez. Il ne faut pas “-memek gerekir” demektir, “gerek yok” değil.",t:[["tu devrais dormir","","uyusan iyi olur"],["vous devriez dormir","","uyusanız iyi olur"],["il faut boire de l’eau","","su içmek gerekir"],["il ne faut pas fumer","","sigara içmemek gerekir"]],ex:[["Vous devriez voir un médecin.","Bir doktora görünseniz iyi olur."],["En cas d’urgence, il faut appeler le 15.","Acil durumda 15'i aramak gerekir."]],
gaps:[["Tu tousses beaucoup. Tu ___ rester au lit.","devrais",["devriez","dois de"],"Çok öksürüyorsun. Yatakta kalsan iyi olur.","tu → devrais."],["Il ___ prendre le sirop après le repas.","faut",["faux","doit de"],"Şurubu yemekten sonra almak gerekir.","Genel kural: il faut."],["Vous devriez ___ moins de café.","boire",["buvez","bu"],"Daha az kahve içseniz iyi olur.","Arkasından çekimsiz fiil."],["Il ne faut ___ toucher la blessure.","pas",["non","de"],"Yaraya dokunmamak gerekir.","il ne faut pas + fiil."]]}]},
c:{title:"Hastaya öğütler",scene:"Karim kanepede, etrafında dört danışman var.",b:`Karim est tombé et il s’est cassé le bras.|Karim düştü ve kolunu kırdı.
Prenez un comprimé après chaque repas.|Her yemekten sonra bir tablet alın.
Tu devrais aller chez le dentiste.|Diş hekimine gitsen iyi olur.
Ne te lève pas, reste au lit.|Kalkma, yatakta kal.
Il ne faut pas fumer dans la chambre.|Odada sigara içmemek gerekir.
Heureusement, la blessure n’est pas grave.|Neyse ki yara ciddi değil.`,y:`Dinlen!|Repose-toi !;Reposez-vous !|repose-toi
Bir doktora görünsen iyi olur.|Tu devrais voir un médecin.;Tu devrais aller chez le médecin.;Tu devrais voir un docteur.;Tu devrais aller voir un médecin.|tu devrais
Grip oldum.|J’ai la grippe.|avoir la grippe
Bu ilacı almayın.|Ne prenez pas ce médicament.|ne … pas`},
r:{title:"Buzdolabındaki reçete",scene:"Karim'in karısı, doktorun kâğıdını buzdolabına yapıştırdı. Altına da kendi maddesini ekledi.",intro:"Talimatları oku. Karim ne yapmamalı?",gloss:"plâtre=alçı;bouger=kıpırdatmak;oreiller=yastık;gonfler=şişmek;signé=imza",text:["MONSIEUR KARIM BENALI : bras gauche cassé. Le plâtre reste six semaines.","Les premiers jours, reposez-vous et dormez avec le bras sur un oreiller. Bougez les doigts tous les matins. Ne mettez jamais le plâtre sous l’eau. Il ne faut pas conduire et il ne faut rien porter de lourd.","Contre la douleur, prenez un comprimé trois fois par jour, toujours pendant le repas. Si vous avez mal à l’estomac, arrêtez et appelez votre médecin.","Si la main gonfle ou devient bleue, c’est une urgence : allez tout de suite à l’hôpital.","Et une dernière règle, très importante : ne descends pas à l’atelier “juste pour cinq minutes”. Ceyda répare les vélos, toi, tu regardes la télé. Signé : ta femme."],qs:`Karim her sabah ne yapmalı?|Bouger les doigts|Prendre une douche;Porter un sac|Bougez les doigts tous les matins.
Tabletler ne zaman alınıyor?|Pendant le repas|Avant le repas;Avant de dormir|toujours pendant le repas
Midesi ağrırsa ne yapmalı?|Doktorunu aramalı|İki tablet almalı;Hastaneye koşmalı|arrêtez et appelez votre médecin
Hangi durumda hastaneye gitmeli?|Eli şişerse|Uyuyamazsa;Midesi ağrırsa|Si la main gonfle ou devient bleue, c’est une urgence
Son kuralı kim yazmış?|Sa femme|Le médecin;Ceyda|Signé : ta femme.`},
l:{title:"Boş kapı önü",scene:"Pazartesi akşamı. Camille hastaneden yeni geldi, Ceyda pencerenin önünde.",lines:`Ceyda f: Pour la première fois, il n’y a pas de vélo ce matin.|İlk kez bu sabah bisiklet yok.
Camille f2: Il est peut-être en vacances, ton M.|Belki tatildedir senin M.
Ceyda f: En février ? Non. Vendredi, le boulanger l’a entendu : il toussait très fort.|Şubatta mı? Hayır. Cuma günü fırıncı onu duymuş: çok kötü öksürüyormuş.
Camille f2: Ah.|Ah.
Ceyda f: Camille ? Pourquoi tu ne me regardes pas ? Il est à l’hôpital ?|Camille? Neden bana bakmıyorsun? Hastanede mi?
Camille f2: Je suis infirmière. Je ne parle jamais des malades, tu le sais.|Ben hemşireyim. Hastalardan asla söz etmem, biliyorsun.
Ceyda f: Oui, pardon. Tu as raison.|Evet, pardon. Haklısın.
Camille f2: Mais tu devrais faire une soupe. Une grande.|Ama bir çorba yapsan iyi olur. Büyük bir tencere.
Ceyda f: Pour qui ?|Kime?
Camille f2: Pour moi, bien sûr. Je mange beaucoup au travail.|Bana elbette. İşte çok yiyorum.`,qs:`Bu pazartesi ne farklı?|Bisiklet gelmedi|Karim geldi;İki bisiklet geldi|0
Fırıncı ne duymuş?|M. öksürüyormuş|M. şarkı söylüyormuş;M. düşmüş|2
Camille neden cevap vermiyor?|Hastalardan söz edemez|M.'yi tanımıyor;Çok yorgun|5
Camille ne öneriyor?|De faire une soupe|D’acheter du sirop;D’appeler les pompiers|7
Çorba aslında kime gidecek?|M.'ye, büyük ihtimalle|Karim'e, büyük ihtimalle;Fırıncıya, büyük ihtimalle|9`},
s:{title:"Tavsiye ver",scene:"Bir arkadaşın arıyor, sesi çok kötü geliyor.",rep:`J’ai mal à l’estomac depuis hier.|Dünden beri midem ağrıyor.
Tu devrais rester au lit.|Yatakta kalsan iyi olur.
Prends ce sirop deux fois par jour.|Bu şurubu günde iki kez al.
Repose-toi et bois beaucoup d’eau.|Dinlen ve çok su iç.
Je suis tombé dans l’escalier.|Merdivenden düştüm.`,me:"Sen",other:"Tomasz",g:"m",role:`Allô ? Je ne vais pas bien du tout…|Qu’est-ce que tu as ?|Nesi olduğunu sor.
Je tousse et j’ai mal à la tête.|Tu as peut-être la grippe.|Belki grip olduğunu söyle.
Je dois aller travailler quand même.|Non, tu devrais rester au lit.|Hayır de, yatakta kalsa iyi olacağını söyle.
Et pour la toux ?|Prends du sirop et bois du thé.|Şurup almasını ve çay içmesini söyle.
Tu peux m’apporter quelque chose ?|Oui, je t’apporte une soupe ce soir.|Evet de, bu akşam ona çorba getirdiğini söyle.`,own:["Hasta olduğun ya da küçük bir kaza geçirdiğin bir günü anlat. Yaklaşık 45 saniye konuş ve bunları söyle:",["Ne zaman ve nerede olduğu","Ne olduğu (je suis tombé(e), j’ai eu …)","Neren ağrıdı","Ne yaptığın ya da ne aldığın","Aynı durumdaki birine bir tavsiye"],["L’année dernière, …","Je suis tombé(e) …","J’avais mal …","J’ai pris …","Vous devriez …"],"L’hiver dernier, j’ai eu la grippe. J’étais très faible, j’avais mal à la tête et je toussais toute la nuit. Je suis resté cinq jours au lit. Mon médecin a fait une ordonnance et j’ai pris un sirop horrible. Heureusement, ma sœur a fait de la soupe. Si vous êtes malade, reposez-vous ! Vous ne devriez pas aller travailler avec de la fièvre."]},
y:{title:"Geçmiş olsun",scene:"Hugo, Karim'e yazıyor. Karim'in cevap vermesi zor: sol eliyle yazıyor.",order:["Cher Karim,","Ceyda m’a raconté ton accident, je suis désolé.","Tu devrais dormir beaucoup et regarder des films drôles.","Ne va pas à l’atelier, ta femme sera très en colère !","Je passe demain avec ma guitare.","Tu as besoin de quelque chose ?","Hugo"],task:"Hasta ya da yaralı bir arkadaşına yaz. En az 5 cümle, 45 kelime civarı.",points:["Selam ver, ne duyduğunu yaz","Nasıl olduğunu sor","İki tavsiye ver (tu devrais, il faut …)","Bir şey yapmamasını söyle (ne … pas)","Yardım öner"],starts:["Cher … / Chère …,","J’ai appris que …","Tu devrais …","Ne … pas …","Je peux …"],must:[["devrais|devriez|il faut|repose|prends|bois|reste","Tavsiye verdin"],["\\bn[e.]","Bir şey yapmamasını söyledin"]],sample:"Chère Zoé,\n\nTa mère m’a raconté ton accident de ski. Comment vas-tu ? Le genou, c’est long, alors il faut être calme. Tu devrais rester au lit et mettre de la glace trois fois par jour. Ne marche pas trop et ne prends pas l’escalier. Je peux faire tes courses et je t’apporterai des livres samedi.\n\nGuéris vite !\n\nDeniz"},
t:{scene:"Çorba büyük bir termosta hastaneye gitti. Termos ertesi gün yıkanmış olarak döndü. İçinde bir not: “Pas assez de sel. Merci. M.”",r:`Pharmacie du Pont : ce sirop n’est pas pour les enfants de moins de six ans ni pour les femmes enceintes.|Şurubu kim alabilir?|Bir yetişkin|Bir bebek;Hamile bir kadın
En cas d’accident, ne bougez pas le blessé. Appelez les pompiers au 18 et attendez dehors pour montrer le chemin.|Yaralıya ne yapılmamalı?|Onu kıpırdatmamalı|Onunla konuşmamalı;Onu örtmemeli
Le docteur Lambert est absent cette semaine. Pour une ordonnance, adressez-vous au docteur Marin, au deuxième étage.|Reçete için nereye gitmeli?|Chez le docteur Marin|Chez le docteur Lambert;À la pharmacie`,l:`f: Tu fumes encore ? ~m: Non, j’ai arrêté. Je me sens plus fort maintenant.|Adam ne yapmış?|Sigarayı bırakmış|Diyete başlamış;Doktora gitmiş
m2: Vous êtes tombée où, madame ? ~f2: Dans la salle de bains, et j’ai mal au doigt.|Kadın nerede düşmüş?|Dans la salle de bains|Dans l’escalier;Dans la rue
f: Le dentiste a une place demain à huit heures. ~m: C’est trop tôt ! ~f: Tant pis, vas-y quand même.|Randevu ne zaman?|Yarın sekizde|Bugün sekizde;Öbür gün`,y:`Diş hekimine git.|Va chez le dentiste.;Allez chez le dentiste.
Daha az kahve içsen iyi olur.|Tu devrais boire moins de café.
Kolunu kırdı (o, erkek).|Il s’est cassé le bras.`,s:`Midenin ağrıdığını söyle.|J’ai mal à l’estomac.;J’ai mal au ventre.
Bir arkadaşına dinlenmesini söyle.|Repose-toi !;Repose-toi.;Tu devrais te reposer.
Bir kaza olduğunu ve itfaiyeyi araması gerektiğini söyle.|Il y a un accident, il faut appeler les pompiers.;Il y a eu un accident, il faut appeler les pompiers.;Il y a un accident, appelez les pompiers !;Il y a eu un accident, appelez les pompiers !`}});
