E({n:2,title:"Pazar yerinde",r:[
{t:["Mercato di piazza Verdi! Ogni mercoledì e ogni sabato, dalle sette alle due. Frutta e verdura della campagna, formaggio, pane e fiori.","Oggi: mele a due euro al chilo, arance a un euro e cinquanta. Il pesce c'è solo il mercoledì. In inverno il mercato comincia alle otto."],q:`Pazar haftada kaç gün kuruluyor?|Due|Una;Tre
Elmanın kilosu ne kadar?|2 euro|1,50 euro;2,50 euro
Balık ne zaman var?|Il mercoledì|Il sabato;Ogni giorno
Kışın pazar kaçta başlıyor?|Alle otto|Alle sette;Alle due`},
{t:["Ciao Sonia, puoi fare la spesa? Io lavoro fino alle sette e i negozi chiudono alle sette e mezza.","Non abbiamo il latte e lo zucchero. Compra anche sei uova: domani è il compleanno di papà e voglio fare una torta. La carne non serve, c'è ancora il pollo. I soldi sono sul tavolo, sotto il giornale. Grazie! Mamma"],q:`Anne kaça kadar çalışıyor?|Fino alle 7:00|Fino alle 7:30;Fino alle 6:00
Sonia ne almalı?|Il latte|La carne;Il pollo
Anne yarın ne yapıyor?|Una torta|La spesa;Il pollo
Para nerede?|Sotto il giornale|Nella borsa;Sul letto`},
{t:["Vendo un divano blu. Ha due anni ed è molto pulito. È lungo due metri, non va bene per una camera piccola! Costa 120 euro.","Vendo anche un tavolo bianco con quattro sedie: 80 euro. Una sedia è un po' vecchia. Abito vicino all'ospedale, al quarto piano, ma c'è l'ascensore. Potete vedere tutto il venerdì sera. Marco"],q:`Kanepe hangi renk?|Blu|Bianco;Nero
Sandalyeli masa ne kadar?|80 euro|120 euro;84 euro
Marco nerede oturuyor?|Vicino all'ospedale|Vicino al mercato;In centro
Eşyalar ne zaman görülebilir?|Il venerdì sera|Il venerdì mattina;Ogni giorno`}],
l:[{t:`Venditrice f2: Buongiorno! Che cosa vuole?|İyi günler! Ne istersiniz?
Marco m: Un chilo di pomodori, per favore. Quanto costano le patate?|Bir kilo domates lütfen. Patates ne kadar?
Venditrice f2: Un euro al chilo.|Kilosu bir avro.
Marco m: Allora due chili di patate. E le arance sono buone?|O zaman iki kilo patates. Portakallar iyi mi?
Venditrice f2: Buonissime! Vuole provare?|Çok iyi! Denemek ister misiniz?
Marco m: Mmm, sì! Ma ho già troppa frutta. Basta così, grazie.|Hımm, evet! Ama zaten çok meyvem var. Bu kadar, teşekkürler.`,q:`Marco kaç kilo patates alıyor?|Due|Uno;Tre
Patatesin kilosu ne kadar?|1 euro|2 euro;3 euro
Marco ne almıyor?|Le arance|I pomodori;Le patate`},
{t:`Commesso m2: Buonasera! Posso aiutare?|İyi akşamlar! Yardımcı olabilir miyim?
Sonia f: Sì, cerco un regalo per mio padre.|Evet, babama bir hediye arıyorum.
Commesso m2: Che cosa piace a Suo padre?|Babanız ne sever?
Sonia f: Legge molto e gli piace la musica.|Çok okur ve müziği sever.
Commesso m2: Questo libro è molto interessante. Costa venti euro.|Bu kitap çok ilginç. Yirmi avro.
Sonia f: Ha già molti libri. Quella camicia verde?|Zaten çok kitabı var. Şu yeşil gömlek?
Commesso m2: Trenta euro. Che taglia?|Otuz avro. Kaç beden?
Sonia f: La 52. Va bene, la prendo.|52. Tamam, alıyorum.`,q:`Hediye kime?|Al padre|Al fratello;Al marito
Neden kitap almıyor?|Ha già molti libri.|È troppo caro.;Non legge.
Sonia ne alıyor?|Una camicia|Un libro;Una borsa
Ne kadar ödüyor?|30 euro|20 euro;52 euro`},
{t:`Sonia f: Mamma, che ora è?|Anne, saat kaç?
Mamma f2: Sono le sei meno un quarto. Perché?|Altıya çeyrek var. Neden?
Sonia f: La festa comincia alle sette e la torta non è pronta!|Parti yedide başlıyor ve pasta hazır değil!
Mamma f2: La torta è pronta tra dieci minuti. Hai comprato il vino?|Pasta on dakikaya hazır. Şarap aldın mı?
Sonia f: No, porta il vino lo zio Aldo.|Hayır, şarabı Aldo amca getiriyor.`,q:`Saat kaç?|5:45|6:15;6:45
Parti kaçta?|Alle 7:00|Alle 6:00;Alle 7:15
Şarabı kim getiriyor?|Lo zio|La mamma;Sonia`}],
y:`Süt soğuk.|Il latte è freddo.
Ayakkabılar ne kadar?|Quanto costano le scarpe?
Elma severim.|Mi piacciono le mele.
Mutfakta bir masa var.|In cucina c'è un tavolo.;C'è un tavolo in cucina.
Siyah ceketi alıyorum.|Prendo la giacca nera.;Compro la giacca nera.`,
m:{task:"Arkadaşına bu haftaki alışverişini yaz. En az 5 cümle, 30 kelime civarı.",points:["Nereye gittiğin ya da gideceğin","Ne aldığın ya da alacağın","Fiyatlar","Arkadaşına bir soru"],must:[["cost|euro|caro|cara|economic","Fiyattan söz ettin"],["compr|prend|preso|cerc","Ne aldığını yazdın"]],sample:"Ciao Sonia,\n\nil sabato vado sempre al mercato. La frutta è buona e non è cara. Compro due chili di mele e un po' di formaggio. Oggi cerco anche una borsa nuova. In centro le borse costano cento euro, al mercato venti!\n\nVieni con me?\n\nDeniz"},
s:`Hesabı iste.|Il conto, per favore.
Elbiseyi deneyip deneyemeyeceğini sor.|Posso provare il vestito?
Et yemediğini söyle.|Non mangio la carne.;Non mangio carne.
Kasanın yerini, nerede ödeyeceğini sor.|Dove posso pagare?;Dove pago?
Saati sor.|Che ora è?;Che ore sono?
Balık sevdiğini söyle.|Mi piace il pesce.`});
