K({k:"food",name:"Yiyecek ve içecek",story:"Derya'nın mesleği aşçılık. Bologna'da küçük bir lokantada iş arıyor ama önce evde ilk akşam yemeğini pişirecek. Bu konuda yemekten söz etmeyi ve sipariş vermeyi öğreneceksin.",
can:["Kısa bir menüyü ve yemek mesajını anlarsın.","Lokantadaki sipariş konuşmasını anlarsın.","Sipariş verir, neyi sevip sevmediğini söylersin.","Ne yediğini anlatan kısa bir mesaj yazarsın."],
w:`Kahvaltı|İlk sabah. Marta sofrayı kuruyor.
la colazione|kahvaltı|La colazione è pronta.|Kahvaltı hazır.
il caffè|kahve|Il caffè è molto caldo.|Kahve çok sıcak.
il tè|çay|Il tè è per Derya.|Çay Derya için.
il latte|süt|Il latte è freddo.|Süt soğuk.
l'acqua|su|Un bicchiere d'acqua, grazie.|Bir bardak su, teşekkürler.
il succo|meyve suyu|Un succo di mela, grazie.|Bir elma suyu, teşekkürler.
il pane|ekmek|Il pane è buono.|Ekmek güzel.
il formaggio|peynir|Il formaggio è italiano.|Peynir İtalyan.
l'uovo|yumurta (çoğulu dişi)|Mangio un uovo.|Bir yumurta yiyorum.
lo zucchero|şeker|Il tè è senza zucchero.|Çay şekersiz.
bere|içmek|Che cosa vuoi bere?|Ne içmek istersin?
per favore|lütfen|Un caffè, per favore.|Bir kahve lütfen.

Öğle yemeği|Derya mutfağa giriyor.
il pranzo|öğle yemeği|Il pranzo è all'una.|Öğle yemeği saat birde.
la pasta|makarna; hamur|La pasta è sul tavolo.|Makarna masada.
il riso|pirinç, pilav|Il riso è turco.|Pirinç Türk pirinci.
la carne|et|Marta non mangia la carne.|Marta et yemez.
il pollo|tavuk|Mi piace il pollo.|Tavuk severim.
il pesce|balık|Il pesce è fresco.|Balık taze.
la verdura|sebze|La verdura è buona.|Sebze güzel.
il pomodoro|domates|Un pomodoro è qui.|Bir domates burada.
la patata|patates|La patata è grande.|Patates büyük.
il sale|tuz|Il sale, per favore!|Tuz lütfen!
l'olio|(sıvı) yağ|L'olio è di Bari.|Yağ Bari'den.
mangiare|yemek (fiil)|Mi piace mangiare.|Yemek yemeyi severim.
cucinare|yemek pişirmek|Oggi voglio cucinare io.|Bugün ben pişirmek istiyorum.

Tatlı ve meyve|Yemekten sonra herkes biraz tatlı istiyor.
la frutta|meyve|La frutta è fresca.|Meyve taze.
la mela|elma|Mangio una mela.|Bir elma yiyorum.
l'arancia|portakal|L'arancia è dolce.|Portakal tatlı.
il gelato|dondurma|Mi piace il gelato.|Dondurma severim.
buono|iyi; lezzetli|Il gelato è buono!|Dondurma lezzetli!
con|ile|Un tè con il latte.|Sütlü bir çay.
senza|-siz, olmadan|Un caffè senza latte.|Sütsüz bir kahve.
e|ve|Pane e formaggio, per favore.|Ekmek ve peynir lütfen.
o|ya da|Vuoi la carne o il pesce?|Et mi istersin, balık mı?

Lokantada|Cumartesi akşamı Marta herkesi lokantaya götürüyor.
il ristorante|restoran|Il ristorante è piccolo.|Restoran küçük.
la cena|akşam yemeği|La cena è alle otto.|Akşam yemeği saat sekizde.
il vino|şarap|Il vino è rosso.|Şarap kırmızı.
la birra|bira|Una birra, per favore.|Bir bira lütfen.
il conto|hesap|Il conto, per favore!|Hesap lütfen!
volere|istemek|Voglio una pizza.|Bir pizza istiyorum.
Buon appetito!|Afiyet olsun!|La cena è pronta. Buon appetito!|Yemek hazır. Afiyet olsun!
prego|rica ederim; buyurun|Prego, il menù è qui.|Buyurun, menü burada.`,
g:{title:"il, la, un, una ve mi piace",scene:"Derya menüyü okuyor, sonra ne sevdiğini söyleyecek.",rules:[
{h:"Artikeller: il, lo, la, l' / un, uno, una",p:"Eril isim il ve un, dişil isim la ve una alır. -o ile biten çoğunlukla eril, -a ile biten dişildir. Ünlüyle başlayan isimde l' gelir. s + ünsüz ya da z ile başlayan eril isimde lo ve uno kullanılır.",t:[["il gelato → un gelato","","dondurma → bir dondurma"],["la mela → una mela","","elma → bir elma"],["l'arancia → un'arancia","","portakal → bir portakal"],["lo zucchero, lo studente","","şeker, öğrenci"]],ex:[["Il pane è buono.","Ekmek güzel."],["Un caffè e una birra.","Bir kahve ve bir bira."]],
gaps:[["___ carne è buona.","La",["Il","Lo"],"Et güzel.","carne dişil: la."],["Dov'è ___ zucchero?","lo",["il","la"],"Şeker nerede?","z ile başlayan eril isim: lo."],["Vorrei ___ gelato.","un",["una","uno"],"Bir dondurma isterim.","gelato eril: un."],["Mangio ___ mela.","una",["un","uno"],"Bir elma yiyorum.","mela dişil: una."],["___ acqua è fredda.","L'",["La","Il"],"Su soğuk.","Ünlüden önce l'."]]},
{h:"Severim: mi piace, mi piacciono",p:"“Severim” demek için mi piace denir, aslı “bana hoş gelir”dir. Sevilen şey tekse piace, çoksa piacciono. “Sever misin?” ti piace? olur. Fiil de gelebilir: Mi piace cucinare. Kibarca istemek için vorrei de.",t:[["Mi piace il pesce.","","Balık severim."],["Mi piacciono le mele.","","Elma severim."],["Non mi piace la birra.","","Bira sevmem."],["Vorrei un caffè.","","Bir kahve rica ederim."]],ex:[["Ti piace la pasta?","Makarna sever misin?"],["Vorrei il pollo, per favore.","Tavuk alayım lütfen."]],
gaps:[["Mi ___ il formaggio.","piace",["piacciono","piaccio"],"Peynir severim.","Tek şey: piace."],["Mi ___ le patate.","piacciono",["piace","piaci"],"Patates severim.","Çoğul: piacciono."],["___ piace il vino?","Ti",["Tu","Sei"],"Şarap sever misin?","“Sana” = ti."],["___ un tè, per favore.","Vorrei",["Mi piace","Sono"],"Bir çay rica ederim.","Kibar istek: vorrei."]]}]},
c:{title:"Sipariş ver",scene:"Garson masaya geldi.",b:`Vorrei un caffè, per favore.|Bir kahve rica ederim lütfen.
Mi piace il pesce.|Balık severim.
Non mi piace la carne.|Et sevmem.
Per me una pizza e un'acqua.|Bana bir pizza ve bir su.
Che cosa vuoi bere?|Ne içmek istersin?
Il conto, per favore.|Hesap lütfen.`,y:`Dondurma severim.|Mi piace il gelato.|Mi piace …
Bir çay rica ederim.|Vorrei un tè.;Vorrei un tè, per favore.|Vorrei …
Elma severim.|Mi piacciono le mele.|çoğul: piacciono
Süt soğuk.|Il latte è freddo.|latte eril: il`},
r:{title:"Akşam yemeğe gel",scene:"Marta, kardeşi Luca'ya mesaj atıyor.",intro:"Bir mesaj okuyorsun. Önce bir kez baştan sona oku.",gloss:"stasera=bu akşam;porta=getir;dolce=tatlı;ma=ama;invece=ise, oysa",text:["Ciao Luca!","Stasera Derya cucina per noi. La cena è alle otto. Derya fa il pollo con il riso e una verdura turca.","Io non mangio la carne, per me c'è una pasta con il pomodoro. Il dolce è un gelato al caffè.","A Derya non piace il vino, a me invece piace. Porta una bottiglia di vino e un succo d'arancia, per favore!","A Leo piace il pollo? Marta"],qs:`Yemeği kim pişiriyor?|Derya|Marta;Luca|Stasera Derya cucina per noi.
Marta ne yiyecek?|La pasta|Il pollo;Il pesce|Io non mangio la carne, per me c'è una pasta con il pomodoro.
Tatlı ne?|Il gelato|La frutta;Una torta|Il dolce è un gelato al caffè.
Şarabı kim sevmiyor?|Derya|Marta;Luca|A Derya non piace il vino, a me invece piace.
Luca ne getirecek?|Vino e succo|Pane e vino;Acqua e succo|Porta una bottiglia di vino e un succo d'arancia, per favore!`},
l:{title:"Lokantada sipariş",scene:"Derya ve Pedro bir lokantada.",lines:`Cameriere m: Buonasera! Che cosa prendete?|İyi akşamlar! Ne alırsınız?
Derya f: Per me la pasta con il pesce, per favore.|Bana balıklı makarna lütfen.
Pedro m2: Io vorrei il pollo. C'è il riso?|Ben tavuk rica ederim. Pilav var mı?
Cameriere m: No, mi dispiace. Oggi abbiamo le patate.|Hayır, üzgünüm. Bugün patates var.
Pedro m2: Va bene, mi piacciono le patate.|Olur, patates severim.
Cameriere m: E da bere?|Peki içecek?
Derya f: Un'acqua, grazie.|Bir su, teşekkürler.
Pedro m2: Per me una birra.|Bana bir bira.
Derya f: Mmm, questa pasta è buonissima!|Mmm, bu makarna çok lezzetli!
Pedro m2: Anche il pollo è buono. Il conto, per favore!|Tavuk da güzel. Hesap lütfen!`,qs:`Derya ne yiyor?|La pasta con il pesce|Il pollo con il riso;La pasta con la carne|1
Lokantada ne yok?|Il riso|Il pollo;Le patate|3
Pedro neyi sever?|Le patate|Il pesce;Il riso|4
Derya ne içiyor?|Acqua|Vino;Birra|6
Pedro sonunda ne istiyor?|Il conto|Un gelato;Un caffè|9`},
s:{title:"Sipariş ver",scene:"Bir lokantadasın. Garson yanına geliyor.",rep:`Vorrei una pizza, per favore.|Bir pizza rica ederim lütfen.
Per me un'acqua.|Bana bir su.
Mi piace il formaggio.|Peynir severim.
Non mi piace il pesce.|Balık sevmem.
Il conto, per favore.|Hesap lütfen.`,me:"Müşteri",other:"Garson",g:"m",role:`Buonasera! Che cosa prende?|Vorrei la pasta, per favore.|Makarna rica et.
Con la carne o con il pesce?|Con il pesce, grazie.|Balıklı istediğini söyle, teşekkür et.
E da bere?|Per me un'acqua.|Kendin için bir su iste.
Ecco la pasta. Buon appetito!|Grazie! La pasta è buona.|Teşekkür et, makarnanın güzel olduğunu söyle.
Vuole un gelato?|No, grazie. Il conto, per favore.|Hayır teşekkürler de, hesabı iste.`,own:["Ne yemeyi sevdiğini anlat. Yaklaşık 30 saniye konuş ve bunları söyle:",["Sevdiğin iki yemek","Sevmediğin bir şey","Kahvaltıda ne yediğin","Ne içtiğin"],["Mi piace …","Mi piacciono …","Non mi piace …","A colazione mangio …","Bevo …"],"Mi piace la pasta e mi piacciono le verdure. Non mi piace il pesce. A colazione mangio pane e formaggio e bevo un tè senza zucchero. La sera mangio riso e pollo. Mi piace anche il gelato."]},
y:{title:"Ne yersin?",scene:"Pedro soruyor: “Che cosa ti piace mangiare?”",order:["Ciao Pedro,","mi piace la cucina italiana.","A pranzo mangio la pasta con la verdura.","Non mi piace la carne.","E tu? Che cosa mangi?","Derya"],task:"Şimdi sen yaz: ne yersin, ne içersin? En az 5 cümle, 30 kelime civarı.",points:["Selam ver","Sevdiğin yemeği yaz","Sevmediğin bir şeyi yaz","Kahvaltıda ne yiyip içtiğini yaz","Bir soru sor"],starts:["Ciao Pedro,","Mi piace …","Non mi piace …","A colazione mangio …","E tu?"],must:[["mi piac","mi piace kullandın"],["mangi|bev","Ne yiyip içtiğini yazdın"]],sample:"Ciao Pedro,\n\nmi piace il pesce e mi piacciono le patate. Non mi piace la carne. A colazione mangio pane e formaggio e bevo un tè. A pranzo mangio la pasta. La sera mi piace cucinare.\n\nE tu? Ti piace il gelato?\n\nDeniz"},
t:{scene:"Sofra toplandı, kahveler geldi.",r:`Menù del giorno: pasta al pomodoro, pesce con patate, acqua e caffè. 14 euro.|Menüde ne yok?|Il vino|Il caffè;Il pesce
A Marta piace la frutta, ma non le piacciono le arance.|Marta neyi sevmiyor?|Le arance|La frutta;Le mele
Il pranzo è all'una. Oggi c'è il riso con il pollo.|Öğle yemeğinde ne var?|Riso e pollo|Riso e pesce;Pasta e pollo`,l:`f: Vuoi un caffè? ~m: No, grazie. Vorrei un tè.|Adam ne istiyor?|Çay|Kahve;Su
m: Ti piace il pesce? ~f: No, ma mi piace la carne.|Kadın neyi seviyor?|Et|Balık;Peynir
f: Il tè con lo zucchero? ~m2: Senza zucchero, per favore.|Çayı nasıl istiyor?|Şekersiz|Şekerli;Sütlü`,y:`Balık severim.|Mi piace il pesce.
Bir kahve lütfen.|Un caffè, per favore.;Vorrei un caffè, per favore.
Ekmek güzel.|Il pane è buono.;È buono il pane.`,s:`Hesabı iste.|Il conto, per favore.
Et sevmediğini söyle.|Non mi piace la carne.
Bir su rica et.|Vorrei un'acqua, per favore.;Un'acqua, per favore.;Vorrei un'acqua.`}});
