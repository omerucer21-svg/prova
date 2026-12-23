K({k:"time",name:"Sayılar ve saat",story:"İspanya'da öğle yemeği ikide, akşam yemeği dokuzda. Kerem bir hafta boyunca hep aç geziyor ve hep yanlış saatte geliyor. Bu konuda saymayı, saati ve gününü söylemeyi öğreneceksin.",
can:["Kısa bir günlük programı anlarsın.","Buluşma saatini konuşan iki kişiyi anlarsın.","Saati sorar ve bir buluşma ayarlarsın.","Bir gününü kısaca yazarsın."],
w:`Birden on ikiye|Paco duvar saatini kuruyor.
uno|bir|El número es el uno.|Numara bir.
dos|iki|Tengo dos amigos aquí.|Burada iki arkadaşım var.
tres|üç|Tres cafés, por favor.|Üç kahve lütfen.
cuatro|dört|Hay cuatro sillas.|Dört sandalye var.
cinco|beş|Son las cinco.|Saat beş.
seis|altı|La clase es a las seis.|Ders altıda.
siete|yedi|Paco desayuna a las siete.|Paco yedide kahvaltı ediyor.
ocho|sekiz|Trabajo ocho horas.|Sekiz saat çalışıyorum.
nueve|dokuz|Cenamos a las nueve.|Dokuzda akşam yemeği yiyoruz.
diez|on|Un momento, diez minutos.|Bir saniye, on dakika.
once|on bir|Lucía estudia hasta las once.|Lucía on bire kadar ders çalışıyor.
doce|on iki|Un año tiene doce meses.|Bir yılda on iki ay var.

Saat kaç?|Kerem mutfakta, saat bir. Kimse yok.
la hora|saat (vakit)|¿Qué hora es?|Saat kaç?
el minuto|dakika|Un minuto, por favor.|Bir dakika lütfen.
el mediodía|öğlen|Al mediodía hace calor.|Öğlen hava sıcak olur.
medio|yarım|Quería medio kilo de tomates.|Yarım kilo domates rica ederim.
quince|on beş|El bus llega en quince minutos.|Otobüs on beş dakikaya geliyor.
veinte|yirmi|Son las dos y veinte.|Saat ikiyi yirmi geçiyor.
treinta|otuz|La clase tiene treinta minutos.|Ders otuz dakika.
el reloj|saat (alet)|El reloj de Paco es viejo.|Paco'nun saati eski.
ahora|şimdi|Ahora estoy en casa.|Şimdi evdeyim.
temprano|erken|Paco se levanta temprano.|Paco erken kalkar.
cuándo|ne zaman|¿Cuándo es la fiesta?|Parti ne zaman?
empezar|başlamak|¿Cuándo quieres empezar?|Ne zaman başlamak istersin?
terminar|bitirmek, bitmek|Quiero terminar a las seis.|Altıda bitirmek istiyorum.

Sabahtan geceye|Kerem'in yeni saatleri.
la mañana|sabah|Es una mañana bonita.|Güzel bir sabah.
la tarde|öğleden sonra|Por la tarde trabajo.|Öğleden sonra çalışıyorum.
la noche|gece|Por la noche ceno con Paco.|Gece Paco'yla yemek yerim.
hoy|bugün|Hoy no trabajo.|Bugün çalışmıyorum.
mañana|yarın|Mañana tengo clase.|Yarın dersim var.
tarde|geç|Es tarde, voy a casa.|Geç oldu, eve gidiyorum.
antes|önce|Yo llego antes.|Ben önce varıyorum.
después|sonra|Primero como, después estudio.|Önce yemek yerim, sonra ders çalışırım.
siempre|her zaman|Lucía siempre estudia.|Lucía hep ders çalışıyor.
hasta|-e kadar|Trabajo hasta las ocho.|Sekize kadar çalışıyorum.
hablar|konuşmak|Quiero hablar español.|İspanyolca konuşmak istiyorum.`,
g:{title:"Saat ve -ar fiilleri",scene:"Kerem haftasını planlıyor.",rules:[
{h:"Saat üç, saat üçte: son las, a las",p:"Saat kaç? ¿Qué hora es? diye sorulur. Cevap son las + sayı; yalnız bir için es la una. “Saat kaçta?” ¿A qué hora?, cevap a las + sayı. Buçuk y media, çeyrek geçe y cuarto, kala menos.",t:[["Son las tres.","","Saat üç."],["Es la una.","","Saat bir."],["Son las tres y media.","","Saat üç buçuk."],["Son las tres menos diez.","","Saat üçe on var."],["a las tres","","saat üçte"]],ex:[["¿Qué hora es? Son las ocho.","Saat kaç? Saat sekiz."],["¿A qué hora comemos? A las dos.","Kaçta yemek yiyoruz? İkide."]],
gaps:[["___ las cinco.","Son",["Es","A"],"Saat beş.","Birden büyük saatler: son las."],["___ la una.","Es",["Son","Está"],"Saat bir.","Yalnız “bir” için es la una."],["La clase empieza ___ las ocho.","a",["en","son"],"Ders sekizde başlıyor.","Saat …de = a las."],["Son las dos y ___.","media",["medio","mitad"],"Saat iki buçuk.","Buçuk = y media."],["Son las cuatro ___ diez.","menos",["y","antes"],"Saat dörde on var.","Kala = menos."]]},
{h:"Her günkü işler: -ar fiilleri",p:"trabajar, hablar, estudiar, cenar gibi fiillerde -ar atılır, kişinin eki gelir. İspanyolcanın en kalabalık fiil grubu budur. Günün bölümü por ile söylenir: por la mañana.",t:[["(yo) trabajo","","çalışıyorum"],["(tú) trabajas","","çalışıyorsun"],["(él / ella) trabaja","","çalışıyor"],["(nosotros) trabajamos","","çalışıyoruz"],["(ellos) trabajan","","çalışıyorlar"]],ex:[["Lucía estudia por la noche.","Lucía gece ders çalışıyor."],["¿Hablas español?","İspanyolca konuşuyor musun?"]],
gaps:[["Yo ___ por la mañana.","trabajo",["trabaja","trabajas"],"Sabahları çalışıyorum.","Yo: -o."],["Lucía ___ derecho.","estudia",["estudio","estudian"],"Lucía hukuk okuyor.","Ella: -a."],["¿Tú ___ turco?","hablas",["habla","hablo"],"Türkçe konuşuyor musun?","Tú: -as."],["Nosotros ___ a las nueve.","cenamos",["cenan","cena"],"Dokuzda akşam yemeği yiyoruz.","Nosotros: -amos."]]}]},
c:{title:"Saat kaçta?",scene:"Kerem ve Mei buluşma ayarlıyor.",b:`Son las siete y media.|Saat yedi buçuk.
La clase empieza a las nueve.|Ders dokuzda başlıyor.
Por la mañana tomo un café.|Sabahları bir kahve içerim.
¿A qué hora cenamos?|Saat kaçta akşam yemeği yiyoruz?
Hoy trabajo hasta las seis.|Bugün altıya kadar çalışıyorum.
Mañana tengo clase.|Yarın dersim var.`,y:`Saat kaç?|¿Qué hora es?|¿Qué hora …?
Saat dört.|Son las cuatro.|Son las …
Ders sekizde başlıyor.|La clase empieza a las ocho.|…de = a las
Gece ders çalışıyorum.|Por la noche estudio.;Estudio por la noche.|yo: -o`},
r:{title:"Mei'nin günü",scene:"Mei Kerem'e gününü yazmış. Bir boşluk bulacaklar.",intro:"Bir mesaj okuyorsun. Önce bir kez baştan sona oku.",gloss:"me levanto=kalkıyorum;tienda=dükkân;libre=boş, müsait;en cambio=ise, oysa;si=eğer",text:["¡Hola, Kerem!","Hoy es un día largo. Me levanto a las siete y desayuno un té con pan. La clase empieza a las nueve y termina a la una.","Después como en casa. Por la tarde trabajo en una tienda, de cuatro a ocho y media.","Por la noche estoy libre. ¿Cenamos a las nueve? ¿O es tarde para ti? Mañana, en cambio, trabajo por la mañana.","Mei"],qs:`Mei kaçta kalkıyor?|A las siete|A las nueve;A la una|Me levanto a las siete y desayuno un té con pan.
Ders ne zaman bitiyor?|A la una|A las nueve;A las cuatro|La clase empieza a las nueve y termina a la una.
Mei öğleden sonra ne yapıyor?|Trabaja.|Estudia.;Cocina.|Por la tarde trabajo en una tienda, de cuatro a ocho y media.
Mei ne zaman müsait?|Por la noche|Por la mañana;Por la tarde|Por la noche estoy libre.
Mei yarın ne zaman çalışıyor?|Por la mañana|Por la noche;Por la tarde|Mañana, en cambio, trabajo por la mañana.`},
l:{title:"Kahve ne zaman?",scene:"Kerem Mei'yi arıyor.",lines:`Mei f2: ¿Sí? ¡Hola, Kerem!|Alo? Merhaba Kerem!
Kerem m: ¡Hola, Mei! ¿Qué hora es ahora?|Merhaba Mei! Şimdi saat kaç?
Mei f2: Son las cinco y cuarto.|Beşi çeyrek geçiyor.
Kerem m: ¿Tomamos un café a las ocho?|Sekizde kahve içelim mi?
Mei f2: No, hoy trabajo hasta las ocho y media.|Hayır, bugün sekiz buçuğa kadar çalışıyorum.
Kerem m: ¿Y a las nueve?|Peki dokuzda?
Mei f2: Sí, pero a las nueve la gente cena. ¡No toma café!|Evet ama dokuzda insanlar yemek yer. Kahve içmez!
Kerem m: ¡Es verdad! Entonces cenamos. ¿Dónde?|Doğru! O zaman yemek yiyelim. Nerede?
Mei f2: En el bar de la plaza, a las nueve y diez.|Meydandaki barda, dokuzu on geçe.
Kerem m: Vale. ¡Hasta luego!|Tamam. Görüşürüz!`,qs:`Şimdi saat kaç?|5:15|5:30;4:45|2
Mei kaça kadar çalışıyor?|Hasta las 8:30|Hasta las 8:00;Hasta las 9:00|4
Dokuzda insanlar ne yapar?|Cenan.|Toman café.;Trabajan.|6
Nerede buluşuyorlar?|En el bar|En casa de Mei;En la tienda|8
Kaçta buluşuyorlar?|A las 9:10|A las 9:00;A las 8:50|8`},
s:{title:"Buluşma ayarla",scene:"Bir arkadaşınla kahve içmek istiyorsun.",rep:`¿Qué hora es?|Saat kaç?
Son las cuatro y media.|Saat dört buçuk.
¿A qué hora empieza la película?|Film saat kaçta başlıyor?
A las ocho está bien.|Sekiz olur.
Mañana trabajo hasta las seis.|Yarın altıya kadar çalışıyorum.`,me:"Sen",other:"Diego",g:"m2",role:`¿Tomamos un café mañana?|Sí, ¿a qué hora?|Evet de, saat kaçta olduğunu sor.
¿A las cuatro?|No, trabajo hasta las cinco.|Hayır de, beşe kadar çalıştığını söyle.
¿Entonces a las seis?|Sí, a las seis está bien.|Evet de, altının uygun olduğunu söyle.
¿En el bar de la plaza?|Vale. ¡Hasta mañana!|Tamam de, yarın görüşürüz de.
Oye, ¿qué hora es ahora?|Son las tres y media.|Saatin üç buçuk olduğunu söyle.`,own:["Bir gününü anlat. Yaklaşık 30 saniye konuş ve bunları söyle:",["Sabah ne yaptığın","Saat kaçta başladığın","Öğleden sonra ne yaptığın","Gece ne yaptığın"],["Por la mañana …","Empiezo a las …","Por la tarde …","Por la noche …","Después …"],"Por la mañana desayuno a las ocho y tomo un té. Empiezo a trabajar a las nueve. Al mediodía como un bocadillo. Por la tarde trabajo hasta las cinco. Por la noche ceno en casa y hablo con mi madre."]},
y:{title:"Bir günün",scene:"Öğretmen ödev verdi: “Mi día.”",order:["¡Hola, Lucía!","Hoy tengo clase a las nueve.","Al mediodía como con Mei.","Por la tarde estudio en casa.","Por la noche cocino yo. ¿A qué hora cenamos?","Kerem"],task:"Şimdi kendi gününü yaz. En az 5 cümle, 30 kelime civarı.",points:["Selam ver","Sabah ne yaptığını yaz","En az iki saat yaz","Gece ne yaptığını yaz","Bir soru sor"],starts:["¡Hola, Lucía!","Por la mañana …","A las nueve …","Por la tarde …","Por la noche …"],must:[["\\ba las?\\b|mediod","Saat yazdın"],["mañana|manana|tarde|noche","Günün bölümlerini yazdın"]],sample:"¡Hola, Lucía!\n\nPor la mañana desayuno a las siete y media. A las nueve empiezo a trabajar. Al mediodía como con una amiga. Por la tarde trabajo hasta las cinco. Por la noche estudio español y ceno a las ocho.\n\n¿Y tú? ¿A qué hora terminas hoy?\n\nDeniz"},
t:{scene:"Kerem artık ikide acıkıyor.",r:`El curso empieza a las diez y termina a la una.|Kurs kaçta bitiyor?|A la una|A las diez;Al mediodía
La farmacia abre por la mañana a las nueve y media.|Eczane kaçta açılıyor?|A las 9:30|A las 9:00;A las 10:30
Primero estudio, después ceno con Paco.|Önce ne yapıyor?|Estudia.|Cena.;Trabaja.`,l:`f: Perdón, ¿qué hora es? ~m: Son las diez menos diez.|Saat kaç?|9:50|10:10;9:10
m: ¿Trabajas mañana? ~f: Sí, pero solo por la tarde.|Kadın yarın ne zaman çalışıyor?|Öğleden sonra|Sabah;Gece
f: ¿La película empieza a las nueve? ~m2: No, a las ocho y media.|Film kaçta?|8:30|9:00;9:30`,y:`Saat dokuz.|Son las nueve.
Bugün çalışıyorum.|Hoy trabajo.;Trabajo hoy.
Dokuzda akşam yemeği yiyoruz.|Cenamos a las nueve.;A las nueve cenamos.`,s:`Saati sor.|¿Qué hora es?
Saatin üç olduğunu söyle.|Son las tres.
Dersin kaçta başladığını sor.|¿A qué hora empieza la clase?`}});
