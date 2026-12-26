K({k:"health",name:"Sağlık",story:"Yarışmaya üç hafta kala Gino mutfakta düşüyor ve elini kesiyor. Doktor on beş gün iş yok diyor, Gino ise mutfağa dönmek istiyor. Bu konuda bir kazayı anlatmayı, öğüt vermeyi ve doktorla konuşmayı öğreneceksin.",
can:["Sağlık öğütleri veren bir metni anlarsın.","Acil serviste geçen konuşmayı anlarsın.","Sorununu anlatır, birine öğüt verirsin.","Hasta bir arkadaşına yazarsın."],
w:`Vücudumuz|Gino bir yere tutunmaya çalışmış ama tutunamamış.
la salute|sağlık|La salute è la cosa più importante.|En önemli şey sağlıktır.
la gola|boğaz|Ho la gola rossa.|Boğazım kızarmış.
lo stomaco|mide|Mi fa male lo stomaco.|Midem ağrıyor.
il ginocchio|diz|Il ginocchio è gonfio.|Diz şişmiş.
la spalla|omuz|Non riesco ad alzare la spalla.|Omzumu kaldıramıyorum.
il dito|parmak|Mi sono tagliato un dito.|Parmağımı kestim.
la pelle|cilt, deri|D'inverno ho la pelle secca.|Kışın cildim kuru olur.
il sangue|kan|C'è sangue sulla camicia.|Gömlekte kan var.
la ferita|yara|La ferita non è profonda.|Yara derin değil.
cadere|düşmek|Attento, puoi cadere!|Dikkat, düşebilirsin!
rompersi|(bir yerini) kırmak; kırılmak|È facile rompersi un dito.|Parmak kırmak kolaydır.

Acil serviste|Beklemek ağrıdan zor.
il pronto soccorso|acil servis|Il pronto soccorso è sempre aperto.|Acil servis hep açık.
l'ambulanza|ambulans|Chiamate un'ambulanza!|Bir ambulans çağırın!
il paziente|hasta (doktorun hastası)|Il paziente aspetta da due ore.|Hasta iki saattir bekliyor.
la visita|muayene; ziyaret|La visita dura dieci minuti.|Muayene on dakika sürüyor.
la tosse|öksürük|Da una settimana ho la tosse.|Bir haftadır öksürüyorum.
l'influenza|grip|Mezza classe ha l'influenza.|Sınıfın yarısı grip.
l'allergia|alerji|Ho un'allergia alle fragole.|Çileğe alerjim var.
la malattia|hastalık|È una malattia dei bambini.|Bu bir çocuk hastalığı.
la pastiglia|hap|Prenda una pastiglia dopo cena.|Akşam yemeğinden sonra bir hap alın.
il cerotto|yara bandı|Mi serve un cerotto.|Bir yara bandına ihtiyacım var.
l'aiuto|yardım|Ho bisogno del tuo aiuto.|Yardımına ihtiyacım var.

İyileşmek|Marta doktor gibi konuşuyor, Gino çocuk gibi dinliyor.
guarire|iyileşmek|Per guarire serve tempo.|İyileşmek için zaman gerekir.
fumare|sigara içmek|Ho deciso di non fumare più.|Artık sigara içmemeye karar verdim.
dimagrire|zayıflamak|Il medico dice che devo dimagrire.|Doktor zayıflamam gerektiğini söylüyor.
sano|sağlıklı|Mangiare tardi non è sano.|Geç yemek sağlıklı değil.
grave|ağır, ciddi (durum)|Per fortuna non è grave.|Neyse ki ciddi değil.
debole|zayıf, güçsüz|Mi sento ancora debole.|Kendimi hâlâ güçsüz hissediyorum.
meglio|daha iyi (zarf)|Oggi sto meglio.|Bugün daha iyiyim.
peggio|daha kötü (zarf)|Stanotte ho dormito peggio.|Bu gece daha kötü uyudum.
rimanere|geriye kalmak; bir yerde kalmak|Deve rimanere a letto.|Yatakta kalması gerekiyor.`,
g:{title:"prenda! ve dovresti",scene:"Herkes Gino'ya öğüt veriyor, kimi kibarca, kimi değil.",rules:[
{h:"Alın, içmeyin: Lei ile emir",p:"Resmî konuşurken emir kipinde harfler yer değiştirir: -are fiilleri -i ile biter (Aspetti!), -ere ve -ire fiilleri -a ile (Prenda! Dorma!). “Yapmayın” için başa non koyman yeter: Non fumi! Düzensizler: vada, venga, faccia, dica, beva.",t:[["parlare","Parli!","Konuşun!"],["prendere","Prenda!","Alın!"],["dormire","Dorma!","Uyuyun!"],["fare","Faccia!","Yapın!"],["venire","Venga!","Gelin!"]],ex:[["Prenda questa pastiglia e beva molta acqua.","Bu hapı alın ve çok su için."],["Non mangi cibi pesanti.","Ağır şeyler yemeyin."]],
gaps:[["Signora, ___ la bocca, per favore.","apra",["apri","apre"],"Hanımefendi, ağzınızı açın lütfen.","aprire, Lei: -a."],["Non ___, signor Rossi: fa male alla salute.","fumi",["fuma","fumare"],"Sigara içmeyin Bay Rossi: sağlığa zararlı.","fumare, Lei: -i."],["___ qui, dottoressa!","Venga",["Vieni","Viene"],"Buraya gelin doktor hanım!","venire, Lei: venga."],["___ due giorni e poi torni da me.","Aspetti",["Aspetta","Aspettare"],"İki gün bekleyin, sonra bana gelin.","aspettare, Lei: -i."]]},
{h:"-meli, -ebilirdin: dovresti, potresti, vorrei",p:"Yumuşak öğüt ve rica için dilek kipi kullanılır. dovere → dovrei, dovresti, dovrebbe (-meliyim, -melisin, -meli); potere → potrei, potresti, potrebbe (-ebilirim …). vorrei'yi zaten biliyorsun. Arkadan hep yalın fiil gelir.",t:[["dovrei / potrei / vorrei","ben"],["dovresti / potresti / vorresti","sen"],["dovrebbe / potrebbe / vorrebbe","o; siz (Lei)"],["dovremmo / potremmo / vorremmo","biz"]],ex:[["Dovresti andare dal medico.","Doktora gitmelisin."],["Potrebbe aiutarmi, per favore?","Bana yardım edebilir misiniz lütfen?"]],
gaps:[["Hai la febbre: ___ restare a letto.","dovresti",["dovrei","dovrebbe"],"Ateşin var: yatakta kalmalısın.","tu: dovresti."],["Scusi, ___ chiamare un'ambulanza?","potrebbe",["potresti","potrei"],"Affedersiniz, bir ambulans çağırabilir misiniz?","Lei: potrebbe."],["Io ___ parlare con il dottore.","vorrei",["vorrebbe","vorresti"],"Doktorla konuşmak istiyorum.","io: vorrei."],["Gino dovrebbe ___ di più.","riposarsi",["si riposa","riposato"],"Gino daha çok dinlenmeli.","Arkadan yalın fiil gelir."],["Noi ___ mangiare cose più sane.","dovremmo",["dovrebbero","dovreste"],"Daha sağlıklı şeyler yemeliyiz.","noi: dovremmo."]]}]},
c:{title:"Öğüt ver",scene:"Gino'nun başında üç kişi birden konuşuyor.",b:`Dovresti restare a letto fino a lunedì.|Pazartesiye kadar yatakta kalmalısın.
Prenda una pastiglia dopo ogni pasto.|Her öğünden sonra bir hap alın.
Mi sono tagliato mentre cucinavo.|Yemek yaparken elimi kestim.
Potrebbe chiamare un'ambulanza, per favore?|Bir ambulans çağırabilir misiniz lütfen?
Oggi mi sento meglio di ieri.|Bugün kendimi dünden iyi hissediyorum.
Non è grave, ma deve riposarsi.|Ciddi değil ama dinlenmesi gerekiyor.`,y:`Doktora gitmelisin.|Dovresti andare dal medico.;Dovresti andare dal dottore.;Dovresti andare dalla dottoressa.|tu: dovresti
Bana yardım edebilir misiniz?|Potrebbe aiutarmi?;Mi potrebbe aiutare?;Può aiutarmi?;Mi può aiutare?|Lei: potrebbe
Çok su için! (resmî)|Beva molta acqua!;Beva tanta acqua!|bere → beva
Bacağını kırdı.|Si è rotto la gamba.;Si è rotta la gamba.|si è rotto`},
r:{title:"Sırt ağrısı olanlara",scene:"Acil servisin bekleme salonunda bir broşür duruyor. Derya bekleyen Gino'ya okuyor.",intro:"Broşürü oku. Ne yapılmalı, ne yapılmamalı?",gloss:"schiena=sırt;sollevare=kaldırmak;scrivania=çalışma masası;nuoto=yüzme;peso=yük, ağırlık",text:["Lavora in piedi? La Sua schiena Le parla!","Cuochi, camerieri e parrucchieri conoscono bene questo problema: dopo otto ore in piedi fanno male la schiena, le ginocchia e le spalle. Non è una malattia grave, ma senza cura può diventare peggio.","Che cosa può fare? Ogni ora si sieda per cinque minuti. Porti scarpe comode: anche in cucina l'eleganza non serve! Non sollevi pentole piene da solo, chieda aiuto a un collega. A casa non resti sempre sul divano: il nuoto e le passeggiate sono la medicina migliore.","Dovrebbe andare dal medico se il dolore dura più di due settimane oppure se non sente più una gamba. Le pastiglie aiutano, ma non le prenda per più di tre giorni senza parlare con un medico.","E un'ultima cosa: se fuma, smetta! Anche la schiena ha bisogno di aria."],qs:`Broşür en çok kimler için?|Ayakta çalışanlar|Uzun yol sürücüleri;Çocuklar|Lavora in piedi? La Sua schiena Le parla!
Her saat ne yapılmalı?|Sedersi un po'|Prendere una pastiglia;Bere un caffè|Ogni ora si sieda per cinque minuti.
Dolu tencereler için öğüt ne?|Chiedere aiuto|Usare le ginocchia;Riempirle a metà|Non sollevi pentole piene da solo, chieda aiuto a un collega.
Ne zaman doktora gidilmeli?|Dopo due settimane di dolore|Dopo tre giorni di dolore;Subito, il primo giorno|Dovrebbe andare dal medico se il dolore dura più di due settimane
Haplar doktora sormadan en çok kaç gün alınabilir?|Tre giorni|Due settimane;Cinque giorni|non le prenda per più di tre giorni senza parlare con un medico`},
l:{title:"Acil serviste",scene:"Gino'nun elinde bir mutfak havlusu var, havlu kırmızı.",lines:`Dottoressa f2: Buonasera, signor Rinaldi. Che cosa è successo?|İyi akşamlar Bay Rinaldi. Ne oldu?
Gino m2: Niente! Un piccolo taglio.|Hiçbir şey! Küçük bir kesik.
Derya f: Non è vero! È caduto mentre portava una pentola e si è tagliato la mano.|Doğru değil! Tencere taşırken düştü ve elini kesti.
Dottoressa f2: Mi faccia vedere. Muova le dita, per favore.|Bir bakayım. Parmaklarınızı oynatın lütfen.
Gino m2: Ahi! Va bene, fa un po' male.|Ay! Tamam, biraz acıyor.
Dottoressa f2: Non è rotta, ma la ferita è profonda. Ha qualche allergia?|Kırık değil ama yara derin. Alerjiniz var mı?
Gino m2: Sì, agli ospedali.|Evet, hastanelere.
Dottoressa f2: Allora guarisca in fretta! Non usi la mano per quindici giorni. E niente cucina.|O zaman çabuk iyileşin! Elinizi on beş gün kullanmayın. Mutfak da yok.
Gino m2: Quindici giorni? Tra tre settimane c'è la gara!|On beş gün mü? Üç hafta sonra yarışma var!
Derya f: Dovresti ascoltare la dottoressa, Gino. In cucina ci sono io.|Doktoru dinlemelisin Gino. Mutfakta ben varım.`,qs:`Gino düşerken ne taşıyordu?|Una pentola|Un coltello;Una bottiglia|2
Elinin durumu ne?|Yara derin|Kırık;Yanmış|5
Gino'nun gerçekten bir alerjisi var mı?|Hayır, şaka yapıyor|Evet, hapa;Evet, una ve ekmeğe|6
Elini ne kadar kullanmamalı?|15 giorni|5 giorni;3 settimane|7
Mutfakla kim ilgilenecek?|Derya|La dottoressa;Pedro|9`},
s:{title:"Öğüt ver",scene:"Arkadaşın bir haftadır kendini kötü hissediyor.",rep:`Dovresti riposarti di più.|Daha çok dinlenmelisin.
Prenda questa pastiglia la sera.|Bu hapı akşamları alın.
Mi fa male la spalla da ieri.|Dünden beri omzum ağrıyor.
Potrebbe aiutarmi, per favore?|Bana yardım edebilir misiniz lütfen?
Oggi sto molto meglio.|Bugün çok daha iyiyim.`,me:"Sen",other:"Luca",g:"m",role:`Ho la tosse e mi fa male la gola.|Da quanto tempo hai la tosse?|Ne zamandır öksürdüğünü sor.
Da una settimana.|Dovresti andare dal medico.|Doktora gitmesi gerektiğini söyle.
Ma domani devo giocare a calcio!|Non dovresti giocare. Resta a letto!|Oynamaması gerektiğini, yatakta kalmasını söyle.
E che cosa posso prendere?|Bevi un tè caldo e prendi una pastiglia.|Sıcak bir çay içmesini, bir hap almasını söyle.
Va bene, dottore! Mi accompagni tu?|Certo, ti accompagno domani.|Tabii de, yarın götüreceğini söyle.`,own:["Yaşadığın bir hastalığı ya da küçük bir kazayı anlat. Yaklaşık 45 saniye konuş ve bunları söyle:",["Ne zaman olduğu","Ne yapıyordun (mentre …)","Neresi ağrıdı","Doktor ne dedi","Başkalarına bir öğüdün"],["L'anno scorso …","Mentre …, sono caduto / caduta …","Mi faceva male …","Il medico ha detto …","Dovreste …"],"L'inverno scorso sono caduta mentre correvo in un parco. Mi faceva male il ginocchio e non potevo camminare. Un'amica mi ha accompagnata al pronto soccorso. Il medico ha detto che non era grave, ma sono rimasta a casa due settimane. Dovreste sempre portare scarpe buone, soprattutto quando piove!"]},
y:{title:"Geçmiş olsun",scene:"Signora Bassi, Gino'nun kaza geçirdiğini duyunca Derya'ya bir not bırakıyor.",order:["Cara Derya,","ho sentito che il Suo capo è caduto.","Dovrebbe stare a letto e mangiare una minestra leggera.","Gliela porti Lei, è nella pentola blu. Ma non dica che è mia!","Come sta adesso la mano?","Ada Bassi"],task:"Hasta bir arkadaşına yaz. En az 5 cümle, 45 kelime civarı.",points:["Selam ver, nasıl olduğunu sor","Ne duyduğunu yaz","İki öğüt ver (dovresti …)","Ne yapacağını yaz (ziyaret, yemek …)","Geçmiş olsun de: Guarisci presto!"],starts:["Caro / Cara …,","come stai? Ho sentito che …","Dovresti …","Non …","Domani …"],must:[["dovresti|potresti|dovrebbe|dovreste","Öğüt verdin (dovresti, potresti)"],["guari|meglio|come stai|come sta\\b","Sağlığını sordun ya da dilek yazdın"]],sample:"Caro Luca,\n\ncome stai oggi? Ho sentito che hai l'influenza. Dovresti bere molta acqua e dormire fino a tardi. Non andare al lavoro: potresti stare peggio! Domani, dopo le sei, passerò da te e ti porterò una minestra calda. Se hai bisogno di pastiglie, posso comprarle io.\n\nGuarisci presto!\n\nDeniz"},
t:{scene:"Gino çorbayı içti, durdu, bir kaşık daha aldı. “Bu tadı bir yerden biliyorum,” dedi.",r:`Per la tosse prenda un cucchiaio di miele con un po' di limone prima di dormire. Non lo dia ai bambini sotto un anno.|Karışım kime verilmemeli?|Ai bambini molto piccoli|Alle nonne;A chi ha la tosse da giorni
Gentile paziente, la visita del 3 maggio è spostata al 10 maggio, sempre alle 11. La dottoressa Neri è malata.|Randevu neden değişmiş?|Doktor hasta|Hasta gelemiyor;Muayenehane taşınıyor
Tre mesi fa ho smesso di fumare. All'inizio stavo peggio, adesso corro cinque chilometri senza problemi.|Bu kişi şimdi nasıl?|Daha iyi|Daha kötü;Aynı`,l:`f: Che cosa ti è successo al dito? ~m: Mi sono tagliato con il pane!|Adamın neresi yaralı?|Il dito|Il ginocchio;La spalla
m2: Ha la febbre? ~f: No, solo tosse e mal di gola.|Kadında ne yok?|La febbre|La tosse;Il mal di gola
f2: Dovresti chiamare un'ambulanza! ~m: No, non è grave. Mi serve solo un cerotto.|Adam ne istiyor?|Un cerotto|Un'ambulanza;Una pastiglia`,y:`Dinlenmelisin.|Dovresti riposarti.;Ti dovresti riposare.
Elimi kestim.|Mi sono tagliato la mano.;Mi sono tagliata la mano.
Bir hap alın. (resmî)|Prenda una pastiglia.`,s:`Midenin ağrıdığını söyle.|Mi fa male lo stomaco.;Ho mal di stomaco.
Birinden kibarca bir ambulans çağırmasını iste.|Potrebbe chiamare un'ambulanza?;Può chiamare un'ambulanza?;Potrebbe chiamare un'ambulanza, per favore?
Bugün daha iyi olduğunu söyle.|Oggi sto meglio.;Oggi mi sento meglio.`}});
