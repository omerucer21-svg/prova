E({n:5,title:"A1 son deneme",r:[
{t:["Escuela de idiomas Puente: el curso A2 empieza el 11 de enero. Las clases son los lunes, los miércoles y los jueves, de siete a nueve de la noche. El curso cuesta 220 euros.","Puedes hacer la reserva en la oficina o por correo electrónico. La oficina está cerrada los viernes. Tienes que comprar el libro."],q:`Kurs hangi gün yok?|El martes|El miércoles;El jueves
Kurs günün hangi bölümünde?|Por la noche|Por la mañana;Al mediodía
Cuma günü nasıl kayıt olunur?|Por correo electrónico|En la oficina;Por teléfono
Kitap fiyata dâhil mi?|Hayır|Evet;Söylenmiyor`},
{t:["Señor Demir: tenemos un paquete para usted. Hoy a las once no hay nadie en casa. Puede venir a Correos, en la calle Sol 8, desde mañana a las nueve.","Tiene que llevar el pasaporte o el carné. El paquete puede estar aquí diez días; después vuelve a la tienda. Correos"],q:`Paket neden Correos'ta?|No hay nadie en casa.|El señor Demir está enfermo.;La calle no está bien.
Paketi ne zaman alabilir?|Desde mañana|Hoy a las once;En diez días
Ne götürmeli?|El pasaporte|Dinero;Una carta
On gün sonra ne oluyor?|El paquete vuelve a la tienda.|El paquete llega a casa.;El paquete cuesta más.`},
{t:["¡Hola a todos! Soy la nueva compañera y me llamo Yuki. Soy de Osaka, pero vivo en España desde 2023. He trabajado en un hotel, pero ahora trabajo aquí, en la oficina, con vosotros.","En el tiempo libre toco la guitarra y nado. Nunca tomo café, ¡pero me gusta mucho el té! El viernes voy a traer una tarta japonesa para todos. ¡Hasta luego! Yuki"],q:`Yuki nereli?|De Osaka|De Madrid;De Tokio
Yuki eskiden nerede çalıştı?|En un hotel|En una escuela;En un bar
Yuki ne içmez?|Café|Té;Agua
Cuma günü ne getirecek?|Una tarta|Una guitarra;Un té`}],
l:[{t:`Secretaria f: Escuela Puente, ¡buenos días!|Puente Okulu, iyi günler!
Demir m: Buenos días. Quería hacer el curso A2.|İyi günler. A2 kursuna katılmak istiyorum.
Secretaria f: Claro. ¿Cuál es su apellido?|Tabii. Soyadınız ne?
Demir m: Demir. D, E, M, I, R.|Demir. D, E, M, I, R.
Secretaria f: ¿Ya ha hecho el examen A1?|A1 sınavına girdiniz mi?
Demir m: Sí, este año, en noviembre.|Evet, bu yıl, kasımda.`,q:`Bay Demir hangi kursu istiyor?|A2|A1;B1
Sekreter ona neyi soruyor?|El apellido|La calle;El trabajo
A1 sınavı ne zamandı?|En noviembre|En enero;En diciembre`},
{t:`Yuki f2: ¿Qué has hecho este fin de semana, Luis?|Bu hafta sonu ne yaptın Luis?
Luis m2: El sábado, nada. He dormido todo el día.|Cumartesi hiçbir şey. Bütün gün uyudum.
Yuki f2: ¿Y hoy?|Peki bugün?
Luis m2: Hoy he ido a la piscina con mi hija. ¡El agua está siempre muy fría!|Bugün kızımla havuza gittim. Su hep çok soğuk!
Yuki f2: Yo no he salido de casa. Tengo fiebre.|Ben evden çıkmadım. Ateşim var.
Luis m2: ¡Oh! ¿Necesitas algo?|Ah! Bir şeye ihtiyacın var mı?
Yuki f2: No, gracias. Solo dormir.|Hayır, teşekkürler. Yalnızca uyumaya.`,q:`Luis cumartesi ne yaptı?|Ha dormido.|Ha ido a la piscina.;Ha trabajado.
Luis havuza kiminle gitti?|Con su hija|Con Yuki;Con su mujer
Havuzun suyu nasıl?|Fría|Caliente;Muy bonita
Yuki neden evde?|Tiene fiebre.|Tiene que estudiar.;Hace frío.`},
{t:`Vecina f: Señor Demir, ¿esta bicicleta es suya?|Bay Demir, bu bisiklet sizin mi?
Demir m: Sí, es mi bicicleta.|Evet, benim bisikletim.
Vecina f: ¡No puede estar aquí, delante del ascensor!|Burada, asansörün önünde duramaz!
Demir m: Lo siento. ¿Dónde puedo poner la bicicleta?|Üzgünüm. Bisikleti nereye koyabilirim?
Vecina f: En el jardín, detrás de la casa. ¿Tiene la llave?|Bahçeye, evin arkasına. Anahtarınız var mı?
Demir m: No. ¿Tengo que preguntar al señor Gil?|Hayır. Bay Gil'e mi sormam gerekiyor?
Vecina f: Sí, vive en el primer piso.|Evet, birinci katta oturuyor.`,q:`Sorun ne?|La bicicleta|El ascensor;La música
Bisiklet nereye konmalı?|En el jardín|En la calle;En el piso
Anahtar için kime sormalı?|Al señor Gil|A la vecina;Al jefe`}],
y:`Bir sorum var.|Tengo una pregunta.
Bugün İspanyolca çalıştım.|Hoy he estudiado español.;He estudiado español hoy.
Hiç kahve içmem.|Nunca tomo café.;No tomo café nunca.;Nunca bebo café.;No bebo café nunca.;No tomo nunca café.
Kız kardeşim bir hastanede çalışıyor.|Mi hermana trabaja en un hospital.
Soyadınız ne?|¿Cuál es su apellido?`,
m:{task:"Yeni iş arkadaşlarına kendini tanıtan bir mesaj yaz. En az 5 cümle, 30 kelime civarı.",points:["Adın ve nereli olduğun","Eskiden ne yaptığın (he trabajado …)","Boş zamanında ne yaptığın (me gusta …)","Ne zaman başladığın","Bir soru sor"],must:[["gust","me gusta kullandın"],["\\b(he|soy)\\b","Kendinden söz ettin"]],sample:"¡Hola a todos!\n\nMe llamo Deniz y soy de Ankara. Vivo en España desde octubre. En Turquía he trabajado en una tienda de zapatos. En el tiempo libre me gusta cocinar y juego al fútbol. Empiezo a trabajar con vosotros el lunes.\n\n¿A qué hora coméis?\n\nDeniz"},
s:`Anlamadığını söyle.|No entiendo.;No he entendido.
Tekrarlamasını iste (resmî).|¿Puede repetir?;¿Puede repetir, por favor?
Doğum gününün mayısta olduğunu söyle.|Mi cumpleaños es en mayo.
Pencereyi açıp açamayacağını sor.|¿Puedo abrir la ventana?
Bugün hasta olduğunu söyle.|Hoy estoy enfermo.;Hoy estoy enferma.
Bugün çok ders çalıştığını söyle.|Hoy he estudiado mucho.;He estudiado mucho hoy.`});
