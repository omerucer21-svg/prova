K({k:"letter",name:"Mektup ve e-posta kalıpları",story:"30 Mart Perşembe. Kerem sabah belediyeye resmî mektubu yazıyor, bir imza yeri boş. Saat altıya bir var. Capitán susuyor. Kapının zili çalıyor. Bu konuda resmî yazışmayı ve “-mış olmanızı umarım” demeyi öğrenecek, bu hikâyenin sonunu okuyacaksın.",
can:["Resmî ve kişisel mektupların tonunu ayırırsın.","Duygulu bir konuşmayı metne bakmadan izlersin.","Telefonda resmî bir şekilde bilgi ister, özür dilersin.","Resmî bir mektubu baştan sona yazarsın."],
w:`Zarfın üstü|Loli'nin zarfında deniz kokusu var.
el sobre|zarf|El sobre estaba abierto.|Zarf açıktı.
el sello|pul; mühür|El sello lleva la foto de un barco.|Pulda bir gemi resmi var.
el remitente|gönderen|El remitente no ha puesto su nombre.|Gönderen adını yazmamış.
el destinatario|alıcı|El destinatario ya no vive aquí.|Alıcı artık burada oturmuyor.
la dirección|adres; yön|La dirección está escrita a mano.|Adres elle yazılmış.
el código postal|posta kodu|Falta el código postal.|Posta kodu eksik.
la copia|kopya, nüsha|Guarde una copia de la carta.|Mektubun bir kopyasını saklayın.
el asunto|konu (e-posta); mesele|En el asunto ponga el número de licencia.|Konu kısmına ruhsat numarasını yazın.
actual|güncel, şimdiki|La licencia actual caduca mañana.|Şimdiki ruhsatın süresi yarın doluyor.

Mektubun başı|Üç kez silinen ilk cümle.
estimado|sayın (mektup başı)|Estimado señor alcalde: le escribo desde Valencia.|Sayın başkan, size Valencia'dan yazıyorum.
querido|sevgili (mektup başı)|Querido hermano: no sé cómo empezar.|Sevgili kardeşim, nasıl başlayacağımı bilmiyorum.
dirigirse a|hitaben yazmak; -e yönelmek|Hay que dirigirse a la oficina central.|Merkez ofise başvurmak gerek.
en relación con|ile ilgili olarak|Le escribo en relación con su carta.|Mektubunuzla ilgili olarak yazıyorum.
agradecer|teşekkür etmek|Le quiero agradecer su paciencia.|Sabrınız için size teşekkür etmek istiyorum.
confirmar|onaylamak, teyit etmek|¿Podría confirmar la hora?|Saati teyit edebilir misiniz?
añadir|eklemek|Quiero añadir una cosa más.|Bir şey daha eklemek istiyorum.
recientemente|yakın zamanda|Nos hemos mudado recientemente.|Yakın zamanda taşındık.
por lo tanto|bu yüzden|Falta un papel; por lo tanto, hay que esperar.|Bir kâğıt eksik, bu yüzden beklemek gerek.
imprescindible|vazgeçilmez, şart|Es imprescindible firmar las dos hojas.|İki sayfayı da imzalamak şart.

Mektubun sonu|Son cümle hep en zoru.
disculparse|özür dilemek|Nunca supo disculparse.|Özür dilemeyi hiç beceremedi.
la disculpa|özür|Una disculpa no cabe en un sello.|Bir özür bir pula sığmaz.
lamentar|üzgün olmak, esef etmek|Solo puedo lamentar el tiempo perdido.|Yitirilen zamana yalnız üzülebilirim.
la molestia|rahatsızlık|Perdone la molestia.|Rahatsızlık için kusura bakmayın.
rogar|rica etmek|Le quiero rogar un poco de paciencia.|Sizden biraz sabır rica etmek istiyorum.
ponerse en contacto|iletişime geçmek|Puede ponerse en contacto con nosotros.|Bizimle iletişime geçebilirsiniz.
a la espera de|beklentisiyle|Quedo a la espera de su respuesta.|Cevabınızı bekliyorum.
por último|son olarak|Por último, una pregunta personal.|Son olarak, kişisel bir soru.
el saludo|selam|Un saludo de parte de todos.|Hepimizden selam.
un cordial saludo|saygılar, selamlar|Reciba un cordial saludo.|Saygılarımı kabul edin.
atentamente|saygılarımla|Atentamente, Kerem Yılmaz.|Saygılarımla, Kerem Yılmaz.`,
g:{title:"Le ruego que ve espero que haya recibido",scene:"Noa resmî mektupları iki işaretle tanıyor: le ve haya.",rules:[
{h:"Resmî mektup: me dirijo a usted, le ruego que me envíe",p:"Resmî yazıda herkes usted'dir: le, su, se. Açılış: Me dirijo a usted en relación con … İstek: Le ruego que + subjuntivo ya da ¿Podría enviarme …? Bitiş: Quedo a la espera de su respuesta. Atentamente. Birden çok kişiye yazıyorsan ustedes: les ruego que … Selamdan sonra virgül değil iki nokta konur: Estimada señora Gil:",t:[["Me dirijo a ustedes para …","Size … için yazıyorum."],["Le ruego que me confirme la fecha.","Tarihi teyit etmenizi rica ederim."],["Les agradezco su ayuda.","Yardımınız için teşekkür ederim."],["Lamento las molestias.","Rahatsızlık için üzgünüm."]],ex:[["Le ruego que me envíe una copia.","Bana bir kopya göndermenizi rica ederim."],["Adjunto a esta carta el certificado.","Belgeyi bu mektuba ekliyorum."]],
gaps:[["Le ruego que me ___ el formulario.","envíe",["envía","enviar"],"Bana formu göndermenizi rica ederim.","rogar que + subjuntivo."],["Me ___ a usted en relación con el anuncio.","dirijo",["dirige","dirigo"],"İlanla ilgili olarak size yazıyorum.","dirigir: yo dirijo."],["Estimados señores: ___ escribo para pedir información.","les",["le","os"],"Sayın yetkililer, bilgi istemek için size yazıyorum.","Birden çok kişi, resmî: les."],["Quedo a la ___ de su respuesta.","espera",["esperanza","esperar"],"Cevabınızı bekliyorum.","Kalıp: a la espera de."]]},
{h:"-mış olmanızı umarım: espero que haya recibido",p:"Que'den sonra subjuntivo gerekiyor ama iş çoktan bitmişse haya, hayas, haya, hayamos, hayáis, hayan + geçmiş hâl kullanılır: Espero que hayas llegado bien “iyi varmışsındır umarım”. Karşılaştır: Espero que llegues bien “iyi varırsın umarım”. Me alegro de que, siento que, no creo que ile de aynıdır.",t:[["Espero que haya recibido mi carta.","Mektubumu almış olmanızı umarım."],["Me alegro de que hayas venido.","Gelmiş olmana sevindim."],["Siento que no os hayáis visto.","Görüşememiş olmanıza üzüldüm."],["No creo que se haya olvidado.","Unutmuş olduğunu sanmıyorum."]],ex:[["Me alegro de que por fin hayan hablado.","Sonunda konuşmuş olmalarına sevindim."],["Espero que no haya sido una molestia.","Rahatsızlık vermemiştir umarım."]],
gaps:[["Espero que ___ leído mi correo de ayer.","haya",["ha","había"],"Dünkü e-postamı okumuşsunuzdur umarım.","Bitmiş iş, subjuntivo: haya leído."],["Me alegro de que ___ venido, chicos.","hayáis",["habéis","hayan"],"Gelmiş olmanıza sevindim çocuklar.","vosotros: hayáis."],["No creo que Salvador lo ___ olvidado.","haya",["ha","hubo"],"Salvador'un bunu unuttuğunu sanmıyorum.","no creo que + haya."],["Siento que te ___ esperado tanto tiempo.","hayamos hecho",["hemos","hicimos"],"Seni bu kadar beklettiğimize üzgünüm.","nosotros, bitmiş iş: hayamos hecho."],["Espero que mañana ___ el tren a tiempo.","llegue",["haya llegado","llega"],"Umarım yarın tren zamanında gelir.","Henüz olmadı: llegue."]]}]},
c:{title:"Resmî mektup",scene:"Kerem belediyeye yazıyor. Noa omzunun üstünden okuyor.",b:`Me dirijo a usted en relación con la licencia.|Ruhsatla ilgili olarak size yazıyorum.
Le ruego que me confirme la dirección.|Adresi teyit etmenizi rica ederim.
Espero que haya recibido mi última carta.|Son mektubumu almışsınızdır umarım.
Lamento mucho las molestias de estos meses.|Bu aylardaki rahatsızlıklar için çok üzgünüm.
Me alegro de que hayas vuelto.|Dönmüş olmana sevindim.
Por último, quiero añadir una copia.|Son olarak bir kopya eklemek istiyorum.`,y:`Cevabınızı bekliyorum. (mektup sonu)|Quedo a la espera de su respuesta.|a la espera de
İyi varmışsındır umarım.|Espero que hayas llegado bien.|hayas + llegado
Beni aramanızı rica ederim.|Le ruego que me llame.|rogar que + subjuntivo
Gelmiş olmana sevindim.|Me alegro de que hayas venido.|hayas + venido`},
r:{title:"Tres cartas",scene:"Aynı gün, üç mektup. Biri resmî, biri kısa, biri otuz iki yıl gecikmiş.",intro:"Üç yazıyı oku. Salvador neden gelemediğini nasıl anlatıyor, geldi mi?",gloss:"navaja=ustura;espejo=ayna;umbral=eşik;peinar=taramak;pluma=tüy;temblar=titremek",text:["1. Estimada señora Gil: Me dirijo a usted en relación con la licencia 4417/78. Adjunto el formulario con la firma de don Vicente Soler. Espero poder entregarle la segunda firma antes de mañana a las dos. De todas formas, le agradezco su paciencia y aquella información “que no era un dato”. Un cordial saludo, Kerem Yılmaz.","2. (Carta de Salvador, entregada en mano). Hermano: tenías razón, son horribles. Lo supe en cuanto las descargaron del camión, pero ya había gritado demasiado para decirlo. En el barco corté el pelo a cientos de hombres. Siempre los jueves, siempre a las seis, y siempre pensaba lo mismo: este no es.","Reservé la hora para obligarme a ir. Veintidós años. Compré siete billetes de tren y los siete caducaron en un cajón. No me daba miedo tu enfado. Me daba miedo tu olvido. Ahora me dicen que olvidas, y resulta que mi nombre no. Espero que me hayas guardado la silla. No espero que me hayas perdonado. Salva.","3. Diario de Kerem, jueves 30 de marzo, medianoche. A las seis menos un minuto Capitán se calló. A las seis sonó la puerta. Un hombre pequeño, con una pluma verde en el sombrero, se quedó en el umbral mirando las sillas. Don Vicente estaba sentado en la de la derecha, de espaldas. Lo vio en el espejo. Nadie dijo “perdón”. Mi amigo dijo: “Llegas tarde”. Y el otro, abriendo la maleta de las tijeras: “¿Lo de siempre?”.","Bajé la persiana y los dejé solos. No entra nadie. Ni siquiera yo."],qs:`Kerem “veri olmayan bilgi” derken neyi kastediyor?|La pista de la funcionaria|La fecha de la licencia;El número del banco|aquella información “que no era un dato”
Salvador hatasını ne zaman anladı?|El primer día|En el barco;Al leer la carta|Lo supe en cuanto las descargaron del camión
Gemideki perşembelerin anlamı ne?|Echaba de menos a su hermano.|Ganaba más dinero.;Quería aprender el oficio.|siempre pensaba lo mismo: este no es
Onu en çok ne korkutuyordu?|Perder su lugar en la memoria de Vicente|Perder su trabajo en el barco de Vicente;Perder el tren de la mañana|Me daba miedo tu olvido.
Kerem neden panjuru indiriyor?|Es su momento, como antes.|Ha terminado la jornada.;Empieza a llover.|No entra nadie. Ni siquiera yo.`},
l:{title:"Lo de siempre",scene:"Panjur yarıya inmiş. Yalnız makasın sesi. Bir de çok sessiz bir papağan.",lines:`Don Vicente m2: No aprietes tanto las tijeras, Salva.|Makası o kadar sıkma Salva.
Salvador m: Siempre dices lo mismo.|Hep aynı şeyi söylüyorsun.
Don Vicente m2: Hace mucho que no lo digo. ¿Cuánto hace?|Uzun zamandır söylemiyorum. Ne kadar oldu?
Salvador m: Una semana. El jueves pasado no pude venir.|Bir hafta. Geçen perşembe gelemedim.
Don Vicente m2: Ah. Espero que no haya sido nada grave.|Ha. Ciddi bir şey olmamıştır umarım.
Salvador m: No. Había mucha cola.|Yok. Çok kuyruk vardı.
Don Vicente m2: ¿Sabes? He comprado unas sillas rojas. Son horribles, pero me gustan.|Biliyor musun? Kırmızı koltuklar aldım. Korkunçlar ama seviyorum.
Salvador m: Sí. Tienes buen gusto. Baja la cabeza.|Evet. Zevklisin. Başını eğ.
Don Vicente m2: ¿Te quedas a cenar? Hay sopa sin sal. No te la recomiendo.|Yemeğe kalıyor musun? Tuzsuz çorba var. Tavsiye etmem.
Salvador m: Me quedo. Soy cocinero. Antes tengo que firmar un papel, me han dicho.|Kalıyorum. Aşçıyım ben. Önce bir kâğıt imzalamam gerekiyormuş.
Don Vicente m2: Pues firma. Y vuelve el jueves.|İmzala o zaman. Perşembeye de gel.
Capitán f: ¡A las seis! ¡Pagado!|Saat altıda! Ödendi!`,qs:`Don Vicente'nin ilk sözü neyi hatırlatıyor?|La noche del hospital|La discusión de 1995;La carta de Loli|0
Salvador neden “bir hafta” diyor?|No quiere hacerle daño.|Se ha equivocado de fecha.;Estuvo allí el jueves pasado.|3
Koltuklar hakkında ne değişti?|Vicente cree que las compró él.|Salvador quiere venderlas.;Vicente ya no las quiere.|6
Salvador yemekten önce ne yapacak?|Dar su firma|Comprar sal;Llamar a Nuria|9
Capitán'ın son sözü neyin tekrarı?|Las notas de la agenda|Las palabras de Noa;Un programa de radio|11`},
s:{title:"Resmî bir telefon",scene:"Bir müzeye gönderdiğin başvuruya cevap gelmedi. Arıyorsun.",rep:`Llamo en relación con mi solicitud.|Başvurumla ilgili olarak arıyorum.
Espero que hayan recibido mi carta.|Mektubumu almışsınızdır umarım.
Perdone la molestia.|Rahatsızlık için kusura bakmayın.
¿Podría confirmarme la dirección?|Bana adresi teyit edebilir misiniz?
Le agradezco mucho su ayuda.|Yardımınız için çok teşekkür ederim.`,me:"Sen",other:"Secretaria",g:"f2",role:`Museo del Mar, buenos días.|Buenos días. Llamo en relación con mi solicitud.|Günaydın de, başvurunla ilgili aradığını söyle.
¿Cuándo la envió?|Hace dos semanas. Espero que la hayan recibido.|İki hafta önce de, almış olduklarını umduğunu söyle.
Un momento… No la encuentro. ¿Puso el código postal?|Creo que sí. ¿Podría confirmarme la dirección?|Sanırım evet de, adresi teyit edip edemeyeceğini sor.
Calle del Puerto, 4. ¿Podría enviarla otra vez por correo electrónico?|Por supuesto. Lamento la molestia.|Elbette de, rahatsızlık için üzgün olduğunu söyle.
No es culpa suya. La lamentamos nosotros.|Muchas gracias. Quedo a la espera de su respuesta.|Teşekkür et, cevabını beklediğini söyle.`,own:["Yazmak isteyip yazamadığın bir mektubu anlat. Yaklaşık 1 dakika:",["Kime yazmak istersin, neden","Neden yazmadın","Nasıl başlardın","Ona ne söylemek istersin (espero que hayas …)","Mektup mu, mesaj mı: hangisi"],["Me gustaría escribir a …","No lo he hecho porque …","Empezaría así: …","Espero que haya …","Prefiero …"],"Me gustaría escribir a mi primer jefe. Se llamaba Orhan y tenía una imprenta muy pequeña. No lo he hecho porque me da vergüenza: me fui sin despedirme, un lunes, con un mensaje de móvil. Empezaría así: “Estimado Orhan, no sé si todavía le importan los acentos, pero gracias a usted a mí sí”. Espero que no haya cerrado la imprenta y que su hija haya terminado la carrera. Prefiero una carta de papel, con sello, porque un mensaje se contesta en un segundo y una disculpa necesita más tiempo. A lo mejor la escribo este domingo."]},
y:{title:"Resmî mektup",scene:"Sıra sende. Zarf hazır, pul da.",task:"Bir kuruma resmî bir mektup yaz: bir özür, bir teşekkür ya da bir istek. En az 7 cümle, 80 kelime civarı.",points:["Resmî selam ve konu (me dirijo a …)","Ne oldu","Bitmiş bir iş hakkında umut ya da üzüntü (espero que haya … / siento que …)","İsteğin (le ruego que … / ¿podría …?)","Resmî kapanış"],starts:["Estimado señor … / Estimada señora …:","Me dirijo a usted en relación con …","Espero que haya …","Le ruego que …","Quedo a la espera de …","Atentamente"],must:[["me dirijo a|en relaci[oó]n con|estimad","Resmî açılışı yazdın"],["\\bhay(a|as|an|amos|áis) [a-zé]+","haya + geçmiş hâl kullandın"],["atentamente|cordial saludo|a la espera de","Resmî kapanışı yazdın"]],sample:"Estimada señora Navarro:\n\nMe dirijo a usted en relación con el libro “Historia de los faros”, que me llevé de su biblioteca en 2011 y que he encontrado recientemente detrás de una estantería. Espero que no lo hayan buscado durante diecisiete años.\n\nLamento mucho el retraso. No tengo una buena disculpa: me mudé cuatro veces y el libro se mudó conmigo. Lo he leído dos veces, por lo tanto puedo confirmar que está completo.\n\nLe ruego que me diga cómo puedo devolvérselo. ¿Tengo que pagar una multa? Si es muy alta, puedo pagarla en varias partes.\n\nQuedo a la espera de su respuesta.\n\nAtentamente,\nDeniz Kaya"},
t:{scene:"31 Mart Cuma, saat bir buçuk. On bir numaralı gişede iki imza yan yana. Memur mühürü basıyor ve gülümsüyor: “Ya no falta nadie.”",r:`Estimados vecinos: lamentamos informarles de que mañana no habrá agua entre las nueve y las doce. Les rogamos que disculpen las molestias.|Bu yazının amacı ne?|Avisar de un corte|Pedir un pago;Invitar a una reunión
Querida Mei: espero que hayas llegado bien y que la maleta también haya llegado. Aquí el loro pregunta por ti. Bueno, pregunta por tus galletas.|Yazan neyi bilmiyor?|Si el viaje fue bien|Dónde vive Mei;Qué come el loro
Este sobre ha sido devuelto al remitente porque la dirección no existe. Curiosamente, la carta era una invitación a la fiesta de Correos.|Zarf neden geri geldi?|El lugar no era real.|Faltaba el sello.;El destinatario la rechazó.`,l:`f: ¿Has escrito la disculpa? ~m: Sí, tres páginas. ~f: ¿Y qué dices en la primera? ~m: Que no fue culpa mía.|Kadın neden memnun olmayacak?|No es una disculpa de verdad|Es demasiado corta;No lleva firma
m2: Me alegro de que hayas venido. ~f2: No podía faltar. Es tu último día.|Bugün ne oluyor?|Él se despide|Es su cumpleaños;Ella empieza a trabajar
f2: ¿Le ha confirmado la cita? ~m2: Me ha confirmado que no hay cita.|Adamın durumu ne?|No lo van a recibir|Tiene cita mañana;Ha llegado tarde`,y:`Mektubumu almışsınızdır umarım. (usted)|Espero que haya recibido mi carta.
Rahatsızlık için üzgünüm.|Lamento la molestia.;Lamento las molestias.;Siento la molestia.;Siento las molestias.
Bana bir kopya göndermenizi rica ederim.|Le ruego que me envíe una copia.;Le ruego que me mande una copia.`,s:`Gelmiş olmasına sevindiğini söyle. (sen)|Me alegro de que hayas venido.
Adresi teyit edip edemeyeceğini kibarca sor.|¿Podría confirmarme la dirección?;¿Podría confirmar la dirección?;¿Me podría confirmar la dirección?
Bir mektupla ilgili aradığını söyle.|Llamo en relación con una carta.;Le llamo en relación con una carta.`}});
