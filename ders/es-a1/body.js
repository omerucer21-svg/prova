K({k:"body",name:"Vücut ve sağlık",story:"Bütün gün ayakta saç kesmek kolay değil. Kerem'in sırtı tutuldu, üstüne bir de ateşi çıktı. Paco'nun ise her derde aynı ilacı var: sıcak çorba. Bu konuda nerenin ağrıdığını söylemeyi ve randevu almayı öğreneceksin.",
can:["Hastalıkla ilgili kısa bir mesajı anlarsın.","Doktorda geçen konuşmayı anlarsın.","Nerenin ağrıdığını söyler, randevu alırsın.","Neden gelemediğini kısaca yazarsın."],
w:`Baştan ayağa|Kerem aynanın karşısında, bir yeri tutulmuş.
la cabeza|baş, kafa|Me duele la cabeza.|Başım ağrıyor.
la cara|yüz|Tienes la cara roja.|Yüzün kızarmış.
el ojo|göz|El ojo está rojo.|Göz kızarmış.
la nariz|burun|Vera tiene la nariz pequeña.|Vera'nın burnu küçük.
la boca|ağız|Abra la boca, por favor.|Ağzınızı açın lütfen.
la oreja|kulak|El gato tiene una oreja negra.|Kedinin bir kulağı siyah.
el diente|diş|Me duele un diente.|Bir dişim ağrıyor.
el pelo|saç|Mei tiene el pelo largo.|Mei'nin saçı uzun.
la mano|el|Kerem usa la mano izquierda.|Kerem sol elini kullanıyor.
el brazo|kol|Me duele el brazo.|Kolum ağrıyor.
la pierna|bacak|A Diego le duele la pierna.|Diego'nun bacağı ağrıyor.
el pie|ayak|Tengo un pie frío.|Bir ayağım üşümüş.
la rodilla|diz|A Paco le duele la rodilla.|Paco'nun dizi ağrıyor.
la espalda|sırt|Me duele mucho la espalda.|Sırtım çok ağrıyor.

Hastayım|Termometre 38,5 gösteriyor.
el cuerpo|vücut|Me duele todo el cuerpo.|Bütün vücudum ağrıyor.
el estómago|mide|Me duele el estómago.|Midem ağrıyor.
la garganta|boğaz|Tengo la garganta muy roja.|Boğazım çok kızarmış.
la salud|sağlık|La salud es importante.|Sağlık önemlidir.
la fiebre|ateş (hastalık)|La fiebre es muy alta.|Ateş çok yüksek.
enfermo|hasta|Hoy Iván está enfermo.|Iván bugün hasta.
cansado|yorgun|Kerem está muy cansado.|Kerem çok yorgun.
doler|ağrımak|¿Te duele aquí?|Burası ağrıyor mu?
la medicina|ilaç; tıp|La medicina está en la mesa.|İlaç masada.
mal|kötü (nasıl?)|Hoy estoy mal.|Bugün kötüyüm.
bien|iyi (nasıl?)|Ahora estoy bien.|Şimdi iyiyim.

Dinlenme zamanı|Paco çorbasıyla geliyor.
el hambre|açlık|No tengo hambre.|Aç değilim.
la sed|susuzluk|Tengo mucha sed.|Çok susadım.
dormir|uyumak|Tienes que dormir más.|Daha çok uyuman gerekiyor.
poco|az|Kerem come muy poco.|Kerem çok az yiyor.
triste|üzgün|¿Por qué estás triste?|Neden üzgünsün?
malo|kötü|Este café es malo.|Bu kahve kötü.
algo|bir şey|¿Quieres comer algo?|Bir şey yemek ister misin?`,
g:{title:"me duele, estoy cansado ve tengo hambre",scene:"Kerem doktora neyi olduğunu anlatacak.",rules:[
{h:"Başım ağrıyor: me duele",p:"me duele, me gusta gibi çalışır: ağrıyan yer tekse duele, çoksa duelen. Yerin önüne mi değil artikel gelir: me duele la cabeza. Sana te, ona ya da resmî “size” le.",t:[["Me duele la cabeza.","","Başım ağrıyor."],["Me duelen los pies.","","Ayaklarım ağrıyor."],["¿Te duele la espalda?","","Sırtın mı ağrıyor?"],["¿Qué le duele?","","Nereniz ağrıyor?"]],ex:[["Me duele la garganta.","Boğazım ağrıyor."],["Me duelen los ojos.","Gözlerim ağrıyor."]],
gaps:[["Me ___ la espalda.","duele",["duelen","duelo"],"Sırtım ağrıyor.","Tek yer: duele."],["Me ___ los pies.","duelen",["duele","dueles"],"Ayaklarım ağrıyor.","Birden çok: duelen."],["¿___ duele el estómago, Vera?","Te",["Tú","Me"],"Miden mi ağrıyor Vera?","Sana: te."],["Me duele ___ cabeza.","la",["mi","el"],"Başım ağrıyor.","Vücut yerinde artikel: la."],["A Paco ___ duele la rodilla.","le",["se","lo"],"Paco'nun dizi ağrıyor.","Ona: le."]]},
{h:"Açım, yorgunum: tengo hambre, estoy cansado",p:"Açlık, susuzluk, ateş, soğuk, uyku tener ile söylenir: tengo hambre “açlığım var”. Yorgun, hasta, üzgün, memnun gibi geçici hâller ise estar ile gelir: estoy cansado. Kadın konuşuyorsa cansada.",t:[["Tengo hambre.","","Açım."],["Tengo sed.","","Susadım."],["Tengo sueño.","","Uykum var."],["Tengo frío.","","Üşüyorum."],["Estoy cansado / cansada.","","Yorgunum."]],ex:[["¿Tienes hambre?","Aç mısın?"],["Kerem está enfermo y tiene fiebre.","Kerem hasta ve ateşi var."]],
gaps:[["___ sed. ¿Hay agua?","Tengo",["Estoy","Soy"],"Susadım. Su var mı?","tener: tengo sed."],["Kerem ___ enfermo.","está",["tiene","es"],"Kerem hasta.","Geçici hâl: estar."],["Vera ___ sueño.","tiene",["está","es"],"Vera'nın uykusu var.","tener: tiene sueño."],["Lucía ___ muy cansada.","está",["tiene","es"],"Lucía çok yorgun.","Geçici hâl: estar."]]}]},
c:{title:"Neyin var?",scene:"Kerem salonu arayıp gelemeyeceğini söyleyecek.",b:`Me duele mucho la espalda.|Sırtım çok ağrıyor.
Me duelen los ojos.|Gözlerim ağrıyor.
Hoy no puedo trabajar.|Bugün çalışamam.
Quería una cita para mañana.|Yarın için bir randevu rica ederim.
Tengo que estar en la cama.|Yatakta kalmam gerek.
No tengo hambre, pero tengo sed.|Aç değilim ama susadım.`,y:`Ateşim var.|Tengo fiebre.|tener ile
Bacağım ağrıyor.|Me duele la pierna.|tek yer: duele
Susadım.|Tengo sed.|tener ile
Lucía yorgun.|Lucía está cansada.|estar, dişil -a`},
r:{title:"Bugün gelemiyorum",scene:"Kerem sabahın yedisinde Amparo'ya yazıyor.",intro:"Bir mesaj okuyorsun. Önce bir kez baştan sona oku.",gloss:"cita=randevu;dice=diyor;tijeras=makas;cajón=çekmece;hasta=-e kadar",text:["Buenos días, Amparo:","Lo siento, hoy no puedo ir a la peluquería. Estoy enfermo: tengo fiebre y me duele mucho la espalda. La garganta está bien.","Tengo una cita con el médico a las once. Paco dice que solo necesito una sopa caliente. ¡Pero él no es médico!","¿Iván puede cortar el pelo a don Vicente hoy? Mis tijeras están en la mesa, debajo del espejo.","Creo que puedo volver el jueves. Kerem"],qs:`Kerem'in neresi ağrıyor?|La espalda|La garganta;La cabeza|tengo fiebre y me duele mucho la espalda.
Doktor randevusu kaçta?|A las once|A las siete;A la una|Tengo una cita con el médico a las once.
Paco ne öneriyor?|Una sopa|Una medicina;Un té|Paco dice que solo necesito una sopa caliente.
Makaslar nerede?|En la mesa|En casa;En la silla|Mis tijeras están en la mesa, debajo del espejo.
Kerem ne zaman dönebilir?|El jueves|Mañana;El lunes|Creo que puedo volver el jueves.`},
l:{title:"Doktorda",scene:"Saat on bir. Sıra Kerem'de.",lines:`Médica f2: Buenos días. ¿Qué le duele?|İyi günler. Nereniz ağrıyor?
Kerem m: Me duele la espalda y tengo fiebre.|Sırtım ağrıyor ve ateşim var.
Médica f2: ¿Desde cuándo?|Ne zamandan beri?
Kerem m: Desde el domingo.|Pazardan beri.
Médica f2: ¿En qué trabaja?|Ne iş yapıyorsunuz?
Kerem m: Soy peluquero. Estoy de pie ocho horas al día.|Berberim. Günde sekiz saat ayaktayım.
Médica f2: Ah, claro. Tiene que descansar tres días y beber mucha agua.|Ah, tabii. Üç gün dinlenmeniz ve çok su içmeniz gerekiyor.
Kerem m: ¿Necesito una medicina?|İlaca ihtiyacım var mı?
Médica f2: Sí, esta, por la mañana y por la noche. ¡Y puede nadar! Es bueno para la espalda.|Evet, bu, sabah ve gece. Ve yüzebilirsiniz! Sırta iyi gelir.
Kerem m: ¿Nadar con fiebre?|Ateşle yüzmek mi?
Médica f2: ¡No! La semana próxima.|Hayır! Gelecek hafta.`,qs:`Kerem ne zamandır hasta?|Desde el domingo|Desde el sábado;Desde hoy|3
Kerem günde kaç saat ayakta?|Ocho|Tres;Diez|5
Kaç gün dinlenmesi gerekiyor?|Tres|Dos;Ocho|6
İlaç ne zaman alınacak?|Por la mañana y por la noche|Solo por la noche;Después de nadar|8
Kerem ne zaman yüzebilir?|La semana próxima|Hoy;Mañana|10`},
s:{title:"Randevu al",scene:"Hastasın ve doktorun muayenehanesini arıyorsun.",rep:`No estoy bien.|İyi değilim.
Me duele el estómago.|Midem ağrıyor.
Me duelen las piernas.|Bacaklarım ağrıyor.
Quería una cita, por favor.|Bir randevu rica ederim lütfen.
Tengo fiebre desde el lunes.|Pazartesiden beri ateşim var.`,me:"Hasta",other:"Sekreter",g:"f",role:`Consulta médica, buenos días.|Buenos días. Quería una cita.|Selam ver ve randevu iste.
¿Qué le duele?|Me duele la cabeza y tengo fiebre.|Başının ağrıdığını ve ateşin olduğunu söyle.
¿Desde cuándo?|Desde el lunes.|Pazartesiden beri olduğunu söyle.
¿Puede venir hoy a las cuatro?|Sí, a las cuatro está bien.|Evet de, dördün uygun olduğunu söyle.
Muy bien. ¡Hasta luego!|Muchas gracias. ¡Hasta luego!|Çok teşekkür et ve vedalaş.`,own:["Hasta olduğun bir günü anlat. Yaklaşık 30 saniye konuş ve bunları söyle:",["Nasıl olduğun","Nerenin ağrıdığı","Ne yapman gerektiği","Ne yapamadığın"],["Hoy estoy …","Me duele …","Tengo …","Tengo que …","No puedo …"],"Hoy no estoy bien. Me duelen la cabeza y la garganta. Tengo sueño y no tengo hambre. Tengo que estar en casa y beber mucha agua. No puedo ir al trabajo. Mañana voy al médico."]},
y:{title:"Kursa gelemiyorum",scene:"Mei de hastalanmış. Öğretmene yazıyor.",order:["Buenos días, profesor:","Hoy no puedo ir a clase.","Me duele el estómago y estoy muy cansada.","A las tres voy al médico.","¿Qué páginas tengo que estudiar?","Mei"],task:"Şimdi sen yaz: hastasın ve kursa gidemiyorsun. En az 5 cümle, 30 kelime civarı.",points:["Selam ver","Gelemeyeceğini yaz","Nerenin ağrıdığını yaz","Ne yapman gerektiğini yaz","Bir soru sor"],starts:["Buenos días:","Hoy no puedo …","Me duele …","Tengo que …","¿Cuándo …?"],must:[["duele|fiebre|enferm","Neyin olduğunu yazdın"],["no puedo|no voy","Gelemeyeceğini yazdın"]],sample:"Buenos días, profesora:\n\nHoy no puedo ir a clase. Estoy enfermo: tengo fiebre y me duele la cabeza. También me duelen las piernas. Tengo que estar en casa y dormir mucho. Mañana por la mañana voy al médico.\n\n¿Puedo hacer los deberes en casa?\n\nDeniz"},
t:{scene:"Kerem iyileşti, Paco çorbasından emin.",r:`Esta medicina es para la noche, con mucha agua, antes de dormir.|İlaç ne zaman alınacak?|Por la noche|Por la mañana;Al mediodía
Vera está cansada y tiene sueño, pero no está enferma.|Vera'nın neyi var?|Tiene sueño.|Tiene fiebre.;Tiene hambre.
El médico no está los miércoles. Para una cita, tiene que llamar por la mañana.|Doktor hangi gün yok?|El miércoles|El viernes;El martes`,l:`m: ¿Te duele la cabeza? ~f: No, me duele un diente.|Kadının neresi ağrıyor?|Dişi|Başı;Kulağı
f: ¿Quieres comer algo? ~m2: No, pero tengo mucha sed.|Adam ne istiyor?|İçmek|Yemek;Uyumak
m: Su cita es el martes a las diez. ~f: A las diez no puedo. ¿A las dos? ~m: Vale.|Randevu kaçta?|İkide|Onda;On ikide`,y:`Başım ağrıyor.|Me duele la cabeza.
Açım.|Tengo hambre.
Yorgunum.|Estoy cansado.;Estoy cansada.`,s:`Randevu iste.|Quería una cita.;Quería una cita, por favor.
Ateşin olduğunu söyle.|Tengo fiebre.
Midenin ağrıdığını söyle.|Me duele el estómago.`}});
