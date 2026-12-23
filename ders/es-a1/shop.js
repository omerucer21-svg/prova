K({k:"shop",name:"Alışveriş ve giyim",story:"Kerem'in yarın Peluquería Amparo'da deneme günü var ve patron tek şart koşmuş: siyah pantolon, siyah ayakkabı. Kerem'in dolabında ise yalnız renkli tişörtler var. Bu konuda fiyat ve beden sormayı öğreneceksin.",
can:["Mağaza ilanını ve indirim duyurusunu anlarsın.","Mağazadaki alışveriş konuşmasını anlarsın.","Fiyat ve beden sorar, beğendiğini söylersin.","Ne aldığını anlatan kısa bir mesaj yazarsın."],
w:`Dolapta ne var?|Kerem bavulunu boşaltıyor.
la ropa|giysi, kıyafet|La ropa está en el armario.|Kıyafetler dolapta.
la camisa|gömlek|La camisa es muy bonita.|Gömlek çok güzel.
la camiseta|tişört|La camiseta es nueva.|Tişört yeni.
el pantalón|pantolon|El pantalón es viejo.|Pantolon eski.
la falda|etek|La falda es de Lucía.|Etek Lucía'nın.
el vestido|elbise|El vestido es para la fiesta.|Elbise parti için.
la chaqueta|ceket|La chaqueta es pequeña.|Ceket küçük.
el abrigo|palto, mont|El abrigo está en la silla.|Palto sandalyede.
el jersey|kazak|El jersey es de Paco.|Kazak Paco'nun.
el zapato|ayakkabı|¿Dónde está el otro zapato?|Öbür ayakkabı nerede?
el bolso|el çantası|El bolso está sobre la mesa.|Çanta masanın üstünde.
la talla|beden|¿Qué talla tiene?|Kaç beden giyiyorsunuz?
llevar|giymek; taşımak, götürmek|Tengo que llevar una camisa.|Gömlek giymem gerekiyor.

Renkler|Hangi renk Kerem'e yakışır?
blanco|beyaz|El jersey es blanco.|Kazak beyaz.
negro|siyah|El zapato es negro.|Ayakkabı siyah.
rojo|kırmızı|Me gusta el rojo.|Kırmızıyı severim.
azul|mavi|La camisa es azul.|Gömlek mavi.
verde|yeşil|La falda es verde.|Etek yeşil.
amarillo|sarı|El vestido amarillo es bonito.|Sarı elbise güzel.
marrón|kahverengi|El bolso es marrón.|Çanta kahverengi.
largo|uzun|El abrigo es largo.|Palto uzun.
corto|kısa|El pantalón es corto.|Pantolon kısa.
cuál|hangi, hangisi|¿Cuál te gusta?|Hangisini beğeniyorsun?

Dükkânlar|Cumartesi günü alışveriş turu.
la tienda|dükkân, mağaza|La tienda está en la plaza.|Mağaza meydanda.
el supermercado|süpermarket|El supermercado es grande.|Süpermarket büyük.
el mercado|pazar (yeri)|El mercado es muy famoso.|Pazar çok ünlü.
abierto|açık|El mercado está abierto.|Pazar açık.
cerrado|kapalı|Hoy todo está cerrado.|Bugün her yer kapalı.
comprar|satın almak|Quiero comprar un pantalón.|Bir pantolon almak istiyorum.
vender|satmak|Rafa quiere vender su coche.|Rafa arabasını satmak istiyor.
buscar|aramak|¿Puedo buscar en el armario?|Dolapta arayabilir miyim?
encontrar|bulmak|No es fácil encontrar mi talla.|Bedenimi bulmak kolay değil.
nada|hiçbir şey|Hoy no compro nada.|Bugün hiçbir şey almıyorum.
otro|başka, diğer|¿Tiene otro color?|Başka rengi var mı?
qué|ne|¿Qué busca?|Ne arıyorsunuz?

Fiyat ve ödeme|Kasada sıra var.
el dinero|para|No tengo dinero.|Param yok.
el euro|avro|Cuesta solo un euro.|Yalnızca bir avro.
el precio|fiyat|El precio es bueno.|Fiyat iyi.
la tarjeta|kart|¿Puedo pagar con la tarjeta?|Kartla ödeyebilir miyim?
pagar|ödemek|¿Dónde puedo pagar?|Nerede ödeyebilirim?
costar|(fiyatı) … olmak|¿Cuánto cuesta el bolso?|Çanta ne kadar?
barato|ucuz|El jersey es barato.|Kazak ucuz.
caro|pahalı|El abrigo es muy caro.|Palto çok pahalı.
cincuenta|elli|Cuesta cincuenta euros.|Elli avro.
cien|yüz (100)|El abrigo cuesta cien euros.|Palto yüz avro.
mil|bin|¡No tengo mil euros!|Bin avrom yok!
cuánto|ne kadar|¿Cuánto cuesta?|Ne kadar?`,
g:{title:"Çoğul ve este, esta",scene:"Kerem vitrindekileri göstermek istiyor.",rules:[
{h:"Bir gömlek, iki gömlek: -s, -es",p:"Ünlüyle biten isme -s, ünsüzle bitene -es eklenir. Artikel de değişir: el → los, la → las. Renkler de çoğul olur: zapatos negros, camisas azules.",t:[["la camisa → las camisas","","gömlek → gömlekler"],["el zapato → los zapatos","","ayakkabı → ayakkabılar"],["el color → los colores","","renk → renkler"],["el pantalón → los pantalones","","pantolon → pantolonlar"]],ex:[["Los zapatos son nuevos.","Ayakkabılar yeni."],["Compro dos camisas azules.","İki mavi gömlek alıyorum."]],
gaps:[["Compro dos ___.","camisetas",["camiseta","camisetes"],"İki tişört alıyorum.","Ünlüyle biten: -s."],["___ vestidos son bonitos.","Los",["El","Las"],"Elbiseler güzel.","el → los."],["___ faldas son caras.","Las",["La","Los"],"Etekler pahalı.","la → las."],["Hay tres ___.","colores",["colors","color"],"Üç renk var.","Ünsüzle biten: -es."],["Los zapatos son ___.","negros",["negro","negras"],"Ayakkabılar siyah.","Renk de çoğul olur: negros."]]},
{h:"Bu ne kadar? ¿Cuánto cuesta este?",p:"Yakındaki için este, biraz uzaktaki için ese denir ve isme uyar: esta camisa, estos zapatos. Tek şeyin fiyatı cuánto cuesta, birden çok şeyin fiyatı cuánto cuestan ile sorulur. “Fazla” demek için demasiado.",t:[["este pantalón","","bu pantolon"],["esta camisa","","bu gömlek"],["estos zapatos","","bu ayakkabılar"],["¿Cuánto cuestan?","","(bunlar) ne kadar?"]],ex:[["¿Cuánto cuesta esta chaqueta?","Bu ceket ne kadar?"],["Ese es demasiado caro.","O fazla pahalı."]],
gaps:[["¿Cuánto ___ la camisa?","cuesta",["cuestan","cuestas"],"Gömlek ne kadar?","Tek gömlek: cuesta."],["¿Cuánto ___ los zapatos?","cuestan",["cuesta","cuestas"],"Ayakkabılar ne kadar?","Çoğul: cuestan."],["Compro ___ falda.","esta",["este","estos"],"Bu eteği alıyorum.","falda dişil: esta."],["___ jersey es muy grande.","Este",["Esta","Estos"],"Bu kazak çok büyük.","jersey eril: este."]]}]},
c:{title:"Fiyat ve beden sor",scene:"Kerem satış görevlisiyle konuşuyor.",b:`¿Cuánto cuesta esta chaqueta?|Bu ceket ne kadar?
Busco un pantalón negro.|Siyah bir pantolon arıyorum.
Estos zapatos son muy pequeños.|Bu ayakkabılar çok küçük.
¿Tiene la camisa en azul?|Gömleğin mavisi var mı?
¿Puedo pagar con tarjeta?|Kartla ödeyebilir miyim?
Me gusta mucho este color.|Bu rengi çok beğendim.`,y:`Bu çok pahalı.|Es muy caro.;Este es muy caro.;Es muy cara.;Esto es muy caro.|çok = muy
Çanta ne kadar?|¿Cuánto cuesta el bolso?|tek şey: cuesta
Bir gömlek arıyorum.|Busco una camisa.|buscar → busco
Ayakkabılar yeni.|Los zapatos son nuevos.|eril çoğul: -os`},
r:{title:"Kış indirimi",scene:"Diego Kerem'e bir mağazanın ilanını göndermiş.",intro:"Bir ilan okuyorsun. Önce bir kez baştan sona oku.",gloss:"rebajas=indirim;antes=önce, eskiden;hombre=erkek;mujer=kadın;al lado de=yanında",text:["¡Rebajas en Moda Turia!","Pantalones de hombre: ahora 25 euros, antes 40 euros. Camisas blancas y azules: 18 euros. Abrigos de mujer: 60 euros.","Los zapatos de niño cuestan solo 15 euros. Los bolsos no están en rebajas.","La tienda está abierta de diez a ocho y media. El domingo está cerrada.","Estamos en la calle Colón, al lado del cine. ¡Solo hasta el sábado!"],qs:`Erkek pantolonu şimdi ne kadar?|25 euros|40 euros;18 euros|Pantalones de hombre: ahora 25 euros, antes 40 euros.
Gömlekler hangi renk?|Blanco y azul|Blanco y negro;Azul y rojo|Camisas blancas y azules: 18 euros.
Neyde indirim yok?|Los bolsos|Los zapatos;Los abrigos|Los bolsos no están en rebajas.
Mağaza ne zaman kapalı?|El domingo|El sábado;El lunes|El domingo está cerrada.
Mağaza nerede?|Al lado del cine|Al lado del mercado;En la plaza|Estamos en la calle Colón, al lado del cine.`},
l:{title:"Mağazada",scene:"Kerem siyah pantolonu buldu gibi.",lines:`Dependienta f: ¡Buenas tardes! ¿Qué busca?|İyi günler! Ne arıyorsunuz?
Kerem m: Busco un pantalón negro para el trabajo.|İş için siyah bir pantolon arıyorum.
Dependienta f: Este es muy bueno. Cuesta cincuenta euros.|Bu çok iyi. Elli avro.
Kerem m: Es un poco caro. ¿Y ese?|Biraz pahalı. Peki şu?
Dependienta f: Ese cuesta solo veinticinco euros.|O yalnızca yirmi beş avro.
Kerem m: ¡Muy bien! ¿Tiene la talla cuarenta y dos?|Çok iyi! Kırk iki bedeni var mı?
Dependienta f: No, lo siento. Tengo la cuarenta y la cuarenta y cuatro.|Hayır, üzgünüm. Kırk ve kırk dört var.
Kerem m: La cuarenta y cuatro, por favor.|Kırk dört lütfen.
Dependienta f: ¿Le gusta?|Beğendiniz mi?
Kerem m: Sí, me gusta mucho. ¿Puedo pagar con tarjeta?|Evet, çok beğendim. Kartla ödeyebilir miyim?`,qs:`Kerem pantolonu ne için arıyor?|Para el trabajo|Para una fiesta;Para su padre|1
İlk pantolon ne kadar?|50 euros|25 euros;15 euros|2
Hangi beden yok?|La 42|La 40;La 44|6
Kerem hangi bedeni istiyor?|La 44|La 40;La 42|7
Nasıl ödemek istiyor?|Con tarjeta|Con dinero;No paga|9`},
s:{title:"Alışveriş yap",scene:"Bir mağazadasın. Satış görevlisi yanına geldi.",rep:`¿Cuánto cuesta este pantalón?|Bu pantolon ne kadar?
Es muy caro.|Çok pahalı.
¿Tiene otra talla?|Başka bedeni var mı?
Me gusta este color.|Bu rengi beğendim.
Busco unos zapatos negros.|Siyah bir ayakkabı arıyorum.`,me:"Müşteri",other:"Satış görevlisi",g:"f",role:`¡Hola! ¿Qué busca?|Busco un abrigo negro.|Siyah bir palto aradığını söyle.
Este es muy bonito.|¿Cuánto cuesta?|Fiyatını sor.
Ciento veinte euros.|Es muy caro.|Çok pahalı olduğunu söyle.
Este marrón cuesta setenta euros.|¿Tiene la talla cuarenta?|Kırk beden olup olmadığını sor.
Sí, aquí está. ¿Le gusta?|Sí, me gusta mucho.|Evet de, çok beğendiğini söyle.`,own:["Bugün ne giydiğini ve ne almak istediğini anlat. Yaklaşık 30 saniye konuş ve bunları söyle:",["Bugün ne giydiğin","Renkleri","Ne almak istediğin","Ne kadar para vereceğin"],["Hoy llevo …","Los zapatos son …","Quiero comprar …","Cuesta …","Me gusta …"],"Hoy llevo un pantalón negro y una camisa blanca. Los zapatos son marrones. Quiero comprar una chaqueta azul. En la tienda de la plaza cuesta cincuenta euros. Me gusta mucho el color, pero es un poco cara."]},
y:{title:"Ne aldın?",scene:"Zeynep soruyor: “¿Tienes ropa nueva?”",order:["¡Hola, Zeynep!","Sí, tengo un pantalón nuevo.","Es negro y muy bonito.","Cuesta solo veinticinco euros.","¿Te gusta el negro?","Kerem"],task:"Şimdi bir arkadaşına aldığın bir giysiyi yaz. En az 5 cümle, 30 kelime civarı.",points:["Selam ver","Ne aldığını yaz","Rengini ve bedenini yaz","Fiyatını yaz","Bir soru sor"],starts:["¡Hola, Zeynep!","Tengo un abrigo nuevo …","Es …","Cuesta …","¿Te gusta …?"],must:[["cuesta|euro|car[oa]|barat","Fiyattan söz ettin"],["blanc|negr|roj|azul|verde|amarill|marr","Rengini yazdın"]],sample:"¡Hola, Zeynep!\n\nTengo un abrigo nuevo. Es largo y marrón. La talla es la cuarenta y seis. Cuesta setenta euros, no es caro. En esta tienda los zapatos son muy caros. Mañana busco unos zapatos en el mercado.\n\n¿Te gusta el marrón?\n\nDeniz"},
t:{scene:"Kerem baştan aşağı siyah giyinmiş, Paco gülüyor.",r:`Manzanas: dos euros el kilo. Naranjas: un euro el kilo.|Elmanın kilosu ne kadar?|2 euros|1 euro;3 euros
El supermercado está abierto el domingo. El mercado está cerrado.|Pazar günü ne açık?|El supermercado|El mercado;Nada
La falda es bonita, pero es muy corta.|Eteğin sorunu ne?|Es corta.|Es larga.;Es cara.`,l:`m: ¿Cuánto cuestan los zapatos? ~f: Sesenta euros.|Ayakkabılar ne kadar?|60 euros|70 euros;16 euros
f: ¿Quieres el jersey rojo? ~m: No, quiero el negro.|Hangi rengi istiyor?|Siyah|Kırmızı;Yeşil
m: ¿Paga con tarjeta? ~f: No, tengo dinero.|Kadın neyle ödüyor?|Nakit|Kart;Telefon`,y:`Palto siyah.|El abrigo es negro.
Ne kadar?|¿Cuánto cuesta?;¿Cuánto cuesta esto?;¿Cuánto es?
Bir ceket arıyorum.|Busco una chaqueta.`,s:`Nerede ödeyebileceğini sor.|¿Dónde puedo pagar?
Kırmızıyı sevdiğini söyle.|Me gusta el rojo.
Gömleğin fiyatını sor.|¿Cuánto cuesta la camisa?`}});
