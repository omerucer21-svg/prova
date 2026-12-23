K({k:"work",name:"İş, başvuru ve meslek hayatı",story:"Melike'nin hastanesinde bir ekip sorumlusu yeri açıldı. Başvursa mı? Lena onu cesaretlendiriyor. Bu konuda iş geçmişini anlatmayı ve görüşmeye hazırlanmayı öğreneceksin.",
can:["Bir iş ilanını anlarsın.","İş görüşmesinde sorulanları anlarsın.","Deneyimini ve eski işini anlatırsın.","Kısa bir başvuru e-postası yazarsın."],
w:`Başvuru|İlan panoda, son gün cuma.
die Bewerbung|iş başvurusu|Die Bewerbung ist schon fertig.|Başvuru hazır bile.
sich bewerben|başvurmak|Viele Kollegen bewerben sich um die Stelle.|Bu yere birçok meslektaş başvuruyor.
der Lebenslauf|özgeçmiş|Der Lebenslauf ist zwei Seiten lang.|Özgeçmiş iki sayfa.
das Zeugnis|karne; bonservis|Das Zeugnis von meinem alten Chef ist gut.|Eski şefimin verdiği bonservis iyi.
die Ausbildung|meslek eğitimi|Die Ausbildung dauert drei Jahre.|Meslek eğitimi üç yıl sürüyor.
das Praktikum|staj|Das Praktikum war sehr interessant.|Staj çok ilginçti.
die Erfahrung|deneyim|Die Erfahrung ist wichtiger als die Note.|Deneyim nottan önemlidir.
die Kenntnisse|bilgi, beceriler (çoğul)|Meine Kenntnisse in Englisch sind gut.|İngilizce bilgim iyi.
der Betrieb|işletme|Der Betrieb hat zwanzig Mitarbeiter.|İşletmenin yirmi çalışanı var.

Koşullar|Lena soruyor: Peki maaş, saatler?
das Gehalt|maaş|Das Gehalt kommt am Monatsende.|Maaş ay sonunda yatıyor.
der Lohn|ücret (işçi maaşı)|Der Lohn ist 15 Euro pro Stunde.|Ücret saatte 15 euro.
die Teilzeit|yarı zamanlı|Ich möchte in Teilzeit arbeiten.|Yarı zamanlı çalışmak istiyorum.
die Vollzeit|tam zamanlı|Die Stelle ist in Vollzeit.|İş tam zamanlı.
die Schicht|vardiya|Die Schicht beginnt um sechs.|Vardiya altıda başlıyor.
die Überstunde|fazla mesai|Jede Überstunde wird bezahlt.|Her fazla mesai saati ödenir.
der Vertrag|sözleşme|Der Vertrag ist für zwei Jahre.|Sözleşme iki yıllık.
kündigen|istifa etmek; işten çıkarmak|Er möchte im Mai kündigen.|Mayısta istifa etmek istiyor.
selbstständig|serbest çalışan|Mein Onkel ist selbstständig.|Amcam serbest çalışıyor.

Kim ne iş yapıyor?|Hastane dışındakilerin de anlatacağı çok şey var.
die Abteilung|bölüm, departman|Die Abteilung ist im dritten Stock.|Bölüm üçüncü katta.
der Mitarbeiter|çalışan, eleman|Der Mitarbeiter ist im Urlaub.|Çalışan izinde.
der Angestellte|maaşlı çalışan|Der Angestellte arbeitet im Büro.|Çalışan ofiste çalışıyor.
die Besprechung|toplantı|Die Besprechung dauert eine Stunde.|Toplantı bir saat sürüyor.
die Fabrik|fabrika|Die Fabrik macht Autos.|Fabrika araba üretiyor.
der Arbeitsplatz|iş yeri; iş|Der Arbeitsplatz ist hell und ruhig.|İş yeri aydınlık ve sakin.
der Koch|aşçı|Der Koch arbeitet auch am Sonntag.|Aşçı pazar günü de çalışır.
der Handwerker|usta, zanaatkâr|Der Handwerker repariert die Tür.|Usta kapıyı tamir ediyor.
der Ingenieur|mühendis|Der Ingenieur plant eine neue Brücke.|Mühendis yeni bir köprü planlıyor.

Görüşme günü|Melike'nin elinde üç kopya, cebinde bir kalem.
sich vorstellen|kendini tanıtmak|Möchten Sie sich kurz vorstellen?|Kendinizi kısaca tanıtmak ister misiniz?
drucken|yazdırmak|Kann ich hier etwas drucken?|Burada bir şey yazdırabilir miyim?
der Drucker|yazıcı|Der Drucker hat kein Papier.|Yazıcıda kâğıt yok.
die Kopie|fotokopi, kopya|Die Kopie ist für Sie.|Bu kopya sizin için.
erledigen|halletmek, bitirmek|Das kann ich sofort erledigen.|Bunu hemen halledebilirim.
schaffen|başarmak, yetiştirmek|Wir schaffen das!|Bunu başarırız!
der Erfolg|başarı|Viel Erfolg beim Gespräch!|Görüşmede başarılar!
seit|-den beri|Ich arbeite seit einem Jahr hier.|Bir yıldır burada çalışıyorum.
bis|-e kadar|Die Pause geht bis halb eins.|Mola yarıma kadar.`,
g:{title:"Ich musste, ich konnte ve seit einem Jahr",scene:"Görüşmede sorulacak: Daha önce ne yaptınız?",rules:[
{h:"Geçmişte: musste, konnte, wollte, durfte",p:"Kip fiilleri geçmişte Perfekt yerine kısa biçimle söylenir. Noktalar düşer ve -te gelir: müssen → musste, können → konnte. Ich ve er aynıdır. Asıl fiil yine sonda.",t:[["ich / er musste","-mek zorundaydım, zorundaydı"],["du konntest","-ebiliyordun"],["wir / sie wollten","istiyorduk, istiyorlardı"],["ich durfte nicht","iznim yoktu"]],ex:[["Früher musste ich nachts arbeiten.","Eskiden gece çalışmak zorundaydım."],["Als Kind wollte ich Pilotin werden.","Çocukken pilot olmak istiyordum."]],
gaps:[["Gestern ___ ich Überstunden machen.","musste",["muss","müsste"],"Dün fazla mesai yapmak zorundaydım.","Geçmiş: musste."],["Vor einem Jahr ___ ich kein Deutsch.","konnte",["kann","könnte"],"Bir yıl önce Almanca bilmiyordum.","Geçmiş: konnte."],["Pablo ___ schon als Kind Koch werden.","wollte",["wolltest","wollten"],"Pablo çocukken bile aşçı olmak istiyordu.","er: wollte."],["Wir ___ im Praktikum nichts allein machen.","durften",["dürfen","durfte"],"Stajda hiçbir şeyi tek başımıza yapamazdık.","wir: durften."],["Musstest du auch am Sonntag ___?","arbeiten",["gearbeitet","arbeitest"],"Pazar günü de çalışmak zorunda mıydın?","Asıl fiil yalın ve sonda."]]},
{h:"Ne zamandır, ne zaman: seit, vor",p:"Hâlâ süren iş için seit ve şimdiki zaman kullanılır: Ich arbeite seit einem Jahr hier. Bitmiş olay için vor ve geçmiş zaman gelir: vor einem Jahr. İkisi de Dativ alır.",t:[["seit einem Monat","bir aydır (sürüyor)"],["vor einem Monat","bir ay önce (bitti)"],["seit 2024, seit Montag","2024'ten beri, pazartesiden beri"],["von Mai bis Juli","mayıstan temmuza kadar"]],ex:[["Ich wohne seit zwei Jahren in Frankfurt.","İki yıldır Frankfurt'ta oturuyorum."],["Vor drei Jahren habe ich in Izmir gearbeitet.","Üç yıl önce İzmir'de çalışıyordum."]],
gaps:[["Ich lerne ___ einem Jahr Deutsch.","seit",["vor","bis"],"Bir yıldır Almanca öğreniyorum.","Sürüyor: seit."],["___ zwei Wochen habe ich mich beworben.","Vor",["Seit","Bis"],"İki hafta önce başvurdum.","Bitti: vor."],["Er arbeitet seit einem ___ in der Fabrik.","Monat",["Monate","Monaten"],"Bir aydır fabrikada çalışıyor.","seit einem + tekil isim."],["Das Praktikum geht vom ersten Mai ___ zum dritten Juli.","bis",["seit","vor"],"Staj 1 Mayıs'tan 3 Temmuz'a kadar.","von … bis."]]}]},
c:{title:"Görüşmeye hazırlık",scene:"Lena müdür rolünde.",b:`Ich arbeite seit einem Jahr hier.|Bir yıldır burada çalışıyorum.
Ich habe mich um diese Stelle beworben.|Bu işe başvurdum.
Früher musste ich nachts arbeiten.|Eskiden gece çalışmak zorundaydım.
Haben Sie Erfahrung in diesem Beruf?|Bu meslekte deneyiminiz var mı?
Können Sie mir den Lebenslauf schicken?|Bana özgeçmişi gönderebilir misiniz?
Die Schicht beginnt um sechs Uhr.|Vardiya altıda başlıyor.`,y:`İki yıldır çalışıyorum.|Ich arbeite seit zwei Jahren.;Ich arbeite schon seit zwei Jahren.;Seit zwei Jahren arbeite ich.|seit + zwei Jahren
Dün çalışmak zorundaydım.|Ich musste gestern arbeiten.;Gestern musste ich arbeiten.|müssen → musste
Yarı zamanlı çalışmak istiyorum.|Ich möchte in Teilzeit arbeiten.;Ich möchte Teilzeit arbeiten.;Ich will in Teilzeit arbeiten.;Ich will Teilzeit arbeiten.|in Teilzeit
Bir ay önce başvurdum.|Ich habe mich vor einem Monat beworben.;Vor einem Monat habe ich mich beworben.|vor einem Monat`},
r:{title:"İlan panosunda",scene:"Melike hastanenin ilanını fotoğraflayıp Lena'ya gönderiyor.",intro:"Bir iş ilanı oku. Kim aranıyor, ne isteniyor, ne sunuluyor?",gloss:"Teamleitung=ekip sorumluluğu;mindestens=en az;bieten=sunmak;Station=servis;Fortbildung=meslek içi eğitim",text:["Teamleitung für Station 4 gesucht (Vollzeit, ab 1. Juni)","Unser Krankenhaus hat 600 Mitarbeiterinnen und Mitarbeiter und sucht eine neue Teamleitung für zwölf Personen.","Das bringen Sie mit: eine Ausbildung in der Pflege, mindestens zwei Jahre Erfahrung und gute Deutschkenntnisse. Sie planen die Schichten und erledigen auch Aufgaben am Computer. Sie müssen nicht mehr nachts arbeiten.","Das bieten wir: ein gutes Gehalt, 30 Tage Urlaub und kostenlose Fortbildungen. Überstunden bezahlen wir oder Sie nehmen dafür frei.","Schicken Sie uns Ihre Bewerbung mit Lebenslauf und Zeugnissen bis zum 15. April. Fragen? Frau Dr. Lang, Telefon 069 555 80, vormittags"],qs:`Ekip kaç kişilik?|Zwölf|600;Dreißig|sucht eine neue Teamleitung für zwölf Personen
Kaç yıl deneyim isteniyor?|Mindestens zwei|Mindestens vier;Keine|mindestens zwei Jahre Erfahrung
Bu işin artısı ne?|Keine Nachtschichten|Kein Computer;Nur drei Tage pro Woche|Sie müssen nicht mehr nachts arbeiten.
Fazla mesai yapan ne alır?|Geld oder freie Zeit|Nur Geld;Nichts|Überstunden bezahlen wir oder Sie nehmen dafür frei.
Başvuru en geç ne zaman?|Am 15. April|Am 1. Juni;Am 30. April|bis zum 15. April`},
l:{title:"İş görüşmesi",scene:"Melike, Frau Dr. Lang'ın odasında.",lines:`Dr. Lang f2: Guten Tag, Frau Yılmaz. Bitte stellen Sie sich kurz vor.|İyi günler Bayan Yılmaz. Lütfen kendinizi kısaca tanıtın.
Melike f: Gern. Ich bin Krankenschwester und arbeite seit eineinhalb Jahren auf Station 2.|Memnuniyetle. Hemşireyim, bir buçuk yıldır 2. serviste çalışıyorum.
Dr. Lang f2: Und vorher?|Ondan önce?
Melike f: Vorher war ich drei Jahre in einem Krankenhaus in Izmir. Dort musste ich oft allein arbeiten.|Önce üç yıl İzmir'de bir hastanedeydim. Orada sık sık tek başıma çalışmak zorundaydım.
Dr. Lang f2: Warum möchten Sie die Stelle?|Bu işi neden istiyorsunuz?
Melike f: Weil ich gern plane und gern mit Menschen spreche.|Çünkü plan yapmayı ve insanlarla konuşmayı seviyorum.
Dr. Lang f2: Haben Sie schon einmal Schichten geplant?|Daha önce hiç vardiya planladınız mı?
Melike f: Ja, im Sommer. Meine Chefin war krank, und ich musste es sofort lernen.|Evet, yazın. Şefim hastaydı, hemen öğrenmek zorunda kaldım.
Dr. Lang f2: Und wie ist Ihr Deutsch am Telefon?|Telefonda Almancanız nasıl?
Melike f: Am Anfang konnte ich fast nichts verstehen. Heute ist es kein Problem mehr.|Başta neredeyse hiçbir şey anlayamıyordum. Bugün artık sorun değil.
Dr. Lang f2: Das höre ich! Wir rufen Sie bis Freitag an.|Duyuyorum! Sizi cumaya kadar ararız.`,qs:`Melike ne kadar zamandır bu hastanede?|Eineinhalb Jahre|Drei Jahre;Zwei Jahre|1
İzmir'de nasıl çalışıyordu?|Oft allein|Nur nachts;In Teilzeit|3
İşi neden istiyor?|Sie plant gern.|Sie braucht Geld.;Sie wohnt in der Nähe.|5
Vardiya planlamayı ne zaman öğrendi?|Im Sommer|In Izmir;In der Ausbildung|7
Haber en geç ne zaman?|Am Freitag|Am Montag;Im Juni|10`},
s:{title:"İş görüşmesi",scene:"Sıra sende. Karşında bir şirketin müdürü var.",rep:`Ich habe eine Ausbildung als Koch gemacht.|Aşçılık eğitimi aldım.
Ich arbeite seit zwei Jahren hier.|İki yıldır burada çalışıyorum.
Früher musste ich viele Überstunden machen.|Eskiden çok fazla mesai yapmak zorundaydım.
Ich habe viel Erfahrung mit Kunden.|Müşterilerle çok deneyimim var.
Wie hoch ist das Gehalt?|Maaş ne kadar?`,me:"Aday",other:"Müdür",g:"m",role:`Guten Tag! Was sind Sie von Beruf?|Ich bin Verkäufer.|Satıcı olduğunu söyle.
Seit wann arbeiten Sie in diesem Beruf?|Ich arbeite seit drei Jahren in diesem Beruf.|Üç yıldır bu meslekte çalıştığını söyle.
Warum möchten Sie wechseln?|Weil ich nachts arbeiten muss.|Gece çalışmak zorunda olduğun için de.
Möchten Sie Vollzeit oder Teilzeit?|Ich möchte in Vollzeit arbeiten.|Tam zamanlı istediğini söyle.
Haben Sie noch eine Frage?|Ja. Wann beginnt die Schicht?|Evet de, vardiyanın ne zaman başladığını sor.`,own:["İş ya da okul geçmişini anlat. Yaklaşık 45 saniye:",["Ne iş yaptığın ya da ne okuduğun","Ne zamandan beri (seit)","Daha önce ne yaptığın","Neyi yapmak zorunda olduğun (musste)","Gelecekte ne istediğin"],["Ich bin … von Beruf.","Seit … arbeite ich …","Vorher war ich …","Ich musste oft …","Später möchte ich …"],"Ich bin Mechaniker von Beruf. Meine Ausbildung habe ich in Bursa gemacht. Vor vier Jahren war ich in einer großen Fabrik. Dort musste ich in drei Schichten arbeiten, und ich konnte am Wochenende nicht frei nehmen. Seit einem Jahr arbeite ich in einer kleinen Werkstatt. Später möchte ich selbstständig sein."]},
y:{title:"Kısa bir başvuru",scene:"Bir kafe hafta sonları için eleman arıyor.",task:"Kafeye bir başvuru e-postası yaz. En az 5 cümle, 45 kelime civarı.",points:["Hangi iş için yazdığın","Kendini tanıt","Deneyimin (seit ya da vor)","Hangi günler çalışabildiğin","Bir soru sor"],starts:["Sehr geehrte Damen und Herren,","ich möchte mich um die Stelle als … bewerben.","Ich arbeite seit …","Früher war ich …","Mit freundlichen Grüßen"],must:[["\\b(bewerbe|bewerben|bewerbung|stelle)\\b","Başvurduğunu yazdın"],["\\b(seit|vor)\\b","seit ya da vor ile zaman verdin"]],sample:"Sehr geehrte Damen und Herren,\n\nich möchte mich um die Stelle in Ihrem Café bewerben. Ich heiße Deniz Kaya und wohne seit einem Jahr in Mainz. Vor zwei Jahren habe ich in einem Hotel gearbeitet, deshalb habe ich Erfahrung mit Gästen. Ich kann am Samstag und Sonntag arbeiten.\n\nWie hoch ist der Lohn?\n\nMit freundlichen Grüßen\nDeniz Kaya"},
t:{scene:"Cuma günü telefon çaldı: Melike işi aldı!",r:`Bäckerei sucht Verkäuferin, Teilzeit, 20 Stunden pro Woche, nur vormittags. Erfahrung ist nicht nötig.|Bu iş kime uygun?|Einer Mutter ohne Erfahrung, vormittags frei|Einer Person für Vollzeit;Einer Person für die Nacht
Liebe Kollegen, die Besprechung ist heute nicht um 10, sondern um 14 Uhr. Bitte bringt eure Pläne mit.|Toplantı kaçta?|Um 14 Uhr|Um 10 Uhr;Um 12 Uhr
Tarek war sechs Jahre Ingenieur bei einer großen Firma. Vor einem Monat hat er gekündigt, jetzt ist er selbstständig.|Tarek şimdi ne yapıyor?|Er arbeitet für sich selbst.|Er sucht eine Stelle.;Er macht eine Ausbildung.`,l:`f: Konntest du gestern früher gehen? ~m: Nein, ich musste zwei Überstunden machen.|Adam dün ne yaptı?|Fazla mesai|Erken çıktı;İzin kullandı
m: Der Drucker funktioniert nicht. ~f: Doch, aber er hat kein Papier mehr.|Yazıcının sorunu ne?|Kâğıdı bitmiş|Bozulmuş;Fişi çekilmiş
f: Seit wann arbeiten Sie hier? ~m2: Seit März. Vorher war ich in einer Fabrik.|Adam mart ayından önce neredeydi?|Fabrikada|Okulda;Aynı yerde`,y:`Bir yıldır Almanca öğreniyorum.|Ich lerne seit einem Jahr Deutsch.;Seit einem Jahr lerne ich Deutsch.
Dün gelemedim.|Ich konnte gestern nicht kommen.;Gestern konnte ich nicht kommen.
Vardiya ne zaman başlıyor?|Wann beginnt die Schicht?;Wann fängt die Schicht an?`,s:`İki yıldır burada çalıştığını söyle.|Ich arbeite seit zwei Jahren hier.
Eskiden gece çalışmak zorunda olduğunu söyle.|Früher musste ich nachts arbeiten.
Maaşın ne kadar olduğunu sor.|Wie hoch ist das Gehalt?`}});
