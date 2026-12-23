K({k:"school",name:"Okul ve dil öğrenme",story:"Kursun son haftası. Kerem ve Mei A1 sınavına çalışıyor. Paco sorular soruyor ve yanlış cevap verene patates soyduruyor. Bu konuda dil öğrenmekten ve bu hafta yaptıklarından söz etmeyi öğreneceksin.",
can:["Bir sınav duyurusunu anlarsın.","Haftasını anlatan birini anlarsın.","Derste anlamadığını söyler, soru sorarsın.","Bu hafta neler yaptığını kısaca yazarsın."],
w:`Sınıfta|Son dersten önce herkes yerinde.
la escuela|okul|La escuela está cerca del río.|Okul nehrin yakınında.
el colegio|ilkokul, okul|Vera va al colegio a pie.|Vera okula yürüyerek gidiyor.
la universidad|üniversite|La universidad es muy grande.|Üniversite çok büyük.
la clase|sınıf; ders|La clase termina a las ocho.|Ders sekizde bitiyor.
el alumno|öğrenci|El alumno nuevo es de Tokio.|Yeni öğrenci Tokyolu.
el estudiante|öğrenci (üniversite)|El estudiante vive con su abuela.|Öğrenci büyükannesiyle oturuyor.
el curso|kurs|El curso termina el viernes.|Kurs cuma bitiyor.
los deberes|ödev|Los deberes son para mañana.|Ödev yarın için.
el cuaderno|defter|El cuaderno está en la mesa.|Defter masada.
el bolígrafo|tükenmez kalem|¿Tienes un bolígrafo?|Tükenmez kalemin var mı?
el lápiz|kurşun kalem|Necesito un lápiz.|Bir kurşun kaleme ihtiyacım var.
la página|sayfa|Estamos en la página diez.|Onuncu sayfadayız.
estudiar|ders çalışmak, okumak|Tenemos que estudiar juntos.|Birlikte ders çalışmamız gerek.
aprender|öğrenmek|Quiero aprender bien español.|İspanyolcayı iyi öğrenmek istiyorum.

Dil öğreniyorum|Kerem'in defteri kelimelerle dolu.
el idioma|dil|El idioma es muy bonito.|Dil çok güzel.
el español|İspanyolca|El español no es difícil.|İspanyolca zor değil.
la palabra|kelime|No sé esta palabra.|Bu kelimeyi bilmiyorum.
la frase|cümle|La frase es muy larga.|Cümle çok uzun.
la pregunta|soru|Tengo una pregunta.|Bir sorum var.
la respuesta|cevap|La respuesta está bien.|Cevap doğru.
entender|anlamak|Quiero entender las canciones.|Şarkıları anlamak istiyorum.
decir|söylemek, demek|¿Puede decir su nombre?|Adınızı söyleyebilir misiniz?
por qué|neden|¿Por qué estudias español?|Neden İspanyolca öğreniyorsun?
porque|çünkü|Porque vivo en Valencia.|Çünkü Valencia'da yaşıyorum.

Sınav günü|Cuma sabahı, kapının önü kalabalık.
el examen|sınav|El examen es el viernes.|Sınav cuma günü.
fácil|kolay|La primera pregunta es fácil.|İlk soru kolay.
difícil|zor|El último texto es difícil.|Son metin zor.
presentar|tanıtmak, tanıştırmak|¿Puedo presentar a mi amiga?|Arkadaşımı tanıştırabilir miyim?
saludar|selam vermek|Primero tienes que saludar.|Önce selam vermen gerekiyor.
conocer|tanımak|Quiero conocer a tu familia.|Aileni tanımak istiyorum.
pensar|düşünmek|Necesito pensar un poco.|Biraz düşünmem gerek.
la mitad|yarı, yarısı|He hecho la mitad.|Yarısını yaptım.`,
g:{title:"he ido, he hecho ve entiendo",scene:"Kursta soru: “¿Qué has hecho esta semana?”",rules:[
{h:"Bu hafta yaptıklarım: he ido, he hecho, he escrito",p:"he + -ado / -ido kalıbını biliyorsun. En sık düzensizler: hacer → hecho, ver → visto, escribir → escrito, abrir → abierto, decir → dicho, volver → vuelto. “Gittim” he ido olur, hep haber ile. “Zaten” ya, “henüz değil” todavía no.",t:[["ir → he ido","","gittim"],["escribir → he escrito","","yazdım"],["decir → he dicho","","söyledim"],["volver → he vuelto","","döndüm"],["Ya he terminado.","","Çoktan bitirdim."]],ex:[["Esta semana he ido dos veces al cine.","Bu hafta iki kez sinemaya gittim."],["Todavía no he hecho los deberes.","Ödevi henüz yapmadım."]],
gaps:[["Hoy he ___ una carta.","escrito",["escribido","escribir"],"Bugün bir mektup yazdım.","escribir → escrito."],["Mei ha ___ a la playa.","ido",["ida","ir"],"Mei plaja gitti.","ir → ido, hiç değişmez."],["¿___ hecho los deberes, Kerem?","Has",["Ha","He"],"Ödevini yaptın mı Kerem?","Tú: has."],["Nosotros ___ vuelto tarde.","hemos",["han","somos"],"Geç döndük.","Nosotros: hemos."],["¿Qué ha ___ el profesor?","dicho",["decido","decir"],"Öğretmen ne dedi?","decir → dicho."]]},
{h:"Anlıyorum, düşünüyorum: entiendo, pienso",p:"empezar ve querer gibi bazı fiillerde kökteki e, ie olur; “biz”de değişmez. entender ve pensar da öyledir. Derste işine yarayacak kalıplar: No entiendo. ¿Puede repetir? ¿Cómo se dice … en español?",t:[["(yo) entiendo","","anlıyorum"],["(tú) entiendes","","anlıyorsun"],["(él / ella) entiende","","anlıyor"],["(nosotros) entendemos","","anlıyoruz"],["(ellos) entienden","","anlıyorlar"]],ex:[["No entiendo la pregunta.","Soruyu anlamıyorum."],["¿Qué piensas?","Ne düşünüyorsun?"]],
gaps:[["Yo no ___ la pregunta.","entiendo",["entiende","entendo"],"Soruyu anlamıyorum.","Yo: entiendo."],["¿___ español, Mei?","Entiendes",["Entiende","Entendes"],"İspanyolca anlıyor musun Mei?","Tú: entiendes."],["Nosotros ___ casi todo.","entendemos",["entiendemos","entienden"],"Neredeyse her şeyi anlıyoruz.","Biz'de ie yok."],["Estudio español ___ vivo aquí.","porque",["por qué","qué"],"İspanyolca öğreniyorum çünkü burada yaşıyorum.","Çünkü: porque (bitişik)."]]}]},
c:{title:"Derste konuş",scene:"Sınavdan önceki son tekrar.",b:`¿Puede repetir, por favor?|Tekrar edebilir misiniz lütfen?
¿Cómo se dice en español?|İspanyolcada nasıl denir?
Hoy he ido a la biblioteca.|Bugün kütüphaneye gittim.
He estudiado hasta las once.|On bire kadar ders çalıştım.
¿Qué significa esta palabra?|Bu kelime ne demek?
Hemos vuelto a casa tarde.|Eve geç döndük.`,y:`Bir sorum var.|Tengo una pregunta.|var = tengo
Soruyu anlamıyorum.|No entiendo la pregunta.|entender → entiendo
Mei sinemaya gitti.|Mei ha ido al cine.|ir → ido
Sınav ne zaman?|¿Cuándo es el examen?|ne zaman = cuándo`},
r:{title:"Sınav duyurusu",scene:"Okulun kapısında yeni bir kâğıt asılı.",intro:"Bir duyuru okuyorsun. Önce bir kez baştan sona oku.",gloss:"aula=derslik;planta=kat;carné=kimlik kartı;móvil=cep telefonu;resultados=sonuçlar",text:["Examen de español, nivel A1","El examen es el viernes 18 de diciembre a las nueve y media, en el aula 6, segunda planta. No es en la clase del curso.","Tienes que llevar el pasaporte o el carné y dos lápices. No puedes escribir con bolígrafo. El móvil tiene que estar en la mochila.","Primero hay cuatro textos cortos, después escuchamos y luego escribes un correo. Hablamos por la tarde, desde las tres.","Los resultados llegan en febrero. ¡Mucha suerte!"],qs:`Sınav nerede?|En el aula 6|En la clase del curso;En la biblioteca|El examen es el viernes 18 de diciembre a las nueve y media, en el aula 6, segunda planta.
Neyle yazılacak?|Con lápiz|Con bolígrafo;Con el móvil|No puedes escribir con bolígrafo.
Önce ne yapılıyor?|Leer|Escuchar;Escribir|Primero hay cuatro textos cortos, después escuchamos y luego escribes un correo.
Konuşma sınavı ne zaman?|Por la tarde|Por la mañana;Otro día|Hablamos por la tarde, desde las tres.
Sonuçlar ne zaman geliyor?|En febrero|En diciembre;El viernes|Los resultados llegan en febrero.`},
l:{title:"Bu hafta ne yaptın?",scene:"Son dersin başı. Öğretmen soruyor.",lines:`Profesor m2: ¡Buenas tardes a todos! Mei, ¿qué has hecho esta semana?|Herkese iyi günler! Mei, bu hafta ne yaptın?
Mei f2: He trabajado mucho. También he ido a la biblioteca.|Çok çalıştım. Kütüphaneye de gittim.
Profesor m2: ¡Muy bien! ¿Has leído un libro?|Çok iyi! Kitap okudun mu?
Mei f2: No, he hecho todos los deberes.|Hayır, bütün ödevleri yaptım.
Profesor m2: ¡Perfecto! ¿Y tú, Kerem?|Harika! Ya sen Kerem?
Kerem m: Yo he hecho la mitad. He tenido un concierto.|Ben yarısını yaptım. Konserim vardı.
Profesor m2: ¿Un concierto? ¿Has cantado?|Konser mi? Şarkı mı söyledin?
Kerem m: ¡No! He tocado un instrumento turco.|Hayır! Bir Türk çalgısı çaldım.
Profesor m2: ¡Qué bien! ¿Y has estudiado para el examen?|Ne güzel! Peki sınava çalıştın mı?
Kerem m: Perdón, no entiendo. ¿Puede repetir?|Affedersiniz, anlamıyorum. Tekrar edebilir misiniz?`,qs:`Mei nereye gitti?|A la biblioteca|A un concierto;Al cine|1
Mei ödevin ne kadarını yaptı?|Todo|La mitad;Nada|3
Kerem ödevin ne kadarını yaptı?|La mitad|Todo;Nada|5
Kerem konserde ne yaptı?|Ha tocado.|Ha cantado.;Ha bailado.|7
Sınav sorusuna Kerem ne diyor?|No entiende.|Ha estudiado mucho.;El examen es fácil.|9`},
s:{title:"Derste konuş",scene:"Öğretmen seninle konuşuyor.",rep:`No entiendo esta palabra.|Bu kelimeyi anlamıyorum.
¿Puede repetir, por favor?|Tekrar edebilir misiniz lütfen?
Tengo una pregunta.|Bir sorum var.
Hoy he estudiado mucho.|Bugün çok ders çalıştım.
¿Cómo se dice en español?|İspanyolcada nasıl denir?`,me:"Öğrenci",other:"Öğretmen",g:"m2",role:`¡Hola! ¿Has hecho los deberes?|Sí, pero tengo una pregunta.|Evet de, ama bir sorun olduğunu söyle.
¡Claro! ¿Cuál?|¿Qué significa “aula”?|“Aula” kelimesinin anlamını sor.
Es la habitación de la clase.|¿Puede repetir, por favor?|Tekrarlamasını iste.
Es la clase, la habitación.|¡Ah, entiendo! Gracias.|Anladığını söyle, teşekkür et.
¿Has estudiado para el examen?|Sí, hoy he estudiado mucho.|Evet de, bugün çok çalıştığını söyle.`,own:["Bu haftanı anlat. Yaklaşık 30 saniye konuş ve bunları söyle:",["Nereye gittiğin","Ne yaptığın","Ne yediğin","İspanyolcaya çalışıp çalışmadığın"],["Esta semana he ido …","He visto …","He comido …","También he …","He estudiado …"],"Esta semana he trabajado mucho. He ido al centro con un amigo. Hemos visto una película y hemos comido arroz. También he estudiado español. He aprendido veinte palabras nuevas y he hecho todos los deberes."]},
y:{title:"Bu haftanı yaz",scene:"Sınav bitti! Kerem, Sevilla'daki Lucía'ya yazıyor.",order:["¡Hola, Lucía!","¡Ya he terminado el examen!","He escrito un correo muy largo.","Después he ido al bar con Mei.","¿Y tú? ¿Cuándo vuelves de Sevilla?","Kerem"],task:"Şimdi bu haftanı bir arkadaşına yaz. En az 5 cümle, 30 kelime civarı.",points:["Selam ver","Nereye gittiğini yaz (he ido)","Yaptığın iki şeyi yaz","İspanyolcaya nasıl çalıştığını yaz","Bir soru sor"],starts:["¡Hola, Lucía!","Esta semana he …","He ido a …","He estudiado …","¿Y tú? …"],must:[["\\b(he|hemos) ido\\b","he ido / hemos ido kullandın"],["\\b(he|hemos)\\b [a-z ]*(ado|ido|visto|hecho|escrito|dicho|vuelto)\\b","Geçmişi kullandın"]],sample:"¡Hola, Lucía!\n\nEsta semana he trabajado hasta las seis todos los días. He ido al cine con mi mujer y hemos comido pescado en un restaurante. También he estudiado español: he leído dos textos y he escrito diez frases.\n\n¿Y tú? ¿Qué has hecho?\n\nDeniz"},
t:{scene:"Paco'nun patatesleri bitti, sınav da.",r:`El curso A2 empieza el 11 de enero. Las clases son los lunes y los jueves.|Dersler hangi günler?|Lunes y jueves|Lunes y martes;Viernes y sábado
Iván ha ido a Lisboa en avión. Ha vuelto hoy.|Iván ne zaman döndü?|Hoy|El lunes;Mañana
He hecho las páginas uno y dos. La página tres es muy difícil.|Hangi sayfa zor?|La tres|La uno;La dos`,l:`f: ¿Entiendes la pregunta? ~m: No. ¿Puede repetir?|Adam ne istiyor?|Tekrar etmesini|Yazmasını;Beklemesini
m: ¿Has ido al cine hoy? ~f: No, he ido a la playa.|Kadın bugün neredeydi?|Plajda|Sinemada;Evde
f: ¿El examen es difícil? ~m2: No, es fácil. ¡Pero es muy largo!|Sınav nasıl?|Kolay ama uzun|Zor ve uzun;Kolay ve kısa`,y:`Anlamıyorum.|No entiendo.
Bugün çok ders çalıştım.|Hoy he estudiado mucho.;He estudiado mucho hoy.
Mei Madrid'e gitti.|Mei ha ido a Madrid.`,s:`Tekrarlamasını iste (resmî).|¿Puede repetir?;¿Puede repetir, por favor?
Bir sorun olduğunu söyle.|Tengo una pregunta.
Bir kelimenin anlamını sor.|¿Qué significa esta palabra?;¿Qué significa?`}});
