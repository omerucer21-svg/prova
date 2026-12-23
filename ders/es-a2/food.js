K({k:"food",name:"Yemek ve mutfak",story:"Alba'nın düğün yemeği için iki yüz kişilik paella gerekiyor ve aşçı son anda vazgeçiyor. Paco yalnız dört kişilik yapmayı biliyor. Önce bir deneme yemeği! Bu konuda tarif okumayı, malzeme istemeyi ve lokantada konuşmayı öğreneceksin.",
can:["Bir yemek tarifini anlarsın.","Mutfakta verilen yönergeleri anlarsın.","Lokantada sipariş verir, eksik bir şeyi istersin.","Bir arkadaşına tarif yazarsın."],
w:`Paco'nun tarifi|Mutfakta tek bir kural var: kaşıkla karıştırma!
la receta|yemek tarifi; reçete|La receta es de mi abuela.|Tarif ninemin.
la cebolla|soğan|La paella no lleva cebolla.|Paella'ya soğan konmaz.
el ajo|sarımsak|Corta el ajo muy fino.|Sarımsağı çok ince kes.
el aceite|sıvı yağ|El aceite ya está caliente.|Yağ kızdı bile.
el limón|limon|Pon un poco de limón.|Biraz limon koy.
la gamba|karides|Esta gamba es enorme.|Bu karides kocaman.
el marisco|deniz ürünü|El marisco es fresco.|Deniz ürünü taze.
la mantequilla|tereyağı|¡En mi cocina no entra la mantequilla!|Benim mutfağıma tereyağı girmez!
el jamón|jambon|El jamón está en la nevera.|Jambon buzdolabında.
cortar|kesmek, doğramak|¿Me ayudas a cortar el pollo?|Tavuğu doğramama yardım eder misin?
freír|kızartmak|Primero hay que freír la carne.|Önce eti kızartmak gerekiyor.
probar|tatmak; denemek|¿Puedo probar el arroz?|Pirincin tadına bakabilir miyim?

Masayı kur|On bir kişi, sekiz tabak.
el plato|tabak; yemek (çeşit)|Falta un plato en la mesa.|Masada bir tabak eksik.
el vaso|bardak|El vaso está roto.|Bardak kırık.
la taza|fincan|Una taza de café, por favor.|Bir fincan kahve lütfen.
la cuchara|kaşık|La paella se come con cuchara.|Paella kaşıkla yenir.
el tenedor|çatal|¿Me trae otro tenedor?|Bana başka bir çatal getirir misiniz?
el cuchillo|bıçak|El cuchillo no corta.|Bıçak kesmiyor.
la servilleta|peçete|La servilleta está en el suelo.|Peçete yerde.
la botella|şişe|Queda una botella de agua.|Bir şişe su kaldı.
pedir|istemek; sipariş etmek|¿Quiere pedir ahora?|Şimdi sipariş vermek ister misiniz?
reservar|rezervasyon yaptırmak|Hay que reservar una mesa.|Masa ayırtmak gerekiyor.
traer|getirmek|¿Puedes traer el pan?|Ekmeği getirir misin?
la propina|bahşiş|Dejamos una buena propina.|İyi bir bahşiş bırakıyoruz.

Tatlıya yer var mı?|Capitán'ın gözü üzümlerde.
el postre|tatlı|De postre hay flan.|Tatlı olarak krem karamel var.
el helado|dondurma|Quiero un helado de chocolate.|Çikolatalı bir dondurma istiyorum.
el plátano|muz|El plátano está muy verde.|Muz çok ham.
la uva|üzüm|Capitán quiere una uva.|Capitán bir üzüm istiyor.
la fresa|çilek|La fresa es mi fruta favorita.|En sevdiğim meyve çilek.
rico|lezzetli; zengin|¡Qué rico está el arroz!|Pilav ne kadar lezzetli!
dulce|tatlı (tat)|Este vino es muy dulce.|Bu şarap çok tatlı.
picante|acı (baharatlı)|En Trabzon la comida no es picante.|Trabzon'da yemek acı değildir.
lleno|dolu|No quiero más, estoy lleno.|Daha istemiyorum, doydum.
bastante|oldukça; yeterince|La sopa está bastante salada.|Çorba oldukça tuzlu.
demasiado|fazla, aşırı|Has puesto demasiado ajo.|Fazla sarımsak koymuşsun.
llenar|doldurmak|¿Me puedes llenar el vaso?|Bardağımı doldurur musun?`,
g:{title:"lo, la, los, las ve corta, pon",scene:"Paco emir veriyor, Kerem yetişmeye çalışıyor.",rules:[
{h:"Onu, onları: lo, la, los, las",p:"“Onu” derken ismi tekrar etmez, fiilin önüne lo (eril), la (dişil), los, las (çoğul) koyarsın: ¿El arroz? Lo pongo yo. Yalın fiilde ve emirde sona yapışır: Voy a cortarlo. ¡Córtalo!",t:[["el pollo","Lo corto.","Onu kesiyorum."],["la cebolla","La corto.","Onu kesiyorum."],["los platos","Los pongo.","Onları koyuyorum."],["las gambas","Las frío.","Onları kızartıyorum."]],ex:[["¿Dónde están las cucharas? Las tiene Paco.","Kaşıklar nerede? Paco'da."],["La receta es fácil. ¿Quieres probarla?","Tarif kolay. Denemek ister misin?"]],
gaps:[["¿El aceite? ___ tengo aquí.","Lo",["La","Los"],"Yağ mı? Burada, bende.","aceite eril tekil: lo."],["Las gambas están frescas, ___ compro.","las",["los","la"],"Karidesler taze, onları alıyorum.","gambas dişil çoğul: las."],["¿Quién trae los vasos? ___ trae Mei.","Los",["Las","Lo"],"Bardakları kim getiriyor? Mei getiriyor.","vasos eril çoğul: los."],["La sopa está caliente. No puedo ___.","comerla",["comerlo","la comer"],"Çorba sıcak. Yiyemiyorum.","Yalın fiilde sona yapışır: -la."]]},
{h:"Kes, koy, ekle: tú ile emir",p:"“Kes!” derken şimdiki zamanın o biçimini kullanırsın: cortar → corta, añadir → añade, freír → fríe. Sekiz kısa düzensiz vardır: pon (koy), haz (yap), ten, ven, sal, di, ve, sé. Zamir sona yapışır ve vurgu işareti gelebilir: córtalo, ponlo.",t:[["cortar","corta","kes"],["añadir","añade","ekle"],["poner","pon","koy"],["hacer","haz","yap"],["venir","ven","gel"]],ex:[["Corta el pollo y ponlo en la paella.","Tavuğu kes ve tavaya koy."],["Haz la salada, por favor.","Salatayı yap lütfen."]],
gaps:[["Kerem, ___ el ajo, por favor.","corta",["cortas","cortar"],"Kerem, sarımsağı kes lütfen.","tú emri: corta."],["___ la mesa, llegan los invitados.","Pon",["Pones","Pone"],"Masayı kur, misafirler geliyor.","Düzensiz: pon."],["¡___ aquí y prueba esto!","Ven",["Viene","Vienes"],"Buraya gel ve şunun tadına bak!","Düzensiz: ven."],["El arroz está listo. ¡___ ya!","Cómelo",["Lo come","Comerlo"],"Pilav hazır. Hemen ye!","Emirde zamir sona yapışır."],["___ un poco de agua y espera.","Añade",["Añades","Añadir"],"Biraz su ekle ve bekle.","tú emri: añade."]]}]},
c:{title:"Mutfakta",scene:"Paco söylüyor, Kerem tekrar ediyor.",b:`Corta la cebolla y ponla en el plato.|Soğanı kes ve tabağa koy.
¿Me trae otra servilleta, por favor?|Bana başka bir peçete getirir misiniz lütfen?
Quería reservar una mesa para cuatro.|Dört kişilik bir masa ayırtmak istiyorum.
Las gambas las compro en el mercado.|Karidesleri pazardan alırım.
Este plato está demasiado picante.|Bu yemek fazla acı.
De postre quiero un helado de fresa.|Tatlı olarak çilekli dondurma istiyorum.`,y:`Tuzu ekle.|Añade la sal.;Añade sal.;Echa la sal.|tú emri
Çatallar mı? Onları Mei getiriyor.|¿Los tenedores? Los trae Mei.;¿Los tenedores? Mei los trae.|eril çoğul: los
Buraya gel!|¡Ven aquí!;¡Ven aquí!|düzensiz: ven
Çorba çok lezzetli.|La sopa está muy rica.;La sopa está muy buena.|yemek: estar`},
r:{title:"Paella, Paco usulü",scene:"Paco tarifi ilk kez kâğıda döküyor. Kurallarıyla birlikte.",intro:"Tarifi oku. Ne konur, ne yapılmaz?",gloss:"judías verdes=taze fasulye;azafrán=safran;caldo=et suyu;fuego=ateş;remover=karıştırmak",text:["Paella valenciana de verdad (para cuatro personas)","Necesitas: 400 gramos de arroz, medio pollo, judías verdes, un tomate, aceite, sal y un poco de azafrán. El chorizo es para el bocadillo, no para la paella. La cebolla tampoco: el arroz queda demasiado blando.","Primero pon el aceite en la paella y enciende el fuego. Corta el pollo en trozos y fríelo despacio, veinte minutos. Después añade las judías y el tomate. Llena la paella de agua y espera media hora: ahora tienes un buen caldo. Pruébalo y pon la sal.","Echa el arroz y muévelo solo una vez. ¡Una! Luego guarda la cuchara en un cajón y dale la llave a otra persona. Dieciocho minutos después, apaga el fuego y tapa la paella con un periódico.","Descansa cinco minutos: tú y el arroz. Se come de la paella, cada uno con su cuchara. Paco"],qs:`Paella'ya ne konmaz?|Cebolla|Tomate;Pollo|La cebolla tampoco: el arroz queda demasiado blando.
Tavuk ne kadar kızarıyor?|Veinte minutos|Dieciocho minutos;Media hora|Corta el pollo en trozos y fríelo despacio, veinte minutos.
Pirinç kaç kez karıştırılır?|Una vez|Nunca;Cada cinco minutos|Echa el arroz y muévelo solo una vez.
Kaşığı neden çekmeceye koymak gerekiyor?|Tekrar karıştırmamak için|Temiz kalması için;Kaybolmaması için|Luego guarda la cuchara en un cajón y dale la llave a otra persona.
Sonunda tavanın üstü neyle örtülüyor?|Con un periódico|Con un plato;Con una servilleta|tapa la paella con un periódico`},
l:{title:"Deneme yemeği",scene:"Pazar. Teras dolu, tava kocaman, Paco terli.",lines:`Paco m2: Kerem, ¿tienes el arroz?|Kerem, pirinç sende mi?
Kerem m: Sí, lo tengo aquí. ¿Lo echo ya?|Evet, burada. Dökeyim mi?
Paco m2: Todavía no. Prueba el caldo primero.|Daha değil. Önce suyun tadına bak.
Kerem m: Mmm… está bastante soso. ¿Pongo un poco de picante?|Hımm… oldukça tuzsuz. Biraz acı koyayım mı?
Paco m2: ¿Picante? ¡Sal de mi cocina!|Acı mı? Çık mutfağımdan!
Alba f: Hola, Paco. ¿Y los platos? Somos once.|Merhaba Paco. Tabaklar? On bir kişiyiz.
Paco m2: No necesitamos platos. Trae las cucharas, están arriba.|Tabağa gerek yok. Kaşıkları getir, yukarıdalar.
Alba f: Vale. ¿Y para la boda? ¡Somos doscientos!|Tamam. Ya düğün için? İki yüz kişiyiz!
Paco m2: Para la boda necesito diez paellas y diez ayudantes. Y un hotel para el loro.|Düğün için on tava ve on yardımcı lazım. Bir de papağan için otel.`,qs:`Kerem ne eklemek istiyor?|Picante|Sal;Azafrán|3
Bugün kaç kişiler?|Once|Doscientos;Cuatro|5
Paco'nun neye ihtiyacı yok?|Platos|Cucharas;Arroz|6
Kaşıklar nerede?|Arriba|En el patio;En el cajón|6
Düğün için kaç yardımcı lazım?|Diez|Once;Dos|8`},
s:{title:"Lokantada",scene:"Bir restorandasın. Garson geliyor.",rep:`Quería reservar una mesa para dos.|İki kişilik bir masa ayırtmak istiyorum.
¿Me trae un cuchillo, por favor?|Bana bir bıçak getirir misiniz lütfen?
La carne está demasiado salada.|Et fazla tuzlu.
Corta el pan y ponlo en la mesa.|Ekmeği kes ve masaya koy.
¿Qué hay de postre?|Tatlı olarak ne var?`,me:"Müşteri",other:"Garson",g:"m",role:`¡Buenas noches! ¿Qué va a pedir?|De primero, una ensalada.|Başlangıç olarak bir salata istediğini söyle.
Muy bien. ¿Y de segundo?|¿El pescado es picante?|Balığın acı olup olmadığını sor.
No, lleva solo limón.|Entonces quiero el pescado.|O zaman balığı istediğini söyle.
¿Para beber?|Una botella de agua, por favor.|Bir şişe su iste.
¿Todo bien, señor?|Sí, pero ¿me trae otro tenedor?|Evet de, ama başka bir çatal getirmesini rica et.`,own:["Bildiğin bir yemeği tarif et. Yaklaşık 45 saniye konuş ve bunları söyle:",["Yemeğin adı ve kaç kişilik olduğu","Malzemeler ve miktarları","İlk yapılacak iş","Sonraki adımlar","Bir püf noktası"],["Os explico cómo se hace …","Necesitas …","Primero corta …","Después añade …","Un consejo: …"],"Os explico cómo se hace la sopa de lentejas para cuatro personas. Necesitas dos tazas de lentejas, una cebolla, aceite y un limón. Primero corta la cebolla y fríela despacio. Después añade las lentejas y el agua. Espera media hora. Al final pon la sal y el limón. Un consejo: pruébala antes de servirla."]},
y:{title:"Tarifini gönder",scene:"Mei herkesten kolay bir tarif topluyor.",order:["¡Hola, Mei!","Te mando la receta de mi ensalada.","Corta tres tomates y una cebolla pequeña.","Añade aceite, limón y un poco de sal.","Ponla en la nevera diez minutos. ¿Te gusta el ajo?","Iván"],task:"Şimdi kendi tarifini yaz. En az 5 cümle, 45 kelime civarı.",points:["Selam ver, yemeğin adını yaz","Malzemeleri yaz","En az üç adım yaz (corta, añade, pon …)","lo, la, los, las kullan","Bir soru sor"],starts:["¡Hola, Mei!","Te mando la receta de …","Necesitas …","Corta …","Después …"],must:[["corta|a[ñn]ade|\\bpon|fr[ií]e|echa|mezcla|\\bhaz","Emir kipi kullandın"],["\\b(lo|la|los|las) \\w+|\\w+(lo|la|los|las)\\b","lo, la, los, las kullandın"]],sample:"¡Hola, Mei!\n\nTe mando la receta de mis huevos con tomate. Necesitas tres huevos, dos tomates, una cebolla y un poco de mantequilla. Primero corta la cebolla y fríela despacio. Después añade los tomates y espera diez minutos. Al final pon los huevos y muévelos solo una vez. ¡Cómelos calientes, con mucho pan!\n\n¿Te gusta el picante?\n\nDeniz"},
t:{scene:"Tavada tek pirinç kalmadı. Paco ağlamıyor, “soğan yüzünden” diyor.",r:`Menú del día: sopa de verduras, pollo con patatas, agua y café. 14 euros. El postre no está incluido.|Fiyata ne dâhil değil?|El postre|El café;El agua
Lava las gambas, pero no las cortes. Ponlas en el aceite caliente con ajo y espera dos minutos.|Karidesler ne kadar pişiyor?|Dos minutos|Diez minutos;Veinte minutos
La mesa está reservada para las nueve. Si llegamos después de las nueve y cuarto, la pierden.|Kaçtan sonra masa kaybediliyor?|De las 9.15|De las 9.00;De las 9.45`,l:`f: ¿Cuántas botellas compramos? ~m: Cuatro, somos diez.|Kaç şişe alıyorlar?|Cuatro|Diez;Dos
m2: ¿Cómo está la carne? ~f: Rica, pero un poco dura.|Etin sorunu ne?|Sert|Çiğ;Acı
f2: ¿Dejamos propina? ~m: Ya la he dejado, está en el plato.|Bahşiş nerede?|Tabakta|Garsonda;Kasada`,y:`Ekmeği kes.|Corta el pan.
Bardaklar mı? Onları ben getiriyorum.|¿Los vasos? Los traigo yo.;¿Los vasos? Yo los traigo.
Çorba fazla acı.|La sopa está demasiado picante.;La sopa es demasiado picante.`,s:`Tatlı olarak ne olduğunu sor.|¿Qué hay de postre?;¿Qué tienen de postre?
Başka bir bardak iste.|¿Me trae otro vaso?;¿Me trae otro vaso, por favor?;Otro vaso, por favor.
Bir arkadaşını yanına çağır ve tadına bakmasını söyle.|¡Ven y prueba esto!;Ven y prueba.;¡Ven y pruébalo!;Ven y prueba esto.`}});
