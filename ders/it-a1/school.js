K({k:"school",name:"Okul ve dil öğrenme",story:"Kursun son haftası. Derya ve Pedro A1 sınavına çalışıyor, Marta da soru soruyor. Bu konuda dil öğrenmekten ve geçen günlerde nereye gittiğinden söz etmeyi öğreneceksin.",
can:["Bir sınav duyurusunu anlarsın.","Hafta sonunu anlatan birini anlarsın.","Derste anlamadığını söyler, nereye gittiğini anlatırsın.","Geçen haftanı kısaca yazarsın."],
w:`Sınıfta|Son dersten önce herkes yerinde.
la scuola|okul|La scuola è vicino alla stazione.|Okul istasyonun yakınında.
l'università|üniversite|L'università di Bologna è famosa.|Bologna Üniversitesi ünlüdür.
il corso|kurs|Il corso finisce venerdì.|Kurs cuma bitiyor.
la classe|sınıf|In classe siamo in dieci.|Sınıfta on kişiyiz.
lo studente|öğrenci|Lo studente nuovo è di Tokyo.|Yeni öğrenci Tokyolu.
la lezione|ders|La lezione di oggi è difficile.|Bugünkü ders zor.
la penna|tükenmez kalem|Hai una penna?|Kalemin var mı?
il quaderno|defter|Il quaderno è nella borsa.|Defter çantada.
lo zaino|sırt çantası|Lo zaino di Pedro è pesante.|Pedro'nun sırt çantası ağır.
studiare|ders çalışmak, okumak|Dobbiamo studiare insieme.|Birlikte ders çalışmamız gerek.
imparare|öğrenmek|Voglio imparare bene l'italiano.|İtalyancayı iyi öğrenmek istiyorum.

Dil öğreniyorum|Derya'nın defteri kelimelerle dolu.
la lingua|dil|La lingua italiana è bella.|İtalyan dili güzel.
l'italiano|İtalyanca|L'italiano non è difficile.|İtalyanca zor değil.
il turco|Türkçe|Pedro vuole imparare il turco.|Pedro Türkçe öğrenmek istiyor.
la parola|kelime|Non conosco questa parola.|Bu kelimeyi bilmiyorum.
la frase|cümle|La frase è troppo lunga.|Cümle fazla uzun.
la domanda|soru|Ho una domanda.|Bir sorum var.
la risposta|cevap|La risposta è giusta.|Cevap doğru.
l'esercizio|alıştırma|L'esercizio tre è facile.|Üçüncü alıştırma kolay.
l'errore|hata|C'è un errore qui.|Burada bir hata var.
parlare|konuşmak|Può parlare piano?|Yavaş konuşabilir misiniz?
scrivere|yazmak|Devo scrivere una lettera.|Bir mektup yazmam gerek.
capire|anlamak|Voglio capire tutto.|Her şeyi anlamak istiyorum.
ripetere|tekrar etmek|Può ripetere, per favore?|Tekrar edebilir misiniz lütfen?
significare|anlamına gelmek|Che cosa significa “pioggia”?|“Pioggia” ne demek?

Sınav günü|Cuma sabahı, kapının önü kalabalık.
l'esame|sınav|L'esame è venerdì mattina.|Sınav cuma sabahı.
facile|kolay|Il primo esercizio è facile.|İlk alıştırma kolay.
difficile|zor|L'ultimo testo è difficile.|Son metin zor.
conoscere|tanımak|Vorrei conoscere gli altri studenti.|Öbür öğrencileri tanımak isterim.
già|çoktan, zaten|Marta è già qui.|Marta çoktan geldi.
Non capisco.|Anlamıyorum.|Mi dispiace, non capisco.|Üzgünüm, anlamıyorum.
di|-in, -nin; -den yapılmış|Il libro di Derya è nuovo.|Derya'nın kitabı yeni.
tutto|her şey; bütün|Ho scritto tutto!|Her şeyi yazdım!`,
g:{title:"sono andato, sono andata ve capisco",scene:"Kursta soru: “Che cosa hai fatto nel fine settimana?”",rules:[
{h:"Gittim, geldim: sono andato / andata",p:"andare, venire, tornare, uscire, arrivare, partire gibi gidiş geliş fiilleri geçmişte avere değil essere ile kurulur. Son harf kişiye uyar: erkek -o, kadın -a, çoğul -i, hepsi kadınsa -e. venire düzensizdir: venuto.",t:[["Pedro è andato","","Pedro gitti"],["Derya è andata","","Derya gitti"],["(io) sono tornato / tornata","","döndüm"],["(noi) siamo usciti","","çıktık"]],ex:[["Ieri sono andata al mare.","Dün denize gittim (kadın)."],["Luca è venuto in treno.","Luca trenle geldi."]],
gaps:[["Ieri Derya ___ andata a Rimini.","è",["ha","sono"],"Derya dün Rimini'ye gitti.","Gidiş fiili: essere."],["Pedro è ___ a casa tardi.","tornato",["tornata","tornare"],"Pedro eve geç döndü.","Erkek: -o."],["Marta è ___ ieri sera.","uscita",["uscito","uscire"],"Marta dün akşam çıktı.","Kadın: -a."],["Noi siamo ___ in autobus.","venuti",["venuto","venire"],"Otobüsle geldik.","Çoğul: -i."],["Io ___ mangiato una pizza.","ho",["sono","è"],"Bir pizza yedim.","Gidiş geliş yok: avere."]]},
{h:"Anlıyorum: capisco",p:"capire ve finire gibi bazı -ire fiilleri araya -isc- alır, yalnız “biz”de almaz. Derste işine yarayacak kalıplar: Non capisco. Può ripetere? Come si dice … in italiano?",t:[["(io) capisco","","anlıyorum"],["(tu) capisci","","anlıyorsun"],["(lui / lei) capisce","","anlıyor"],["(noi) capiamo","","anlıyoruz"],["(loro) capiscono","","anlıyorlar"]],ex:[["Capisci questa parola?","Bu kelimeyi anlıyor musun?"],["La lezione finisce alle sei.","Ders altıda bitiyor."]],
gaps:[["Io non ___ la domanda.","capisco",["capisce","capo"],"Soruyu anlamıyorum.","Io: capisco."],["___ l'italiano, Pedro?","Capisci",["Capisco","Capi"],"İtalyanca anlıyor musun Pedro?","Tu: capisci."],["Il corso ___ venerdì.","finisce",["fine","finisco"],"Kurs cuma bitiyor.","Tek şey: finisce."],["Noi ___ quasi tutto.","capiamo",["capisciamo","capiscono"],"Neredeyse her şeyi anlıyoruz.","Biz'de -isc- yok."]]}]},
c:{title:"Derste konuş",scene:"Sınavdan önceki son tekrar.",b:`Può ripetere, per favore?|Tekrar edebilir misiniz lütfen?
Come si dice in italiano?|İtalyancada nasıl denir?
Ieri sono andato al museo.|Dün müzeye gittim (erkek).
Ho studiato fino alle undici.|On bire kadar ders çalıştım.
Che cosa significa questa parola?|Bu kelime ne demek?
Siamo tornati a casa tardi.|Eve geç döndük.`,y:`Bir sorum var.|Ho una domanda.|var = ho
Soruyu anlamıyorum.|Non capisco la domanda.|capire → capisco
Marta sinemaya gitti.|Marta è andata al cinema.|essere + -a
Sınav ne zaman?|Quando è l'esame?;Quand'è l'esame?|ne zaman = quando`},
r:{title:"Sınav duyurusu",scene:"Okulun kapısında yeni bir kâğıt asılı.",intro:"Bir duyuru okuyorsun. Önce bir kez baştan sona oku.",gloss:"aula=derslik;durata=süre;spegnere=kapatmak;risultati=sonuçlar;matita=kurşun kalem",text:["Esame di italiano, livello A1","L'esame è venerdì 18 dicembre alle nove. La durata è di due ore. Siamo nell'aula 5, al primo piano, non nella classe del corso!","Dovete portare un documento e una penna nera o blu. Non potete scrivere con la matita. Dovete spegnere il telefono.","Prima ascoltiamo due dialoghi, poi leggete tre testi e scrivete una lettera. L'esame orale è nel pomeriggio, dalle due.","I risultati arrivano a gennaio. In bocca al lupo!"],qs:`Sınav nerede?|Nell'aula 5|Nella classe del corso;In ufficio|Siamo nell'aula 5, al primo piano, non nella classe del corso!
Neyle yazmak yasak?|Con la matita|Con la penna nera;Con la penna blu|Non potete scrivere con la matita.
Önce ne yapılıyor?|Si ascolta.|Si scrive.;Si legge.|Prima ascoltiamo due dialoghi, poi leggete tre testi e scrivete una lettera.
Konuşma sınavı ne zaman?|Il pomeriggio|La mattina;Il giorno dopo|L'esame orale è nel pomeriggio, dalle due.
Sonuçlar ne zaman geliyor?|A gennaio|A dicembre;Venerdì|I risultati arrivano a gennaio.`},
l:{title:"Hafta sonu ne yaptın?",scene:"Son dersin başı. Öğretmen soruyor.",lines:`Professoressa f2: Buongiorno a tutti! Derya, che cosa hai fatto sabato?|Herkese günaydın! Derya, cumartesi ne yaptın?
Derya f: Sabato mattina ho lavorato. Poi sono andata al mercato.|Cumartesi sabah çalıştım. Sonra pazara gittim.
Professoressa f2: E la sera? Sei uscita?|Peki akşam? Çıktın mı?
Derya f: No, sono tornata a casa e ho studiato.|Hayır, eve döndüm ve ders çalıştım.
Professoressa f2: Bravissima! E tu, Pedro?|Harika! Ya sen Pedro?
Pedro m2: Io sono andato a Firenze con Samir.|Ben Samir'le Floransa'ya gittim.
Professoressa f2: Bello! Avete visto i musei?|Güzel! Müzeleri gördünüz mü?
Pedro m2: No, siamo arrivati tardi. Ma abbiamo mangiato molto bene!|Hayır, geç vardık. Ama çok iyi yedik!
Professoressa f2: E hai studiato per l'esame?|Peki sınava çalıştın mı?
Pedro m2: Scusi, non capisco. Può ripetere?|Affedersiniz, anlamıyorum. Tekrar edebilir misiniz?`,qs:`Derya cumartesi sabah ne yaptı?|Ha lavorato.|Ha studiato.;Ha dormito.|1
Derya akşam neredeydi?|A casa|Al mercato;Al cinema|3
Pedro nereye gitti?|A Firenze|A Lisbona;A Rimini|5
Neden müze görmediler?|Sono arrivati tardi.|Costano troppo.;Non amano i musei.|7
Sınav sorusuna Pedro ne diyor?|Non capisce.|Ha studiato molto.;L'esame è facile.|9`},
s:{title:"Derste konuş",scene:"Öğretmen seninle konuşuyor.",rep:`Non capisco questa parola.|Bu kelimeyi anlamıyorum.
Può ripetere, per favore?|Tekrar edebilir misiniz lütfen?
Ho una domanda.|Bir sorum var.
Ieri ho studiato molto.|Dün çok ders çalıştım.
Come si dice in italiano?|İtalyancada nasıl denir?`,me:"Öğrenci",other:"Öğretmen",g:"f2",role:`Buongiorno! Hai fatto l'esercizio?|Sì, ma ho una domanda.|Evet de, ama bir sorun olduğunu söyle.
Certo! Quale?|Che cosa significa “aula”?|“Aula” kelimesinin anlamını sor.
È la stanza della lezione.|Può ripetere, per favore?|Tekrarlamasını iste.
È la classe, la stanza.|Ah, capisco! Grazie.|Anladığını söyle, teşekkür et.
Hai studiato per l'esame?|Sì, ieri ho studiato molto.|Evet de, dün çok çalıştığını söyle.`,own:["Geçen hafta sonunu anlat. Yaklaşık 30 saniye konuş ve bunları söyle:",["Nereye gittiğin","Ne yaptığın","Ne yediğin","İtalyancaya çalışıp çalışmadığın"],["Sabato sono andato / andata …","Ho visto …","Ho mangiato …","Domenica …","Ho studiato …"],"Sabato sono andato in centro con un amico. Abbiamo visto un film e abbiamo mangiato una pizza. Domenica sono andato al parco. La sera ho studiato l'italiano. Ho imparato venti parole nuove."]},
y:{title:"Geçen haftanı yaz",scene:"Sınav bitti! Derya, Rimini'deki Marta'ya ilk kez uzun bir İtalyanca mesaj yazıyor.",order:["Cara Marta,","l'esame è finito!","Venerdì mattina ho scritto una lettera molto lunga.","Poi sono andata al bar con Pedro.","Tu quando torni da Rimini?","Derya"],task:"Şimdi geçen haftanı bir arkadaşına yaz. En az 5 cümle, 30 kelime civarı.",points:["Selam ver","Nereye gittiğini yaz (sono andato / andata)","Yaptığın iki şeyi yaz","İtalyancaya nasıl çalıştığını yaz","Bir soru sor"],starts:["Cara Marta,","Lunedì ho …","Sabato sono …","Ho studiato …","E tu, …?"],must:[["(sono|siamo) (andat|tornat|uscit|venut|arrivat|partit)","Gidiş geliş fiilini geçmişte kullandın"],["\\b(ho|abbiamo)\\b","ho / abbiamo kullandın"]],sample:"Cara Marta,\n\nlunedì ho lavorato fino alle sei. Mercoledì sono andato al cinema con mia moglie. Sabato siamo usciti e abbiamo mangiato il pesce. Domenica ho studiato l'italiano: ho letto due testi e ho scritto dieci frasi.\n\nE tu? Che cosa hai fatto?\n\nDeniz"},
t:{scene:"Kapıdan çıkarken herkes aynı anda konuşuyor.",r:`Il corso A2 comincia il 10 gennaio. Le lezioni sono il lunedì e il giovedì.|Dersler hangi günler?|Lunedì e giovedì|Lunedì e martedì;Venerdì e sabato
Samir è andato in Marocco in aereo. È tornato ieri sera.|Samir ne zaman döndü?|Ieri sera|Oggi;Ieri mattina
Ho finito gli esercizi uno e due. Il tre è troppo difficile.|Hangi alıştırma zor?|Il tre|L'uno;Il due`,l:`f: Hai capito la domanda? ~m: No. Può ripetere?|Adam ne istiyor?|Tekrar etmesini|Yazmasını;Beklemesini
m: Sei andata al cinema ieri? ~f: No, sono andata al mare.|Kadın dün neredeydi?|Denizde|Sinemada;Evde
f: L'esame è difficile? ~m2: No, è facile. Ma è lungo!|Sınav nasıl?|Kolay ama uzun|Zor ve uzun;Kolay ve kısa`,y:`Anlamıyorum.|Non capisco.
Çok ders çalıştım.|Ho studiato molto.
Pedro Roma'ya gitti.|Pedro è andato a Roma.`,s:`Tekrarlamasını iste (resmî).|Può ripetere?;Può ripetere, per favore?
Bir sorun olduğunu söyle.|Ho una domanda.
Bir kelimenin anlamını sor.|Che cosa significa questa parola?;Che cosa significa?`}});
