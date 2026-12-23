K({k:"shop",name:"Alışveriş, iade ve tamir",story:"Lena'nın kardeşi Jonas nişanlanıyor. Melike'ye şık bir şey lazım ama internetten aldığı bluz küçük geldi. Bu konuda alışveriş yapmayı, iade etmeyi ve şikâyet etmeyi öğreneceksin.",
can:["İade koşullarını ve indirim ilanını anlarsın.","Mağazada bir şikâyet konuşmasını anlarsın.","Beden, renk ve iade konusunda konuşursun.","Bir mağazaya şikâyet e-postası yazarsın."],
w:`Ne giysem?|Dolabın önünde yarım saat geçti.
die Mode|moda|Mode ist mir nicht wichtig.|Moda benim için önemli değil.
der Anzug|takım elbise|Der Anzug von Jonas ist blau.|Jonas'ın takım elbisesi mavi.
die Bluse|bluz|Die Bluse passt gut zum Rock.|Bluz eteğe çok yakışıyor.
die Mütze|bere|Im Winter trage ich eine Mütze.|Kışın bere takarım.
der Handschuh|eldiven|Ein Handschuh liegt noch im Bus!|Eldivenin teki otobüste kaldı!
der Schmuck|takı|Der Schmuck ist von meiner Oma.|Takı ninemden kalma.
passen|uymak (beden, renk)|Die Schuhe passen mir nicht.|Ayakkabılar bana olmuyor.
eng|dar|Die Hose ist zu eng.|Pantolon fazla dar.
weich|yumuşak|Der Pullover ist schön weich.|Kazak yumuşacık.

Kasada|Bugün bütün mağazada indirim var.
der Kunde|müşteri|Der Kunde bezahlt an der Kasse.|Müşteri kasada ödüyor.
die Kreditkarte|kredi kartı|Meine Kreditkarte funktioniert nicht.|Kredi kartım çalışmıyor.
bar|nakit|Ich bezahle bar.|Nakit ödüyorum.
die Quittung|fiş, makbuz|Brauchen Sie die Quittung?|Fişe ihtiyacınız var mı?
der Rabatt|indirim|Der Rabatt gilt nur heute.|İndirim yalnız bugün geçerli.
das Prozent|yüzde|Ein Prozent von hundert Euro ist ein Euro.|Yüz euronun yüzde biri bir eurodur.
kostenlos|ücretsiz|Die Tasche ist kostenlos.|Çanta ücretsiz.
sparen|biriktirmek, tasarruf etmek|Ich muss diesen Monat sparen.|Bu ay tasarruf etmem lazım.
ausgeben|harcamak|Ich möchte nicht so viel Geld ausgeben.|O kadar çok para harcamak istemiyorum.
die Tüte|poşet|Die Tüte kostet zwanzig Cent.|Poşet yirmi sent.

İade ve şikâyet|Paket geldi ama içinden çıkan bluz başka.
die Ware|mal, ürün|Die Ware ist kaputt angekommen.|Ürün bozuk geldi.
liefern|teslim etmek|Können Sie das Sofa nach Hause liefern?|Kanepeyi eve teslim edebilir misiniz?
die Lieferung|teslimat|Die Lieferung dauert drei Tage.|Teslimat üç gün sürüyor.
umtauschen|(ürünü) değiştirmek|Ich möchte diese Bluse umtauschen.|Bu bluzu değiştirmek istiyorum.
zurückgeben|iade etmek, geri vermek|Kann ich die Schuhe zurückgeben?|Ayakkabıları iade edebilir miyim?
die Garantie|garanti|Die Garantie ist zwei Jahre.|Garanti iki yıl.
sich beschweren|şikâyet etmek|Viele Kunden beschweren sich über den Service.|Birçok müşteri hizmetten şikâyet ediyor.
die Beschwerde|şikâyet|Ihre Beschwerde ist sehr wichtig für uns.|Şikâyetiniz bizim için çok önemli.
vergleichen|karşılaştırmak|Man muss die Preise vergleichen.|Fiyatları karşılaştırmak lazım.

Tamir ve bakım|Yeni almak yerine tamir ettirmek de olur.
die Reinigung|kuru temizleme|Die Reinigung ist neben der Post.|Kuru temizleme postanenin yanında.
der Friseur|kuaför, berber|Der Friseur hat montags geschlossen.|Kuaför pazartesileri kapalı.
die Werkstatt|atölye, oto tamirhanesi|Die Werkstatt ist am Bahnhof.|Tamirhane istasyonun orada.
reparieren|tamir etmek|Können Sie die Uhr reparieren?|Saati tamir edebilir misiniz?
funktionieren|çalışmak (cihaz)|Die Geräte funktionieren nicht mehr.|Cihazlar artık çalışmıyor.
praktisch|pratik|Diese Tasche ist sehr praktisch.|Bu çanta çok pratik.
modern|modern|Der Laden ist hell und modern.|Dükkân aydınlık ve modern.
hässlich|çirkin|Diese Farbe finde ich hässlich.|Bu rengi çirkin buluyorum.
ganz|bütün; tamamen|Die Jacke ist ganz neu.|Ceket yepyeni.`,
g:{title:"welcher, dieser ve Das passt mir",scene:"Rafta on bluz var. Hangisi?",rules:[
{h:"Hangi, bu: welch-, dies-",p:"Welcher ve dieser, artikelin son harfini alır: der → welcher, dieser; das → welches, dieses; die → welche, diese. Akkusativ'de yalnız der değişir: welchen, diesen.",t:[["der: Welcher Rock? Dieser Rock.","Hangi etek? Bu etek."],["das: Welches Hemd? Dieses Hemd.","Hangi gömlek? Bu gömlek."],["die, çoğul: Welche Schuhe? Diese Schuhe.","Hangi ayakkabılar? Bunlar."],["Akkusativ: Ich nehme diesen Rock.","Bu eteği alıyorum."]],ex:[["Welche Bluse ist billiger?","Hangi bluz daha ucuz?"],["Diesen Anzug möchte ich anprobieren.","Bu takımı denemek istiyorum."]],
gaps:[["___ Kleid gefällt dir besser?","Welches",["Welcher","Welche"],"Hangi elbiseyi daha çok beğeniyorsun?","das Kleid: welches."],["Ich nehme ___ Mantel.","diesen",["dieser","dieses"],"Bu paltoyu alıyorum.","der, Akkusativ: diesen."],["___ Tasche ist praktisch.","Diese",["Dieser","Dieses"],"Bu çanta pratik.","die Tasche: diese."],["___ Pullover möchtest du?","Welchen",["Welcher","Welches"],"Hangi kazağı istiyorsun?","der, Akkusativ: welchen."]]},
{h:"Bana uyuyor, ona ait: mir, dir, ihm, ihr",p:"Passen, gefallen, gehören, schmecken, helfen ve danken yanındaki kişiyi Dativ yapar. Eşya özne olur: Die Schuhe passen mir, kelime kelime “ayakkabılar bana uyuyor”.",t:[["ich → mir, du → dir","bana, sana"],["er → ihm, sie → ihr","ona"],["wir → uns, ihr → euch","bize, size"],["sie → ihnen, Sie → Ihnen","onlara, size (resmî)"]],ex:[["Die Hose passt ihm nicht.","Pantolon ona (erkek) olmuyor."],["Gehört Ihnen diese Tasche?","Bu çanta size mi ait?"]],
gaps:[["Selin sagt: „Die Bluse passt ___ nicht.“","mir",["mich","ich"],"Selin “Bluz bana olmuyor” diyor.","passen + Dativ: mir."],["Lena liebt den Rock. Er gefällt ___ sehr.","ihr",["sie","ihm"],"Lena eteği çok sevdi. Çok hoşuna gidiyor.","sie → ihr."],["Jonas ist da. Der Anzug gehört ___.","ihm",["ihn","er"],"Jonas burada. Takım ona ait.","er → ihm."],["Können Sie ___ helfen? Wir suchen Schuhe.","uns",["wir","ihnen"],"Bize yardım eder misiniz? Ayakkabı arıyoruz.","wir → uns."],["Frau Beck, gefällt ___ diese Farbe?","Ihnen",["Sie","Ihr"],"Bayan Beck, bu rengi beğendiniz mi?","Resmî Sie → Ihnen."]]}]},
c:{title:"Mağazada",scene:"Satıcı yardım etmeye hazır.",b:`Welche Bluse gefällt dir besser?|Hangi bluzu daha çok beğeniyorsun?
Diese Hose ist mir zu eng.|Bu pantolon bana fazla dar.
Ich möchte dieses Hemd umtauschen.|Bu gömleği değiştirmek istiyorum.
Haben Sie die Quittung noch?|Fişiniz hâlâ duruyor mu?
Kann ich mit Kreditkarte bezahlen?|Kredi kartıyla ödeyebilir miyim?
Gibt es auf die Schuhe Rabatt?|Ayakkabılarda indirim var mı?`,y:`Ceket bana olmuyor.|Die Jacke passt mir nicht.|passen + mir
Bu çanta bana ait.|Diese Tasche gehört mir.|gehören + mir
Hangi eteği alıyorsun?|Welchen Rock nimmst du?;Welchen Rock kaufst du?|der Rock, Akkusativ
Nakit ödüyorum.|Ich bezahle bar.;Ich zahle bar.|bar`},
r:{title:"Değiştirebilir miyim?",scene:"Melike bluzu aldığı mağazanın sayfasını okuyor.",intro:"Bir mağazanın iade bilgilerini oku. Süreleri ve istisnaları ara.",gloss:"innerhalb von=… içinde;getragen=giyilmiş;Unterwäsche=iç çamaşırı;Filiale=şube;Gutschein=hediye çeki",text:["Umtausch und Rückgabe: So einfach geht es!","Passt Ihnen die Ware nicht oder gefällt sie Ihnen nicht? Sie können sie innerhalb von 30 Tagen zurückgeben. Bringen Sie bitte die Quittung mit. Die Kleidung darf nicht getragen sein.","Sie haben online bestellt? Dann schicken Sie das Paket kostenlos zurück oder kommen Sie in eine Filiale. Dort können Sie die Größe sofort umtauschen.","Unterwäsche und Schmuck nehmen wir leider nicht zurück. Waren mit mehr als 50 Prozent Rabatt können Sie nur umtauschen: Sie bekommen dafür einen Gutschein, kein Geld.","Sie haben eine Beschwerde? Schreiben Sie uns, wir antworten in zwei Tagen!"],qs:`Ürün kaç gün içinde iade edilebilir?|In 30 Tagen|In zwei Tagen;In 50 Tagen|Sie können sie innerhalb von 30 Tagen zurückgeben.
Yanında ne getirmek gerekiyor?|Die Quittung|Die Kreditkarte;Einen Gutschein|Bringen Sie bitte die Quittung mit.
İnternetten alınan ürünü geri göndermek kaça?|Es kostet nichts.|50 Prozent vom Preis;Zwei Euro|Dann schicken Sie das Paket kostenlos zurück
Ne iade edilemiyor?|Schmuck|Blusen;Schuhe|Unterwäsche und Schmuck nehmen wir leider nicht zurück.
Yüzde 60 indirimli ürünü geri getiren ne alır?|Einen Gutschein|Geld;Gar nichts|Sie bekommen dafür einen Gutschein, kein Geld.`},
l:{title:"Bluz neden mavi?",scene:"Melike paketle mağazaya geldi.",lines:`Verkäufer m: Guten Tag! Kann ich Ihnen helfen?|İyi günler! Yardımcı olabilir miyim?
Melike f: Ja, bitte. Ich habe diese Bluse online bestellt, und sie passt mir nicht.|Evet lütfen. Bu bluzu internetten sipariş ettim, bana olmuyor.
Verkäufer m: Ist sie Ihnen zu groß?|Büyük mü geldi?
Melike f: Nein, zu eng. Und ich habe eine weiße Bluse bestellt. Diese ist blau!|Hayır, dar. Üstelik beyaz bluz sipariş etmiştim. Bu mavi!
Verkäufer m: Oh, das tut mir leid. Haben Sie die Quittung?|Ah, çok üzgünüm. Fişiniz var mı?
Melike f: Nur auf dem Handy. Geht das auch?|Sadece telefonumda. O da olur mu?
Verkäufer m: Ja, kein Problem. Welche Größe brauchen Sie?|Evet, sorun değil. Kaç beden istiyorsunuz?
Melike f: Vierzig, bitte. Ich brauche sie schon am Samstag.|Kırk lütfen. Cumartesiye lazım.
Verkäufer m: In Weiß haben wir leider nur noch achtunddreißig. Aber diese hier in Grün ist sehr weich.|Beyazda maalesef yalnız otuz sekiz kaldı. Ama şu yeşili çok yumuşak.
Melike f: Die gefällt mir! Und sie ist zehn Euro billiger.|Bunu beğendim! On euro da daha ucuz.
Verkäufer m: Dann bekommen Sie zehn Euro zurück. Bar oder auf die Karte?|O zaman on euro geri alacaksınız. Nakit mi, karta mı?
Melike f: Bar, bitte.|Nakit lütfen.`,qs:`Bluzun sorunu ne?|Zu eng und die falsche Farbe|Zu groß und zu teuer;Kaputt und schmutzig|3
Fiş nerede?|Auf dem Handy|In der Tüte;Zu Hause|5
Melike'nin bedeni kaç?|40|38;42|7
Hangi rengi alıyor?|Grün|Weiß;Blau|8
Kaç euro geri alıyor?|Zehn|Vierzig;Acht|10`},
s:{title:"İade etmek istiyorum",scene:"Aldığın pantolon küçük geldi, mağazaya döndün.",rep:`Diese Hose passt mir nicht.|Bu pantolon bana olmuyor.
Kann ich sie umtauschen?|Değiştirebilir miyim?
Haben Sie diese Jacke in Größe vierzig?|Bu ceketin kırk bedeni var mı?
Die Farbe gefällt mir nicht.|Rengi hoşuma gitmiyor.
Ich möchte mein Geld zurück.|Paramı geri istiyorum.`,me:"Müşteri",other:"Satıcı",g:"f2",role:`Guten Tag, kann ich Ihnen helfen?|Ich möchte diese Hose umtauschen.|Bu pantolonu değiştirmek istediğini söyle.
Was ist das Problem?|Sie ist mir zu eng.|Sana fazla dar geldiğini söyle.
Haben Sie die Quittung dabei?|Ja, hier ist die Quittung.|Evet de ve fişi uzat.
Diese Hose hier ist eine Größe größer.|Die gefällt mir. Ich nehme sie.|Beğendiğini, alacağını söyle.
Sie kostet fünf Euro mehr.|Kann ich mit Karte bezahlen?|Kartla ödeyip ödeyemeyeceğini sor.`,own:["Son aldığın giysiyi ya da eşyayı anlat. Yaklaşık 45 saniye:",["Ne aldığın ve nereden","Nasıl göründüğü","Kaça aldığın, indirim olup olmadığı","Sana uyup uymadığı","İnternetten mi, mağazadan mı almayı sevdiğin"],["Ich habe … gekauft.","Die Farbe ist …","Es hat … gekostet.","… passt mir …","Ich kaufe lieber …"],"Letzten Monat habe ich eine Winterjacke gekauft. Sie ist dunkelgrün, warm und sehr praktisch. Sie hat achtzig Euro gekostet, denn es gab dreißig Prozent Rabatt. Die erste war mir zu eng, also habe ich sie umgetauscht. Diese passt mir sehr gut. Ich kaufe lieber im Laden als online."]},
y:{title:"Şikâyet e-postası",scene:"İnternetten bir lamba aldın. Kutudan bozuk çıktı.",task:"Mağazaya bir e-posta yaz. En az 5 cümle, 45 kelime civarı.",points:["Neyi, ne zaman sipariş ettiğin","Sorunun ne olduğu","Ne istediğin (değişim ya da para)","Bir soru sor","Resmî selam ve kapanış"],starts:["Sehr geehrte Damen und Herren,","am … habe ich … bestellt.","Leider …","Ich möchte …","Mit freundlichen Grüßen"],must:[["sehr geehrte","Resmî selamla başladın"],["\\b(kaputt|funktioniert|falsch|falsche|falschen|zu klein|zu gro(ß|ss)|passt|gefällt)\\b","Sorunu yazdın"]],sample:"Sehr geehrte Damen und Herren,\n\nam 3. Mai habe ich bei Ihnen eine Lampe bestellt. Die Lieferung war pünktlich, aber leider ist die Lampe kaputt. Das Licht funktioniert nicht. Ich möchte sie umtauschen. Die Quittung habe ich noch.\n\nMuss ich das Paket selbst bezahlen?\n\nMit freundlichen Grüßen\nDeniz Kaya"},
t:{scene:"Yeşil bluz dolapta, nişana hazır.",r:`Nur diese Woche: Alle Mützen und Handschuhe minus 40 Prozent! Schuhe bleiben beim alten Preis.|Neyde indirim yok?|Bei Schuhen|Bei Mützen;Bei Handschuhen
Ihr Fahrrad ist fertig! Sie können es ab Donnerstag in der Werkstatt abholen. Bitte bezahlen Sie bar.|Bisiklet nerede?|In der Werkstatt|Zu Hause;In der Reinigung
Ich habe drei Läden verglichen: Bei Beck kostet die Uhr 60, bei Modo 55 und online 49 Euro, aber mit 8 Euro Lieferung.|En ucuzu hangisi?|Modo|Beck;Online`,l:`f: Welcher Rock gefällt dir? ~f2: Der rote ist schön, aber ich nehme den schwarzen. Der passt zu allem.|Hangi eteği alıyor?|Siyahı|Kırmızıyı;İkisini de
m: Ich möchte mich beschweren. Das Handy ist neu und funktioniert nicht! ~f: Sie haben Garantie. Wir reparieren es kostenlos.|Tamir ne kadar?|Ücretsiz|Yarı fiyatına;Belli değil
f: Zahlen Sie bar oder mit Karte? ~m2: Mit Karte, bitte. Oh, die ist zu Hause! Dann bar.|Adam nasıl ödüyor?|Nakit|Kartla;Telefonla`,y:`Bu ayakkabılar bana olmuyor.|Diese Schuhe passen mir nicht.
Bu gömleği değiştirmek istiyorum.|Ich möchte dieses Hemd umtauschen.
Hangi bluzu beğeniyorsun?|Welche Bluse gefällt dir?;Welche Bluse magst du?`,s:`Pantolonun sana fazla dar olduğunu söyle.|Die Hose ist mir zu eng.
Kredi kartıyla ödeyip ödeyemeyeceğini sor.|Kann ich mit Kreditkarte bezahlen?
Paranı geri istediğini söyle.|Ich möchte mein Geld zurück.`}});
