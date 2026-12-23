K({k:"office",name:"Banka, daire ve randevu",story:"Yeni iş, yeni maaş, yeni evraklar: Melike'nin oturma iznini uzatması ve hesap bilgilerini değiştirmesi gerekiyor. Bu konuda dairede kibarca sormayı ve randevu ayarlamayı öğreneceksin.",
can:["Bankadan ve daireden gelen mektupları anlarsın.","Telefonda randevu değiştirme konuşmasını anlarsın.","Kibarca bilgi sorar, randevu alırsın.","Bir randevuyu e-postayla ertelersin."],
w:`Bankada|Yeni maaş hangi hesaba yatacak?
das Konto|(banka) hesap|Das Konto ist kostenlos.|Hesap ücretsiz.
überweisen|havale etmek|Ich muss die Miete überweisen.|Kirayı havale etmem lazım.
der Geldautomat|bankamatik|Der Geldautomat ist im Eingang.|Bankamatik girişte.
die Münze|madenî para|Die Münze ist aus der Schweiz.|Madenî para İsviçre'den.
der Schein|kâğıt para; belge|Der Schein ist zu groß für den Automaten.|Banknot makine için fazla büyük.
wechseln|değiştirmek; (para) bozdurmak|Können Sie mir fünfzig Euro wechseln?|Bana elli euro bozabilir misiniz?
die Versicherung|sigorta|Die Versicherung kostet zehn Euro im Monat.|Sigorta ayda on euro.
der Beamte|memur|Der Beamte im Zimmer 5 ist sehr nett.|5 numaralı odadaki memur çok nazik.
das Papier|kâğıt; belgeler|Haben Sie vielleicht ein Blatt Papier?|Bir yaprak kâğıdınız var mı acaba?
der Zettel|not kâğıdı|Der Zettel mit der Nummer ist weg!|Üstünde numara yazan kâğıt kayıp!

Randevu işleri|Hat meşgul, hat meşgul, hat meşgul…
vereinbaren|kararlaştırmak, (randevu) almak|Ich möchte einen Termin vereinbaren.|Bir randevu almak istiyorum.
verschieben|ertelemek|Können wir den Termin verschieben?|Randevuyu erteleyebilir miyiz?
absagen|iptal etmek|Leider muss ich den Termin absagen.|Maalesef randevuyu iptal etmem gerekiyor.
abnehmen|(telefonu) açmak; kilo vermek|Warum will niemand abnehmen?|Neden kimse telefonu açmıyor?
ob|-ip -mediği|Ich weiß nicht, ob das Amt offen ist.|Dairenin açık olup olmadığını bilmiyorum.
nötig|gerekli|Ein Foto ist nicht nötig.|Fotoğraf gerekli değil.
ändern|değiştirmek|Ich möchte meine Adresse ändern.|Adresimi değiştirmek istiyorum.
bekommen|almak, elde etmek|Sie bekommen den Brief in zwei Wochen.|Mektubu iki hafta içinde alırsınız.
fehlen|eksik olmak|Hier fehlen noch zwei Papiere.|Burada iki belge eksik.
sich setzen|oturmak (oturma hareketi)|Sie können sich gern setzen.|Buyurun, oturabilirsiniz.

Rica, izin, özür|Duvarda üç tabela: Yasak, yasak, yasak.
bitten|rica etmek|Darf ich Sie um Hilfe bitten?|Sizden yardım rica edebilir miyim?
erlauben|izin vermek|Das kann ich leider nicht erlauben.|Buna maalesef izin veremem.
verbieten|yasaklamak|Man sollte das Rauchen hier verbieten.|Burada sigara yasaklanmalı.
stören|rahatsız etmek|Ich möchte Sie nicht stören.|Sizi rahatsız etmek istemem.
sich entschuldigen|özür dilemek|Ich möchte mich entschuldigen.|Özür dilemek istiyorum.
leihen|ödünç vermek, ödünç almak|Können Sie mir einen Stift leihen?|Bana bir kalem ödünç verir misiniz?
privat|özel|Das ist meine private Nummer. Sie ist privat!|Bu benim özel numaram. Özeldir!
deutlich|açık, net|Bitte schreiben Sie deutlich.|Lütfen okunaklı yazın.
normal|normal|Zwei Stunden warten? Das ist hier normal.|İki saat beklemek mi? Burada normal.`,
g:{title:"Wissen Sie, ob …? ve mit meinem Pass",scene:"Doğrudan soru sert kaçabilir. Melike daha kibarını deniyor.",rules:[
{h:"Dolaylı soru: ob, wo, wann … fiil sonda",p:"Soruyu Wissen Sie, … ya da Können Sie mir sagen, … ile başlatırsan daha kibar olur. Evet-hayır sorusunda araya ob girer, diğerlerinde soru kelimesi kalır. Fiil her zaman sona gider.",t:[["Ist das Amt offen? → Wissen Sie, ob das Amt offen ist?","açık mı"],["Wo ist Zimmer 5? → Wissen Sie, wo Zimmer 5 ist?","nerede"],["Was kostet das? → Können Sie mir sagen, was das kostet?","ne kadar"]],ex:[["Ich weiß nicht, ob ich ein Foto brauche.","Fotoğraf gerekip gerekmediğini bilmiyorum."],["Können Sie mir sagen, wann Sie öffnen?","Ne zaman açtığınızı söyler misiniz?"]],
gaps:[["Wissen Sie, ___ Herr Beck heute da ist?","ob",["wo","dass"],"Bay Beck bugün burada mı, biliyor musunuz?","Evet-hayır sorusu: ob."],["Können Sie mir sagen, wo der Automat ___?","ist",["sind","hat"],"Bankamatiğin nerede olduğunu söyler misiniz?","Fiil en sonda, der Automat: ist."],["Ich weiß nicht, wann ich den Pass ___.","bekomme",["bekommt","bekommen"],"Pasaportu ne zaman alacağımı bilmiyorum.","ich, en sonda: bekomme."],["Darf ich fragen, ___ das dauert?","wie lange",["ob","wie viele"],"Ne kadar sürdüğünü sorabilir miyim?","Süre: wie lange."],["Weißt du, ob wir hier ___?","warten müssen",["müssen warten","warten muss"],"Burada beklememiz gerekiyor mu, biliyor musun?","wir müssen, çekimli fiil en sonda."]]},
{h:"mit, bei, von, zu + Dativ: meinem, meiner",p:"Mit, bei, von, zu, aus, nach ve seit hep Dativ ister. Mein, dein, Ihr bu durumda der ve das için -em, die için -er, çoğulda -en alır.",t:[["der Pass → mit meinem Pass","pasaportumla"],["das Konto → von Ihrem Konto","hesabınızdan"],["die Bank → bei meiner Bank","bankamda"],["die Papiere → mit deinen Papieren","belgelerinle"]],ex:[["Ich komme mit meiner Kollegin.","İş arkadaşımla (kadın) geliyorum."],["Was machen Sie mit Ihrem alten Konto?","Eski hesabınızı ne yapıyorsunuz?"]],
gaps:[["Kommen Sie bitte mit ___ Pass.","Ihrem",["Ihren","Ihrer"],"Lütfen pasaportunuzla gelin.","der Pass, Dativ: -em."],["Ich war gestern bei ___ Bank.","meiner",["meinem","meine"],"Dün bankamdaydım.","die Bank, Dativ: -er."],["Das ist ein Brief von ___ Chef.","meinem",["meinen","mein"],"Bu şefimden bir mektup.","der Chef, Dativ: -em."],["Sprich mal mit ___ Eltern!","deinen",["deine","deinem"],"Annenle babanla bir konuş!","Çoğul Dativ: -en."]]}]},
c:{title:"Daireyi ara",scene:"Sonunda biri telefonu açtı.",b:`Ich möchte einen Termin vereinbaren.|Bir randevu almak istiyorum.
Können wir den Termin verschieben?|Randevuyu erteleyebilir miyiz?
Wissen Sie, wo Zimmer fünf ist?|5 numaralı oda nerede, biliyor musunuz?
Ich weiß nicht, ob das nötig ist.|Bunun gerekli olup olmadığını bilmiyorum.
Bitte kommen Sie mit Ihrem Pass.|Lütfen pasaportunuzla gelin.
Ich möchte mein Konto wechseln.|Hesabımı değiştirmek istiyorum.`,y:`Randevuyu iptal etmem gerekiyor.|Ich muss den Termin absagen.|absagen
Tuvalet nerede, biliyor musunuz?|Wissen Sie, wo die Toilette ist?|wo … ist
Bana bir kalem ödünç verir misiniz?|Können Sie mir einen Stift leihen?;Können Sie mir einen Kugelschreiber leihen?;Könnten Sie mir einen Stift leihen?;Könnten Sie mir einen Kugelschreiber leihen?|leihen
Adresimi değiştirmek istiyorum.|Ich möchte meine Adresse ändern.|ändern`},
r:{title:"Daireden mektup",scene:"Posta kutusunda gri bir zarf: Yabancılar dairesi.",intro:"Resmî bir mektup okuyorsun. Tarih, yer ve getirilecek belgeleri bul.",gloss:"Aufenthaltserlaubnis=oturma izni;verlängern=uzatmak;Gebühr=harç;Unterlagen=belgeler;Betreff=konu",text:["Betreff: Ihre Aufenthaltserlaubnis","Sehr geehrte Frau Yılmaz,","Ihre Aufenthaltserlaubnis endet am 31. Mai. Wir möchten sie gern verlängern und bitten Sie zu einem Termin: Dienstag, 12. Mai, 9.40 Uhr, Zimmer 218, zweiter Stock.","Bitte bringen Sie diese Unterlagen mit: Ihren Pass, ein neues Foto, Ihren Arbeitsvertrag und einen Brief von Ihrer Krankenkasse. Die Gebühr ist 93 Euro. Sie können nur mit Karte bezahlen, Bargeld nehmen wir nicht.","Haben Sie an diesem Tag keine Zeit? Dann können Sie den Termin online verschieben, aber nur bis drei Tage vorher. Fehlt ein Papier, müssen wir leider einen neuen Termin vereinbaren.","Mit freundlichen Grüßen, M. Hartmann"],qs:`Mektup neden geldi?|Melikes Papier endet bald.|Melike hat nicht bezahlt.;Melike hat eine neue Adresse.|Ihre Aufenthaltserlaubnis endet am 31. Mai.
Randevu nerede?|Im zweiten Stock|Im Erdgeschoss;Bei der Krankenkasse|Dienstag, 12. Mai, 9.40 Uhr, Zimmer 218, zweiter Stock
Ne getirmek gerekmiyor?|Bargeld|Ein Foto;Den Arbeitsvertrag|Sie können nur mit Karte bezahlen, Bargeld nehmen wir nicht.
Randevu en geç ne zaman ertelenebilir?|Am 9. Mai|Am 12. Mai;Am 31. Mai|aber nur bis drei Tage vorher
Bir belge eksikse ne olur?|Man braucht einen neuen Termin.|Man bezahlt mehr.;Man schickt es per E-Mail.|Fehlt ein Papier, müssen wir leider einen neuen Termin vereinbaren.`},
l:{title:"Randevuyu değiştirmek",scene:"12 Mayıs sabahı Melike'nin toplantısı var. Arıyor.",lines:`Beamter m: Ausländeramt, Hartmann, guten Tag.|Yabancılar dairesi, Hartmann, iyi günler.
Melike f: Guten Tag, hier ist Melike Yılmaz. Ich habe einen Termin am zwölften Mai und möchte ihn verschieben.|İyi günler, ben Melike Yılmaz. 12 Mayıs'ta randevum var, ertelemek istiyorum.
Beamter m: Wissen Sie Ihre Nummer?|Numaranızı biliyor musunuz?
Melike f: Moment, der Zettel … ja, hier: vier sieben zwei.|Bir dakika, kâğıt… evet, işte: dört yedi iki.
Beamter m: Danke. Passt Ihnen der vierzehnte Mai um acht?|Teşekkürler. 14 Mayıs saat sekiz uyar mı?
Melike f: Da habe ich Frühschicht. Geht es auch am Nachmittag?|O gün sabah vardiyam var. Öğleden sonra da olur mu?
Beamter m: Am Donnerstag haben wir bis achtzehn Uhr offen. Um Viertel nach vier?|Perşembe on sekize kadar açığız. Dördü çeyrek geçe?
Melike f: Perfekt. Können Sie mir noch sagen, ob ich zwei Fotos brauche?|Harika. İki fotoğraf gerekip gerekmediğini de söyler misiniz?
Beamter m: Nein, eins ist genug. Aber bitte ein neues!|Hayır, bir tane yeter. Ama yeni olsun lütfen!
Melike f: Gut. Und entschuldigen Sie bitte die Störung in der Mittagspause.|Tamam. Öğle arasında rahatsız ettiğim için de kusura bakmayın.
Beamter m: Kein Problem. Hier ist nie Pause.|Sorun değil. Burada hiç mola olmaz.`,qs:`Melike ne istiyor?|Den Termin verschieben|Den Termin absagen;Ein Foto schicken|1
Numara neydi?|472|427;742|3
Sabah neden olmuyor?|Sie muss arbeiten.|Sie hat einen Kurs.;Das Amt ist zu.|5
Yeni randevu kaçta?|Um 16.15 Uhr|Um 15.45 Uhr;Um 18 Uhr|6
Kaç fotoğraf gerekli?|Eins|Zwei;Keins|8`},
s:{title:"Dairede sor",scene:"Belediyede danışmanın önündesin. Kibar ol.",rep:`Können Sie mir sagen, wo Zimmer fünf ist?|5 numaralı odanın nerede olduğunu söyler misiniz?
Ich möchte einen Termin vereinbaren.|Bir randevu almak istiyorum.
Wissen Sie, ob Herr Beck da ist?|Bay Beck burada mı, biliyor musunuz?
Können Sie das bitte deutlich schreiben?|Bunu okunaklı yazar mısınız lütfen?
Entschuldigung, ich möchte nicht stören.|Affedersiniz, rahatsız etmek istemem.`,me:"Sen",other:"Memur",g:"f",role:`Guten Morgen, was kann ich für Sie tun?|Ich möchte meine Adresse ändern.|Adresini değiştirmek istediğini söyle.
Haben Sie einen Termin?|Nein. Ist das nötig?|Hayır de, gerekli olup olmadığını sor.
Ja. Passt Ihnen Mittwoch um zehn?|Können wir einen Termin am Nachmittag vereinbaren?|Öğleden sonraya randevu iste.
Um drei Uhr?|Ja, das passt mir gut.|Evet de, sana uyduğunu söyle.
Dann bis Mittwoch!|Wissen Sie, was ich mitbringen muss?|Ne getirmen gerektiğini kibarca sor.`,own:["Bir dairede, bankada ya da postanede yaşadığın bir günü anlat. Yaklaşık 45 saniye:",["Neden gittiğin","Ne kadar beklediğin","Hangi belgeleri verdiğin","Ne sorduğun","Sonunda ne olduğu"],["Letzte Woche war ich …","Ich wollte …","Ich musste … warten.","Ich habe gefragt, ob …","Am Ende …"],"Letzte Woche war ich bei der Bank. Ich wollte ein neues Konto. Zuerst musste ich vierzig Minuten warten. Ich bin mit meinem Pass und einem Brief von meinem Chef gekommen. Ich habe gefragt, ob das Konto kostenlos ist. Am Ende hat aber ein Papier gefehlt, deshalb gehe ich morgen wieder hin."]},
y:{title:"Randevuyu ertele",scene:"Perşembe dokuzda bankada randevun var ama gidemiyorsun.",task:"Bankadaki Frau Sommer'e bir e-posta yaz. En az 5 cümle, 45 kelime civarı.",points:["Hangi randevudan söz ettiğin","Neden gidemediğin","Yeni gün ve saat önerin","Belgelerle ilgili kibar bir soru (ob, was, wo …)","Özür ya da teşekkür"],starts:["Sehr geehrte Frau Sommer,","am Donnerstag habe ich …","Leider …, weil …","Passt Ihnen …?","Können Sie mir sagen, ob …?"],must:[["\\b(verschieben|absagen|vereinbaren|neuen termin|neuer termin)\\b","Randevuyu değiştirmek istediğini yazdın"],["\\b(ob|wann|wo|was|wie)\\b[^.?!]*\\b\\w+(e|t|n|st)\\?","Kibar bir soru sordun"]],sample:"Sehr geehrte Frau Sommer,\n\nam Donnerstag um neun Uhr habe ich einen Termin bei Ihnen. Leider kann ich nicht kommen, weil ich an diesem Tag arbeiten muss. Können wir den Termin verschieben? Am Freitag habe ich ab zwei Uhr Zeit.\n\nKönnen Sie mir auch sagen, ob ich meinen Arbeitsvertrag brauche?\n\nVielen Dank und freundliche Grüße\nDeniz Kaya"},
t:{scene:"Yeni kart elinde: Üç yıl daha!",r:`Der Geldautomat ist heute kaputt. Den nächsten finden Sie im Supermarkt gegenüber.|Bugün para nereden çekilir?|Im Supermarkt|In der Bank;Am Bahnhof
Sehr geehrter Herr Kaya, in Ihrer Bewerbung fehlt noch das Zeugnis. Bitte schicken Sie es bis Montag.|Bay Kaya ne yapmalı?|Ein Papier schicken|Am Montag kommen;Einen Termin absagen
Im Wartezimmer bitte nicht telefonieren. Es stört die anderen. Lesen und leise sprechen ist erlaubt.|Neye izin var?|Leise sprechen|Telefonieren;Laut lesen`,l:`f: Können Sie mir zwanzig Euro wechseln? Ich brauche Münzen für den Automaten. ~m: Tut mir leid, ich habe nur Scheine.|Kadının neye ihtiyacı var?|Bozuk paraya|Kâğıt paraya;Kredi kartına
m: Ich rufe seit einer Stunde an, aber niemand nimmt ab! ~f: Heute ist Feiertag. Da ist das Amt zu.|Telefonu neden açan yok?|Tatil günü|Numara yanlış;Öğle arası
f: Wissen Sie, ob der Bus zum Rathaus fährt? ~m2: Nein, leider nicht. Ich bin auch nicht von hier.|Adam ne diyor?|Bilmiyor|Otobüs gidiyor;Otobüs gitmiyor`,y:`Randevuyu erteleyebilir miyiz?|Können wir den Termin verschieben?;Könnten wir den Termin verschieben?
Bankanın açık olup olmadığını bilmiyorum.|Ich weiß nicht, ob die Bank offen ist.;Ich weiß nicht, ob die Bank geöffnet ist.;Ich weiß nicht, ob die Bank geöffnet hat.
Pasaportumla geliyorum.|Ich komme mit meinem Pass.`,s:`Randevu almak istediğini söyle.|Ich möchte einen Termin vereinbaren.
Tuvaletin nerede olduğunu kibarca sor.|Können Sie mir sagen, wo die Toilette ist?
Bir kalem ödünç iste.|Können Sie mir einen Stift leihen?`}});
