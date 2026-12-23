K({k:"weather",name:"Hava, doğa ve hayvanlar",story:"Mateo'nun dağ köyündeki evinde bir hafta sonu. Kerem yağmurlu Trabzon'u özlüyor, ötekiler güneş istiyor. Bakalım kimin dediği olacak. Bu konuda havadan, doğadan ve bugün ne yaptığından söz etmeyi öğreneceksin.",
can:["Hava durumunu ve kısa bir doğa yazısını anlarsın.","Köydeki bir konuşmayı anlarsın.","Havayı anlatır, bugün ne yaptığını söylersin.","Oradaki havayı ve yaptıklarını kısaca yazarsın."],
w:`Hava nasıl?|Kerem perdeyi açıyor.
el tiempo|hava; zaman|¿Qué tiempo hace?|Hava nasıl?
el sol|güneş|Hoy no hay sol.|Bugün güneş yok.
la lluvia|yağmur|A Kerem le gusta la lluvia.|Kerem yağmuru sever.
la nieve|kar|La nieve es blanca.|Kar beyaz.
el viento|rüzgâr|El viento es muy fuerte.|Rüzgâr çok kuvvetli.
la nube|bulut|Solo hay una nube.|Yalnızca bir bulut var.
el cielo|gökyüzü|El cielo está azul.|Gökyüzü mavi.
el calor|sıcaklık, sıcak|No me gusta el calor.|Sıcağı sevmem.
el frío|soğuk|En enero hace mucho frío.|Ocakta hava çok soğuk.
llover|yağmur yağmak|Mañana va a llover.|Yarın yağmur yağacak.
nevar|kar yağmak|En la montaña va a nevar.|Dağda kar yağacak.
poner|koymak|¿Dónde puedo poner el abrigo?|Paltoyu nereye koyabilirim?

Dağ, deniz, nehir|Mateo arabadan manzarayı gösteriyor.
el mar|deniz|El mar está muy bonito hoy.|Deniz bugün çok güzel.
la montaña|dağ|La montaña es muy alta.|Dağ çok yüksek.
el río|nehir|El río está detrás de la casa.|Nehir evin arkasında.
la isla|ada|La isla tiene tres playas.|Adanın üç plajı var.
el campo|kır, köy tarafı|Mateo vive en el campo.|Mateo kırda yaşıyor.
el árbol|ağaç|El árbol es muy viejo.|Ağaç çok yaşlı.
la flor|çiçek|La flor es amarilla.|Çiçek sarı.
bajo|alçak; kısa boylu|El puente es muy bajo.|Köprü çok alçak.
ayer|dün|Ayer fue domingo.|Dün pazardı.
hacer|yapmak|¿Qué quieres hacer hoy?|Bugün ne yapmak istiyorsun?

Hayvanlar|Köy evinin çevresi pek sessiz değil.
el animal|hayvan|¿Cuál es tu animal favorito?|En sevdiğin hayvan hangisi?
el perro|köpek|El perro de Mateo se llama Trueno.|Mateo'nun köpeğinin adı Trueno.
el gato|kedi|El gato bebe leche.|Kedi süt içiyor.
el pájaro|kuş|El pájaro canta en el árbol.|Kuş ağaçta ötüyor.
el caballo|at|El caballo come una manzana.|At bir elma yiyor.
el pez|balık (canlı)|En el río hay un pez grande.|Nehirde büyük bir balık var.
guapo|yakışıklı, güzel|¡Qué perro tan guapo!|Ne güzel bir köpek!
todo|her şey; bütün|Trueno come de todo.|Trueno her şeyi yiyor.`,
g:{title:"hace frío, llueve ve he visto",scene:"Kerem annesine köyü anlatacak.",rules:[
{h:"Hava: hace calor, hay nubes, llueve",p:"Havayı üç yolla söylersin: hace + isim (hace calor, hace frío, hace sol, hace viento), hay + isim (hay nubes, hay nieve) ve tek başına fiil (llueve, nieva). Hava nasıl? ¿Qué tiempo hace?",t:[["Hace calor. / Hace frío.","","Hava sıcak. / Hava soğuk."],["Hace sol. / Hace viento.","","Güneşli. / Rüzgârlı."],["Hay nubes.","","Bulutlu."],["Llueve. / Nieva.","","Yağmur yağıyor. / Kar yağıyor."]],ex:[["En verano hace mucho calor.","Yazın hava çok sıcak olur."],["Hoy no hace frío.","Bugün hava soğuk değil."]],
gaps:[["Hoy ___ frío.","hace",["es","está"],"Bugün hava soğuk.","hace + frío."],["En la montaña ___ nieve.","hay",["hace","está"],"Dağda kar var.","Kar var: hay."],["¿Qué tiempo ___?","hace",["es","hay"],"Hava nasıl?","¿Qué tiempo hace?"],["Toma el abrigo, ¡___!","nieva",["hace calor","hace sol"],"Paltonu al, kar yağıyor!","Palto karda gerekir."],["Hoy ___ mucho viento.","hace",["es","está"],"Bugün çok rüzgâr var.","hace + viento."]]},
{h:"Bugün gördüm: he visto",p:"Bugün, bu hafta, bu yıl yaptıkların için haber'in çekimi + fiilin geçmiş hâli kullanılır. -ar → -ado, -er ve -ir → -ido. Sık kullanılan düzensizler: ver → visto, hacer → hecho, escribir → escrito. İki kelimenin arasına başka kelime girmez.",t:[["(yo) he comido","","yedim"],["(tú) has comido","","yedin"],["(él / ella) ha comido","","yedi"],["(nosotros) hemos comido","","yedik"],["ver → he visto","","gördüm"]],ex:[["Hoy hemos paseado por el río.","Bugün nehir boyunca yürüdük."],["No he dormido bien.","İyi uyumadım."]],
gaps:[["Hoy ___ visto un caballo.","he",["ha","soy"],"Bugün bir at gördüm.","Yo: he visto."],["He ___ mucho.","dormido",["dormir","duermo"],"Çok uyudum.","-ir → -ido."],["Trueno ha ___ el pan.","comido",["comer","come"],"Trueno ekmeği yedi.","-er → -ido."],["¿Qué has ___ hoy?","hecho",["hacer","haces"],"Bugün ne yaptın?","hacer → hecho."]]}]},
c:{title:"Köyden haber",scene:"Kerem annesine telefonda anlatıyor.",b:`Hoy hace mucho frío.|Bugün hava çok soğuk.
Hace sol, pero hay nubes.|Güneş var ama bulut da var.
Hoy he visto un caballo.|Bugün bir at gördüm.
En la montaña nieva mucho.|Dağda çok kar yağıyor.
Hemos comido cerca del río.|Nehrin yakınında yemek yedik.
¿Qué tiempo hace en Trabzon?|Trabzon'da hava nasıl?`,y:`Yağmur yağıyor.|Llueve.;Está lloviendo.|llover → llueve
Hava nasıl?|¿Qué tiempo hace?|¿Qué tiempo …?
Bugün iyi uyudum.|Hoy he dormido bien.;He dormido bien hoy.|dormir → dormido
Köpek nerede?|¿Dónde está el perro?|yer: está`},
r:{title:"Hafta sonu havası",scene:"Mateo yola çıkmadan önce hava durumuna bakıyor.",intro:"Bir hava durumu okuyorsun. Önce bir kez baştan sona oku.",gloss:"grados=derece;por la tarde=öğleden sonra;fuerte=kuvvetli;cuidado=dikkat;carretera=karayolu",text:["El tiempo del fin de semana","Sábado: por la mañana hace sol en toda la región, pero hace frío. En Valencia, 12 grados; en la montaña, 3 grados. Por la tarde llegan las nubes y llueve en Valencia.","Domingo: en la montaña va a nevar todo el día. ¡Cuidado en la carretera! En la playa hace mucho viento, pero no llueve.","El lunes vuelve el sol y hace más calor: 17 grados en la ciudad."],qs:`Cumartesi sabahı hava nasıl?|Hace sol.|Llueve.;Nieva.|por la mañana hace sol en toda la región, pero hace frío.
Cumartesi dağda kaç derece?|3 grados|12 grados;17 grados|En Valencia, 12 grados; en la montaña, 3 grados.
Valencia'da ne zaman yağmur yağıyor?|El sábado por la tarde|El sábado por la mañana;El domingo|Por la tarde llegan las nubes y llueve en Valencia.
Pazar günü nerede kar var?|En la montaña|En la playa;En la ciudad|en la montaña va a nevar todo el día.
Pazartesi hava nasıl?|Hace más calor.|Hace más frío.;Hace mucho viento.|El lunes vuelve el sol y hace más calor: 17 grados en la ciudad.`},
l:{title:"Trueno nerede?",scene:"Köy evinde ilk sabah. Köpek ortada yok.",lines:`Mateo m2: ¡Buenos días! ¿Has dormido bien?|Günaydın! İyi uyudun mu?
Kerem m: ¡Muy bien! He escuchado la lluvia toda la noche.|Çok iyi! Bütün gece yağmuru dinledim.
Mateo m2: A mí no me gusta la lluvia.|Ben yağmuru sevmem.
Kerem m: ¡A mí me encanta! En Trabzon llueve siempre.|Ben bayılırım! Trabzon'da hep yağmur yağar.
Mateo m2: Oye, ¿has visto a Trueno?|Baksana, Trueno'yu gördün mü?
Kerem m: No. ¿No está en la cocina?|Hayır. Mutfakta değil mi?
Mateo m2: No, y la puerta está abierta. ¡Hace mucho frío!|Hayır, kapı da açık. Hava çok soğuk!
Kerem m: Un momento. Hay algo debajo de mi cama.|Bir saniye. Yatağımın altında bir şey var.
Mateo m2: ¡Trueno! ¿Qué has hecho?|Trueno! Ne yaptın sen?
Kerem m: ¡Ha comido mi zapato!|Ayakkabımı yemiş!`,qs:`Kerem gece ne dinledi?|La lluvia|El perro;La música|1
Trabzon'da hava nasıldır?|Llueve siempre.|Hace calor.;Nieva siempre.|3
Kapı nasıl?|Abierta|Cerrada;Nueva|6
Trueno nerede?|Debajo de la cama|En la cocina;Cerca del río|7
Trueno ne yedi?|Un zapato|El pan;El queso|9`},
s:{title:"Havadan sudan",scene:"Kardeşinle telefonda konuşuyorsun.",rep:`¿Qué tiempo hace allí?|Orada hava nasıl?
Hoy llueve y hace frío.|Bugün yağmur yağıyor ve hava soğuk.
Hoy he visto el mar.|Bugün denizi gördüm.
He dormido mucho.|Çok uyudum.
Me gustan los animales.|Hayvanları severim.`,me:"Sen",other:"Zeynep",g:"f",role:`¡Hola! ¿Qué tiempo hace en Valencia?|Hace sol, pero hace frío.|Havanın güneşli ama soğuk olduğunu söyle.
¡Aquí llueve! ¿Qué has hecho hoy?|Hoy he trabajado.|Bugün çalıştığını söyle.
¿Y has comido bien?|Sí, he comido arroz.|Evet de, pilav yediğini söyle.
¿Has visto al perro de Mateo?|Sí, es muy simpático.|Evet de, çok sevimli olduğunu söyle.
¡Yo también quiero un perro!|Yo quiero un gato.|Senin bir kedi istediğini söyle.`,own:["Yaşadığın yerin havasını ve bugün ne yaptığını anlat. Yaklaşık 30 saniye konuş ve bunları söyle:",["Bugün havanın nasıl olduğu","Kışın ya da yazın havanın nasıl olduğu","Bugün yaptığın iki şey","Sevdiğin bir hayvan ya da yer"],["Hoy hace …","En invierno …","Hoy he …","Me gusta …"],"Hoy hace frío y hace viento. En Ankara en invierno nieva mucho, pero en verano hace calor. Hoy he trabajado y he comido con mi madre. Por la tarde he visto una película. Me gustan la montaña y los perros."]},
y:{title:"Sizde hava nasıl?",scene:"Kerem köyden Mei'ye yazıyor.",order:["¡Hola, Mei!","Estamos en la montaña y llueve mucho.","Hoy hemos comido cerca del río.","He visto dos caballos y muchos pájaros.","¿Qué tiempo hace en Valencia?","Kerem"],task:"Şimdi sen yaz: neredesin, hava nasıl, bugün ne yaptın? En az 5 cümle, 30 kelime civarı.",points:["Selam ver","Nerede olduğunu yaz","Havayı anlat","Bugün yaptığın iki şeyi yaz (he …)","Bir soru sor"],starts:["¡Hola, Mei!","Estoy en …","Hoy hace …","He visto …","¿Qué tiempo …?"],must:[["hace|llueve|nieva|\\bsol\\b|viento","Havayı anlattın"],["\\b(he|hemos)\\b [a-z ]*(ado|ido|visto|hecho|escrito)\\b","he / hemos ile geçmişi kullandın"]],sample:"¡Hola, Mei!\n\nEstoy en una isla con mi familia. Hoy hace sol, pero hace viento. Hemos paseado por la playa y hemos comido pescado. También he visto un pájaro muy bonito. Mi hermano ha nadado en el mar. ¡Con este frío!\n\n¿Qué tiempo hace allí?\n\nDeniz"},
t:{scene:"Trueno'nun gözü öbür ayakkabıda.",r:`Hoy en Sevilla hace sol y calor. En Bilbao llueve.|Bilbao'da hava nasıl?|Llueve.|Hace calor.;Hace sol.
Hoy Lucía ha estudiado hasta las doce. Ahora duerme.|Lucía bugün ne yaptı?|Ha estudiado.|Ha dormido.;Ha trabajado.
En el jardín hay un árbol alto. Un pájaro canta y el gato mira.|Kedi ne yapıyor?|Mira.|Canta.;Duerme.`,l:`f: ¿Qué tiempo hace allí? ~m: Nieva y hace mucho frío.|Orada hava nasıl?|Karlı|Yağmurlu;Rüzgârlı
m2: ¿Tienes un perro? ~f: No, tengo dos gatos.|Kadının neyi var?|İki kedisi|Bir köpeği;Bir kuşu
m: ¿Qué has hecho hoy? ~f: He trabajado, y por la tarde he visto una película.|Kadın öğleden sonra ne yaptı?|Film izledi|Çalıştı;Uyudu`,y:`Bugün hava sıcak.|Hoy hace calor.;Hace calor hoy.
Kar yağıyor.|Nieva.;Está nevando.
Bugün bir film izledim.|Hoy he visto una película.;He visto una película hoy.`,s:`Havanın nasıl olduğunu sor.|¿Qué tiempo hace?;¿Qué tiempo hace hoy?
Güneş olduğunu söyle.|Hace sol.;Hay sol.
İyi uyuduğunu söyle.|He dormido bien.`}});
