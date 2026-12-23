K({k:"days",name:"Günler, aylar ve kutlamalar",story:"Signora Bassi cumartesi yetmiş yaşına giriyor ama kimseye söylemiyor. Marta'nın bir planı var. Bu konuda günleri, ayları söylemeyi ve birini kutlamayı öğreneceksin.",
can:["Kısa bir davetiyeyi anlarsın.","Bir parti planlayan iki kişiyi anlarsın.","Doğum gününü söyler, birini kutlarsın.","Haftanı ya da bir partiyi anlatan kısa bir mesaj yazarsın."],
w:`Haftanın günleri|Buzdolabının üstünde haftalık bir plan asılı.
il lunedì|pazartesi|Il lunedì studio a casa.|Pazartesileri evde ders çalışırım.
il martedì|salı|Il martedì ho lezione.|Salıları dersim var.
il mercoledì|çarşamba|Il mercoledì vado al mercato.|Çarşambaları pazara giderim.
il giovedì|perşembe|Il giovedì finisco tardi.|Perşembeleri geç bitiririm.
il venerdì|cuma|Il venerdì mangiamo il pesce.|Cumaları balık yeriz.
il sabato|cumartesi|Il sabato Luca non lavora.|Luca cumartesileri çalışmaz.
la domenica|pazar (günü)|La domenica dormo fino alle dieci.|Pazarları ona kadar uyurum.
il giorno|gün|Che giorno è oggi?|Bugün günlerden ne?
la settimana|hafta|Una settimana ha sette giorni.|Bir haftada yedi gün var.
il fine settimana|hafta sonu|Che cosa fai il fine settimana?|Hafta sonu ne yaparsın?
qualche volta|bazen|Qualche volta cucina Marta.|Bazen Marta yemek yapar.

Aylar|Marta doğum günlerini takvime yazıyor.
il mese|ay (30 gün)|Il mese ha trenta giorni.|Ay otuz çekiyor.
gennaio|ocak|A gennaio fa freddo.|Ocakta hava soğuk olur.
febbraio|şubat|Il mese di febbraio è corto.|Şubat ayı kısadır.
marzo|mart|Marta è nata a marzo.|Marta martta doğdu.
aprile|nisan|Ad aprile vado a Rimini.|Nisanda Rimini'ye gidiyorum.
maggio|mayıs|Il parco è bello a maggio.|Park mayısta güzeldir.
giugno|haziran|La scuola finisce a giugno.|Okul haziranda bitiyor.
luglio|temmuz|A luglio andiamo al mare.|Temmuzda denize gidiyoruz.
agosto|ağustos|Ad agosto la trattoria è chiusa.|Ağustosta lokanta kapalı.
settembre|eylül|Il corso comincia a settembre.|Kurs eylülde başlıyor.
ottobre|ekim|Leo è nato a ottobre.|Leo ekimde doğdu.
novembre|kasım|A novembre comincia Pedro.|Kasımda Pedro başlıyor.
dicembre|aralık|A dicembre torno ad Ankara.|Aralıkta Ankara'ya dönüyorum.

Kutlama|Cumartesiye üç gün kaldı.
la primavera|ilkbahar|La primavera è bella qui.|Burada ilkbahar güzel.
l'estate|yaz|L'estate è lunga.|Yaz uzun.
l'autunno|sonbahar|Mi piace l'autunno.|Sonbaharı severim.
l'inverno|kış|L'inverno è freddo.|Kış soğuk.
l'anno|yıl|L'anno ha dodici mesi.|Bir yılda on iki ay var.
la data|tarih|Qual è la data di oggi?|Bugünün tarihi ne?
il compleanno|doğum günü|Oggi è il mio compleanno.|Bugün benim doğum günüm.
la festa|parti; bayram|La festa è sabato sera.|Parti cumartesi akşamı.
il regalo|hediye|Il regalo è per te.|Hediye senin için.
Auguri!|Tebrikler! İyi dilekler!|Tanti auguri! Oggi hai sei anni!|İyi ki doğdun! Bugün altı yaşındasın!
primo|birinci, ilk|Oggi è il primo maggio.|Bugün bir mayıs.
felice|mutlu|La signora è molto felice.|Hanımefendi çok mutlu.`,
g:{title:"il mio, la mia ve mi alzo",scene:"Davetiye yazılacak: kimin doğum günü, kimin evi?",rules:[
{h:"Benim, senin: il mio, la tua",p:"İyelik kelimesi sahibine değil eşyaya uyar ve önüne artikel gelir: il mio libro, la mia casa. “Onun” il suo, la sua. Tek bir akrabadan söz ederken artikel düşer: mia madre, tuo fratello. Çoğulda artikel kalır: i miei genitori.",t:[["il mio regalo, la mia festa","","hediyem, partim"],["il tuo regalo, la tua festa","","hediyen, partin"],["il suo regalo, la sua festa","","onun hediyesi, onun partisi"],["mia sorella, tuo padre","","kız kardeşim, baban"]],ex:[["Il mio compleanno è a maggio.","Doğum günüm mayısta."],["Quando è la tua festa?","Partin ne zaman?"]],
gaps:[["___ casa è piccola.","La mia",["Il mio","Mia"],"Evim küçük.","casa dişil: la mia."],["Dov'è ___ regalo?","il tuo",["la tua","tuo"],"Hediyen nerede?","regalo eril: il tuo."],["___ madre si chiama Silvia.","Mia",["La mia","Mio"],"Annemin adı Silvia.","Tek akrabada artikel yok."],["Luca è qui con ___ moglie.","sua",["la sua","suo"],"Luca karısıyla burada.","moglie dişil ve akraba: sua."],["___ amici arrivano alle otto.","I miei",["Il mio","Le mie"],"Arkadaşlarım sekizde geliyor.","amici eril çoğul: i miei."]]},
{h:"Kalkıyorum: mi alzo",p:"Kişinin kendine yaptığı işlerde fiilin önüne mi, ti, si, ci gelir. Mi chiamo'yu buradan biliyorsun. Günün önündeki il ya da la “her” anlamı verir: il lunedì her pazartesi, yalnız lunedì ise bu pazartesi.",t:[["mi alzo","","kalkıyorum"],["ti alzi","","kalkıyorsun"],["si alza","","kalkıyor"],["ci alziamo","","kalkıyoruz"]],ex:[["La domenica mi alzo tardi.","Pazarları geç kalkarım."],["A che ora ti alzi?","Kaçta kalkıyorsun?"]],
gaps:[["Io ___ alzo alle sette.","mi",["ti","si"],"Yedide kalkıyorum.","Io: mi."],["A che ora ___ alzi?","ti",["mi","si"],"Kaçta kalkıyorsun?","Tu: ti."],["Marta si ___ presto.","alza",["alzo","alzi"],"Marta erken kalkıyor.","Lei: si alza."],["___ sabato lavoro sempre.","Il",["La","Lo"],"Cumartesileri hep çalışırım.","Her cumartesi: il sabato."]]}]},
c:{title:"Parti planı",scene:"Marta ve Derya plan yapıyor.",b:`Il mio compleanno è a maggio.|Doğum günüm mayısta.
La festa è sabato sera.|Parti cumartesi akşamı.
Il lunedì mi alzo presto.|Pazartesileri erken kalkarım.
Che giorno è oggi?|Bugün günlerden ne?
Compriamo un regalo per lei.|Ona bir hediye alıyoruz.
Mia sorella arriva venerdì.|Kız kardeşim cuma geliyor.`,y:`Doğum günün ne zaman?|Quando è il tuo compleanno?;Quand'è il tuo compleanno?|il tuo …
Pazarları geç kalkarım.|La domenica mi alzo tardi.;Mi alzo tardi la domenica.|mi alzo
Parti cuma günü.|La festa è venerdì.;La festa è il venerdì.|bu cuma: artikel yok
Hediye senin için.|Il regalo è per te.|için = per`},
r:{title:"Gizli davet",scene:"Marta apartmandaki herkesin kapısının altına bu kâğıdı atmış.",intro:"Bir davetiye okuyorsun. Önce bir kez baştan sona oku.",gloss:"vicini=komşular;segreto=sır;torta=pasta;cortile=avlu;settanta=yetmiş",text:["Cari vicini,","sabato 10 ottobre è il compleanno della signora Bassi. Compie settanta anni! La festa è alle sei di sera, nel giardino dietro la casa.","Derya fa la torta e io compro il vino. Potete portare un piatto o un po' di frutta. Il regalo lo compriamo insieme: cinque euro a persona.","Attenzione, è un segreto! La signora non sa niente. Il sabato torna a casa alle sei e un quarto.","Marta, secondo piano"],qs:`Parti hangi ayda?|A ottobre|A novembre;A dicembre|sabato 10 ottobre è il compleanno della signora Bassi.
Parti nerede?|Nel giardino|A casa di Marta;In trattoria|La festa è alle sei di sera, nel giardino dietro la casa.
Pastayı kim yapıyor?|Derya|Marta;La signora Bassi|Derya fa la torta e io compro il vino.
Hediye için kişi başı ne kadar?|Cinque euro|Sei euro;Dieci euro|Il regalo lo compriamo insieme: cinque euro a persona.
Bayan Bassi partiyi biliyor mu?|Hayır|Evet;Söylenmiyor|La signora non sa niente.`},
l:{title:"Hangi hediye?",scene:"Derya ve Marta mutfakta fısıldaşıyor.",lines:`Marta f2: Allora, che regalo compriamo?|Peki, ne hediye alıyoruz?
Derya f: Una borsa? Alla signora piacciono le borse.|Çanta? Hanımefendi çantaları sever.
Marta f2: Ha già dieci borse! Una lampada?|Zaten on çantası var! Lamba?
Derya f: Mmm. E una bicicletta?|Hımm. Peki bisiklet?
Marta f2: Ha settanta anni, Derya!|Yetmiş yaşında, Derya!
Derya f: Sì, ma ogni domenica va al parco a piedi.|Evet, ama her pazar parka yürüyerek gidiyor.
Marta f2: È vero. Quanto costa una bicicletta?|Doğru. Bir bisiklet ne kadar?
Derya f: Al mercato, cinquanta euro. Il mercato è mercoledì.|Pazarda elli avro. Pazar çarşamba günü.
Marta f2: Mercoledì lavoro. Puoi andare tu?|Çarşamba çalışıyorum. Sen gidebilir misin?
Derya f: Sì, vado io la mattina, prima del lavoro.|Evet, sabah işten önce ben giderim.`,qs:`Neden çanta almıyorlar?|Ha già molte borse.|Costano troppo.;Non le piacciono.|2
Bayan Bassi pazar günleri ne yapıyor?|Va al parco.|Va al mercato.;Lavora.|5
Hangi hediyeyi alıyorlar?|Una bicicletta|Una lampada;Una borsa|7
Pazar hangi gün?|Mercoledì|Domenica;Martedì|7
Pazara kim gidiyor?|Derya|Marta;Luca|9`},
s:{title:"Kutla",scene:"Bir arkadaşının doğum günü partisindesin.",rep:`Tanti auguri!|İyi ki doğdun!
Il mio compleanno è a luglio.|Doğum günüm temmuzda.
Questo regalo è per te.|Bu hediye senin için.
La domenica mi alzo tardi.|Pazarları geç kalkarım.
Che cosa fai sabato?|Cumartesi ne yapıyorsun?`,me:"Misafir",other:"Marta",g:"f2",role:`Ciao! Benvenuta alla mia festa!|Tanti auguri, Marta!|Marta'nın doğum gününü kutla.
Grazie! Che bello, un regalo!|Sì, è per te.|Evet de, onun için olduğunu söyle.
Quando è il tuo compleanno?|Il mio compleanno è a giugno.|Doğum gününün haziranda olduğunu söyle.
In estate, che bello! Fai una festa?|Sì, faccio sempre una festa.|Evet de, her zaman parti yaptığını söyle.
Che cosa fai domenica?|Domenica dormo!|Pazar günü uyuyacağını söyle.`,own:["Haftanı ve sevdiğin günü anlat. Yaklaşık 30 saniye konuş ve bunları söyle:",["Kaçta kalktığın","Hangi günler çalıştığın ya da dersin olduğu","Hafta sonu ne yaptığın","Doğum gününün hangi ayda olduğu"],["Mi alzo alle …","Il lunedì …","Il sabato …","Il mio compleanno è a …"],"Dal lunedì al venerdì mi alzo alle sette e lavoro in ufficio. Il martedì ho lezione di italiano. Il sabato vado al mercato e la domenica mi alzo tardi. Il mio compleanno è a novembre. Mi piace l'autunno."]},
y:{title:"Partiye davet",scene:"Pedro da partiye çağrılacak.",order:["Ciao Pedro,","sabato è il compleanno della signora Bassi.","La festa è alle sei, nel nostro giardino.","Io faccio una torta turca.","Puoi venire?","Derya"],task:"Şimdi kendi partine bir arkadaşını davet et. En az 5 cümle, 30 kelime civarı.",points:["Selam ver","Ne kutladığını yaz","Günü ve saati yaz","Yeri yaz","Gelip gelemeyeceğini sor"],starts:["Ciao Pedro,","Sabato è …","La festa è alle …","Il mio compleanno …","Puoi …?"],must:[["luned|marted|mercoled|gioved|venerd|sabato|domenica","Günü yazdın"],["festa|compleanno","Ne kutladığını yazdın"]],sample:"Ciao Anna,\n\nvenerdì è il mio compleanno! La festa è alle otto di sera, a casa mia. Mia madre fa una torta e io cucino la pasta. Arrivano anche i miei amici del corso. Il regalo non è importante.\n\nPuoi venire?\n\nDeniz"},
t:{scene:"Signora Bassi bisikletiyle parkta tur atıyor.",r:`Il museo è chiuso il lunedì e il primo gennaio.|Müze hangi gün kapalı?|Il lunedì|La domenica;Il martedì
Mia figlia è nata a marzo, mio figlio ad agosto.|Oğlu hangi ayda doğdu?|Ad agosto|A marzo;A maggio
Caro Luca, tanti auguri! Il tuo regalo arriva giovedì.|Hediye ne zaman geliyor?|Giovedì|Venerdì;Oggi`,l:`f: Quando è il tuo compleanno? ~m: A dicembre, in inverno.|Doğum günü hangi mevsimde?|Kışın|Yazın;Sonbaharda
m: La festa è venerdì? ~f: No, è sabato.|Parti ne zaman?|Cumartesi|Cuma;Pazar
f: A che ora ti alzi la domenica? ~m2: Mi alzo alle dieci.|Adam pazar kaçta kalkıyor?|Onda|İkide;On ikide`,y:`Doğum günüm nisanda.|Il mio compleanno è ad aprile.;Il mio compleanno è a aprile.;Il mio compleanno è in aprile.
Sekizde kalkıyorum.|Mi alzo alle otto.
Bugün pazartesi.|Oggi è lunedì.;È lunedì oggi.`,s:`Birinin doğum gününü kutla.|Tanti auguri!;Auguri!;Buon compleanno!
Bugün günlerden ne olduğunu sor.|Che giorno è oggi?
Partinin cumartesi olduğunu söyle.|La festa è sabato.;La festa è sabato sera.`}});
