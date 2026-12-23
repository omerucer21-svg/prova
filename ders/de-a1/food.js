K({k:"food",name:"Yiyecek ve içecek",story:"Melike bu akşam ev arkadaşlarına yemek yapacak, hafta sonu da hep birlikte restorana gidecekler. Bu konuda yemekten söz etmeyi ve sipariş vermeyi öğreneceksin.",
can:["Kısa bir menüyü ve yemek mesajını anlarsın.","Restorandaki sipariş konuşmasını anlarsın.","Sevdiğin yemekleri söyler, sipariş verirsin.","Yemek alışkanlıklarını anlatan kısa bir mesaj yazarsın."],
w:`Kahvaltı masası|Pazar sabahı, Jonas masayı kuruyor.
das Brot|ekmek|Das Brot ist noch warm.|Ekmek hâlâ sıcak.
das Brötchen|küçük yuvarlak ekmek|Ich esse ein Brötchen.|Küçük bir ekmek yiyorum.
die Butter|tereyağı|Wo ist die Butter?|Tereyağı nerede?
der Käse|peynir|Der Käse ist lecker.|Peynir lezzetli.
das Ei|yumurta|Ich möchte ein Ei.|Bir yumurta istiyorum.
die Wurst|sucuk, sosis, salam|Ich esse keine Wurst.|Sucuk yemem.
der Kaffee|kahve|Der Kaffee ist heiß.|Kahve sıcak.
der Tee|çay|Der Tee ist fertig.|Çay hazır.
die Milch|süt|Die Milch ist im Kühlschrank.|Süt buzdolabında.
der Zucker|şeker|Ich trinke Tee ohne Zucker.|Çayı şekersiz içerim.
das Frühstück|kahvaltı|Das Frühstück ist fertig.|Kahvaltı hazır.
essen|yemek|Wir essen zusammen.|Birlikte yiyoruz.
trinken|içmek|Was möchtest du trinken?|Ne içmek istersin?

Öğle ve akşam yemeği|Melike akşam için ne pişireceğini düşünüyor.
das Mittagessen|öğle yemeği|Das Mittagessen ist um eins.|Öğle yemeği saat birde.
das Abendessen|akşam yemeği|Das Abendessen ist fertig.|Akşam yemeği hazır.
die Suppe|çorba|Die Suppe ist zu salzig.|Çorba fazla tuzlu.
das Fleisch|et|Lena isst kein Fleisch.|Lena et yemez.
der Fisch|balık|Der Fisch ist frisch.|Balık taze.
das Hähnchen|tavuk (yemek)|Ich nehme das Hähnchen.|Tavuğu alıyorum.
der Reis|pirinç, pilav|Der Reis ist noch nicht fertig.|Pilav daha hazır değil.
die Kartoffel|patates|Die Kartoffel ist noch heiß.|Patates hâlâ sıcak.
die Nudel|makarna|Die Kinder essen gern Nudeln.|Çocuklar makarnayı sever.
das Salz|tuz|Das Salz ist hier.|Tuz burada.
kochen|yemek pişirmek|Wir kochen heute Abend.|Bu akşam yemek yapıyoruz.
lecker|lezzetli|Die Suppe ist lecker.|Çorba lezzetli.

Meyve, sebze, tatlı|Pazarda her şey taze.
das Obst|meyve|Das Obst ist sehr frisch.|Meyve çok taze.
der Apfel|elma|Der Apfel ist rot.|Elma kırmızı.
die Banane|muz|Ich möchte eine Banane.|Bir muz istiyorum.
das Gemüse|sebze|Ich esse viel Gemüse.|Çok sebze yerim.
die Tomate|domates|Die Tomate ist grün.|Domates yeşil.
der Kuchen|kek, pasta|Der Kuchen ist für dich.|Kek senin için.
das Wasser|su|Ein Wasser, bitte!|Bir su lütfen!
der Saft|meyve suyu|Der Saft ist kalt.|Meyve suyu soğuk.
der Hunger|açlık|Ich habe Hunger.|Karnım aç.
der Durst|susuzluk|Hast du Durst?|Susadın mı?
mögen|sevmek, hoşlanmak|Wir mögen Fisch.|Balık severiz.
ohne|-sız, olmadan|Eine Pizza ohne Käse, bitte!|Peynirsiz bir pizza lütfen!

Restoranda|Cumartesi akşamı, dört kişilik bir masa.
das Restaurant|restoran|Das Restaurant ist voll.|Restoran dolu.
die Speisekarte|menü, yemek listesi|Die Speisekarte, bitte!|Menü lütfen!
bestellen|sipariş etmek|Wir möchten bestellen.|Sipariş vermek istiyoruz.
die Rechnung|hesap; fatura|Die Rechnung, bitte!|Hesap lütfen!
das Glas|bardak; cam|Das Glas ist leer.|Bardak boş.
das Bier|bira|Er trinkt ein Bier.|Bir bira içiyor.
der Wein|şarap|Der Wein ist aus Italien.|Şarap İtalya'dan.
nehmen|almak|Wir nehmen zwei Suppen.|İki çorba alıyoruz.
möchten|istemek (kibar)|Sie möchten Kaffee.|Kahve istiyorlar.
und|ve|Brot und Käse, bitte!|Ekmek ve peynir lütfen!
oder|veya|Tee oder Kaffee?|Çay mı, kahve mi?
frühstücken|kahvaltı yapmak|Wir frühstücken um neun.|Dokuzda kahvaltı yapıyoruz.
Guten Appetit!|Afiyet olsun!|Das Essen ist fertig. Guten Appetit!|Yemek hazır. Afiyet olsun!`,
g:{title:"Akkusativ: einen, keinen ve ich möchte",scene:"Melike restoranda ne istediğini söyleyecek.",rules:[
{h:"Bir şeyi istiyorum, yiyorum: einen",p:"Yediğin, içtiğin, istediğin şey Akkusativ olur. Yalnızca der alan isimler değişir: ein → einen, kein → keinen. Die, das ve çoğul aynı kalır.",t:[["der Kaffee → Ich möchte einen Kaffee.","","Bir kahve istiyorum."],["die Suppe → Ich möchte eine Suppe.","","Bir çorba istiyorum."],["das Wasser → Ich möchte ein Wasser.","","Bir su istiyorum."],["der Fisch → Ich esse keinen Fisch.","","Balık yemem."]],ex:[["Ich nehme einen Apfel.","Bir elma alıyorum."],["Wir haben keine Milch.","Sütümüz yok."]],
gaps:[["Ich möchte ___ Tee.","einen",["ein","eine"],"Bir çay istiyorum.","der Tee: ein → einen."],["Ich nehme ___ Suppe.","eine",["einen","ein"],"Bir çorba alıyorum.","die Suppe değişmez."],["Sie trinkt ___ Wasser.","ein",["einen","eine"],"Bir su içiyor.","das Wasser değişmez."],["Lena isst ___ Käse.","keinen",["kein","keine"],"Lena peynir yemez.","der Käse: kein → keinen."],["Wir haben ___ Butter.","keine",["keinen","kein"],"Tereyağımız yok.","die Butter: keine."]]},
{h:"Ünlüsü değişen fiiller",p:"Bazı fiillerde du ve er / sie ile ünlü değişir: essen → du isst, er isst; nehmen → du nimmst, er nimmt. Möchten'de er ve sie ek almaz: er möchte. Mögen: ich mag, du magst, er mag.",t:[["ich esse, du isst, er isst","","yiyorum, yiyorsun, yiyor"],["ich nehme, du nimmst, er nimmt","","alıyorum, alıyorsun, alıyor"],["ich möchte, du möchtest, er möchte","","istiyorum, istiyorsun, istiyor"],["ich mag, du magst, er mag","","severim, seversin, sever"]],ex:[["Was isst du gern?","Ne yemeyi seversin?"],["Jonas möchte einen Kaffee.","Jonas bir kahve istiyor."]],
gaps:[["Jonas ___ einen Kuchen.","isst",["esst","esse"],"Jonas bir kek yiyor.","er: e → i, isst."],["Was ___ du?","nimmst",["nehmst","nimmt"],"Ne alıyorsun?","du: nimmst."],["Lena ___ einen Saft.","möchte",["möchtet","möchtest"],"Lena bir meyve suyu istiyor.","er / sie: möchte, ek yok."],["Ich ___ keinen Fisch.","mag",["mage","magst"],"Balık sevmem.","ich: mag, ek yok."]]}]},
c:{title:"Sipariş ver",scene:"Garson masaya geldi.",b:`Ich möchte einen Kaffee.|Bir kahve istiyorum.
Wir nehmen zwei Suppen.|İki çorba alıyoruz.
Was möchtest du trinken?|Ne içmek istersin?
Lena isst kein Fleisch.|Lena et yemez.
Ich trinke Tee ohne Zucker.|Çayı şekersiz içerim.
Die Rechnung, bitte!|Hesap lütfen!`,y:`Karnım aç.|Ich habe Hunger.|Hunger haben
Bir su istiyorum.|Ich möchte ein Wasser.;Ich möchte ein Wasser, bitte.|das Wasser: ein
Balık yemem.|Ich esse keinen Fisch.|der Fisch: keinen
Çorba lezzetli.|Die Suppe ist lecker.|die Suppe`},
r:{title:"Cumartesi yemeği",scene:"Melike ev arkadaşlarının ne yediğini öğrenmeye çalışıyor. Lena yazmış.",intro:"Bir mesaj okuyorsun. Önce bir kez baştan sona oku.",gloss:"zum Essen=yemeğe;Vielen Dank=çok teşekkürler;gern=severek;bringe=getiriyorum;nur=sadece",text:["Hallo Melike,","vielen Dank! Wir kommen am Samstag gern zum Essen. Ich esse kein Fleisch, aber ich mag Fisch und Gemüse.","Mein Mann isst alles. Er trinkt gern Wein. Die Kinder mögen keinen Fisch. Sie essen am liebsten Nudeln mit Tomaten.","Ich bringe einen Kuchen mit. Trinkst du Kaffee oder nur Tee?","Bis Samstag! Lena"],qs:`Lena ne yemez?|Fleisch|Fisch;Gemüse|Ich esse kein Fleisch, aber ich mag Fisch und Gemüse.
Lena'nın kocası ne yer?|Alles|Nur Fisch;Kein Gemüse|Mein Mann isst alles.
Çocuklar en çok ne sever?|Nudeln mit Tomaten|Fisch mit Reis;Suppe mit Brot|Sie essen am liebsten Nudeln mit Tomaten.
Lena ne getiriyor?|Einen Kuchen|Einen Wein;Einen Salat|Ich bringe einen Kuchen mit.
Yemek hangi gün?|Am Samstag|Am Sonntag;Am Freitag|Wir kommen am Samstag gern zum Essen.`},
l:{title:"Restoranda sipariş",scene:"Melike ve Jonas bir masada oturuyor.",lines:`Kellnerin f2: Guten Abend! Was möchten Sie trinken?|İyi akşamlar! Ne içmek istersiniz?
Jonas m: Ich nehme ein Bier.|Ben bir bira alayım.
Melike f: Und ich möchte ein Wasser, bitte.|Ben de bir su istiyorum lütfen.
Kellnerin f2: Gern. Und was möchten Sie essen?|Tabii. Peki ne yemek istersiniz?
Melike f: Haben Sie Fisch?|Balığınız var mı?
Kellnerin f2: Leider nein. Aber das Hähnchen ist sehr gut.|Maalesef yok. Ama tavuk çok iyi.
Melike f: Gut, dann nehme ich das Hähnchen mit Reis.|Tamam, o zaman pilavlı tavuk alayım.
Jonas m: Ich habe keinen Hunger. Nur eine Suppe, bitte.|Karnım aç değil. Sadece bir çorba lütfen.
Kellnerin f2: Möchten Sie Brot?|Ekmek ister misiniz?
Jonas m: Ja, bitte!|Evet, lütfen!`,qs:`Melike ne içiyor?|Ein Wasser|Ein Bier;Einen Saft|2
Restoranda bugün ne yok?|Fisch|Hähnchen;Suppe|5
Melike ne yiyor?|Hähnchen mit Reis|Hähnchen mit Kartoffeln;Fisch mit Reis|6
Jonas neden sadece çorba istiyor?|Er hat keinen Hunger.|Er hat keine Zeit.;Er isst kein Fleisch.|7
Ekmek istiyorlar mı?|Evet|Hayır;Söylenmiyor|9`},
s:{title:"Sipariş ver",scene:"Bir kafede oturuyorsun. Garson geldi.",rep:`Ich möchte einen Kaffee, bitte.|Bir kahve istiyorum lütfen.
Haben Sie Kuchen?|Kekiniz var mı?
Ich esse kein Fleisch.|Et yemem.
Das ist sehr lecker.|Bu çok lezzetli.
Die Rechnung, bitte!|Hesap lütfen!`,me:"Müşteri",other:"Garson",g:"m",role:`Guten Tag! Was möchten Sie trinken?|Ich möchte einen Tee, bitte.|Bir çay iste.
Gern. Mit Zucker?|Nein, ohne Zucker.|Hayır de, şekersiz olsun.
Möchten Sie auch etwas essen?|Haben Sie Suppe?|Çorba olup olmadığını sor.
Ja, Tomatensuppe.|Ich nehme eine Suppe.|Bir çorba al.
Sehr gern. Möchten Sie noch etwas?|Nein danke. Die Rechnung, bitte!|Hayır teşekkürler de, hesabı iste.`,own:["Yemek alışkanlıklarını anlat. Yaklaşık 30 saniye konuş ve bunları söyle:",["Kahvaltıda ne yediğin","Ne içtiğin","Neyi sevdiğin","Neyi yemediğin"],["Zum Frühstück esse ich …","Ich trinke …","Ich mag …","Ich esse keinen / keine …","Am Abend …"],"Zum Frühstück esse ich Brot mit Käse und ein Ei. Ich trinke immer Tee ohne Zucker. Ich mag Gemüse und Reis. Ich esse keinen Fisch. Am Abend koche ich oft eine Suppe."]},
y:{title:"Ne yersin?",scene:"Lena seni yemeğe çağırdı ve ne yediğini soruyor.",order:["Liebe Lena,","vielen Dank! Ich komme gern.","Ich esse alles, aber ich mag keinen Käse.","Ich trinke gern Saft oder Wasser.","Was kochst du?","Melike"],task:"Şimdi Lena'ya kendi cevabını yaz. En az 5 cümle, 30 kelime civarı.",points:["Selam ver ve teşekkür et","Ne yemeyi sevdiğini yaz","Ne yemediğini yaz","Ne içtiğini yaz","Bir soru sor"],starts:["Liebe Lena,","vielen Dank!","Ich mag …","Ich esse keinen / keine …","Was kochst du?"],must:[["\\bkeine?n?\\b","Ne yemediğini kein ile söyledin"],["\\btrink|kaffee|tee|wasser|saft","İçecekten söz ettin"]],sample:"Liebe Lena,\n\nvielen Dank! Ich komme am Samstag gern. Ich mag Fisch, Reis und Gemüse. Ich esse kein Fleisch und keine Wurst. Ich trinke gern Wasser oder Tee. Ich bringe einen Kuchen mit.\n\nMögen die Kinder Kuchen?\n\nDeniz"},
t:{scene:"Yemek hazır, herkes masada.",r:`Heute: Tomatensuppe 5 Euro, Fisch mit Reis 12 Euro, Kuchen 3 Euro.|Balığın yanında ne var?|Reis|Suppe;Kuchen
Jonas trinkt keinen Tee. Er trinkt immer Kaffee.|Jonas ne içer?|Kaffee|Tee;Wasser
Wir haben Brot und Käse, aber keine Milch.|Evde ne yok?|Milch|Brot;Käse`,l:`f: Möchtest du einen Apfel? ~m: Nein, danke. Ich nehme eine Banane.|Ne alıyor?|Muz|Elma;Kek
m: Haben Sie Kuchen? ~f: Ja, aber heute nur Apfelkuchen.|Bugün hangi kek var?|Elmalı|Muzlu;Domatesli
f: Ich habe Durst. ~m: Hier ist ein Glas Wasser.|Kadının neye ihtiyacı var?|Suya|Ekmeğe;Uykuya`,y:`Bir kahve istiyorum.|Ich möchte einen Kaffee.;Ich möchte einen Kaffee, bitte.
Karnım aç.|Ich habe Hunger.
Et yemem.|Ich esse kein Fleisch.`,s:`Hesabı iste.|Die Rechnung, bitte!
Bir su iste.|Ich möchte ein Wasser, bitte.
Çorbanın lezzetli olduğunu söyle.|Die Suppe ist lecker.`}});
