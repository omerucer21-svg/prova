K({k:"food",name:"Yiyecek ve içecek",story:"Paco, Kerem'e gerçek Valencia pilavının sırrını öğretmeye kararlı. Önce kahvaltı, sonra pazar, sonra kocaman bir tava. Bu konuda yemekten söz etmeyi ve sipariş vermeyi öğreneceksin.",
can:["Kısa bir menüyü ve yemek mesajını anlarsın.","Restorandaki sipariş konuşmasını anlarsın.","Sipariş verir, neyi sevip sevmediğini söylersin.","Ne yediğini anlatan kısa bir mesaj yazarsın."],
w:`Kahvaltı|İlk sabah. Paco çoktan ayakta.
el desayuno|kahvaltı|El desayuno es a las ocho.|Kahvaltı saat sekizde.
el café|kahve|El café es de Colombia.|Kahve Kolombiya'dan.
el té|çay|El té es para Kerem.|Çay Kerem için.
la leche|süt|La leche es para el gato.|Süt kedi için.
el zumo|meyve suyu|Un zumo de naranja, gracias.|Bir portakal suyu, teşekkürler.
el agua|su|El agua es buena.|Su güzel.
el pan|ekmek|El pan es muy bueno.|Ekmek çok güzel.
el queso|peynir|Me gusta el queso.|Peynir severim.
el huevo|yumurta|Como un huevo.|Bir yumurta yiyorum.
el azúcar|şeker|Un té con poco azúcar.|Az şekerli bir çay.
beber|içmek|¿Qué quieres beber?|Ne içmek istersin?
por favor|lütfen|Un café, por favor.|Bir kahve lütfen.
con|ile|Pan con tomate, por favor.|Domatesli ekmek lütfen.
sin|-siz, olmadan|Un café sin leche.|Sütsüz bir kahve.

Öğle yemeği|Paco kocaman tavasını çıkarıyor.
la comida|yemek; öğle yemeği|La comida es a las dos.|Öğle yemeği saat ikide.
la carne|et|Lucía no come carne.|Lucía et yemez.
el pollo|tavuk|Me gusta el pollo.|Tavuk severim.
el pescado|balık (yemek)|El pescado es caro.|Balık pahalı.
el arroz|pirinç, pilav|El arroz de Paco es famoso.|Paco'nun pilavı ünlüdür.
la patata|patates|La patata es grande.|Patates büyük.
el tomate|domates|El tomate es rojo.|Domates kırmızı.
la ensalada|salata|Una ensalada, por favor.|Bir salata lütfen.
la verdura|sebze|La verdura es del mercado.|Sebze pazardan.
la sopa|çorba|La sopa tiene mucha sal.|Çorbada çok tuz var.
la sal|tuz|¿Tienes la sal?|Tuz sende mi?
comer|yemek (fiil)|Me gusta comer con amigos.|Arkadaşlarla yemek yemeyi severim.
cocinar|yemek pişirmek|Paco quiere cocinar hoy.|Paco bugün yemek yapmak istiyor.

Meyve ve atıştırmalık|Pazar tezgâhları rengârenk.
la fruta|meyve|La fruta es muy buena.|Meyve çok güzel.
la manzana|elma|Como una manzana.|Bir elma yiyorum.
la naranja|portakal|La naranja es de Valencia.|Portakal Valencia'dan.
el bocadillo|sandviç|Un bocadillo de queso, por favor.|Bir peynirli sandviç lütfen.
bueno|iyi; lezzetli|Este queso es bueno.|Bu peynir lezzetli.
caliente|sıcak (yiyecek, içecek)|La sopa está caliente.|Çorba sıcak.
o|ya da|¿Quieres té o café?|Çay mı istersin, kahve mi?
muy|çok (sıfattan önce)|El zumo está muy frío.|Meyve suyu çok soğuk.

Restoranda|Cumartesi akşamı Diego herkesi yemeğe çağırıyor.
el camarero|garson|El camarero es simpático.|Garson sevimli.
la cena|akşam yemeği|La cena es a las nueve.|Akşam yemeği saat dokuzda.
la cerveza|bira|Una cerveza, por favor.|Bir bira lütfen.
el vino|şarap|El vino es de La Rioja.|Şarap La Rioja'dan.
la cuenta|hesap|La cuenta, por favor.|Hesap lütfen.
tomar|almak; (yiyecek, içecek) almak|¿Qué vas a tomar?|Ne alırsın?
de nada|bir şey değil|¡Gracias! — De nada.|Teşekkürler! — Bir şey değil.
para|için|Para mí, una ensalada.|Bana bir salata.`,
g:{title:"el, la, un, una ve me gusta",scene:"Kerem menüyü okuyor, sonra ne sevdiğini söyleyecek.",rules:[
{h:"Artikeller: el, la / un, una",p:"Eril isim el ve un, dişil isim la ve una alır. -o ile biten çoğunlukla eril, -a ile biten dişildir. Ötekileri artikeliyle ezberle: la leche, el arroz. agua dişildir ama kolay söylensin diye el agua denir.",t:[["el queso → un queso","","peynir → bir peynir"],["la manzana → una manzana","","elma → bir elma"],["la leche, la sal","","süt, tuz"],["el agua fría","","soğuk su"]],ex:[["El pan es bueno.","Ekmek güzel."],["Un café y una cerveza.","Bir kahve ve bir bira."]],
gaps:[["___ carne es buena.","La",["El","Un"],"Et güzel.","carne dişil: la."],["¿Dónde está ___ leche?","la",["el","un"],"Süt nerede?","leche dişil: la."],["Quería ___ bocadillo.","un",["una","la"],"Bir sandviç rica ederim.","bocadillo eril: un."],["Como ___ naranja.","una",["un","el"],"Bir portakal yiyorum.","naranja dişil: una."],["___ arroz está caliente.","El",["La","Una"],"Pilav sıcak.","arroz eril: el."]]},
{h:"Severim: me gusta, me gustan",p:"“Severim” demek için me gusta denir, aslı “hoşuma gider”dir. Sevilen şey tekse gusta, çoksa gustan. “Sever misin?” ¿te gusta? olur. Fiil de gelebilir: Me gusta cocinar. Kibarca istemek için quería ya da para mí de.",t:[["Me gusta el café.","","Kahve severim."],["Me gustan las patatas.","","Patates severim."],["No me gusta el vino.","","Şarap sevmem."],["Quería un té.","","Bir çay rica ederim."]],ex:[["¿Te gusta la sopa?","Çorba sever misin?"],["Quería el pollo, por favor.","Tavuk alayım lütfen."]],
gaps:[["Me ___ el queso.","gusta",["gustan","gusto"],"Peynir severim.","Tek şey: gusta."],["Me ___ las manzanas.","gustan",["gusta","gustas"],"Elma severim.","Çoğul: gustan."],["¿___ gusta el pescado?","Te",["Tú","Eres"],"Balık sever misin?","“Sana” = te."],["___ una ensalada, por favor.","Quería",["Me gusta","Soy"],"Bir salata rica ederim.","Kibar istek: quería."]]}]},
c:{title:"Sipariş ver",scene:"Garson masaya geldi.",b:`Quería un café, por favor.|Bir kahve rica ederim lütfen.
Me gusta el pescado.|Balık severim.
No me gusta la carne.|Et sevmem.
Para mí, una ensalada y agua.|Bana bir salata ve su.
¿Qué quieres beber?|Ne içmek istersin?
La cuenta, por favor.|Hesap lütfen.`,y:`Çorba severim.|Me gusta la sopa.|Me gusta …
Bir çay rica ederim.|Quería un té.;Quería un té, por favor.;Quiero un té, por favor.|Quería …
Patates severim.|Me gustan las patatas.|çoğul: gustan
Ekmek güzel.|El pan es bueno.;El pan está bueno.|pan eril: el`},
r:{title:"Pazar günü pilav",scene:"Lucía kuzeni Diego'ya mesaj atıyor.",intro:"Bir mesaj okuyorsun. Önce bir kez baştan sona oku.",gloss:"domingo=pazar;trae=getir;verduras=sebzeler;postre=tatlı;en cambio=ise, oysa",text:["¡Hola, Diego!","El domingo el abuelo cocina para todos. La comida es a las dos. Hay arroz con pollo y verduras.","Yo no como carne: para mí hay una ensalada con huevo y queso. De postre tenemos fruta.","A Kerem no le gusta la cerveza. A mí, en cambio, me gusta mucho. Trae cuatro cervezas y un zumo de manzana, por favor.","¿A Vera le gusta el arroz? Lucía"],qs:`Pazar günü kim yemek yapıyor?|El abuelo|Lucía;Diego|El domingo el abuelo cocina para todos.
Lucía ne yiyecek?|Ensalada|Pollo;Pescado|para mí hay una ensalada con huevo y queso.
Tatlı olarak ne var?|Fruta|Queso;Pan|De postre tenemos fruta.
Birayı kim sevmiyor?|Kerem|Lucía;Diego|A Kerem no le gusta la cerveza.
Diego ne getirecek?|Cerveza y zumo|Vino y pan;Agua y zumo|Trae cuatro cervezas y un zumo de manzana, por favor.`},
l:{title:"Restoranda sipariş",scene:"Kerem ve Mei bir restoranda.",lines:`Camarero m2: ¡Buenas noches! ¿Qué van a tomar?|İyi akşamlar! Ne alırsınız?
Kerem m: Para mí, el pescado con ensalada.|Bana salatalı balık.
Mei f2: Yo quería el pollo. ¿Tiene arroz?|Ben tavuk rica ederim. Yanında pilav var mı?
Camarero m2: No, lo siento. Hoy tenemos patatas.|Hayır, üzgünüm. Bugün patates var.
Mei f2: Vale, me gustan las patatas.|Tamam, patates severim.
Camarero m2: ¿Y para beber?|Peki içecek?
Kerem m: Agua, por favor.|Su lütfen.
Mei f2: Para mí, un zumo de naranja.|Bana bir portakal suyu.
Kerem m: Mmm, ¡el pescado está muy bueno!|Mmm, balık çok lezzetli!
Mei f2: El pollo también. ¡La cuenta, por favor!|Tavuk da öyle. Hesap lütfen!`,qs:`Kerem ne yiyor?|Pescado con ensalada|Pollo con patatas;Pescado con arroz|1
Restoranda bugün ne yok?|Arroz|Pollo;Patatas|3
Mei neyi sever?|Las patatas|El pescado;La sopa|4
Kerem ne içiyor?|Agua|Zumo;Vino|6
Mei sonunda ne istiyor?|La cuenta|Un café;Fruta|9`},
s:{title:"Sipariş ver",scene:"Bir restorandasın. Garson yanına geliyor.",rep:`Quería una sopa, por favor.|Bir çorba rica ederim lütfen.
Para mí, agua.|Bana su.
Me gusta el queso.|Peynir severim.
No me gusta el pescado.|Balık sevmem.
La cuenta, por favor.|Hesap lütfen.`,me:"Müşteri",other:"Garson",g:"m2",role:`¡Buenas tardes! ¿Qué va a tomar?|Quería el arroz, por favor.|Pilav rica et.
¿Con carne o con pescado?|Con pescado, gracias.|Balıklı istediğini söyle, teşekkür et.
¿Y para beber?|Para mí, agua.|Kendin için su iste.
Aquí tiene.|Gracias. El arroz es muy bueno.|Teşekkür et, pilavın çok güzel olduğunu söyle.
¿Quiere un café?|No, gracias. La cuenta, por favor.|Hayır teşekkürler de, hesabı iste.`,own:["Ne yemeyi sevdiğini anlat. Yaklaşık 30 saniye konuş ve bunları söyle:",["Sevdiğin iki yemek","Sevmediğin bir şey","Kahvaltıda ne yediğin","Ne içtiğin"],["Me gusta …","Me gustan …","No me gusta …","En el desayuno como …","Bebo …"],"Me gusta la sopa y me gustan las verduras. No me gusta el pescado. En el desayuno como pan con queso y bebo té sin azúcar. En la cena como arroz con pollo. También me gusta la fruta."]},
y:{title:"Ne yersin?",scene:"Mei soruyor: “¿Qué te gusta comer?”",order:["¡Hola, Mei!","Me gusta mucho la comida de Valencia.","En la comida como arroz con verduras.","No me gusta la cerveza.","¿Y tú? ¿Qué comes?","Kerem"],task:"Şimdi sen yaz: ne yersin, ne içersin? En az 5 cümle, 30 kelime civarı.",points:["Selam ver","Sevdiğin yemeği yaz","Sevmediğin bir şeyi yaz","Kahvaltıda ne yiyip içtiğini yaz","Bir soru sor"],starts:["¡Hola, Mei!","Me gusta …","No me gusta …","En el desayuno como …","¿Y tú?"],must:[["gust","me gusta kullandın"],["\\bcom|\\bbeb|\\btom","Ne yiyip içtiğini yazdın"]],sample:"¡Hola, Mei!\n\nMe gusta el pescado y me gustan las patatas. No me gusta la carne. En el desayuno como pan con queso y bebo té. En la comida como ensalada o sopa. También me gusta cocinar.\n\n¿Y tú? ¿Te gusta el arroz?\n\nDeniz"},
t:{scene:"Tava boşaldı, Paco gururlu.",r:`Menú del día: sopa, pollo con patatas, pan y agua. 13 euros.|Menüde ne yok?|Café|Pan;Agua
A Lucía le gusta la fruta, pero no le gustan las naranjas.|Lucía neyi sevmiyor?|Las naranjas|La fruta;Las manzanas
La cena es a las nueve. Hoy hay pescado con arroz.|Akşam yemeğinde ne var?|Pescado con arroz|Pollo con arroz;Pescado con patatas`,l:`f: ¿Quieres un café? ~m: No, gracias. Quería un té.|Adam ne istiyor?|Çay|Kahve;Su
m: ¿Te gusta el pescado? ~f: No, pero me gusta la carne.|Kadın neyi seviyor?|Et|Balık;Peynir
f: ¿El té con azúcar? ~m2: Sin azúcar, por favor.|Çayı nasıl istiyor?|Şekersiz|Şekerli;Sütlü`,y:`Kahve severim.|Me gusta el café.
Bir su lütfen.|Un agua, por favor.;Agua, por favor.
Elma severim.|Me gustan las manzanas.`,s:`Hesabı iste.|La cuenta, por favor.
Et sevmediğini söyle.|No me gusta la carne.
Bir kahve rica et.|Quería un café, por favor.;Un café, por favor.;Quería un café.`}});
