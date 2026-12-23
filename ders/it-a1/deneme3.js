E({n:3,title:"İş ve yol",r:[
{t:["Il bar Aurora cerca una cameriera o un cameriere per la mattina. Il lavoro comincia alle sei e mezza e finisce a mezzogiorno, dal lunedì al sabato.","Devi essere gentile e veloce. Devi parlare italiano; l'inglese non è importante. Il bar è dentro la stazione, davanti al binario 1. Per informazioni: chiedere a Nadia, dopo le due."],q:`İş günün hangi bölümünde?|La mattina|Il pomeriggio;La sera
Hangi gün iş yok?|La domenica|Il sabato;Il lunedì
Ne önemli değil?|Parlare inglese|Parlare italiano;Essere veloci
Kafe nerede?|Nella stazione|In piazza;Vicino al museo`},
{t:["Gentili viaggiatori, sabato 5 e domenica 6 la metropolitana è chiusa. Potete prendere l'autobus M1: parte ogni dieci minuti dalla fermata davanti alla posta.","L'autobus è gratis, ma è più lento: per il centro ci vogliono trenta minuti. L'ultimo parte a mezzanotte. Lunedì la metropolitana torna normale."],q:`Metro ne zaman kapalı?|Il fine settimana|Lunedì;Ogni notte
Otobüs nereden kalkıyor?|Davanti alla posta|Davanti alla stazione;Dal centro
Otobüs bileti ne kadar?|È gratis.|Dieci euro;Trenta euro
Merkeze yolculuk ne kadar sürüyor?|30 minuti|10 minuti;12 minuti`},
{t:["Mi chiamo Karim e faccio l'autista. Mi alzo alle quattro di mattina, perché il primo autobus parte alle cinque e un quarto. La città è bella quando non c'è nessuno!","Finisco all'una e mangio a casa con mia moglie. Il pomeriggio dormo un po' e poi gioco con i bambini. La sera non esco mai: alle nove sono già a letto."],q:`Karim ne iş yapıyor?|L'autista|Il medico;Il cuoco
Kaçta kalkıyor?|Alle quattro|Alle cinque e un quarto;All'una
Öğle yemeğini nerede yiyor?|A casa|Al bar;In autobus
Akşam ne yapıyor?|Va a letto presto.|Esce con gli amici.;Lavora.`}],
l:[{t:`Nadia f: Buongiorno! Lei è qui per il lavoro?|İyi günler! İş için mi geldiniz?
Omar m: Sì, mi chiamo Omar. Faccio il cameriere da due anni.|Evet, adım Omar. İki yıldır garsonluk yapıyorum.
Nadia f: Bene! Può cominciare alle sei e mezza?|Güzel! Altı buçukta başlayabilir misiniz?
Omar m: Sì, abito qui vicino. Vengo a piedi.|Evet, yakında oturuyorum. Yürüyerek gelirim.
Nadia f: Perfetto. Può venire domani per una prova?|Harika. Yarın deneme için gelebilir misiniz?
Omar m: Domani no, ma giovedì posso.|Yarın olmaz ama perşembe gelebilirim.`,q:`Omar ne zamandır garson?|Da due anni|Da sei anni;Da due mesi
İşe nasıl gelecek?|A piedi|In autobus;In bicicletta
Deneme ne zaman?|Giovedì|Domani;Oggi`},
{t:`Turista f2: Scusi, dov'è il museo della musica?|Affedersiniz, müzik müzesi nerede?
Karim m2: È in centro. Può prendere questo autobus.|Merkezde. Bu otobüse binebilirsiniz.
Turista f2: Bene! A quale fermata devo scendere?|Güzel! Hangi durakta inmem gerekiyor?
Karim m2: Alla quinta, davanti a una chiesa. Poi vada a sinistra.|Beşincide, bir kilisenin önünde. Sonra sola gidin.
Turista f2: Il museo è aperto oggi?|Müze bugün açık mı?
Karim m2: Oggi è martedì… Sì, è chiuso solo il lunedì.|Bugün salı… Evet, yalnız pazartesi kapalı.
Turista f2: Grazie mille!|Çok teşekkürler!`,q:`Turist nereye gidiyor?|Al museo|In chiesa;Alla stazione
Kaçıncı durakta inecek?|Alla quinta|Alla prima;Alla quarta
İndikten sonra nereye gidecek?|A sinistra|A destra;Dritto
Müze hangi gün kapalı?|Il lunedì|Il martedì;La domenica`},
{t:`Collega f: Omar, sei stanco?|Omar, yorgun musun?
Omar m: Sì, molto. Ieri ho lavorato dieci ore.|Evet, çok. Dün on saat çalıştım.
Collega f: Dieci ore! Perché?|On saat mi! Neden?
Omar m: Il mio collega è malato e non può venire.|İş arkadaşım hasta ve gelemiyor.
Collega f: Vuoi un caffè?|Kahve ister misin?
Omar m: No, grazie. Voglio solo dormire!|Hayır, teşekkürler. Yalnızca uyumak istiyorum!`,q:`Omar dün kaç saat çalıştı?|Dieci|Due;Dodici
Kim hasta?|Il collega|Omar;Il capo
Omar ne istiyor?|Dormire|Un caffè;Mangiare`}],
y:`Yarın çalışmam gerek.|Domani devo lavorare.;Devo lavorare domani.
Merkeze otobüsle gidiyorum.|Vado in centro in autobus.
Yedide kalkıyorum.|Mi alzo alle sette.
Babam doktor.|Mio padre è medico.;Mio padre è un medico.;Mio padre fa il medico.
Banka postanenin yanında.|La banca è accanto alla posta.;La banca è vicino alla posta.`,
m:{task:"Bir iş ilanına cevap yaz: kendini ve deneyimini tanıt. En az 5 cümle, 30 kelime civarı.",points:["Adın ve nereli olduğun","Ne iş yaptığın","Hangi günler ya da saatler çalışabildiğin","İşle ilgili bir soru"],must:[["lavor|faccio","İşinden söz ettin"],["poss|puo|può","posso kullandın"]],sample:"Buongiorno,\n\nmi chiamo Deniz e sono di Ankara. Faccio il cameriere da tre anni. Parlo turco, inglese e un po' di italiano. Posso lavorare la mattina e anche il sabato. Abito vicino alla stazione.\n\nQuando posso cominciare?\n\nDeniz"},
s:`Ne iş yaptığını sor.|Che lavoro fai?;Che lavoro fa?
Müzeye nasıl gidildiğini sor.|Come arrivo al museo?
Pazartesi başlayabileceğini söyle.|Posso cominciare lunedì.
Bir ofiste çalıştığını söyle.|Lavoro in un ufficio.;Lavoro in ufficio.
Durağın bankanın önünde olduğunu söyle.|La fermata è davanti alla banca.
Yorgun olduğunu söyle.|Sono stanco.;Sono stanca.`});
