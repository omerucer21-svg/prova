K({k:"school",name:"Okul ve öğrenmek",story:"Kerem'in resmî bir diplomaya ihtiyacı var. Yirmi sekiz yaşında yeniden okul sırasına oturuyor: makas kolay, ama yazılı sınavda “kimya” var! Bu konuda okul geçmişini, ne zamandır çalıştığını ve nedenleri anlatmayı öğreneceksin.",
can:["Bir kurs duyurusunu ve okul anısını anlarsın.","Ders sırasında yapılan açıklamaları anlarsın.","Eğitimini anlatır, anlamadığını sorarsın.","Öğrendiğin zor bir şeyi yazarsın."],
w:`Okul yılları|Kayıt formu her şeyi soruyor, ilkokulu bile.
el instituto|lise; enstitü|Mi hermana va al instituto.|Kız kardeşim liseye gidiyor.
la asignatura|ders (konu)|¿Cuál era tu asignatura favorita?|En sevdiğin ders hangisiydi?
las matemáticas|matematik|Las matemáticas eran mi pesadilla.|Matematik benim kâbusumdu.
la historia|tarih; hikâye|En historia siempre sacaba buenas notas.|Tarihten hep iyi not alırdım.
la nota|not|La nota final es un ocho.|Son not sekiz.
aprobar|(sınavı) geçmek|Quiero aprobar a la primera.|İlk seferde geçmek istiyorum.
suspender|(sınavdan) kalmak|Tengo miedo de suspender.|Kalmaktan korkuyorum.
la carrera|üniversite bölümü; yarış; kariyer|La carrera de derecho dura cuatro años.|Hukuk bölümü dört yıl sürüyor.
el título|diploma; başlık|Necesito el título en junio.|Diplomaya haziranda ihtiyacım var.
la beca|burs|Mei tiene una beca.|Mei'nin bursu var.
matricularse|kaydolmak|Para matricularse hay que traer una foto.|Kaydolmak için fotoğraf getirmek gerekiyor.

Sınıfta|Kimya öğretmeni hızlı yazıyor, daha da hızlı siliyor.
el aula|sınıf (oda)|El aula está en la segunda planta.|Sınıf ikinci katta.
la pizarra|tahta|El profesor escribe en la pizarra.|Öğretmen tahtaya yazıyor.
la gramática|dil bilgisi|La gramática española es bonita.|İspanyolca dil bilgisi güzeldir.
el ejercicio|alıştırma; egzersiz|El ejercicio cinco es difícil.|Beşinci alıştırma zor.
el error|hata|Cometí un error tonto.|Aptalca bir hata yaptım.
corregir|düzeltmek|¿Me puedes corregir esta frase?|Bu cümleyi düzeltir misin?
explicar|açıklamak|¿Puede explicar eso otra vez?|Bunu bir daha açıklar mısınız?
repetir|tekrar etmek|Tengo que repetir el examen.|Sınavı tekrarlamam gerekiyor.
el diccionario|sözlük|No está en el diccionario.|Sözlükte yok.
el significado|anlam|No sé el significado de esta palabra.|Bu kelimenin anlamını bilmiyorum.
significar|anlamına gelmek|¿Qué puede significar eso?|Bu ne anlama gelebilir?

Akılda tutmak|Lucía kartlar hazırlıyor, Capitán onları ezberliyor.
recordar|hatırlamak|No puedo recordar esta fórmula.|Bu formülü hatırlayamıyorum.
olvidar|unutmak|Es fácil olvidar los nombres.|İsimleri unutmak kolaydır.
practicar|pratik yapmak|Hay que practicar cada día.|Her gün pratik yapmak gerekir.
traducir|çevirmek (dil)|¿Puedes traducir este texto?|Bu metni çevirebilir misin?
enseñar|öğretmek; göstermek|Paco me quiere enseñar a cocinar.|Paco bana yemek yapmayı öğretmek istiyor.
intentar|denemek, çalışmak|Voy a intentar otra vez.|Bir daha deneyeceğim.
conseguir|başarmak, elde etmek|Con trabajo lo puedes conseguir.|Çalışarak bunu başarabilirsin.
aunque|-e rağmen, … olsa da|Estudio, aunque estoy cansado.|Yorgun olsam da çalışıyorum.
por ejemplo|örneğin|Me gustan los idiomas, por ejemplo el turco.|Dilleri severim, örneğin Türkçeyi.`,
g:{title:"hace … que, llevo … ve porque, aunque",scene:"Kerem sınıf arkadaşlarına kendini anlatıyor.",rules:[
{h:"Ne zamandır: hace … que, desde hace, llevo",p:"Hâlâ süren bir iş için üç yol vardır ve hepsi şimdiki zamanla kurulur: Hace dos años que estudio español = Estudio español desde hace dos años = Llevo dos años estudiando español. llevar'dan sonra fiil -ando ya da -iendo ile biter. Başlangıç noktası için yalnız desde: desde 2024, desde enero.",t:[["Hace un año que vivo aquí.","Bir yıldır burada yaşıyorum."],["Vivo aquí desde hace un año.","Bir yıldır burada yaşıyorum."],["Llevo un año viviendo aquí.","Bir yıldır burada yaşıyorum."],["Vivo aquí desde enero.","Ocaktan beri burada yaşıyorum."]],ex:[["¿Cuánto tiempo hace que estudias español?","Ne zamandır İspanyolca çalışıyorsun?"],["Llevo tres horas haciendo ejercicios.","Üç saattir alıştırma yapıyorum."]],
gaps:[["___ dos meses que voy a esta escuela.","Hace",["Desde","Llevo"],"İki aydır bu okula gidiyorum.","hace + süre + que."],["Estudio química desde ___ una semana.","hace",["lleva","que"],"Bir haftadır kimya çalışıyorum.","desde hace + süre."],["Mei ___ un año estudiando medicina.","lleva",["llevo","hace"],"Mei bir yıldır tıp okuyor.","ella: lleva + süre + -ando."],["Trabajo aquí ___ enero.","desde",["hace","desde hace"],"Ocaktan beri burada çalışıyorum.","Başlangıç noktası: desde."],["Llevamos dos horas ___ al profesor.","esperando",["esperar","esperamos"],"İki saattir öğretmeni bekliyoruz.","llevar + süre + -ando."]]},
{h:"Çünkü, bu yüzden, olsa da: porque, por eso, aunque",p:"Nedeni porque ile ortada, como ile başta söylersin: Como llovía, me quedé en casa. Sonuç için por eso: Llovía, por eso me quedé en casa. Beklenenin tersi için aunque: Aunque llovía, salí. aunque cümlenin başında da ortasında da olabilir.",t:[["No fui porque llovía.","Gitmedim çünkü yağmur yağıyordu."],["Como llovía, no fui.","Yağmur yağdığı için gitmedim."],["Llovía, por eso no fui.","Yağmur yağıyordu, bu yüzden gitmedim."],["Aunque llovía, fui.","Yağmur yağdığı hâlde gittim."]],ex:[["Aunque es difícil, me gusta.","Zor olsa da hoşuma gidiyor."],["No entendí el texto, por eso lo traduje.","Metni anlamadım, bu yüzden çevirdim."]],
gaps:[["___ estudié mucho, suspendí el examen.","Aunque",["Porque","Por eso"],"Çok çalıştığım hâlde sınavdan kaldım.","Beklenenin tersi: aunque."],["No hice los ejercicios ___ estaba enfermo.","porque",["por eso","aunque"],"Alıştırmaları yapmadım çünkü hastaydım.","Neden ortada: porque."],["Mei tenía una beca, ___ no pagó la matrícula.","por eso",["porque","como"],"Mei'nin bursu vardı, bu yüzden kayıt parası ödemedi.","Sonuç: por eso."],["___ el aula estaba cerrada, esperamos en el pasillo.","Como",["Por eso","Aunque"],"Sınıf kapalı olduğu için koridorda bekledik.","Neden başta: como."]]}]},
c:{title:"Neden öğreniyorsun?",scene:"İlk ders, herkes kendini tanıtıyor.",b:`Hace seis meses que estudio química.|Altı aydır kimya çalışıyorum.
Llevo dos años viviendo en España.|İki yıldır İspanya'da yaşıyorum.
¿Puede repetir la última frase, por favor?|Son cümleyi tekrar eder misiniz lütfen?
Aunque estoy cansado, voy a clase.|Yorgun olsam da derse gidiyorum.
¿Qué significa esta palabra en turco?|Bu kelime Türkçede ne anlama geliyor?
En el instituto odiaba las matemáticas.|Lisede matematikten nefret ederdim.`,y:`Sınavı geçtim!|¡Aprobé el examen!;¡He aprobado el examen!;Aprobé el examen.;He aprobado el examen.|aprobar
Bir yıldır İspanyolca çalışıyorum.|Hace un año que estudio español.;Estudio español desde hace un año.;Llevo un año estudiando español.|hace … que
Hasta olduğum için gelmedim.|No vine porque estaba enfermo.;No vine porque estaba enferma.;Como estaba enfermo, no vine.;Como estaba enferma, no vine.;No he venido porque estaba enfermo.;No he venido porque estaba enferma.|porque / como
Bu ne anlama geliyor?|¿Qué significa esto?;¿Qué significa eso?;¿Esto qué significa?|significar`},
r:{title:"Akşam kursu",scene:"Kerem kursun duyurusunu ve eski bir öğrencinin yazısını okuyor.",intro:"Duyuruyu ve Rosa'nın yazısını oku.",gloss:"tinte=saç boyası;pelucas=peruklar;prácticas=uygulama;plazas=kontenjan;pesadilla=kâbus",text:["Escuela de Peluquería Turia. Título oficial en cuatro meses: clases los lunes y miércoles, de 20.30 a 22.30. La matrícula cuesta 240 euros y hay becas para personas en paro. Como solo hay quince plazas, es mejor matricularse antes del 20 de febrero.","El examen tiene dos partes. En la práctica se corta el pelo a una persona real en cuarenta minutos. En la escrita hay preguntas de higiene y de química, por ejemplo: ¿qué hay dentro de un tinte? Quien suspende una parte puede repetirla en septiembre.","Opinión de Rosa, 45 años: “Llevaba veinte años cortando el pelo en mi pueblo sin ningún título. Aunque sabía hacerlo todo, suspendí la parte escrita dos veces. ¡La química era mi pesadilla! Al final mi hija me enseñó un truco: pegar las fórmulas en el espejo del baño. A la tercera saqué un nueve. Nunca es tarde, solo es de noche.”"],qs:`Dersler haftada kaç kez?|Dos veces|Cuatro veces;Una vez|clases los lunes y miércoles, de 20.30 a 22.30
Kimler burs alabiliyor?|İşsizler|Öğrenciler;Yabancılar|hay becas para personas en paro
Uygulama sınavında ne yapılıyor?|Se corta el pelo.|Se escribe un texto.;Se prepara un tinte.|En la práctica se corta el pelo a una persona real en cuarenta minutos.
Rosa hangi bölümden iki kez kaldı?|De la escrita|De la práctica;De las dos|suspendí la parte escrita dos veces
Kızının püf noktası neydi?|Formülleri aynaya yapıştırmak|Formülleri her gün tekrar etmek;Sözlük kullanmak|pegar las fórmulas en el espejo del baño`},
l:{title:"Kimya dersi",scene:"Mutfak masası kartlarla dolu. Lucía öğretmen, Capitán sınıfın en iyisi.",lines:`Lucía f: Venga, otra vez. ¿Qué es el H2O2?|Hadi, bir daha. H2O2 nedir?
Kerem m: Agua… con mucho agua.|Su… çok sulu.
Capitán m2: ¡Agua oxigenada!|Oksijenli su!
Lucía f: ¡Muy bien, Capitán! Kerem, llevamos dos horas practicando.|Aferin Capitán! Kerem, iki saattir çalışıyoruz.
Kerem m: Aunque lo leo diez veces, lo olvido.|On kez okusam da unutuyorum.
Lucía f: Porque solo lees. Tienes que escribirlo.|Çünkü yalnız okuyorsun. Yazman gerekiyor.
Kerem m: En el instituto tampoco entendía la química. Saqué un dos.|Lisede de kimyayı anlamazdım. İki almıştım.
Lucía f: ¿Un dos? Bueno… ¿y si pegamos las fórmulas en el espejo?|İki mi? Peki… formülleri aynaya yapıştırsak?
Kerem m: Es una idea buenísima. ¡Yo paso el día delante de un espejo!|Harika fikir. Ben bütün günü ayna karşısında geçiriyorum!`,qs:`Doğru cevabı kim veriyor?|Capitán|Kerem;Lucía|2
Ne zamandır çalışıyorlar?|Desde hace dos horas|Desde hace diez minutos;Desde ayer|3
Lucía'ya göre Kerem neden unutuyor?|Yalnız okuyor|Az uyuyor;Kitabı kötü|5
Kerem lisede kimyadan kaç almış?|Un dos|Un diez;Un cinco|6
Formülleri nereye yapıştıracaklar?|En el espejo|En la jaula;En la puerta|7`},
s:{title:"Derste sor",scene:"Kursa kaydolmak istiyorsun, sekreter soruyor.",rep:`Hace un año que estudio español.|Bir yıldır İspanyolca çalışıyorum.
¿Puede explicarlo otra vez?|Bunu bir daha açıklar mısınız?
No recuerdo el significado.|Anlamını hatırlamıyorum.
Aunque trabajo, quiero estudiar.|Çalışsam da okumak istiyorum.
Quería matricularme en el curso.|Kursa kaydolmak istiyorum.`,me:"Öğrenci",other:"Sekreter",g:"m2",role:`¡Buenas tardes! ¿Qué desea?|Quería matricularme en el curso de español.|İspanyolca kursuna kaydolmak istediğini söyle.
¿Cuánto tiempo hace que estudia español?|Hace un año que lo estudio.|Bir yıldır çalıştığını söyle.
¿Y por qué quiere seguir?|Porque no entiendo las películas.|Filmleri anlamadığın için olduğunu söyle.
¿Puede venir por la mañana?|No, trabajo por la mañana, por eso prefiero la tarde.|Hayır de, sabah çalıştığını, bu yüzden öğleden sonrayı tercih ettiğini söyle.
Muy bien. Firme aquí.|De acuerdo. ¿Cuánto cuesta la matrícula?|Tamam de, kaydın ne kadar olduğunu sor.`,own:["Okul yıllarını ya da öğrendiğin zor bir şeyi anlat. Yaklaşık 45 saniye konuş ve bunları söyle:",["Nerede okuduğun","Sevdiğin ve sevmediğin ders","Bir sınav anın (aprobé, suspendí)","Kimin yardım ettiği","Şimdi ne zamandır neyi öğrendiğin"],["Estudié en …","Mi asignatura favorita era …","Una vez suspendí …","… me ayudó a …","Hace … que …"],"Estudié en un instituto de Ankara. Mi asignatura favorita era historia, porque el profesor contaba las cosas como una película. En cambio, no entendía las matemáticas y una vez suspendí con un uno. Mi tía me ayudó todo el verano y en septiembre aprobé. Ahora llevo seis meses aprendiendo a tocar la guitarra."]},
y:{title:"Bir şey öğrendim",scene:"Kurs, öğrencilerin hikâyelerini duvara asıyor.",order:["¡Hola a todos! Me llamo Kerem.","Hace tres meses que estudio en esta escuela.","Al principio suspendía todos los ejercicios de química.","Aunque era difícil, mi amiga y su loro me ayudaron cada noche.","¿Y vosotros? ¿Cuál es vuestra asignatura favorita?","Kerem"],task:"Öğrendiğin zor bir şeyi yaz. En az 5 cümle, 45 kelime civarı.",points:["Ne öğrendiğini ve ne zamandır çalıştığını yaz","Neden başladığını yaz (porque …)","Başta neyin zor olduğunu yaz","aunque ile bir cümle kur","Okurlara bir soru"],starts:["¡Hola a todos!","Hace … que …","Al principio …","Aunque …, …","¿Y vosotros, …?"],must:[["hace|llevo","Süreyi yazdın (hace, llevo)"],["aunque|porque|por eso|como","Neden ya da karşıtlık yazdın"]],sample:"¡Hola a todos!\n\nHace dos años que aprendo a nadar. Empecé porque tenía miedo del agua y quería ir a la playa con mis hijos. Al principio no podía poner la cabeza dentro. Aunque me daba vergüenza, iba a la piscina cada mañana. Una señora de setenta años me ayudó mucho. ¡Ahora nado media hora sin parar!\n\n¿Y vosotros? ¿Qué habéis aprendido de adultos?\n\nDeniz"},
t:{scene:"Uygulama: dokuz. Yazılı: yedi. Aynanın üstünde son bir formül kaldı.",r:`Durante los exámenes la biblioteca estará abierta hasta las doce de la noche. No se puede comer, pero sí beber agua.|Kütüphanede ne yasak?|Comer|Beber agua;Estudiar de noche
Como el profesor de matemáticas está enfermo, hoy a cuarta hora tenéis historia.|Dördüncü saatte hangi ders var?|Historia|Matemáticas;Ninguna
Intenté traducir la carta sin ayuda, pero hay tres palabras que no están en el diccionario.|Bu kişinin sorunu ne?|Üç kelimeyi bulamıyor|Sözlüğü yok;Yazdığı mektup kayboldu`,l:`f: ¿Has aprobado? ~m: El escrito sí, el oral no. Tengo que repetirlo en septiembre.|Adam neyi tekrar edecek?|El oral|El escrito;Todo
m2: ¿Cuánto tiempo llevas estudiando? ~f: Tres horas. ¡Y todavía estoy en la página diez!|Kadın kaç saattir çalışıyor?|Tres|Diez;Dos
f2: ¿Qué nota sacaste en historia? ~m: Un ocho, aunque no estudié casi nada.|Adam tarihten kaç almış?|Un ocho|Un seis;Un dos`,y:`Bu kelimeyi hatırlamıyorum.|No recuerdo esta palabra.;No me acuerdo de esta palabra.
İki yıldır burada yaşıyorum.|Hace dos años que vivo aquí.;Vivo aquí desde hace dos años.;Llevo dos años viviendo aquí.
Zor olsa da hoşuma gidiyor.|Aunque es difícil, me gusta.;Me gusta, aunque es difícil.`,s:`Kaydın ne kadar olduğunu sor.|¿Cuánto cuesta la matrícula?
Bir daha açıklamasını iste (resmî).|¿Puede explicarlo otra vez?;¿Puede explicar eso otra vez?;¿Lo puede explicar otra vez?;¿Puede explicarlo otra vez, por favor?
Lisede matematiği sevmediğini söyle.|En el instituto no me gustaban las matemáticas.`}});
