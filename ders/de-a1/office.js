K({k:"office",name:"Resmî işler ve iletişim",story:"Melike'nin adresini kaydettirmesi gerekiyor. Belediyede sıra numarası 48, elinde bir form var. Bu konuda form doldurmayı ve telefonda konuşmayı öğreneceksin.",
can:["Resmî bir formu ve kısa duyuruyu anlarsın.","Gişedeki konuşmayı ve telefon mesajını anlarsın.","Bilgilerini verir, adını harf harf söylersin.","Randevu isteyen kısa bir e-posta yazarsın."],
w:`Form doldururken|Her kutuda yeni bir kelime.
das Formular|form|Das Formular ist lang.|Form uzun.
ausfüllen|(form) doldurmak|Sie müssen das Formular ausfüllen.|Formu doldurmanız gerek.
das Geburtsdatum|doğum tarihi|Wie ist Ihr Geburtsdatum?|Doğum tarihiniz ne?
der Geburtsort|doğum yeri|Mein Geburtsort ist Izmir.|Doğum yerim İzmir.
der Wohnort|ikamet yeri|Mein Wohnort ist Frankfurt.|İkamet yerim Frankfurt.
die Staatsangehörigkeit|uyruk|Welche Staatsangehörigkeit haben Sie?|Uyruğunuz ne?
die Unterschrift|imza|Hier fehlt die Unterschrift.|Burada imza eksik.
unterschreiben|imzalamak|Bitte hier unterschreiben!|Lütfen burayı imzalayın!
richtig|doğru|Die Adresse ist richtig.|Adres doğru.
falsch|yanlış|Das Datum ist falsch.|Tarih yanlış.
buchstabieren|harf harf söylemek|Können Sie das buchstabieren?|Bunu harf harf söyleyebilir misiniz?
Wie bitte?|Efendim? Anlamadım?|Wie bitte? Noch einmal, bitte.|Efendim? Bir daha lütfen.

Belediyede|Sıra numarası 48.
das Amt|resmî daire|Das Amt ist bis zwölf geöffnet.|Daire on ikiye kadar açık.
der Schalter|gişe; düğme|Gehen Sie zu Schalter drei.|Üç numaralı gişeye gidin.
anmelden|kaydetmek, kayıt yaptırmak|Ich möchte meine Wohnung anmelden.|Adresimi kaydettirmek istiyorum.
die Anmeldung|kayıt; kayıt yeri|Die Anmeldung ist im ersten Stock.|Kayıt yeri birinci katta.
die Nummer|numara|Welche Nummer haben Sie?|Numaranız kaç?
die Zahl|sayı|Die Zahl ist nicht richtig.|Sayı doğru değil.
Herzlich willkommen!|Hoş geldiniz!|Herzlich willkommen in Frankfurt!|Frankfurt'a hoş geldiniz!
wissen|bilmek (bilgi)|Das kann ich nicht wissen.|Bunu bilemem.
man|insan (genel özne)|Wie schreibt man das?|Bu nasıl yazılır?
anfangen|başlamak|Wann kann ich anfangen?|Ne zaman başlayabilirim?

Telefonda|Melike telefonda Almanca konuşmaktan çekiniyor.
anrufen|telefon etmek, aramak|Kann ich Sie morgen anrufen?|Sizi yarın arayabilir miyim?
telefonieren|telefonla konuşmak|Wir telefonieren oft.|Sık sık telefonlaşıyoruz.
die Telefonnummer|telefon numarası|Wie ist Ihre Telefonnummer?|Telefon numaranız kaç?
die Nachricht|mesaj; haber|Danke für deine Nachricht!|Mesajın için teşekkürler!
der Anrufbeantworter|telesekreter|Der Anrufbeantworter ist an.|Telesekreter açık.
sprechen|konuşmak|Kann ich bitte Frau Blume sprechen?|Bayan Blume'yle görüşebilir miyim?
vergessen|unutmak|Ich darf den Termin nicht vergessen.|Randevuyu unutmamam gerek.
erzählen|anlatmak|Du musst mir alles erzählen.|Bana her şeyi anlatmalısın.

Mektup ve paket|İzmir'den bir paket gelmiş.
der Brief|mektup|Der Brief ist für Jonas.|Mektup Jonas'a.
die E-Mail|e-posta|Die E-Mail ist sehr kurz.|E-posta çok kısa.
die Briefmarke|pul|Die Briefmarke kostet einen Euro.|Pul bir avro.
das Paket|koli, paket|Das Paket kommt aus der Türkei.|Paket Türkiye'den geliyor.
schicken|göndermek|Wir schicken Ihnen eine E-Mail.|Size bir e-posta gönderiyoruz.
der Cent|sent|Das kostet neunzig Cent.|Bu doksan sent.
schreiben|yazmak|Ich möchte einen Brief schreiben.|Bir mektup yazmak istiyorum.`,
g:{title:"Soru kelimeleri ve Ihr / Ihre, dein / deine",scene:"Memur soruyor, Melike cevaplıyor.",rules:[
{h:"Kim, ne, nerede, ne zaman",p:"Soru kelimesi başa gelir, fiil hemen arkasından. Evet-hayır sorusunda ise fiil başa geçer.",t:[["wer / was","","kim / ne"],["wo / wohin / woher","","nerede / nereye / nereden"],["wann / warum","","ne zaman / neden"],["Haben Sie einen Termin?","","Randevunuz var mı?"]],ex:[["Wo wohnen Sie?","Nerede oturuyorsunuz?"],["Wie schreibt man das?","Bu nasıl yazılır?"]],
gaps:[["___ wohnen Sie? In Frankfurt.","Wo",["Woher","Wohin"],"Nerede oturuyorsunuz? Frankfurt'ta.","Nerede = wo."],["___ kommen Sie? Aus der Türkei.","Woher",["Wo","Wohin"],"Nerelisiniz? Türkiye'den.","Nereden = woher."],["___ ist Ihr Geburtsdatum?","Wie",["Wo","Wer"],"Doğum tarihiniz ne?","Ad, adres, numara, tarih wie ile sorulur."],["___ Sie einen Termin?","Haben",["Hat","Habt"],"Randevunuz var mı?","Evet-hayır sorusunda fiil başta."],["___ geht zum Amt? Melike.","Wer",["Was","Wen"],"Belediyeye kim gidiyor? Melike.","Kim = wer."]]},
{h:"Sizin, senin, onun",p:"Mein gibi çalışırlar: der ve das için eksiz, die ve çoğul için -e. Resmî “sizin” Ihr büyük harfle yazılır.",t:[["dein Name, deine Adresse","","senin"],["Ihr Name, Ihre Adresse","","sizin (resmî)"],["sein Name, seine Adresse","","onun (erkek)"],["ihr Name, ihre Adresse","","onun (kadın)"]],ex:[["Wie ist Ihre Telefonnummer?","Telefon numaranız kaç?"],["Ist das dein Brief?","Bu senin mektubun mu?"]],
gaps:[["Wie ist ___ Name, bitte?","Ihr",["Ihre","Sie"],"Adınız ne lütfen?","der Name: Ihr."],["Wie ist ___ Adresse?","deine",["dein","du"],"Adresin ne?","die Adresse: deine."],["Das ist Jonas. ___ Schwester heißt Lena.","Seine",["Ihre","Sein"],"Bu Jonas. Kız kardeşinin adı Lena.","Erkeğin: sein-, die Schwester: seine."],["Das ist Lena. ___ Mann ist nett.","Ihr",["Sein","Ihre"],"Bu Lena. Kocası nazik.","Kadının: ihr-, der Mann: ihr."]]}]},
c:{title:"Gişede konuş",scene:"48 numara ekranda yandı.",b:`Wie ist Ihre Adresse?|Adresiniz ne?
Ich möchte meine Wohnung anmelden.|Adresimi kaydettirmek istiyorum.
Können Sie das bitte buchstabieren?|Bunu harf harf söyler misiniz?
Hier ist mein Ausweis.|Kimliğim burada.
Wo muss ich unterschreiben?|Nereyi imzalamam gerek?
Ich rufe Sie morgen an.|Sizi yarın arıyorum.`,y:`Telefon numaranız kaç?|Wie ist Ihre Telefonnummer?|Wie ist Ihre …?
Bir randevum var.|Ich habe einen Termin.|der Termin → einen
Bu nasıl yazılır?|Wie schreibt man das?|man
Tarih yanlış.|Das Datum ist falsch.|das Datum`},
r:{title:"Belediyeden e-posta",scene:"Melike randevu istemişti. Cevap geldi.",intro:"Resmî bir e-posta okuyorsun. Önce bir kez baştan sona oku.",gloss:"Sehr geehrte=sayın;Bürgeramt=vatandaş dairesi (belediye);bringen … mit=yanınızda getirin;pünktlich=dakik, zamanında;Mit freundlichen Grüßen=saygılarımla",text:["Sehr geehrte Frau Yılmaz,","Ihr Termin im Bürgeramt ist am Dienstag, 24. November, um 9:40 Uhr. Kommen Sie bitte pünktlich.","Bitte bringen Sie Ihren Pass und das Formular vom Vermieter mit. Die Anmeldung kostet nichts.","Das Bürgeramt ist in der Marktstraße 3, im ersten Stock. Gehen Sie zu Schalter 5.","Haben Sie keine Zeit? Dann schreiben Sie uns bitte eine E-Mail. Am Telefon können wir leider keine Termine ändern.","Mit freundlichen Grüßen, Bürgeramt Frankfurt"],qs:`Randevu ne zaman?|Am Dienstag um 9:40 Uhr|Am Donnerstag um 9:40 Uhr;Am Dienstag um 9:14 Uhr|Ihr Termin im Bürgeramt ist am Dienstag, 24. November, um 9:40 Uhr.
Melike yanında ne götürmeli?|Den Pass und ein Formular|Den Pass und Geld;Ein Foto|Bitte bringen Sie Ihren Pass und das Formular vom Vermieter mit.
Kayıt ücreti ne kadar?|Nichts|5 Euro;3 Euro|Die Anmeldung kostet nichts.
Hangi gişeye gidecek?|Schalter 5|Schalter 3;Schalter 1|Gehen Sie zu Schalter 5.
Randevu nasıl değiştirilir?|Per E-Mail|Am Telefon;Am Schalter|Dann schreiben Sie uns bitte eine E-Mail.`},
l:{title:"Schalter 5",scene:"Melike gişede oturuyor.",lines:`Beamter m: Guten Morgen! Wie ist Ihr Name, bitte?|Günaydın! Adınız nedir lütfen?
Melike f: Yılmaz. Melike Yılmaz.|Yılmaz. Melike Yılmaz.
Beamter m: Wie bitte? Können Sie das buchstabieren?|Efendim? Harf harf söyler misiniz?
Melike f: Ypsilon, I, L, M, A, Z.|Y, I, L, M, A, Z.
Beamter m: Danke. Und wie ist Ihre Adresse?|Teşekkürler. Adresiniz ne?
Melike f: Gartenstraße 14, in Frankfurt.|Gartenstraße 14, Frankfurt.
Beamter m: Seit wann wohnen Sie dort?|Ne zamandan beri orada oturuyorsunuz?
Melike f: Seit dem ersten Oktober.|Bir ekimden beri.
Beamter m: Gut. Hier fehlt noch die Unterschrift.|Tamam. Burada imza eksik.
Melike f: Oh, Entschuldigung! Haben Sie einen Stift?|Ah, affedersiniz! Kaleminiz var mı?`,qs:`Memur neyi harf harf istiyor?|Den Namen|Die Adresse;Den Geburtsort|2
Melike'nin kapı numarası kaç?|14|40;4|5
Melike ne zamandan beri orada oturuyor?|Seit Oktober|Seit August;Seit November|7
Formda ne eksik?|Die Unterschrift|Das Datum;Die Adresse|8
Melike'nin neye ihtiyacı var?|Einen Stift|Einen Pass;Ein Foto|9`},
s:{title:"Bilgilerini ver",scene:"Bir dil okuluna kayıt oluyorsun.",rep:`Mein Name ist Melike Yılmaz.|Adım Melike Yılmaz.
Wie ist Ihre Telefonnummer?|Telefon numaranız kaç?
Ich habe einen Termin.|Bir randevum var.
Wie schreibt man das?|Bu nasıl yazılır?
Kann ich Sie morgen anrufen?|Sizi yarın arayabilir miyim?`,me:"Kursiyer",other:"Dil okulu",g:"f",role:`Guten Tag! Was kann ich für Sie tun?|Ich möchte einen Kurs machen.|Bir kurs yapmak istediğini söyle.
Gern. Wo wohnen Sie?|Ich wohne in Frankfurt.|Frankfurt'ta oturduğunu söyle.
Woher kommen Sie?|Ich komme aus der Türkei.|Türkiye'den geldiğini söyle.
Gut. Füllen Sie bitte das Formular aus.|Wo muss ich unterschreiben?|Nereyi imzalaman gerektiğini sor.
Hier unten, bitte.|Vielen Dank! Auf Wiedersehen!|Çok teşekkür et ve vedalaş.`,own:["Bir formdaki bilgilerini sesli söyle. Yaklaşık 30 saniye konuş ve bunları söyle:",["Adın ve soyadın","Doğum yerin","Oturduğun şehir","Mesleğin"],["Mein Vorname ist …","Mein Familienname ist …","Mein Geburtsort ist …","Ich wohne in …","Ich bin … von Beruf."],"Mein Vorname ist Deniz und mein Familienname ist Kaya. Mein Geburtsort ist Ankara. Ich wohne in Frankfurt. Meine Adresse ist Bergstraße 7. Ich bin Fahrer von Beruf und ich bin verheiratet."]},
y:{title:"Randevu iste",scene:"Bir dil okuluna e-posta yazman gerekiyor.",order:["Sehr geehrte Damen und Herren,","mein Name ist Melike Yılmaz.","Ich möchte einen Deutschkurs am Abend machen.","Wann beginnt der Kurs und was kostet er?","Vielen Dank!","Mit freundlichen Grüßen, Melike Yılmaz"],task:"Şimdi kendi e-postanı yaz: bir kurs için bilgi ya da randevu iste. En az 5 cümle, 30 kelime civarı.",points:["Resmî selam ver","Kendini tanıt","Ne istediğini yaz","Ne zaman vaktin olduğunu yaz","Fiyatı ya da tarihi sor (soru)"],starts:["Sehr geehrte Damen und Herren,","mein Name ist …","Ich möchte …","Ich habe am … Zeit.","Mit freundlichen Grüßen"],must:[["geehrte","Resmî selam verdin"],["m(ö|oe)chte|brauche","Ne istediğini yazdın"],["gr(ü|ue)(ß|ss)","Resmî biçimde bitirdin"]],sample:"Sehr geehrte Damen und Herren,\n\nmein Name ist Deniz Kaya und ich wohne in Frankfurt. Ich möchte einen Deutschkurs machen. Ich arbeite bis vier Uhr. Am Abend habe ich Zeit. Wann beginnt der Kurs? Was kostet er? Vielen Dank!\n\nMit freundlichen Grüßen\nDeniz Kaya"},
t:{scene:"Melike artık resmen Frankfurtlu.",r:`Füllen Sie das Formular bitte in Blau oder Schwarz aus, nicht in Rot.|Hangi renkle doldurulmamalı?|Rot|Blau;Schwarz
Das Amt ist am Mittwoch geschlossen. Am Donnerstag ist es bis 18 Uhr geöffnet.|Daire perşembe kaça kadar açık?|Bis 18 Uhr|Bis 8 Uhr;Geschlossen
Liebe Melike, ich schicke dir heute ein Paket. Deine Mama|Annesi ne gönderiyor?|Ein Paket|Einen Brief;Eine E-Mail`,l:`m: Wie ist Ihre Telefonnummer? ~f: 069, 23, 45, 10.|Numara nasıl bitiyor?|10|12;20
f: Hier ist der Anrufbeantworter von Doktor Lang. Wir sind ab acht Uhr für Sie da.|Kaçtan sonra aranabilir?|Sekiz|Dokuz;Yedi
m: Haben Sie einen Termin? ~f: Ja, um zehn Uhr. Mein Name ist Kaya.|Randevu kaçta?|Onda|Dokuzda;İkide`,y:`Doğum yerim İzmir.|Mein Geburtsort ist Izmir.
Adresiniz ne?|Wie ist Ihre Adresse?
Bir randevum var.|Ich habe einen Termin.`,s:`Resmî biçimde telefon numarasını sor.|Wie ist Ihre Telefonnummer?
Bunun nasıl yazıldığını sor.|Wie schreibt man das?
Nerede oturduğunu söyle: Frankfurt.|Ich wohne in Frankfurt.`}});
