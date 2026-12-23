K({k:"body",name:"Vücut ve sağlık",story:"Yoğun bir haftanın ardından Derya boğazı ağrıyarak uyandı. Marta tıp okuyor ve ilk hastasını bulduğu için biraz fazla heyecanlı. Bu konuda nerenin ağrıdığını söylemeyi ve randevu almayı öğreneceksin.",
can:["Hastalıkla ilgili kısa bir mesajı anlarsın.","Doktorda geçen konuşmayı anlarsın.","Nerenin ağrıdığını söyler, randevu alırsın.","Neden gelemediğini kısaca yazarsın."],
w:`Vücudumuz|Marta kitabındaki resmi Derya'nın üstünde gösteriyor.
la testa|baş, kafa|Ho mal di testa.|Başım ağrıyor.
l'occhio|göz|L'occhio è rosso.|Göz kızarmış.
l'orecchio|kulak|Mi fa male l'orecchio.|Kulağım ağrıyor.
il naso|burun|Il naso è freddo.|Burun soğuk.
la bocca|ağız|Deve aprire la bocca.|Ağzınızı açmanız gerekiyor.
il dente|diş|Mi fa male un dente.|Bir dişim ağrıyor.
i capelli|saç|I capelli di Marta sono lunghi.|Marta'nın saçları uzun.
la mano|el|La mano è sporca.|El kirli.
il braccio|kol|Il braccio mi fa male.|Kolum ağrıyor.
la gamba|bacak|Pedro ha male alla gamba.|Pedro'nun bacağı ağrıyor.
il piede|ayak|Mi fa male il piede.|Ayağım ağrıyor.
la schiena|sırt|Il nonno ha mal di schiena.|Dedenin sırtı ağrıyor.
la pancia|karın|Leo ha mal di pancia.|Leo'nun karnı ağrıyor.
il cuore|kalp|Il cuore è a sinistra.|Kalp solda.

Hastayım|Termometre 38,5 gösteriyor.
malato|hasta|Oggi Gino è malato.|Gino bugün hasta.
stanco|yorgun|Samir è molto stanco.|Samir çok yorgun.
il dolore|ağrı, acı|Il dolore è forte.|Ağrı şiddetli.
la febbre|ateş (hastalık)|Derya ha la febbre.|Derya'nın ateşi var.
il raffreddore|nezle|Ho il raffreddore.|Nezleyim.
la medicina|ilaç; tıp|La medicina è sul tavolo.|İlaç masanın üstünde.
l'appuntamento|randevu|Vorrei un appuntamento.|Bir randevu rica ederim.
stare|(iyi, kötü) olmak; kalmak|Devi stare a casa.|Evde kalman gerekiyor.
sentire|duymak; hissetmek|Non posso sentire bene.|İyi duyamıyorum.

Dinlenme zamanı|Marta çorba yaptı, Derya battaniyenin altında.
la fame|açlık|Non ho fame.|Aç değilim.
la sete|susuzluk|Ho molta sete.|Çok susadım.
il sonno|uyku|Leo ha sonno.|Leo'nun uykusu var.
dormire|uyumak|Devo dormire un po'.|Biraz uyumam gerek.
molto|çok|Devi bere molto.|Çok sıvı içmen gerekiyor.
poco|az|Derya mangia poco.|Derya az yiyor.
cattivo|kötü, fena|Questo tè è cattivo!|Bu çayın tadı kötü!
triste|üzgün, hüzünlü|Perché sei triste?|Neden üzgünsün?
se|eğer|Se hai la febbre, resta a casa.|Ateşin varsa evde kal.`,
g:{title:"ho mal di, mi fa male ve ho fame",scene:"Derya doktora neyi olduğunu anlatacak.",rules:[
{h:"Başım ağrıyor: ho mal di, mi fa male",p:"Ağrıyı iki yolla söylersin. ho mal di + yer: ho mal di testa. mi fa male + artikel + yer: mi fa male la gamba. Ağrıyan yer birden çoksa fanno olur: mi fanno male i piedi. Hasta kişi “sen” ise ti, resmî “siz” ise Le gelir.",t:[["Ho mal di testa.","","Başım ağrıyor."],["Mi fa male il braccio.","","Kolum ağrıyor."],["Mi fanno male gli occhi.","","Gözlerim ağrıyor."],["Dove Le fa male?","","Nereniz ağrıyor?"]],ex:[["Ho mal di gola.","Boğazım ağrıyor."],["Ti fa male la schiena?","Sırtın mı ağrıyor?"]],
gaps:[["Ho mal ___ testa.","di",["a","la"],"Başım ağrıyor.","ho mal di + yer."],["Mi ___ male la gamba.","fa",["fanno","ha"],"Bacağım ağrıyor.","Tek yer: fa."],["Mi ___ male i piedi.","fanno",["fa","hanno"],"Ayaklarım ağrıyor.","Birden çok: fanno."],["___ fa male la pancia, Leo?","Ti",["Tu","Mi"],"Karnın mı ağrıyor Leo?","Sana: ti."],["___ mal di schiena.","Ho",["Sono","Faccio"],"Sırtım ağrıyor.","avere ile: ho mal di."]]},
{h:"Açım, susadım: ho fame, ho sete",p:"Türkçede “açım” dersin, İtalyancada “açlığım var”. Açlık, susuzluk, uyku, ateş ve soğuk avere ile söylenir. Yorgun ve hasta ise sıfattır, essere ile gelir: sono stanca.",t:[["Ho fame.","","Açım."],["Ho sete.","","Susadım."],["Ho sonno.","","Uykum var."],["Ho freddo.","","Üşüyorum."],["Sono stanco / stanca.","","Yorgunum."]],ex:[["Hai fame?","Aç mısın?"],["Derya è malata e ha la febbre.","Derya hasta ve ateşi var."]],
gaps:[["___ sete. C'è l'acqua?","Ho",["Sono","Sto"],"Susadım. Su var mı?","avere: ho sete."],["Derya ___ malata.","è",["ha","fa"],"Derya hasta.","Sıfat: essere."],["Leo ___ sonno.","ha",["è","fa"],"Leo'nun uykusu var.","avere: ha sonno."],["Marta ___ molto stanca.","è",["ha","fa"],"Marta çok yorgun.","Sıfat: essere."]]}]},
c:{title:"Neyin var?",scene:"Derya lokantayı arayıp gelemeyeceğini söyleyecek.",b:`Ho mal di testa.|Başım ağrıyor.
Mi fanno male gli occhi.|Gözlerim ağrıyor.
Oggi non posso lavorare.|Bugün çalışamam.
Vorrei un appuntamento per domani.|Yarın için bir randevu rica ederim.
Devo stare a casa.|Evde kalmam gerek.
Non ho fame, ma ho sete.|Aç değilim ama susadım.`,y:`Ateşim var.|Ho la febbre.;Ho febbre.|avere ile
Bacağım ağrıyor.|Mi fa male la gamba.;Ho male alla gamba.|mi fa male …
Uykum var.|Ho sonno.|avere ile
Marta yorgun.|Marta è stanca.|sıfat: essere, dişil -a`},
r:{title:"Bugün gelemiyorum",scene:"Derya sabahın yedisinde Gino'ya yazıyor.",intro:"Bir mesaj okuyorsun. Önce bir kez baştan sona oku.",gloss:"gola=boğaz;purtroppo=maalesef;zuppa=çorba;fino a=-e kadar;al posto mio=benim yerime",text:["Buongiorno Gino,","purtroppo oggi non posso venire al lavoro. Sono malata: ho la febbre e mi fa male la gola. La testa invece va bene.","Ho un appuntamento dal medico alle undici. Marta dice che devo stare a letto fino a giovedì. Lei studia medicina, ma non è ancora un medico!","Samir può cucinare al posto mio? Le verdure sono già pulite e la zuppa è nel frigorifero.","Mi dispiace! Derya"],qs:`Derya'nın neresi ağrıyor?|La gola|La testa;La pancia|Sono malata: ho la febbre e mi fa male la gola.
Doktor randevusu kaçta?|Alle undici|Alle sette;All'una|Ho un appuntamento dal medico alle undici.
Marta'ya göre Derya ne yapmalı?|Stare a letto|Andare al lavoro;Bere molto|Marta dice che devo stare a letto fino a giovedì.
“Marta è un medico.” Doğru mu, yanlış mı?|Falso (yanlış)|Vero (doğru);Non si sa (belli değil)|Lei studia medicina, ma non è ancora un medico!
Çorba nerede?|Nel frigorifero|Sul tavolo;A casa di Derya|Le verdure sono già pulite e la zuppa è nel frigorifero.`},
l:{title:"Doktorda",scene:"Saat on bir. Sıra Derya'da.",lines:`Medico m: Buongiorno, signora Kaya. Come sta?|İyi günler Bayan Kaya. Nasılsınız?
Derya f: Non sto bene. Ho la febbre e mi fa male la gola.|İyi değilim. Ateşim var ve boğazım ağrıyor.
Medico m: Da quanto tempo?|Ne zamandan beri?
Derya f: Da due giorni.|İki gündür.
Medico m: Apra la bocca, per favore. Sì, la gola è molto rossa.|Ağzınızı açın lütfen. Evet, boğaz çok kızarmış.
Derya f: Devo prendere una medicina?|İlaç almam gerekiyor mu?
Medico m: Sì, questa, dopo la colazione e dopo la cena.|Evet, bunu, kahvaltıdan ve akşam yemeğinden sonra.
Derya f: Posso lavorare domani?|Yarın çalışabilir miyim?
Medico m: No! Deve stare a casa tre giorni e bere molta acqua.|Hayır! Üç gün evde kalmanız ve çok su içmeniz gerekiyor.
Derya f: Va bene. Grazie, dottore.|Peki. Teşekkürler doktor bey.`,qs:`Derya ne zamandır hasta?|Da due giorni|Da tre giorni;Da una settimana|3
Kızaran yer neresi?|La gola|L'occhio;Il naso|4
İlaç ne zaman alınacak?|Dopo colazione e cena|Prima di dormire;Solo la mattina|6
Derya kaç gün evde kalacak?|Tre|Due;Sette|8
Ne içmesi gerekiyor?|Molta acqua|Molto tè;Molto latte|8`},
s:{title:"Randevu al",scene:"Hastasın ve doktorun muayenehanesini arıyorsun.",rep:`Non sto bene.|İyi değilim.
Ho mal di pancia.|Karnım ağrıyor.
Mi fa male la schiena.|Sırtım ağrıyor.
Vorrei un appuntamento, per favore.|Bir randevu rica ederim lütfen.
Ho la febbre da due giorni.|İki gündür ateşim var.`,me:"Hasta",other:"Sekreter",g:"f2",role:`Studio medico, buongiorno!|Buongiorno! Vorrei un appuntamento.|Selam ver ve randevu iste.
Che cosa ha?|Ho mal di testa e ho la febbre.|Başının ağrıdığını ve ateşin olduğunu söyle.
Da quanto tempo?|Da tre giorni.|Üç gündür olduğunu söyle.
Può venire oggi alle quattro?|Sì, alle quattro va bene.|Evet de, dördün uygun olduğunu söyle.
Porti un documento, per favore.|Va bene, grazie. Arrivederci!|Tamam de, teşekkür et ve vedalaş.`,own:["Hasta olduğun bir günü anlat. Yaklaşık 30 saniye konuş ve bunları söyle:",["Nasıl olduğun","Nerenin ağrıdığı","Ne yapman gerektiği","Ne yapamadığın"],["Oggi non sto …","Ho mal di …","Mi fa male …","Devo …","Non posso …"],"Oggi non sto bene. Ho il raffreddore e mi fa male la testa. Ho sempre sonno e non ho fame. Devo stare a casa e bere molta acqua. Non posso andare al lavoro. Domani vado dal medico."]},
y:{title:"Kursa gelemiyorum",scene:"Pedro da hastalanmış. Öğretmene yazıyor.",order:["Buongiorno professoressa,","oggi non posso venire al corso.","Ho mal di pancia e sono molto stanco.","Alle tre vado dal medico.","Quali pagine devo studiare?","Pedro"],task:"Şimdi sen yaz: hastasın ve kursa gidemiyorsun. En az 5 cümle, 30 kelime civarı.",points:["Selam ver","Gelemeyeceğini yaz","Nerenin ağrıdığını yaz","Ne yapman gerektiğini yaz","Bir soru sor"],starts:["Buongiorno,","oggi non posso …","Ho mal di …","Devo …","Quando …?"],must:[["mal di|male|febbre|raffreddore|malat","Neyin olduğunu yazdın"],["non posso|non vengo","Gelemeyeceğini yazdın"]],sample:"Buongiorno professoressa,\n\noggi non posso venire al corso. Sono malato: ho la febbre e ho mal di testa. Mi fanno male anche le gambe. Devo stare a casa e dormire molto. Domani mattina vado dal medico.\n\nPosso fare gli esercizi a casa?\n\nDeniz"},
t:{scene:"Derya iyileşti, şimdi de Marta hapşırıyor.",r:`Prenda questa medicina la sera, con molta acqua, prima di dormire.|İlaç ne zaman alınacak?|La sera|La mattina;A pranzo
Leo è stanco e ha sonno, ma non è malato.|Leo'nun neyi var?|Ha sonno.|Ha la febbre.;Ha fame.
Il medico non c'è il mercoledì. Per un appuntamento: telefonare la mattina.|Doktor hangi gün yok?|Il mercoledì|Il venerdì;La mattina`,l:`m: Hai mal di testa? ~f: No, mi fa male un dente.|Kadının neresi ağrıyor?|Dişi|Başı;Kulağı
f: Vuoi mangiare qualcosa? ~m2: No, ma ho molta sete.|Adam ne istiyor?|İçmek|Yemek;Uyumak
m: L'appuntamento è martedì alle dieci. ~f: Alle dieci non posso. Alle due? ~m: Va bene.|Randevu kaçta?|İkide|Onda;On ikide`,y:`Başım ağrıyor.|Ho mal di testa.;Mi fa male la testa.
Susadım.|Ho sete.
Evde kalmam gerek.|Devo stare a casa.;Devo restare a casa.`,s:`Randevu iste.|Vorrei un appuntamento.;Vorrei un appuntamento, per favore.
Ateşin olduğunu söyle.|Ho la febbre.
Karnının ağrıdığını söyle.|Ho mal di pancia.;Mi fa male la pancia.`}});
