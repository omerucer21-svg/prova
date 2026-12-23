E({n:5,title:"A1 son deneme",r:[
{t:["Scuola di lingue Ponte: il corso A2 comincia il 12 gennaio. Le lezioni sono il martedì, il giovedì e il venerdì, dalle sei e mezza alle otto e mezza di sera. Il corso costa 210 euro.","Potete fare l'iscrizione in ufficio o su internet. L'ufficio è chiuso il mercoledì. Dovete comprare voi il libro."],q:`Kurs hangi gün yok?|Il mercoledì|Il giovedì;Il venerdì
Kurs günün hangi bölümünde?|La sera|La mattina;Il pomeriggio
Çarşamba günü nasıl kayıt olunur?|Su internet|In ufficio;Per telefono
Kitap fiyata dâhil mi?|Hayır|Evet;Söylenmiyor`},
{t:["Gentile signor Demir, abbiamo un pacco per Lei! Oggi alle undici nessuno ha aperto la porta. Può venire a prendere il pacco da domani alle nove, nella posta di via Garibaldi 8.","Deve portare un documento. Il pacco resta da noi dieci giorni, poi torna indietro. Cordiali saluti, Poste"],q:`Paket neden postanede?|Nessuno ha aperto.|È troppo grande.;L'indirizzo non è giusto.
Paketi ne zaman alabilir?|Da domani|Oggi alle undici;Tra dieci giorni
Ne götürmeli?|Un documento|I soldi;Una lettera
On gün sonra ne oluyor?|Il pacco torna indietro.|Il pacco arriva a casa.;Il pacco costa di più.`},
{t:["Ciao a tutti! Sono la nuova collega e mi chiamo Yuki. Sono di Osaka, ma vivo in Italia da tre anni. Prima ho lavorato in un albergo, adesso lavoro qui in ufficio con voi.","Nel tempo libero suono la chitarra e nuoto. Non bevo mai il caffè, lo so, in Italia è strano! Venerdì porto un dolce giapponese per tutti. A presto! Yuki"],q:`Yuki ne kadar zamandır İtalya'da?|Da tre anni|Da tre mesi;Da venerdì
Yuki eskiden nerede çalıştı?|In un albergo|In un ufficio;In una scuola
Yuki ne içmez?|Il caffè|Il tè;L'acqua
Cuma günü ne getiriyor?|Un dolce|Una chitarra;Un tè`}],
l:[{t:`Segretaria f: Scuola Ponte, buongiorno!|Ponte Okulu, iyi günler!
Demir m: Buongiorno! Vorrei fare il corso A2.|İyi günler! A2 kursuna katılmak istiyorum.
Segretaria f: Certo. Qual è il Suo cognome?|Tabii. Soyadınız ne?
Demir m: Demir. D, E, M, I, R.|Demir. D, E, M, I, R.
Segretaria f: Ha già fatto l'esame A1?|A1 sınavına girdiniz mi?
Demir m: Sì, a novembre.|Evet, kasımda.`,q:`Bay Demir hangi kursu istiyor?|A2|A1;B1
Sekreter ona neyi soruyor?|Il cognome|L'indirizzo;Il lavoro
A1 sınavı ne zamandı?|A novembre|A gennaio;A dicembre`},
{t:`Yuki f2: Che cosa hai fatto nel fine settimana, Aldo?|Hafta sonu ne yaptın Aldo?
Aldo m2: Sabato ho lavato tutta la casa.|Cumartesi bütün evi temizledim.
Yuki f2: E domenica?|Peki pazar?
Aldo m2: Sono andato in piscina con mia figlia. L'acqua è sempre troppo fredda!|Kızımla havuza gittim. Su hep fazla soğuk!
Yuki f2: Io sono stata a casa. Ho avuto il raffreddore.|Ben evdeydim. Nezle oldum.
Aldo m2: Oh! E adesso come stai?|Ah! Şimdi nasılsın?
Yuki f2: Bene, grazie.|İyiyim, teşekkürler.`,q:`Aldo cumartesi ne yaptı?|Ha lavato la casa.|È andato in piscina.;Ha lavorato.
Aldo havuza kiminle gitti?|Con la figlia|Con Yuki;Con la moglie
Havuzun suyu nasıl?|Fredda|Calda;Sporca
Yuki neden evdeydi?|Ha avuto il raffreddore.|Ha studiato.;Ha lavorato.`},
{t:`Vicina f: Signor Demir, è Sua questa bicicletta?|Bay Demir, bu bisiklet sizin mi?
Demir m: Sì, è la mia bicicletta.|Evet, benim bisikletim.
Vicina f: Non può stare qui, davanti all'ascensore!|Burada, asansörün önünde duramaz!
Demir m: Mi dispiace! Dove posso metterla?|Üzgünüm! Nereye koyabilirim?
Vicina f: In giardino, dietro la casa. Ha la chiave?|Bahçeye, evin arkasına. Anahtarınız var mı?
Demir m: No. Devo chiedere al signor Riva?|Hayır. Bay Riva'ya mı sormam gerekiyor?
Vicina f: Sì, al primo piano.|Evet, birinci katta.`,q:`Sorun ne?|La bicicletta|L'ascensore;La musica
Bisiklet nereye konmalı?|In giardino|Sulla strada;In casa
Anahtar için kime sormalı?|Al signor Riva|Alla vicina;Al capo`}],
y:`Bir sorum var.|Ho una domanda.
Dün İtalyanca çalıştım.|Ieri ho studiato l'italiano.;Ieri ho studiato italiano.;Ho studiato italiano ieri.
Hiç kahve içmem.|Non bevo mai il caffè.;Non bevo mai caffè.
Kız kardeşim hastanede çalışıyor.|Mia sorella lavora in ospedale.;Mia sorella lavora in un ospedale.
Adresiniz ne?|Qual è il Suo indirizzo?;Qual è il suo indirizzo?;Qual è l'indirizzo?`,
m:{task:"Yeni iş arkadaşlarına kendini tanıtan bir mesaj yaz. En az 5 cümle, 30 kelime civarı.",points:["Adın ve nereli olduğun","Eskiden ne yaptığın (ho lavorato …)","Boş zamanında ne yaptığın (mi piace …)","Ne zaman geldiğin ya da başladığın","Bir soru sor"],must:[["mi piac","mi piace kullandın"],["\\b(ho|sono)\\b","Kendinden söz ettin"]],sample:"Ciao a tutti,\n\nmi chiamo Deniz e sono di Ankara. Sono arrivato in Italia a ottobre. In Turchia ho lavorato in un negozio di scarpe. Nel tempo libero mi piace cucinare e gioco a calcio. Lunedì comincio a lavorare con voi.\n\nA che ora pranzate?\n\nDeniz"},
s:`Anlamadığını söyle.|Non capisco.;Non ho capito.
Tekrarlamasını iste (resmî).|Può ripetere?;Può ripetere, per favore?
Doğum gününün mayısta olduğunu söyle.|Il mio compleanno è a maggio.
Pencereyi açıp açamayacağını sor.|Posso aprire la finestra?
Bugün hasta olduğunu söyle.|Oggi sono malato.;Oggi sono malata.
Dün çok çalıştığını söyle (ders).|Ieri ho studiato molto.;Ho studiato molto ieri.`});
