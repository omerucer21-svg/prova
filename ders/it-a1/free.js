K({k:"free",name:"Boş zaman ve hobiler",story:"Luca her perşembe arkadaşlarıyla halı sahada oynuyor ve bir kişi eksik. Derya futbolu sevmiyor ama Pedro bayılıyor. Bu konuda hobilerinden söz etmeyi ve birini davet etmeyi öğreneceksin.",
can:["Bir etkinlik ilanını ve daveti anlarsın.","Hafta sonu planı yapan iki kişiyi anlarsın.","Hobilerini anlatır, birini davet edersin.","Kısa bir davet mesajı yazarsın."],
w:`Spor|Pedro'nun ayakkabıları hep çantasında.
lo sport|spor|Lo sport fa bene.|Spor iyi gelir.
il calcio|futbol|Il calcio piace a Pedro.|Pedro futbolu sever.
la partita|maç|La partita comincia alle otto.|Maç sekizde başlıyor.
la palestra|spor salonu|La palestra è chiusa la domenica.|Spor salonu pazar günü kapalı.
la piscina|yüzme havuzu|In piscina ci sono molti bambini.|Havuzda çok çocuk var.
giocare|oynamak|Vuoi giocare con noi?|Bizimle oynamak ister misin?
nuotare|yüzmek|Leo non sa nuotare.|Leo yüzme bilmiyor.
correre|koşmak|Mi piace correre la mattina.|Sabahları koşmayı severim.
il tempo libero|boş zaman|Che cosa fai nel tempo libero?|Boş zamanında ne yaparsın?
mai|asla, hiç (non ile)|Non vado mai in palestra.|Spor salonuna hiç gitmem.
anche|de, da (dahil)|Anche Marta corre.|Marta da koşuyor.

Evde|Dışarıda yağmur var, kimsenin çıkası yok.
la musica|müzik|La musica è troppo alta.|Müziğin sesi fazla yüksek.
la canzone|şarkı|Questa canzone è molto bella.|Bu şarkı çok güzel.
il film|film|Il film finisce tardi.|Film geç bitiyor.
il libro|kitap|Il libro è di Marta.|Kitap Marta'nın.
il giornale|gazete|Il nonno compra il giornale.|Dede gazete alıyor.
la televisione|televizyon|Non abbiamo la televisione.|Televizyonumuz yok.
la fotografia|fotoğraf|Nella fotografia ci siamo noi.|Fotoğrafta biz varız.
il gioco|oyun|Il gioco è facile.|Oyun kolay.
leggere|okumak|La sera mi piace leggere.|Akşamları okumayı severim.
guardare|bakmak, izlemek|Vuoi guardare un film?|Film izlemek ister misin?
ascoltare|dinlemek|Posso ascoltare la musica?|Müzik dinleyebilir miyim?
suonare|(çalgı) çalmak; (zil) çalmak|Luca sa suonare la chitarra.|Luca gitar çalmayı biliyor.

Dışarıda|Cuma akşamı: evde mi, dışarıda mı?
uscire|dışarı çıkmak|Stasera voglio uscire.|Bu akşam dışarı çıkmak istiyorum.
ballare|dans etmek|Derya sa ballare bene.|Derya iyi dans ediyor.
cantare|şarkı söylemek|Pedro non sa cantare.|Pedro şarkı söylemeyi bilmiyor.
la passeggiata|yürüyüş, gezinti|Facciamo una passeggiata?|Yürüyüş yapalım mı?
vedere|görmek|Vuoi vedere le mie foto?|Fotoğraflarımı görmek ister misin?
pensare|düşünmek|Devo pensare un po'.|Biraz düşünmem gerek.
forse|belki|Forse vengo anch'io.|Belki ben de gelirim.
perché|neden; çünkü|Perché non vieni?|Neden gelmiyorsun?
interessante|ilginç|Il museo è interessante.|Müze ilginç.
amare|sevmek (âşık olmak)|Luca ama sua moglie.|Luca karısını seviyor.
solo|sadece; yalnız|Leo dorme solo un'ora.|Leo yalnızca bir saat uyuyor.`,
g:{title:"so nuotare, esco ve non … mai",scene:"Herkes ne yapabildiğini anlatıyor.",rules:[
{h:"Yüzmeyi bilirim: so + fiil",p:"Öğrenilmiş bir beceri için sapere kullanılır: so nuotare “yüzmeyi bilirim”. posso ise o anda mümkün mü, izin var mı onu anlatır: Oggi non posso nuotare “Bugün yüzemem”. İkisinden sonra fiil yalın gelir.",t:[["(io) so","","biliyorum"],["(tu) sai","","biliyorsun"],["(lui / lei) sa","","biliyor"],["(noi) sappiamo","","biliyoruz"],["(loro) sanno","","biliyorlar"]],ex:[["Sai suonare la chitarra?","Gitar çalmayı biliyor musun?"],["Oggi non posso, devo lavorare.","Bugün olmaz, çalışmam gerek."]],
gaps:[["Io non ___ ballare.","so",["sa","sai"],"Dans etmeyi bilmiyorum.","Io: so."],["Marta ___ nuotare molto bene.","sa",["so","sanno"],"Marta çok iyi yüzer.","Lei: sa."],["___ giocare a calcio, Derya?","Sai",["Sa","So"],"Futbol oynamayı biliyor musun Derya?","Tu: sai."],["Stasera non ___ uscire, devo studiare.","posso",["so","sono"],"Bu akşam çıkamam, ders çalışmam gerek.","Beceri değil imkân: posso."],["Luca sa ___ il pane.","fare",["fa","faccio"],"Luca ekmek yapmayı biliyor.","sapere'den sonra yalın fiil."]]},
{h:"Çıkıyorum, hiç çıkmıyorum: esco, non … mai",p:"uscire düzensizdir. “Hiç, asla” demek için fiilin önüne non, arkasına mai gelir: Non esco mai. Neden sorusu da cevabı da perché ile söylenir.",t:[["(io) esco","","çıkıyorum"],["(tu) esci","","çıkıyorsun"],["(lui / lei) esce","","çıkıyor"],["(noi) usciamo","","çıkıyoruz"],["non esco mai","","hiç çıkmıyorum"]],ex:[["Il venerdì esco con gli amici.","Cumaları arkadaşlarla çıkarım."],["Non guardo mai la televisione.","Hiç televizyon izlemem."]],
gaps:[["Stasera io ___ con Pedro.","esco",["esce","esci"],"Bu akşam Pedro'yla çıkıyorum.","Io: esco."],["Marta ___ alle nove.","esce",["esco","usciamo"],"Marta dokuzda çıkıyor.","Lei: esce."],["Luca non va ___ al cinema.","mai",["sempre","forse"],"Luca sinemaya hiç gitmez.","non … mai."],["Non vengo ___ sono stanca.","perché",["quando","come"],"Gelmiyorum çünkü yorgunum.","Çünkü = perché."]]}]},
c:{title:"Davet et",scene:"Luca bir oyuncu arıyor.",b:`Nel tempo libero mi piace leggere.|Boş zamanımda okumayı severim.
So nuotare molto bene.|Çok iyi yüzerim.
Stasera esco con gli amici.|Bu akşam arkadaşlarla çıkıyorum.
Vuoi giocare a calcio giovedì?|Perşembe futbol oynamak ister misin?
Non guardo mai la televisione.|Hiç televizyon izlemem.
Andiamo al cinema insieme?|Birlikte sinemaya gidelim mi?`,y:`Yüzmeyi biliyor musun?|Sai nuotare?;Tu sai nuotare?|beceri: sapere
Müzik dinlemeyi severim.|Mi piace ascoltare la musica.;Mi piace ascoltare musica.|mi piace + fiil
Bu akşam çıkamam.|Stasera non posso uscire.;Non posso uscire stasera.|imkân: posso
Hiç koşmam.|Non corro mai.;Io non corro mai.|non … mai`},
r:{title:"Mahalle gazetesi",scene:"Asansörsüz apartmanın girişine bir sayfa asılmış.",intro:"Üç kısa ilan okuyorsun. Önce bir kez baştan sona oku.",gloss:"cerchiamo=arıyoruz;ogni=her;ingresso=giriş ücreti;gratuito=ücretsiz;all'aperto=açık havada",text:["Calcio! Giochiamo ogni giovedì alle nove di sera dietro la stazione. Cerchiamo una persona. Non devi essere bravo, ma devi correre! Luca: 333 555 0110","Cinema nel parco: sabato alle nove e mezza c'è un film italiano all'aperto. L'ingresso è gratuito. Portate una sedia da casa!","Sai cantare? Il nostro gruppo canta canzoni di tutto il mondo il martedì sera in via Saragozza. Siamo dodici donne e solo due uomini: cerchiamo uomini!"],qs:`Futbol ne zaman?|Il giovedì|Il sabato;Il martedì|Giochiamo ogni giovedì alle nove di sera dietro la stazione.
Futbol için ne gerekiyor?|Correre|Essere bravo;Pagare|Non devi essere bravo, ma devi correre!
Film için ne götürmeli?|Una sedia|I soldi;Un libro|Portate una sedia da casa!
Film nerede?|Nel parco|In via Saragozza;Dietro la stazione|Cinema nel parco: sabato alle nove e mezza c'è un film italiano all'aperto.
Koro kimi arıyor?|Uomini|Donne;Bambini|Siamo dodici donne e solo due uomini: cerchiamo uomini!`},
l:{title:"Cumartesi ne yapıyoruz?",scene:"Marta ve Derya evde plan yapıyor.",lines:`Marta f2: Usciamo sabato sera? Andiamo a ballare!|Cumartesi akşamı çıkalım mı? Dansa gidelim!
Derya f: Ballare? Ma tu non sai ballare!|Dans mı? Ama sen dans etmeyi bilmiyorsun!
Marta f2: È vero… Allora un film nel parco?|Doğru… O zaman parkta film?
Derya f: Bella idea! A che ora comincia?|Güzel fikir! Kaçta başlıyor?
Marta f2: Alle nove e mezza. Viene anche Pedro?|Dokuz buçukta. Pedro da geliyor mu?
Derya f: No, sabato Pedro non può. Lavora al bar.|Hayır, Pedro cumartesi gelemez. Kafede çalışıyor.
Marta f2: Peccato! E Luca?|Yazık! Peki Luca?
Derya f: Luca viene con Leo. Leo ama i film!|Luca, Leo'yla geliyor. Leo filmlere bayılır!
Marta f2: Leo ha due anni. Dorme dopo dieci minuti!|Leo iki yaşında. On dakika sonra uyur!
Derya f: Allora porto io le sedie e tu porti la frutta.|O zaman ben sandalyeleri getiriyorum, sen meyve getiriyorsun.`,qs:`Marta neyi bilmiyor?|Ballare|Nuotare;Cantare|1
Film kaçta?|Alle 9:30|Alle 9:00;Alle 10:00|4
Pedro neden gelmiyor?|Deve lavorare.|Non ama i film.;È malato.|5
Luca kiminle geliyor?|Con Leo|Con la moglie;Con Pedro|7
Derya ne getiriyor?|Le sedie|La frutta;Il vino|9`},
s:{title:"Davet et",scene:"Kursta bir arkadaşınla hafta sonunu konuşuyorsun.",rep:`Che cosa fai nel tempo libero?|Boş zamanında ne yaparsın?
Mi piace correre.|Koşmayı severim.
Non so suonare la chitarra.|Gitar çalmayı bilmiyorum.
Vuoi venire al cinema?|Sinemaya gelmek ister misin?
Mi dispiace, non posso.|Üzgünüm, gelemem.`,me:"Sen",other:"Pedro",g:"m2",role:`Che cosa fai nel tempo libero?|Mi piace leggere e correre.|Okumayı ve koşmayı sevdiğini söyle.
Anche a me! Sai nuotare?|Sì, so nuotare bene.|Evet de, iyi yüzdüğünü söyle.
Vieni in piscina sabato?|Sabato non posso, devo lavorare.|Cumartesi gelemeyeceğini, çalışman gerektiğini söyle.
E domenica?|Domenica va bene. A che ora?|Pazarın uygun olduğunu söyle, saatini sor.
Alle undici!|Perfetto! A domenica!|Harika de, pazara görüşürüz de.`,own:["Boş zamanını anlat. Yaklaşık 30 saniye konuş ve bunları söyle:",["Neyi yapmayı sevdiğin","İyi yapabildiğin bir şey","Hiç yapmadığın bir şey","Hafta sonu kiminle çıktığın"],["Nel tempo libero …","Mi piace …","So …","Non … mai.","Esco con …"],"Nel tempo libero mi piace leggere e ascoltare la musica. So nuotare bene, ma non so ballare. Non vado mai in palestra. Il sabato esco con i miei amici. Andiamo al cinema o facciamo una passeggiata."]},
y:{title:"Bir davet yaz",scene:"Luca, Pedro'yu maça çağırıyor.",order:["Ciao Pedro,","sai giocare a calcio?","Giovedì sera abbiamo una partita.","Cominciamo alle nove, dietro la stazione.","Dopo la partita mangiamo una pizza. Vieni?","Luca"],task:"Şimdi bir arkadaşını bir etkinliğe davet et. En az 5 cümle, 30 kelime civarı.",points:["Selam ver","Ne yapmak istediğini yaz","Günü, saati ve yeri yaz","Sonra ne yapacağınızı yaz","Gelip gelemeyeceğini sor"],starts:["Ciao Pedro,","Sabato vado …","Cominciamo alle …","Dopo …","Vuoi venire?"],must:[["vuoi|vieni|puoi|andiamo","Davet ettin"],["\\balle\\b|all['’]una|sera|mattina|pomeriggio","Zamanı yazdın"]],sample:"Ciao Anna,\n\nsabato vado in piscina con mia sorella. Tu sai nuotare? Cominciamo alle dieci. Dopo facciamo una passeggiata in centro e mangiamo un gelato. La sera guardiamo un film a casa mia.\n\nVuoi venire con noi?\n\nDeniz"},
t:{scene:"Pedro ilk maçında iki gol attı.",r:`Mi chiamo Sara. Nel tempo libero suono la chitarra e canto. Lo sport non mi piace.|Sara ne yapmayı sevmiyor?|Sport|Cantare;Suonare
La piscina è aperta fino alle nove. Il venerdì è chiusa.|Havuz ne zaman kapalı?|Il venerdì|La sera;Il sabato
Stasera non esco perché sono stanca. Leggo un libro.|Bu akşam ne yapıyor?|Legge.|Esce.;Balla.`,l:`m: Guardiamo la partita? ~f: No, preferisco un film.|Kadın ne istiyor?|Film|Maç;Müzik
f: Sai cantare? ~m2: No, ma so suonare la chitarra.|Adam ne yapabiliyor?|Gitar çalmak|Şarkı söylemek;Dans etmek
m: Vieni a correre domani? ~f: Domani no, forse domenica.|Kadın belki ne zaman koşar?|Pazar|Yarın;Cumartesi`,y:`Yüzmeyi biliyorum.|So nuotare.;Io so nuotare.
Bu akşam çıkıyorum.|Stasera esco.;Esco stasera.
Okumayı severim.|Mi piace leggere.`,s:`Birini sinemaya davet et.|Vuoi venire al cinema?;Vieni al cinema?;Andiamo al cinema?
Dans etmeyi bilmediğini söyle.|Non so ballare.
Bugün gelemeyeceğini söyle.|Oggi non posso venire.;Oggi non posso.`}});
