K({k:"money",name:"Para, tüketim ve sözleşmeler",story:"Bankadan bir mektup geliyor: dükkânın 1978'den kalma hesabı hâlâ açık ve içinde 15.450 avro var. Biri her ay elli avro yatırıyor. Açıklama hep aynı: “Jueves”. Gönderen: S. Soler. Kerem parayı istemiyor, sahibini istiyor. Bu konuda para işlerini, şikâyeti ve “onu bana, onu ona” demeyi öğreneceksin.",
can:["Bir hesap özetini ve bir şikâyet yazısını anlarsın.","Bankadaki bir konuşmayı metne bakmadan izlersin.","Kusurlu bir ürünü geri verir, paranı istersin.","Bir şirkete şikâyet yazarsın."],
w:`Bankada|Kerem'in tek sorusu var, bankacının üç formu.
la cuenta bancaria|banka hesabı|Es fácil abrir una cuenta bancaria.|Banka hesabı açmak kolay.
la transferencia|havale|La transferencia tarda un día.|Havale bir gün sürüyor.
el ingreso|gelir; para yatırma|Cada mes hay un ingreso de cincuenta euros.|Her ay elli avroluk bir giriş var.
los ahorros|birikim|Guarda sus ahorros en una lata.|Birikimini bir kutuda saklıyor.
el préstamo|kredi, borç|El banco nos negó el préstamo.|Banka bize krediyi vermedi.
la deuda|borç|Por fin he pagado la última deuda.|Sonunda son borcu ödedim.
deber|borçlu olmak; -meli|No me gusta deber dinero a nadie.|Kimseye borçlu olmayı sevmem.
el gasto|gider, harcama|El mayor gasto es el alquiler.|En büyük gider kira.
el impuesto|vergi|Este impuesto se paga en junio.|Bu vergi haziranda ödeniyor.
suficiente|yeterli|No tengo dinero suficiente para eso.|Buna yetecek param yok.
propio|kendi (sahiplik)|Tiene su propio negocio.|Kendi işi var.

Satın almak|Yeni saç kurutma makinesi: üç gün, iki kıvılcım.
el pedido|sipariş|El pedido llega entre las diez y las dos.|Sipariş on ile iki arasında geliyor.
el envío|gönderi, kargo|El envío es gratis en Navidad.|Noel'de kargo ücretsiz.
la entrega|teslimat|Hay un retraso en la entrega.|Teslimatta gecikme var.
la factura|fatura|Guarde la factura dos años.|Faturayı iki yıl saklayın.
la garantía|garanti|La garantía no cubre los golpes.|Garanti darbeleri kapsamıyor.
la marca|marka|Es una marca desconocida.|Bilinmeyen bir marka.
la calidad|kalite|Pago más por la calidad.|Kalite için daha çok öderim.
el seguro|sigorta|El seguro paga los daños del agua.|Su hasarını sigorta ödüyor.
merecer la pena|değmek|Barato, pero no va a merecer la pena.|Ucuz ama değmeyecek.

Şikâyet|“Müşteri her zaman haklıdır.” Capitán bunu radyodan öğrendi.
el consumidor|tüketici|El consumidor tiene quince días.|Tüketicinin on beş günü var.
la reclamación|şikâyet, itiraz|He escrito una reclamación de dos páginas.|İki sayfalık bir şikâyet yazdım.
quejarse|şikâyet etmek|No sirve de nada quejarse en voz baja.|Kısık sesle şikâyet etmek bir işe yaramaz.
defectuoso|kusurlu, arızalı|El aparato era defectuoso.|Alet arızalıydı.
el reembolso|para iadesi|Quiero el reembolso, no un vale.|Para iadesi istiyorum, hediye çeki değil.
cobrar|tahsil etmek; ücret almak|No pueden cobrar dos veces lo mismo.|Aynı şeyi iki kez tahsil edemezler.
como|-dığı için; gibi|Como no había cambio, pagué con tarjeta.|Bozuk para olmadığı için kartla ödedim.
por eso|bu nedenle|Se rompió ayer, por eso lo devuelvo.|Dün bozuldu, bu nedenle geri veriyorum.
al menos|en azından|Costará al menos cien euros.|En az yüz avro tutar.`,
g:{title:"Me lo, se lo ve lo que, lo bueno",scene:"Bankacı kâğıtları uzatıyor. Kerem: “¿Me los puedo llevar?”",rules:[
{h:"Onu bana, onu ona: me lo, te la, se lo",p:"İki zamir yan yana gelince önce kişi, sonra eşya söylenir: Me lo da, “onu bana veriyor”. Eşya lo, la, los, las'tır ve ismin cinsine uyar. Le / les, bunların önünde se olur: Le doy la factura → Se la doy. Mastarın ve olumlu emrin sonuna ikisi birden yapışır: dármelo, dámelo.",t:[["¿Me lo explica?","Onu bana açıklar mısınız?"],["Te la envío hoy.","Onu sana bugün gönderirim."],["Se los di ayer.","Onları ona dün verdim."],["¿Puedes prestármelo?","Onu bana ödünç verebilir misin?"]],ex:[["¿La factura? Se la envié el lunes.","Fatura mı? Onu ona pazartesi gönderdim."],["El dinero no es mío, tengo que devolvérselo.","Para benim değil, onu ona geri vermem gerek."]],
gaps:[["¿El recibo? ___ lo di a la clienta.","Se",["Le","La"],"Makbuz mu? Onu müşteriye verdim.","le + lo → se lo."],["Necesito tu coche. ¿Me ___ prestas?","lo",["la","le"],"Arabana ihtiyacım var. Onu bana ödünç verir misin?","el coche eril: lo."],["Las llaves son de Noa: dá___.","selas",["lelas","sela"],"Anahtarlar Noa'nın, onları ona ver.","le + las → se las; emrin sonuna yapışır."],["Si quieres los apuntes, ___ envío.","te los",["los te","te las"],"Notları istersen onları sana gönderirim.","Önce kişi, sonra eşya: te los."],["El banco no quiere decír___.","melo",["lome","mele"],"Banka bunu bana söylemek istemiyor.","Mastarın sonunda: decírmelo."]]},
{h:"-dığım şey, iyi yanı: lo que, lo bueno",p:"Adını söylemediğin bir “şey” için lo kullanılır. Lo que + cümle “-en / -dığı şey” demektir: Lo que dices es verdad. Lo + sıfat “… yanı, … olanı” demektir: lo bueno “iyi yanı”, lo más raro “en tuhafı”, lo mismo “aynı şey”. Lo arkasındaki sıfat hep erildir.",t:[["No entiendo lo que pone aquí.","Burada yazanı anlamıyorum."],["Lo bueno es que hay garantía.","İyi yanı, garantisi var."],["Lo más difícil es ahorrar.","En zoru para biriktirmek."],["Quiero lo mismo.","Aynısını istiyorum."]],ex:[["Lo que me preocupa es el plazo.","Beni endişelendiren şey süre."],["Lo peor fue la espera.","En kötüsü beklemekti."]],
gaps:[["No me gusta ___ has comprado.","lo que",["el que","que"],"Satın aldığın şeyi beğenmedim.","Belirsiz bir şey: lo que."],["___ mejor de esta marca es el precio.","Lo",["El","La"],"Bu markanın en iyi yanı fiyatı.","lo + sıfat."],["Lo ___ es que nadie se quejó.","raro",["rara","raros"],"Tuhaf olan, kimsenin şikâyet etmemesi.","lo'dan sonra eril tekil: raro."],["¿Sabes ___ cuesta el seguro?","lo que",["lo","la que"],"Sigortanın ne tuttuğunu biliyor musun?","“ne kadar tuttuğu”: lo que cuesta."]]}]},
c:{title:"Kimin parası?",scene:"Kerem hesap dökümünü Noa'ya gösteriyor.",b:`El banco no me lo quiere decir.|Banka bunu bana söylemek istemiyor.
Lo que necesito es una dirección.|İhtiyacım olan şey bir adres.
¿La factura? Ya se la hemos enviado.|Fatura mı? Onu ona çoktan gönderdik.
Lo bueno es que no tenemos deudas.|İyi yanı, borcumuz yok.
Como era defectuoso, lo devolví ayer.|Arızalı olduğu için onu dün geri verdim.
Te lo devuelvo al menos en verano.|Onu sana en azından yazın geri veririm.`,y:`Onu sana yarın veririm. (parayı)|Te lo doy mañana.;Mañana te lo doy.;Te lo daré mañana.;Mañana te lo daré.|te lo
Söylediğini anlamıyorum.|No entiendo lo que dices.;No entiendo lo que dice.|lo que
Mektubu ona gönderdim. (onu ona)|Se la envié.;Se la he enviado.;Se la mandé.;Se la he mandado.|le + la → se la
En kötüsü kalitesi.|Lo peor es la calidad.|lo peor`},
r:{title:"Concepto: “Jueves”",scene:"Bankadan gelen zarfın içinde bir mektup ve altı sayfalık döküm var.",intro:"Bankanın mektubunu ve Noa'nın hesabını oku. Para nereden geliyor?",gloss:"saldo=bakiye;concepto=açıklama;sucursal=şube;pesetas=eski İspanyol parası;huella=iz;suma=toplam",text:["Banco del Turia. Valencia, 3 de noviembre de 2027. Estimado cliente: le recordamos que la cuenta abierta en 1978 a nombre de “Peluquería Soler, S. C.” sigue activa. Su saldo es de 15.450 euros. Como no ha habido ningún gasto desde enero de 2002, a partir de enero le cobraremos una comisión de mantenimiento de seis euros al mes.","Adjuntamos los movimientos. Todos los ingresos son iguales: el día 1 de cada mes, 50 euros. Concepto: “Jueves”. Ordena: S. Soler.","Noa lo ha calculado en la parte de atrás de una servilleta: “De enero de 2002 a septiembre de 2027 son 309 meses. 309 por 50, 15.450. No falta ni un mes. Lo que no entiendo es otra cosa: Carmen murió y el salón cerró en 2017, y él siguió pagando diez años más. O no lo sabía o no le importaba.”","“Lo más interesante está al final: en octubre no hay ingreso. Es la primera vez en casi veintiséis años. O se ha quedado sin dinero, o está enfermo, o ha leído en el periódico que la peluquería ha vuelto a abrir.”","El banco no puede darnos su dirección. Pero en la última página, en letra muy pequeña, hay cuatro números: la sucursal desde donde salen las transferencias. Kerem los ha buscado. Cádiz. “Lluvia en C.”"],qs:`Banka neden yazıyor?|Quiere cobrar por la cuenta.|Hay una deuda.;La cuenta se ha cerrado.|a partir de enero le cobraremos una comisión de mantenimiento de seis euros al mes
Bütün girişlerin ortak yanı ne?|La cantidad y el concepto|La hora del jueves;El nombre y la dirección|Todos los ingresos son iguales
Noa'nın anlamadığı ne?|Pagaba aunque estaba cerrado.|La suma final no es correcta.;Pagaba en pesetas.|él siguió pagando diez años más
Ekimde değişen ne?|No llegó dinero.|Llegó más dinero.;Alguien sacó dinero.|en octubre no hay ingreso
Şehri nasıl buldular?|Por un código del banco|Por una llamada al banco;Por la letra de Carmen|hay cuatro números: la sucursal desde donde salen las transferencias`},
l:{title:"Secreto bancario",scene:"Banka. Masada bir saksı, bir şeker kâsesi ve sabırlı bir adam.",lines:`Empleado m2: Dígame. ¿Quiere sacar el dinero?|Buyurun. Parayı çekmek mi istiyorsunuz?
Kerem m: No, no es mío. Quiero devolvérselo a su dueño.|Hayır, benim değil. Onu sahibine geri vermek istiyorum.
Empleado m2: Eso no me lo piden todos los días.|Bunu benden her gün istemiyorlar.
Kerem m: El que envía las transferencias, S. Soler. ¿Me puede dar su teléfono?|Havaleleri gönderen, S. Soler. Bana telefonunu verebilir misiniz?
Empleado m2: No se lo puedo dar. Secreto bancario.|Onu size veremem. Banka sırrı.
Kerem m: ¿Y podría usted llamarlo?|Peki siz arayabilir misiniz?
Empleado m2: Tampoco. Lo que sí puedo hacer es devolver una transferencia.|O da olmaz. Yapabileceğim şey, bir havaleyi iade etmek.
Kerem m: ¿Cómo que devolverla?|Nasıl yani iade etmek?
Empleado m2: Le envío a él cincuenta euros. Y en el concepto se puede escribir un mensaje. Corto.|Ona elli avro gönderirim. Açıklamaya da bir mesaj yazılabilir. Kısa.
Kerem m: ¿De cuántas letras?|Kaç harf?
Empleado m2: Treinta y cinco. Con los espacios.|Otuz beş. Boşluklar dâhil.
Kerem m: Entonces escriba: “La silla del jueves está libre”.|O zaman şunu yazın: “Perşembenin koltuğu boş.”`,qs:`Kerem parayla ne yapmak istiyor?|Dárselo a su dueño|Pagar el alquiler;Dejarlo en el banco|1
Bankacı neyi vermiyor?|El teléfono|La factura;La tarjeta|4
Bankacının önerdiği çözüm ne?|Mandar dinero con un mensaje|Escribir una carta oficial;Ir a la otra sucursal|8
Mesajın sınırı ne?|Es muy corto.|Es muy caro.;Tarda un mes.|10
Kerem S.'ye ne söylüyor?|Que puede venir|Que debe dinero;Que Carmen ha muerto|11`},
s:{title:"İade etmek istiyorum",scene:"Üç gün önce aldığın kulaklık bozuk çıktı.",rep:`¿Me lo puede cambiar por otro?|Onu başkasıyla değiştirebilir misiniz?
Lo que quiero es el reembolso.|İstediğim şey para iadesi.
La factura se la envié por correo.|Faturayı size e-postayla gönderdim.
Lo malo es que no funciona.|Kötü yanı, çalışmıyor.
Todavía tiene garantía.|Garantisi hâlâ var.`,me:"Sen",other:"Vendedora",g:"f",role:`Hola, ¿en qué puedo ayudarle?|Quiero devolver estos auriculares. Son defectuosos.|Bu kulaklığı iade etmek istediğini, arızalı olduğunu söyle.
¿Qué les pasa?|Lo que pasa es que solo funciona un lado.|Sorunun, yalnız bir tarafının çalışması olduğunu söyle.
¿Tiene la factura?|Sí, se la enseño. Los compré hace tres días.|Evet de, ona göstereceğini, üç gün önce aldığını söyle.
Podemos darle un vale.|Gracias, pero prefiero el reembolso.|Teşekkür et ama para iadesini tercih ettiğini söyle.
De acuerdo. Tarda una semana.|¿Me lo ingresan en la cuenta?|Onu hesabına mı yatıracaklarını sor.`,own:["Pişman olduğun ya da çok memnun kaldığın bir alışverişi anlat. Yaklaşık 1 dakika:",["Ne aldın, nerede, kaça","En iyi ya da en kötü yanı (lo bueno / lo malo)","Ne sorun çıktı","Ne yaptın (se lo devolví …)","Bundan ne öğrendin"],["Hace … compré …","Lo bueno era …","Lo malo fue que …","Se lo devolví …","Lo que aprendí es …"],"Hace dos años compré una bicicleta por internet. Era preciosa y costaba solo ciento veinte euros. Lo bueno era el color; lo malo fue todo lo demás. El primer día se me rompió el freno. Escribí a la tienda y me pidieron la factura, así que se la envié tres veces. Me contestaron que la garantía no cubría los frenos. Al final se la regalé a mi cuñado, que la usa como planta en el balcón. Lo que aprendí es que a veces merece la pena pagar más."]},
y:{title:"Şikâyet",scene:"İnternetten aldığın alet bozuk geldi. Müşteri hizmetleri üç gündür susuyor.",task:"Bir mağazaya şikâyet e-postası yaz. En az 7 cümle, 80 kelime civarı.",points:["Ne aldın, ne zaman, kaça","Sorun ne (lo que pasa es que …)","Şimdiye kadar ne yaptın (se lo / se la …)","Ne istiyorsun: değişim mi, iade mi","Bir soru ve kibar bir kapanış"],starts:["Buenos días:","El día … compré …","Lo que pasa es que …","La factura se la envié …","¿Podrían …?","Un saludo"],must:[["\\b(me|te|se|nos) (lo|la|los|las)\\b|(me|se|nos)(lo|la|los|las)\\b","İki zamiri birlikte kullandın"],["\\blo (que|bueno|malo|peor|mejor|m[aá]s)\\b","lo que ya da lo + sıfat kullandın"],["reembolso|factura|garant[ií]a|defectuos|pedido|env[ií]o|reclamaci[oó]n","Alışverişi yazdın"]],sample:"Buenos días:\n\nEl día 3 de noviembre compré en su página web un hervidor de agua por 39 euros. El envío llegó a tiempo y la caja estaba bien. Lo que pasa es que el aparato es defectuoso: cuando lo enchufo, se apaga toda la luz de la casa. A mis vecinos tampoco les hace gracia.\n\nLa factura se la envié el lunes por correo electrónico, pero todavía no me han contestado. Como tiene dos años de garantía, me gustaría recibir el reembolso. No quiero otro igual, porque lo peor fue el susto.\n\n¿Podrían decirme cómo se lo devuelvo y quién paga el envío?\n\nUn saludo,\nSelin Aydın"},
t:{scene:"Elli avro ve otuz beş harf Cádiz'e doğru yolda. Capitán yeni cümlesini çoktan öğrendi: “¡Secreto bancario!”",r:`Reclamación: el seguro me cobró dos veces en marzo. Llamé cuatro veces y me lo explicaron de cuatro maneras diferentes. Quiero mi dinero, no otra explicación.|Yazan ne istiyor?|El reembolso|Un seguro nuevo;Una explicación mejor
Mi abuelo no tenía cuenta bancaria. Guardaba los ahorros dentro de un piano. Lo malo es que un día vendió el piano.|Dedeye ne oldu?|Perdió su dinero.|Aprendió a tocar.;Se hizo rico.
¿Merece la pena reparar un móvil? Según los consumidores, sí, cuando cuesta menos de la mitad de uno nuevo. Sin embargo, dos de cada tres compran otro.|Çoğu kişi ne yapıyor?|Compra uno nuevo.|Lo repara en casa.;Espera al reembolso.`,l:`f: ¿Me prestas la bici? ~m: Te la presté en junio. Y sigue en tu casa.|Bisiklet nerede?|La tiene ella|La tiene él;Está en la tienda
m2: ¿Qué es lo mejor de ser autónomo? ~f2: Que nadie me controla. Lo peor es que nadie me paga las vacaciones.|Kadın neden şikâyetçi?|No cobra en vacaciones|Tiene un jefe duro;Trabaja sola
f2: ¿Le has dado el dinero al fontanero? ~m2: Se lo iba a dar, pero no tenía factura. Así que no.|Adam neden ödemedi?|Faltaba la factura|Era muy caro;No tenía dinero`,y:`Onu bana açıklayabilir misiniz? (bunu)|¿Me lo puede explicar?;¿Puede explicármelo?;¿Podría explicármelo?;¿Me lo podría explicar?
İhtiyacım olan şey zaman.|Lo que necesito es tiempo.
Parayı ona geri verdim. (onu ona)|Se lo devolví.;Se lo he devuelto.`,s:`Para iadesi istediğini söyle.|Quiero el reembolso.;Quiero un reembolso.;Me gustaría recibir el reembolso.
İyi yanının garantisi olması olduğunu söyle.|Lo bueno es que tiene garantía.;Lo bueno es que hay garantía.
Onu sana yarın göndereceğini söyle. (faturayı)|Te la envío mañana.;Te la mando mañana.;Mañana te la envío.;Te la enviaré mañana.`}});
