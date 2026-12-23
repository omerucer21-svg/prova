K({k:"school",name:"Eğitim ve kurs",story:"Ekip sorumlusu olunca Melike yeniden sıraya oturuyor: akşam kursu, ödev, bir de sınav. Yanında yine Pablo var. Bu konuda okuldan söz etmeyi ve ne düşündüğünü söylemeyi öğreneceksin.",
can:["Kurs bilgilerini ve öğrenme önerilerini anlarsın.","Sınav sonrası konuşmasını anlarsın.","Okul hayatını anlatır, fikrini söylersin.","Kursunu anlatan bir e-posta yazarsın."],
w:`Okul yılları|Kursun ilk akşamı herkes okulunu anlatıyor.
der Unterricht|ders, öğretim|Der Unterricht beginnt um sechs.|Ders altıda başlıyor.
die Klasse|sınıf|Die Klasse war sehr laut.|Sınıf çok gürültülüydü.
das Fach|ders (konu)|Mathe war das Fach mit den meisten Tests.|En çok test olan ders matematikti.
die Hausaufgabe|ödev|Die Hausaufgabe ist für Donnerstag.|Ödev perşembeye.
die Note|not|Die Note ist besser als letztes Mal.|Not geçen seferkinden iyi.
die Grundschule|ilkokul|Die Grundschule dauert vier Jahre.|İlkokul dört yıl sürer.
das Gymnasium|lise (üniversiteye hazırlayan)|Das Gymnasium geht bis zur zwölften Klasse.|Bu lise on ikinci sınıfa kadar.
die Tafel|yazı tahtası|Die Tafel ist noch sauber.|Tahta hâlâ temiz.
der Kugelschreiber|tükenmez kalem|Der Kugelschreiber schreibt nicht mehr.|Tükenmez kalem artık yazmıyor.

Üniversite ve kitaplar|Melike ve Pablo cumartesileri kütüphanede.
die Universität|üniversite|Die Universität ist im Westen der Stadt.|Üniversite şehrin batısında.
studieren|üniversitede okumak|Mein Bruder möchte Medizin studieren.|Erkek kardeşim tıp okumak istiyor.
das Studium|üniversite eğitimi|Das Studium dauert sechs Jahre.|Üniversite eğitimi altı yıl sürüyor.
die Bibliothek|kütüphane|Die Bibliothek ist auch samstags offen.|Kütüphane cumartesi de açık.
das Wörterbuch|sözlük|Das Wörterbuch liegt auf dem Tisch.|Sözlük masanın üstünde.
die Grammatik|dilbilgisi|Die Grammatik ist nicht so schwer.|Dilbilgisi o kadar zor değil.
die Aussprache|telaffuz|Deine Aussprache ist viel besser geworden.|Telaffuzun çok düzeldi.
die Seite|sayfa; taraf|Die Seite 40 fehlt in meinem Buch.|Kitabımda 40. sayfa eksik.
der Text|metin|Der Text ist kurz, aber schwer.|Metin kısa ama zor.

Sınav|Kırmızı kalem, sessiz sınıf.
der Test|test|Der Test hat vier Teile.|Test dört bölümden oluşuyor.
die Aufgabe|görev; alıştırma|Die Aufgabe ist leicht.|Alıştırma kolay.
die Lösung|çözüm|Die Lösung steht hinten im Buch.|Çözüm kitabın arkasında.
lösen|çözmek|Ich kann diese Aufgabe nicht lösen.|Bu soruyu çözemiyorum.
ankreuzen|(çarpıyla) işaretlemek|Sie müssen nur eine Antwort ankreuzen.|Yalnız bir cevap işaretlemelisiniz.
der Fehler|hata|Der Fehler ist im zweiten Satz.|Hata ikinci cümlede.
korrigieren|düzeltmek|Können Sie meinen Text korrigieren?|Metnimi düzeltir misiniz?
bestehen|(sınavı) geçmek|Ich möchte die Prüfung bestehen.|Sınavı geçmek istiyorum.
durchfallen|(sınavda) kalmak|Ich möchte nicht noch einmal durchfallen.|Bir daha kalmak istemiyorum.
das Zertifikat|sertifika|Das Zertifikat kommt mit der Post.|Sertifika postayla geliyor.

Derse katıl|Öğretmen soruyor: Siz nasıl öğreniyorsunuz?
teilnehmen|katılmak|Ich möchte am Kurs teilnehmen.|Kursa katılmak istiyorum.
der Teilnehmer|katılımcı|Jeder Teilnehmer bekommt ein Buch.|Her katılımcı bir kitap alıyor.
das Beispiel|örnek|Das Beispiel hilft mir sehr.|Örnek bana çok yardımcı oluyor.
zum Beispiel|örneğin|Ich lerne überall, zum Beispiel im Bus.|Her yerde çalışırım, örneğin otobüste.
dass|-dığı, ki|Ich glaube, dass der Kurs gut ist.|Kursun iyi olduğunu düşünüyorum.
versuchen|denemek, çalışmak|Ich will es noch einmal versuchen.|Bir kez daha denemek istiyorum.
zuhören|(dikkatle) dinlemek|Bitte gut zuhören!|İyi dinleyin lütfen!
beschreiben|tarif etmek, betimlemek|Können Sie das Bild beschreiben?|Resmi betimler misiniz?
kompliziert|karmaşık|Diese Regel ist kompliziert.|Bu kural karmaşık.
genau|tam; kesin|Was bedeutet das genau?|Bu tam olarak ne demek?`,
g:{title:"Ich glaube, dass … ve hat bestanden",scene:"Öğretmen soruyor: Sınav hakkında ne düşünüyorsunuz?",rules:[
{h:"-dığını, -diğini: dass, fiil sonda",p:"Düşündüğünü, bildiğini ya da duyduğunu dass ile bağlarsın. Weil gibi, çekimli fiili sona iter. Önüne virgül gelir. En çok glauben, denken, finden, wissen, sagen ve hoffen ile kullanılır.",t:[["Der Test ist leicht.","Test kolay."],["Ich glaube, dass der Test leicht ist.","Testin kolay olduğunu düşünüyorum."],["Er sagt, dass er kommen kann.","Gelebileceğini söylüyor."],["Schön, dass du da bist!","İyi ki geldin!"]],ex:[["Ich finde, dass Grammatik wichtig ist.","Bence dilbilgisi önemli."],["Weißt du, dass wir morgen frei haben?","Yarın tatil olduğumuzu biliyor musun?"]],
gaps:[["Ich hoffe, ___ ich die Prüfung schaffe.","dass",["ob","weil"],"Umarım sınavı başarırım.","hoffen, dass."],["Pablo glaubt, dass er zu wenig ___.","gelernt hat",["hat gelernt","lernt hat"],"Pablo az çalıştığını düşünüyor.","Çekimli fiil (hat) en sonda."],["Die Lehrerin sagt, dass der Text kurz ___.","ist",["sein","sind"],"Öğretmen metnin kısa olduğunu söylüyor.","der Text: ist, en sonda."],["Es ist gut, dass du Fragen ___.","stellst",["stellen","stellt"],"Soru sorman iyi.","du: stellst, en sonda."],["Ich weiß nicht, ___ der Kurs morgen stattfindet.","ob",["dass","weil"],"Kursun yarın olup olmadığını bilmiyorum.","Belirsiz: ob. Kesin bilgi: dass."]]},
{h:"ge almayan geçmiş: bestanden, studiert",p:"Be-, ver-, er-, ent-, emp-, ge-, zer-, miss- ile başlayan fiiller geçmişte ge almaz. -ieren ile bitenler de almaz ve hep -t ile biter.",t:[["bestehen → hat bestanden","geçti"],["vergessen → hat vergessen","unuttu"],["erklären → hat erklärt","açıkladı"],["studieren → hat studiert","üniversitede okudu"],["korrigieren → hat korrigiert","düzeltti"]],ex:[["Ich habe die Prüfung bestanden!","Sınavı geçtim!"],["Sie hat in Izmir studiert.","İzmir'de üniversite okudu."]],
gaps:[["Hast du den Test ___?","bestanden",["gebestanden","bestehen"],"Testi geçtin mi?","be- ile başlıyor, ge yok."],["Die Lehrerin hat alle Fehler ___.","korrigiert",["gekorrigiert","korrigieren"],"Öğretmen bütün hataları düzeltti.","-ieren: ge yok."],["Ich habe mein Wörterbuch ___.","vergessen",["gevergessen","vergisst"],"Sözlüğümü unuttum.","ver-: ge yok."],["Er ___ in Berlin Medizin studiert.","hat",["ist","wird"],"Berlin'de tıp okudu.","studieren haben ile kurulur."]]}]},
c:{title:"Kurs üzerine",scene:"Mola: Herkes sınavdan konuşuyor.",b:`Ich glaube, dass der Test leicht ist.|Testin kolay olduğunu düşünüyorum.
Ich habe die Prüfung bestanden.|Sınavı geçtim.
Können Sie bitte meinen Text korrigieren?|Metnimi düzeltir misiniz lütfen?
Hast du die Hausaufgaben schon gemacht?|Ödevleri yaptın mı?
Mein Bruder möchte in Berlin studieren.|Erkek kardeşim Berlin'de okumak istiyor.
Ich nehme an einem Deutschkurs teil.|Bir Almanca kursuna katılıyorum.`,y:`Kursun iyi olduğunu düşünüyorum.|Ich glaube, dass der Kurs gut ist.;Ich denke, dass der Kurs gut ist.;Ich finde, dass der Kurs gut ist.|dass … gut ist
Kitabımı unuttum.|Ich habe mein Buch vergessen.|ver-: ge yok
Bu soruyu çözemiyorum.|Ich kann diese Aufgabe nicht lösen.|lösen
Telaffuzun çok iyi.|Deine Aussprache ist sehr gut.|die Aussprache: deine`},
r:{title:"Kelimeler nasıl kalır?",scene:"Kursun sitesinde eski bir öğrencinin yazısı.",intro:"Bir öğrencinin önerilerini oku. Hangi yöntem ona yaramış?",gloss:"Karteikarten=kelime kartları;Spiegel=ayna;aufhängen=asmak;Tipp=öneri;Angst=korku",text:["Zweimal durchgefallen, dann bestanden!","Ich heiße Amir und lerne seit zwei Jahren Deutsch. Die A2-Prüfung habe ich zweimal nicht geschafft. Beim dritten Mal hatte ich die Note „gut“! Was habe ich anders gemacht?","Früher habe ich jeden Sonntag vier Stunden gelernt. Am Montag war alles wieder weg. Dann hat meine Lehrerin gesagt, dass zwanzig Minuten am Tag viel besser sind. Sie hatte recht!","Mein zweiter Tipp: Ich habe überall in der Wohnung Zettel aufgehängt, zum Beispiel „der Spiegel“ am Spiegel. So lernt man den Artikel gleich mit.","Und das Sprechen? Ich habe mich mit dem Handy aufgenommen und meine Aussprache verglichen. Zuerst war das schlimm, aber es hilft. Man darf keine Angst vor Fehlern haben!"],qs:`Amir sınava kaç kez girdi?|Dreimal|Zweimal;Einmal|Beim dritten Mal hatte ich die Note „gut“!
Eskiden nasıl çalışıyordu?|Nur am Sonntag|Zwanzig Minuten am Tag;Jeden Montag|Früher habe ich jeden Sonntag vier Stunden gelernt.
Öğretmeni ne önerdi?|Jeden Tag ein bisschen lernen|Länger lernen;Mit Freunden lernen|dass zwanzig Minuten am Tag viel besser sind
Kâğıtlar neye yaradı?|Er lernte die Artikel.|Er lernte die Aussprache.;Er schrieb längere Texte.|So lernt man den Artikel gleich mit.
Telefonla ne yaptı?|Er hat sich aufgenommen.|Er hat seine Lehrerin angerufen.;Er hat Filme gesehen.|Ich habe mich mit dem Handy aufgenommen und meine Aussprache verglichen.`},
l:{title:"Sonuçlar geldi",scene:"Melike telefonuna bakıyor, eli titriyor.",lines:`Pablo m2: Und? Hast du schon eine E-Mail bekommen?|Ee? E-posta geldi mi?
Melike f: Ja, gerade. Ich kann sie nicht öffnen. Mach du das!|Evet, şimdi. Açamıyorum. Sen aç!
Pablo m2: Okay … Lesen gut, Hören sehr gut, Schreiben gut …|Tamam… Okuma iyi, dinleme çok iyi, yazma iyi…
Melike f: Und Sprechen? Ich glaube, dass ich viele Fehler gemacht habe.|Ya konuşma? Çok hata yaptığımı sanıyorum.
Pablo m2: Sprechen: sehr gut! Du hast bestanden!|Konuşma: çok iyi! Geçtin!
Melike f: Wirklich? Super! Und du?|Gerçekten mi? Süper! Ya sen?
Pablo m2: Ich habe auch bestanden, aber beim Schreiben nur ganz knapp.|Ben de geçtim ama yazmada ucu ucuna.
Melike f: Du hast ja auch die Hausaufgaben nie gemacht!|Ödevleri de hiç yapmadın ki!
Pablo m2: Stimmt. Für das nächste Zertifikat lerne ich mehr. Kommst du mit in den B1-Kurs?|Doğru. Bir sonraki sertifika için daha çok çalışacağım. B1 kursuna benimle geliyor musun?
Melike f: Natürlich! Er beginnt im Oktober, dienstags und donnerstags.|Tabii! Ekimde başlıyor, salı ve perşembeleri.
Pablo m2: Gut. Aber zuerst feiern wir!|İyi. Ama önce kutluyoruz!`,qs:`E-postayı kim açıyor?|Pablo|Melike;Die Lehrerin|1
Melike hangi bölümden korkuyordu?|Vom Sprechen|Vom Hören;Vom Lesen|3
Pablo'nun en zayıf bölümü hangisi?|Schreiben|Sprechen;Lesen|6
Neden zayıf?|Er hat keine Hausaufgaben gemacht.|Er war oft krank.;Er hatte kein Buch.|7
Yeni kurs ne zaman başlıyor?|Im Oktober|Im August;Im Dezember|9`},
s:{title:"Fikrini söyle",scene:"Kursta öğrenme üzerine konuşuyorsunuz.",rep:`Ich glaube, dass Sprechen am wichtigsten ist.|Bence en önemlisi konuşmak.
Mein Lieblingsfach war Musik.|En sevdiğim ders müzikti.
Ich habe die Prüfung bestanden.|Sınavı geçtim.
Können Sie ein Beispiel geben?|Bir örnek verebilir misiniz?
Das finde ich ziemlich kompliziert.|Bunu epey karmaşık buluyorum.`,me:"Sen",other:"Kurs arkadaşın",g:"f",role:`Wie findest du den Kurs?|Ich finde, dass er sehr gut ist.|Çok iyi olduğunu düşündüğünü söyle.
Verstehst du die Grammatik?|Nein, sie ist ziemlich kompliziert.|Hayır de, epey karmaşık olduğunu söyle.
Wie lernst du neue Wörter?|Ich schreibe jeden Tag zehn Wörter auf.|Her gün on kelime yazdığını söyle.
Hast du die Hausaufgaben gemacht?|Nein, ich habe sie vergessen.|Hayır de, unuttuğunu söyle.
Wollen wir morgen zusammen lernen?|Ja, wir treffen uns in der Bibliothek.|Evet de, kütüphanede buluşmayı söyle.`,own:["Okul yıllarını anlat. Yaklaşık 45 saniye:",["Hangi okula gittiğin","Sevdiğin ve sevmediğin ders","Bir öğretmenin","Bir sınav anın","Bugün nasıl öğrendiğin (Ich glaube, dass …)"],["Ich bin in … zur Schule gegangen.","Mein Lieblingsfach war …","Mein Lehrer war …","Einmal habe ich …","Ich glaube, dass …"],"Ich bin in Izmir zur Schule gegangen. Mein Lieblingsfach war Englisch, aber Mathe war mir zu kompliziert. Unsere Lehrerin war streng, aber sie hat alles gut erklärt. Einmal bin ich in Mathe durchgefallen und musste im Sommer lernen. Heute lerne ich jeden Tag eine halbe Stunde Deutsch. Ich glaube, dass man viel sprechen muss."]},
y:{title:"Kursunu anlat",scene:"Selin de Almanca öğrenmek istiyor ve sana soruyor.",task:"Selin'e kursunu anlatan bir e-posta yaz. En az 5 cümle, 45 kelime civarı.",points:["Kurs ne zaman ve nerede","Kaç katılımcı var, öğretmen nasıl","Ne düşündüğün (dass ile)","Bir öğrenme önerisi","Bir soru sor"],starts:["Liebe Selin,","mein Kurs ist …","Es gibt … Teilnehmer.","Ich finde, dass …","Du solltest …"],must:[["\\bdass\\b","dass ile fikrini yazdın"],["\\b(kurs|unterricht|lehrerin|lehrer|teilnehmer)\\b","Kursu anlattın"]],sample:"Liebe Selin,\n\nmein Deutschkurs ist am Montag und Mittwoch von sechs bis acht Uhr. Wir sind zehn Teilnehmer aus sechs Ländern, und die Lehrerin erklärt sehr gut. Ich glaube, dass man in der Gruppe schneller lernt. Du solltest jeden Tag zwanzig Minuten üben, zum Beispiel mit Musik.\n\nWann möchtest du anfangen?\n\nLiebe Grüße\nDeniz"},
t:{scene:"Kutlama bitti, sırada B1 var.",r:`Abendkurs A2: 12 Wochen, höchstens 14 Teilnehmer, 280 Euro. Das Buch kostet extra.|Kurs parasına ne dâhil değil?|Das Buch|Der Test;Der Unterricht
Kreuzen Sie bei jeder Aufgabe nur eine Antwort an. Wörterbücher dürfen Sie nicht benutzen.|Bu metin nerede yazar?|In einer Prüfung|In einer Bibliothek;In einem Lebenslauf
Meine Tochter geht in die vierte Klasse. Nach dem Sommer kommt sie aufs Gymnasium, und sie freut sich schon.|Kız şimdi hangi okulda?|In der Grundschule|Im Gymnasium;Im Kindergarten`,l:`m: Hast du den Test bestanden? ~f: Leider nein. Ich bin durchgefallen, aber ich versuche es im Mai noch einmal.|Kadın mayısta ne yapacak?|Yeniden sınava girecek|Kurstan ayrılacak;Tatile çıkacak
f: Auf welcher Seite sind wir? ~m: Seite dreiunddreißig, Aufgabe zwei.|Hangi sayfadalar?|33|23;32
f2: Was studiert dein Bruder? ~m2: Er studiert nicht. Er macht eine Ausbildung.|Erkek kardeşi ne yapıyor?|Meslek eğitimi|Üniversite;Lise`,y:`Sınavı geçtim.|Ich habe die Prüfung bestanden.;Ich habe die Prüfung geschafft.
Ödevimi unuttum.|Ich habe meine Hausaufgabe vergessen.;Ich habe meine Hausaufgaben vergessen.
Bence dilbilgisi zor. (dass ile)|Ich finde, dass Grammatik schwer ist.;Ich finde, dass die Grammatik schwer ist.;Ich glaube, dass Grammatik schwer ist.;Ich glaube, dass die Grammatik schwer ist.;Ich denke, dass Grammatik schwer ist.;Ich denke, dass die Grammatik schwer ist.`,s:`Öğretmenden metnini düzeltmesini iste.|Können Sie bitte meinen Text korrigieren?
Kursun iyi olduğunu düşündüğünü söyle.|Ich glaube, dass der Kurs gut ist.
Sözlüğünü unuttuğunu söyle.|Ich habe mein Wörterbuch vergessen.`}});
