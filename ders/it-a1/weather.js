K({k:"weather",name:"Hava, doğa ve hayvanlar",story:"Luca'nın dağda dedesinden kalma küçük bir evi var. Hafta sonu herkes oraya davetli ama hava durumu hiç iç açıcı değil. Bu konuda havadan, doğadan ve dün ne yaptığından söz etmeyi öğreneceksin.",
can:["Hava durumunu ve kısa bir doğa yazısını anlarsın.","Dağ evindeki bir konuşmayı anlarsın.","Havayı anlatır, dün ne yaptığını söylersin.","Oradaki havayı ve yaptıklarını kısaca yazarsın."],
w:`Hava nasıl?|Derya pencereden bakıyor.
il tempo|zaman; hava durumu|Che tempo fa oggi?|Bugün hava nasıl?
il sole|güneş|C'è il sole!|Güneş var!
la pioggia|yağmur|Non mi piace la pioggia.|Yağmuru sevmem.
la neve|kar|La neve è bianca.|Kar beyaz.
il vento|rüzgâr|Il vento è molto forte.|Rüzgâr çok kuvvetli.
la nuvola|bulut|C'è solo una nuvola.|Yalnızca bir bulut var.
il cielo|gökyüzü|Il cielo è blu.|Gökyüzü mavi.
caldo|sıcak|Oggi fa caldo.|Bugün hava sıcak.
freddo|soğuk|In montagna fa freddo.|Dağda hava soğuk.
piovere|yağmur yağmak|Oggi può piovere.|Bugün yağmur yağabilir.
nevicare|kar yağmak|Domani può nevicare.|Yarın kar yağabilir.
mettere|koymak; giymek|Devi mettere il cappotto.|Paltonu giymen gerekiyor.

Dağ, deniz, göl|Luca arabadan manzarayı gösteriyor.
il mare|deniz|Il mare è calmo.|Deniz sakin.
la spiaggia|plaj, kumsal|La spiaggia è lunga.|Plaj uzun.
la montagna|dağ|La montagna è alta.|Dağ yüksek.
il lago|göl|Il lago è molto freddo.|Göl çok soğuk.
il fiume|nehir|Il fiume è vicino alla casa.|Nehir evin yakınında.
il bosco|orman, koru|Nel bosco non c'è nessuno.|Ormanda kimse yok.
la campagna|kırsal, köy tarafı|I nonni vivono in campagna.|Dedemle ninem köyde yaşıyor.
basso|alçak; kısa boylu|Il ponte sul fiume è basso.|Nehrin üstündeki köprü alçak.
ieri|dün|Ieri ho visto la neve.|Dün kar gördüm.

Hayvanlar ve bitkiler|Dağ evinin çevresi pek sessiz değil.
l'albero|ağaç|L'albero è molto alto.|Ağaç çok yüksek.
il fiore|çiçek|Il fiore è giallo.|Çiçek sarı.
il cane|köpek|Il cane di Luca si chiama Birba.|Luca'nın köpeğinin adı Birba.
il gatto|kedi|Il gatto beve il latte.|Kedi süt içiyor.
il cavallo|at|Il cavallo mangia una mela.|At bir elma yiyor.
l'uccello|kuş|L'uccello canta.|Kuş ötüyor.
l'animale|hayvan|Qual è il tuo animale preferito?|En sevdiğin hayvan hangisi?
ancora|hâlâ; daha, yine|Leo dorme ancora.|Leo hâlâ uyuyor.`,
g:{title:"fa freddo, piove ve ho visto",scene:"Derya Ankara'daki annesine dağı anlatacak.",rules:[
{h:"Hava: fa caldo, c'è il sole, piove",p:"Havayı üç yolla söylersin: fa + sıfat (fa caldo), c'è + isim (c'è il sole, c'è vento) ve tek başına fiil (piove, nevica). Bu cümlelerde özne yoktur. Hava nasıl? Che tempo fa?",t:[["Fa caldo. / Fa freddo.","","Hava sıcak. / Hava soğuk."],["C'è il sole. / C'è vento.","","Güneş var. / Rüzgâr var."],["Piove. / Nevica.","","Yağmur yağıyor. / Kar yağıyor."],["Fa bel tempo.","","Hava güzel."]],ex:[["In inverno nevica molto.","Kışın çok kar yağar."],["Oggi non fa freddo.","Bugün hava soğuk değil."]],
gaps:[["Oggi ___ freddo.","fa",["è","c'è"],"Bugün hava soğuk.","fa + sıfat."],["___ il sole.","C'è",["Fa","Ha"],"Güneş var.","c'è + isim."],["Che tempo ___?","fa",["è","ha"],"Hava nasıl?","Che tempo fa?"],["Prendi il cappotto, ___!","nevica",["fa caldo","c'è il sole"],"Paltonu al, kar yağıyor!","Palto karda gerekir."],["Oggi ___ molto vento.","c'è",["fa","è"],"Bugün çok rüzgâr var.","c'è + isim."]]},
{h:"Dün gördüm: ho visto",p:"Bitmiş bir iş için avere + fiilin geçmiş hâli kullanılır. -are → -ato, -ere → -uto, -ire → -ito. Çok kullanılanlar düzensizdir: fare → fatto, vedere → visto, prendere → preso, leggere → letto. Olumsuzda non en başa gelir.",t:[["mangiare → ho mangiato","","yedim"],["dormire → ho dormito","","uyudum"],["fare → ho fatto","","yaptım"],["vedere → ho visto","","gördüm"]],ex:[["Ieri abbiamo mangiato fuori.","Dün dışarıda yedik."],["Non ho dormito bene.","İyi uyumadım."]],
gaps:[["Ieri ___ visto un cavallo.","ho",["sono","ha"],"Dün bir at gördüm.","Ben: ho visto."],["Ho ___ molto.","dormito",["dormire","dormo"],"Çok uyudum.","-ire → -ito."],["Leo ha ___ una mela.","mangiato",["mangiare","mangia"],"Leo bir elma yedi.","-are → -ato."],["Che cosa hai ___ ieri?","fatto",["fare","fai"],"Dün ne yaptın?","fare → fatto."]]}]},
c:{title:"Dağdan haber",scene:"Derya annesine telefonda anlatıyor.",b:`Oggi fa molto freddo.|Bugün hava çok soğuk.
C'è il sole, ma c'è vento.|Güneş var ama rüzgâr da var.
Ieri ho visto un cavallo.|Dün bir at gördüm.
In montagna nevica spesso.|Dağda sık sık kar yağar.
Abbiamo mangiato in un bosco.|Bir ormanda yemek yedik.
Che tempo fa ad Ankara?|Ankara'da hava nasıl?`,y:`Yağmur yağıyor.|Piove.|piovere → piove
Hava nasıl?|Che tempo fa?;Com'è il tempo?|Che tempo …?
Dün iyi uyudum.|Ieri ho dormito bene.;Ho dormito bene ieri.|dormire → dormito
Köpek nerede?|Dov'è il cane?|nerede = dov'è`},
r:{title:"Hafta sonu havası",scene:"Luca yola çıkmadan önce hava durumuna bakıyor.",intro:"Bir hava durumu okuyorsun. Önce bir kez baştan sona oku.",gloss:"gradi=derece;nel pomeriggio=öğleden sonra;forte=kuvvetli;attenzione=dikkat;sulle strade=yollarda",text:["Il tempo del fine settimana in Emilia-Romagna","Sabato: la mattina c'è il sole in tutta la regione, ma fa freddo. Bologna 6 gradi, Rimini 9 gradi. Nel pomeriggio arrivano le nuvole e a Bologna piove.","Domenica: al mare c'è un vento molto forte. In montagna nevica tutto il giorno, attenzione sulle strade! A Bologna non piove più.","Lunedì torna il sole e fa più caldo: 12 gradi in città."],qs:`Cumartesi sabahı hava nasıl?|C'è il sole.|Piove.;Nevica.|Sabato: la mattina c'è il sole in tutta la regione, ma fa freddo.
Cumartesi Rimini kaç derece?|9 gradi|6 gradi;12 gradi|Bologna 6 gradi, Rimini 9 gradi.
Bologna'da ne zaman yağmur yağıyor?|Sabato pomeriggio|Sabato mattina;Domenica|Nel pomeriggio arrivano le nuvole e a Bologna piove.
Pazar günü nerede kar var?|In montagna|Al mare;A Bologna|In montagna nevica tutto il giorno, attenzione sulle strade!
Pazartesi hava nasıl?|Più caldo|Più freddo;Con molto vento|Lunedì torna il sole e fa più caldo: 12 gradi in città.`},
l:{title:"Birba nerede?",scene:"Dağ evinde ilk sabah. Köpek ortada yok.",lines:`Luca m: Buongiorno! Hai dormito bene?|Günaydın! İyi uyudun mu?
Derya f: No, ho sentito il vento tutta la notte!|Hayır, bütün gece rüzgârı duydum!
Luca m: Guarda fuori: nevica!|Dışarı bak: kar yağıyor!
Derya f: Che bello! Ma dov'è Birba? Non è in cucina.|Ne güzel! Ama Birba nerede? Mutfakta değil.
Luca m: Oh no! Hai aperto tu la porta?|Olamaz! Kapıyı sen mi açtın?
Derya f: Sì, ho preso la legna. Forse è nel bosco!|Evet, odun aldım. Belki ormandadır!
Luca m: Con questo freddo? Metto il cappotto e vado.|Bu soğukta mı? Paltomu giyip gidiyorum.
Derya f: Aspetta! Sento qualcosa. Sotto il letto!|Bekle! Bir şey duyuyorum. Yatağın altında!
Luca m: Birba! Hai mangiato la mia colazione?|Birba! Kahvaltımı mı yedin?
Derya f: Sì, ha mangiato tutto il formaggio!|Evet, bütün peyniri yemiş!`,qs:`Derya gece ne duydu?|Il vento|Il cane;La pioggia|1
Dışarıda hava nasıl?|Nevica.|Piove.;C'è il sole.|2
Kapıyı kim açtı?|Derya|Luca;Birba|5
Birba nerede?|Sotto il letto|Nel bosco;In cucina|7
Birba ne yedi?|Il formaggio|La carne;Il pane|9`},
s:{title:"Havadan sudan",scene:"Bir arkadaşınla telefonda konuşuyorsun.",rep:`Che tempo fa da voi?|Sizde hava nasıl?
Oggi piove e fa freddo.|Bugün yağmur yağıyor ve hava soğuk.
Ieri ho visto il mare.|Dün denizi gördüm.
Ho dormito molto.|Çok uyudum.
Mi piacciono gli animali.|Hayvanları severim.`,me:"Sen",other:"Ceren",g:"f2",role:`Ciao! Che tempo fa a Bologna?|Fa freddo, ma c'è il sole.|Havanın soğuk ama güneşli olduğunu söyle.
Qui nevica! Che cosa hai fatto ieri?|Ieri ho visto un film.|Dün bir film izlediğini söyle.
Bello! E hai cucinato?|Sì, ho fatto la pasta.|Evet de, makarna yaptığını söyle.
Hai visto il cane di Luca?|Sì, è molto simpatico.|Evet de, çok sevimli olduğunu söyle.
Anch'io voglio un cane!|Io voglio un gatto.|Senin bir kedi istediğini söyle.`,own:["Yaşadığın yerin havasını ve dün ne yaptığını anlat. Yaklaşık 30 saniye konuş ve bunları söyle:",["Bugün havanın nasıl olduğu","Kışın ya da yazın havanın nasıl olduğu","Dün yaptığın iki şey","Sevdiğin bir hayvan ya da yer"],["Oggi fa …","In inverno …","Ieri ho …","Mi piace …"],"Oggi fa freddo e c'è vento. Ad Ankara in inverno nevica molto, ma in estate fa caldo. Ieri ho lavorato e ho mangiato con mia madre. La sera ho visto un film. Mi piacciono la montagna e i cani."]},
y:{title:"Sizde hava nasıl?",scene:"Derya dağdan Pedro'ya yazıyor.",order:["Ciao Pedro,","siamo in montagna e nevica!","Ieri abbiamo mangiato nel bosco.","Ho visto due cavalli e molti uccelli.","Che tempo fa a Bologna?","Derya"],task:"Şimdi sen yaz: neredesin, hava nasıl, dün ne yaptın? En az 5 cümle, 30 kelime civarı.",points:["Selam ver","Nerede olduğunu yaz","Havayı anlat","Dün yaptığın iki şeyi yaz","Bir soru sor"],starts:["Ciao Pedro,","sono a …","Oggi fa …","Ieri ho …","Che tempo …?"],must:[["\\bfa\\b|piove|nevica|sole|vento","Havayı anlattın"],["\\b(ho|abbiamo)\\b [a-z ]*(ato|uto|ito|visto|fatto|preso|letto)\\b","Geçmişi kullandın"]],sample:"Ciao Pedro,\n\nsono al lago con la mia famiglia. Oggi c'è il sole, ma fa freddo. Ieri ho visto una montagna molto alta e abbiamo mangiato il pesce. La sera ho letto un libro. Mio fratello ha nuotato!\n\nChe tempo fa da voi?\n\nDeniz"},
t:{scene:"Birba bu kez kapının önünde nöbette.",r:`Oggi a Roma c'è il sole e fa caldo. A Milano piove.|Milano'da hava nasıl?|Piove.|Fa caldo.;C'è il sole.
Ieri Marta ha studiato fino a mezzanotte. Oggi dorme ancora.|Marta dün ne yaptı?|Ha studiato.|Ha dormito.;Ha lavorato.
Nel giardino c'è un albero alto. Un uccello canta e il gatto guarda.|Kedi ne yapıyor?|Guarda.|Canta.;Dorme.`,l:`f: Che tempo fa lì? ~m: Nevica e fa molto freddo.|Orada hava nasıl?|Karlı|Yağmurlu;Rüzgârlı
m2: Hai un cane? ~f: No, ho due gatti.|Kadının neyi var?|İki kedisi|Bir köpeği;Bir kuşu
m: Che cosa hai fatto ieri? ~f: Ho lavorato, e la sera ho visto un film.|Kadın dün akşam ne yaptı?|Film izledi|Çalıştı;Uyudu`,y:`Bugün hava sıcak.|Oggi fa caldo.;Fa caldo oggi.
Kar yağıyor.|Nevica.
Dün bir film izledim.|Ieri ho visto un film.;Ieri ho guardato un film.;Ho visto un film ieri.`,s:`Havanın nasıl olduğunu sor.|Che tempo fa?;Che tempo fa oggi?
Güneş olduğunu söyle.|C'è il sole.
İyi uyuduğunu söyle.|Ho dormito bene.`}});
