K({k:"health",name:"Sağlık ve kazalar",story:"Capitán açık pencereden kaçıp kilisenin çatısına konuyor. Kerem bir merdiven buluyor. Bu iyi bir fikir değil. Bu konuda bir kazayı anlatmayı, öğüt vermeyi ve doktorla konuşmayı öğreneceksin.",
can:["Sağlık öğütleri veren bir metni anlarsın.","Acil serviste geçen konuşmayı anlarsın.","Sorununu anlatır, birine öğüt verirsin.","Hasta bir arkadaşına yazarsın."],
w:`Düşüş|Merdiven sallanıyor, meydan izliyor.
el dedo|parmak|Me he cortado un dedo.|Parmağımı kestim.
el cuello|boyun|Me duele el cuello.|Boynum ağrıyor.
el hombro|omuz|No puedo mover el hombro.|Omzumu oynatamıyorum.
la piel|deri, cilt|En invierno tengo la piel seca.|Kışın cildim kuru olur.
el corazón|kalp|Mi corazón late muy rápido.|Kalbim çok hızlı atıyor.
la sangre|kan|Hay sangre en la camisa.|Gömlekte kan var.
la herida|yara|La herida no es grave.|Yara ciddi değil.
caerse|düşmek|Es fácil caerse de una escalera.|Merdivenden düşmek kolaydır.
el accidente|kaza|El accidente fue a las seis.|Kaza altıda oldu.
moverse|kıpırdamak|El médico dice que no debe moverse.|Doktor kıpırdamaması gerektiğini söylüyor.
el dolor|ağrı, acı|El dolor es muy fuerte.|Ağrı çok şiddetli.

İmdat!|Biri itfaiyeyi arıyor, biri fotoğraf çekiyor.
¡socorro!|imdat!|El loro gritó: “¡Socorro!”|Papağan “İmdat!” diye bağırdı.
urgencias|acil servis|Vamos a urgencias ahora mismo.|Hemen şimdi acile gidiyoruz.
la ambulancia|ambulans|La ambulancia llegó en diez minutos.|Ambulans on dakikada geldi.
la policía|polis (kurum)|Llama a la policía.|Polisi ara.
el bombero|itfaiyeci|El bombero subió al tejado.|İtfaiyeci çatıya çıktı.
el dentista|diş hekimi|Mañana voy al dentista.|Yarın diş hekimine gidiyorum.
la cita|randevu|Tengo una cita a las nueve.|Dokuzda randevum var.
la pastilla|hap|Tome una pastilla después de cenar.|Akşam yemeğinden sonra bir hap alın.
el jarabe|şurup|El jarabe sabe a naranja.|Şurubun tadı portakal gibi.
la tirita|yara bandı|¿Tienes una tirita?|Yara bandın var mı?
peligroso|tehlikeli|Eso es muy peligroso.|Bu çok tehlikeli.

Evde dinlenmek|Paco çorba yapıyor. Üçüncü tencere.
el resfriado|nezle, soğuk algınlığı|Solo es un resfriado.|Yalnızca bir nezle.
la gripe|grip|Media clase tiene la gripe.|Sınıfın yarısı grip.
la tos|öksürük|Esta tos no me deja dormir.|Bu öksürük beni uyutmuyor.
el embarazo|hamilelik|Durante el embarazo no tomó café.|Hamilelik sırasında kahve içmedi.
sano|sağlıklı|Comer verdura es sano.|Sebze yemek sağlıklıdır.
fumar|sigara içmek|He decidido no fumar más.|Artık sigara içmemeye karar verdim.
respirar|nefes almak|Me duele al respirar.|Nefes alırken ağrıyor.
débil|zayıf, güçsüz|Todavía estoy un poco débil.|Hâlâ biraz güçsüzüm.
cuidar|bakmak, ilgilenmek|Mi vecina me ayuda a cuidar del loro.|Komşum papağana bakmama yardım ediyor.
quedarse|kalmak|Tiene que quedarse en casa.|Evde kalması gerekiyor.`,
g:{title:"tome, no fumes ve deberías",scene:"Herkes Kerem'e bir şey söylüyor.",rules:[
{h:"Alın, içmeyin, yapma: tome, no fume, no hagas",p:"Resmî emirde harf yer değiştirir: -ar fiilleri -e (tome), -er ve -ir fiilleri -a alır (beba, abra). “Yapmayın” için başa no: No fume. Senli benli “yapma” derken aynı biçime -s eklenir: No fumes, no comas. Düzensizler: haga, venga, ponga, vaya, diga.",t:[["tomar","tome","no tomes"],["beber","beba","no bebas"],["abrir","abra","no abras"],["hacer","haga","no hagas"],["ir","vaya","no vayas"]],ex:[["Tome este jarabe y beba mucha agua.","Bu şurubu alın ve çok su için."],["¡No subas a esa escalera!","O merdivene çıkma!"]],
gaps:[["Señora, ___ la boca, por favor.","abra",["abre","abras"],"Hanımefendi, ağzınızı açın lütfen.","usted, -ir: -a."],["No ___, señor López: es malo para el corazón.","fume",["fuma","fumes"],"Sigara içmeyin Bay López: kalbe zararlı.","usted, -ar: -e."],["Kerem, ¡no ___ el brazo!","muevas",["mueve","mueva"],"Kerem, kolunu oynatma!","tú, olumsuz: -as."],["___ a urgencias ahora mismo, señor.","Vaya",["Ve","Vayas"],"Hemen acile gidin beyefendi.","usted, ir: vaya."],["No ___ nada pesado durante un mes, Kerem.","hagas",["haces","haga"],"Bir ay ağır hiçbir şey yapma Kerem.","tú, olumsuz: hagas."]]},
{h:"-meli: deberías, tienes que, hay que",p:"Yumuşak öğüt için debería, deberías, debería, deberíamos kullanılır: Deberías descansar. Zorunluluk daha güçlüdür: Tienes que descansar. Herkes için geçerli genel kuralda özne olmaz: Hay que dormir ocho horas. Üçünden sonra da yalın fiil gelir.",t:[["deberías ir","gitmelisin (öğüt)"],["tienes que ir","gitmen gerekiyor (zorunlu)"],["hay que ir","gitmek gerekir (herkes)"],["podrías ir","gidebilirsin (öneri)"]],ex:[["Deberías llamar al médico.","Doktoru aramalısın."],["Hay que lavar bien la herida.","Yarayı iyi yıkamak gerekir."]],
gaps:[["Tienes mala cara. ___ acostarte.","Deberías",["Debería","Deberíamos"],"Kötü görünüyorsun. Yatmalısın.","tú: deberías."],["Para estar sano, ___ que dormir bien.","hay",["tiene","es"],"Sağlıklı olmak için iyi uyumak gerekir.","Genel kural, özne yok: hay que."],["Kerem debería ___ en casa.","quedarse",["se queda","quédate"],"Kerem evde kalmalı.","Yalın fiil gelir."],["Ustedes ___ que esperar fuera.","tienen",["tienes","hay"],"Dışarıda beklemeniz gerekiyor.","ustedes: tienen que."]]}]},
c:{title:"Öğüt ver",scene:"Kerem'in başında dört kişi ve bir papağan konuşuyor.",b:`Deberías quedarte en casa hasta el lunes.|Pazartesiye kadar evde kalmalısın.
Tome una pastilla después de comer.|Yemekten sonra bir hap alın.
Me caí y me duele el hombro.|Düştüm ve omzum ağrıyor.
No te preocupes, no es grave.|Endişelenme, ciddi değil.
Hay que llamar a una ambulancia.|Bir ambulans çağırmak gerekiyor.
Quería una cita con el dentista.|Diş hekiminden bir randevu istiyorum.`,y:`Doktora gitmelisin.|Deberías ir al médico.;Deberías ir a la médica.;Deberías ir al doctor.|tú: deberías
Sigara içmeyin! (resmî)|¡No fume!;No fume.|usted, -ar: -e
Merdivenden düştüm.|Me caí de la escalera.;Me he caído de la escalera.;Me caí por la escalera.|caerse → me caí
Kıpırdama!|¡No te muevas!;No te muevas.|no + te + muevas`},
r:{title:"Ev kazaları",scene:"Acil servisin bekleme salonunda bir broşür duruyor.",intro:"Broşürü oku. Ne yapılmalı, ne yapılmamalı?",gloss:"hogar=ev, yuva;quemadura=yanık;suelo mojado=ıslak zemin;hielo=buz;desmayarse=bayılmak",text:["¿Su casa es peligrosa?","La mitad de los accidentes ocurre en el hogar, y casi todos son fáciles de evitar. No deje agua en el suelo de la cocina. Ponga las medicinas en un armario alto, porque los niños lo prueban todo. Y nunca suba a una silla para cambiar una bombilla: use una escalera, y siempre con otra persona.","¿Qué hay que hacer después de un accidente? Si alguien se cae y le duele mucho el cuello o la espalda, no lo mueva: llame al 112 y espere. Si es una herida pequeña, lávela con agua y jabón y ponga una tirita.","En una quemadura ponga agua fría durante diez minutos. No use hielo, aceite ni pasta de dientes.","Si después de un golpe en la cabeza tiene sueño o ve doble, vaya a urgencias, también si se siente bien."],qs:`Kazaların ne kadarı evde oluyor?|Yarısı|Dörtte biri;Hemen hemen hepsi|La mitad de los accidentes ocurre en el hogar
Ampul değiştirirken ne yapılmalı?|Yanında biri olmalı|Sandalyeye çıkılmalı;Işık kapatılmalı|use una escalera, y siempre con otra persona
Boynu çok ağrıyan biri için ne yapılmalı?|Llamar y no moverlo|Llevarlo en coche;Darle una pastilla|no lo mueva: llame al 112 y espere
Yanığa ne konmalı?|Agua fría|Hielo;Aceite|En una quemadura ponga agua fría durante diez minutos.
Başını çarpan biri ne zaman acile gitmeli?|Uykusu gelirse|Yalnız kanarsa;Bir hafta sonra|Si después de un golpe en la cabeza tiene sueño o ve doble, vaya a urgencias`},
l:{title:"Acil serviste",scene:"Kerem sedyede. Doktor gülmemeye çalışıyor.",lines:`Doctora f2: Buenas tardes. Soy la doctora Gil. ¿Qué le pasó?|İyi günler. Ben Doktor Gil. Size ne oldu?
Kerem m: Me caí de una escalera, delante de la iglesia.|Kilisenin önünde merdivenden düştüm.
Doctora f2: ¿Y qué hacía usted en una escalera?|Merdivende ne yapıyordunuz?
Kerem m: Mi loro estaba en el tejado y gritaba “¡Socorro!”.|Papağanım çatıdaydı ve “İmdat!” diye bağırıyordu.
Doctora f2: Entiendo… creo. ¿Dónde le duele?|Anlıyorum… galiba. Nereniz ağrıyor?
Kerem m: El hombro. Y dos dedos de la mano izquierda.|Omzum. Bir de sol elimin iki parmağı.
Doctora f2: Respire hondo. Bien. No está roto, pero no mueva el brazo durante dos semanas.|Derin nefes alın. Güzel. Kırık değil ama kolunuzu iki hafta oynatmayın.
Kerem m: ¡Pero soy peluquero! Necesito las dos manos.|Ama ben berberim! İki elime de ihtiyacım var.
Doctora f2: Pues descanse. Tome estas pastillas cada ocho horas. ¿Y el loro?|O zaman dinlenin. Bu hapları sekiz saatte bir alın. Ya papağan?
Kerem m: Lo bajó un bombero. Ahora no me habla.|Onu bir itfaiyeci indirdi. Şimdi benimle konuşmuyor.`,qs:`Kaza nerede oldu?|Delante de la iglesia|En la peluquería;En el patio|1
Papağan ne bağırıyordu?|Socorro|Buenos días;Debajo del naranjo|3
Kerem'in neresi ağrıyor?|Omzu ve iki parmağı|Boynu ve sırtı;Dizi ve ayağı|5
Kolunu ne kadar oynatmamalı?|Dos semanas|Ocho días;Un mes|6
Papağanı çatıdan kim indirdi?|Un bombero|Kerem;La policía|9`},
s:{title:"Öğüt ver",scene:"Arkadaşın bir haftadır kendini kötü hissediyor.",rep:`Deberías descansar más.|Daha çok dinlenmelisin.
Tome este jarabe por la noche.|Bu şurubu geceleri alın.
Me duele el hombro desde ayer.|Dünden beri omzum ağrıyor.
No te muevas, voy a llamar al médico.|Kıpırdama, doktoru arayacağım.
Hoy estoy mucho mejor.|Bugün çok daha iyiyim.`,me:"Sen",other:"Iván",g:"m",role:`Tengo tos y me duele la garganta.|¿Desde cuándo tienes tos?|Ne zamandan beri öksürdüğünü sor.
Desde hace una semana.|Deberías ir al médico.|Doktora gitmesi gerektiğini söyle.
¡Pero mañana tengo un concierto!|No vayas al concierto. Quédate en la cama.|Konsere gitmemesini, yatakta kalmasını söyle.
¿Y qué puedo tomar?|Bebe té caliente y toma un jarabe.|Sıcak çay içmesini, bir şurup almasını söyle.
Vale, doctor. ¿Me acompañas mañana?|Claro, te acompaño a las nueve.|Tabii de, dokuzda ona eşlik edeceğini söyle.`,own:["Yaşadığın bir hastalığı ya da küçük bir kazayı anlat. Yaklaşık 45 saniye konuş ve bunları söyle:",["Ne zaman olduğu","O sırada ne yapıyordun","Neresi ağrıdı","Doktor ne dedi","Başkalarına bir öğüdün"],["El año pasado …","Estaba en … cuando …","Me dolía …","El médico me dijo …","Hay que … / Deberíais …"],"El invierno pasado me caí en la calle cuando iba al trabajo. Había hielo y yo llevaba zapatos nuevos. Me dolía mucho la pierna y una señora llamó a una ambulancia. El médico me dijo: “No está rota, pero descanse”. Me quedé en casa diez días. Con hielo hay que caminar despacio, ¡y con botas!"]},
y:{title:"Geçmiş olsun",scene:"Don Vicente, Kerem'in düştüğünü duyunca ona bir kart yolluyor.",order:["Querido Kerem:","Alba me ha contado lo del tejado.","Deberías descansar y comer mucha sopa.","No subas nunca más a una escalera por ese loro: ¡él tiene alas!","¿Cómo está tu hombro?","Un abrazo, Vicente"],task:"Hasta bir arkadaşına yaz. En az 5 cümle, 45 kelime civarı.",points:["Selam ver, nasıl olduğunu sor","Ne duyduğunu yaz","İki öğüt ver (deberías …, no …)","Ne yapacağını yaz (ziyaret, yemek …)","Geçmiş olsun de: ¡Que te mejores!"],starts:["Querido / Querida …:","¿Cómo estás? Me han dicho que …","Deberías …","No …","Mañana …"],must:[["deber[ií]as|tienes que|podr[ií]as","Öğüt verdin (deberías, tienes que)"],["mejor|c[oó]mo est[aá]s","Sağlığını sordun ya da dilek yazdın"]],sample:"Querido Iván:\n\n¿Cómo estás hoy? Lucía me ha dicho que tienes la gripe. Deberías beber mucha agua y dormir hasta tarde. No vayas al trabajo esta semana, porque todavía estás débil. Mañana iré a tu casa después de las seis y te llevaré una sopa. También puedo comprar pastillas.\n\n¡Que te mejores pronto!\n\nDeniz"},
t:{scene:"Kerem kanepede, kolu sargıda. Capitán yanına konup bir üzüm uzatıyor.",r:`Para la tos tome una cucharada de miel con limón antes de dormir. No se la dé a los niños menores de un año.|Karışım kime verilmemeli?|A los bebés|A los abuelos;A las personas con tos
Su cita del 3 de mayo cambia al 10 de mayo, a la misma hora. El dentista está enfermo.|Randevu neden değişmiş?|Doktor hasta|Hasta gelemiyor;Muayenehane taşınıyor
Hace tres meses dejé de fumar. Al principio estaba peor, y ahora corro cinco kilómetros sin problemas.|Bu kişi şimdi nasıl?|Daha iyi|Daha kötü;Aynı`,l:`f: ¿Qué te ha pasado en el dedo? ~m: Me corté con el pan. ¡Con el pan!|Adamın neresi yaralı?|El dedo|La rodilla;El hombro
m2: ¿Tiene fiebre? ~f: No, solo tos y dolor de cabeza.|Kadında ne yok?|Fiebre|Tos;Dolor de cabeza
f2: ¡Llama a una ambulancia! ~m: No hace falta. Necesito solo una tirita.|Adam ne istiyor?|Una tirita|Una ambulancia;Una pastilla`,y:`Dinlenmelisin.|Deberías descansar.
Omzum ağrıyor.|Me duele el hombro.
Bir hap alın. (resmî)|Tome una pastilla.;Tómese una pastilla.`,s:`Merdivenden düştüğünü söyle.|Me caí de la escalera.;Me he caído de la escalera.
Diş hekiminden bir randevu istediğini söyle.|Quería una cita con el dentista.;Quiero una cita con el dentista.;Quería pedir cita con el dentista.
Bugün daha iyi olduğunu söyle.|Hoy estoy mejor.;Hoy me siento mejor.`}});
