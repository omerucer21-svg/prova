E({n:2,title:"Pazar yerinde",r:[
{t:["¡Mercado de la plaza Nueva! Todos los miércoles y todos los sábados, de ocho a dos. Fruta y verdura del campo, queso, pan y flores.","Hoy: manzanas a dos euros el kilo y naranjas a un euro. El pescado llega solo los miércoles. En invierno el mercado empieza a las nueve."],q:`Pazar haftada kaç gün kuruluyor?|Dos|Uno;Tres
Elmanın kilosu ne kadar?|2 euros|1 euro;3 euros
Balık ne zaman var?|Los miércoles|Los sábados;Todos los días
Kışın pazar kaçta başlıyor?|A las nueve|A las ocho;A las dos`},
{t:["Hola, Sofía: ¿puedes ir al supermercado? Yo trabajo hasta las ocho y cierran a las ocho y media.","No tenemos leche y no hay azúcar. Necesito también seis huevos: mañana es el cumpleaños de papá y quiero hacer una tarta. No necesitamos carne, todavía hay pollo. El dinero está en la mesa, debajo del libro. ¡Gracias! Mamá"],q:`Anne kaça kadar çalışıyor?|Hasta las 8:00|Hasta las 8:30;Hasta las 6:00
Sofía ne almalı?|Leche|Carne;Pollo
Anne yarın ne yapıyor?|Una tarta|Un pollo;Una fiesta en el bar
Para nerede?|Debajo del libro|En el bolso;En la cama`},
{t:["Vendo un sofá azul. Tiene dos años y está muy bien. Es largo: ¡no es para un salón pequeño! Cuesta 120 euros.","También vendo una mesa blanca con cuatro sillas: 80 euros. Una silla es un poco vieja. Vivo cerca del hospital, en el quinto piso, pero hay ascensor. Podéis venir el viernes por la tarde. Marcos"],q:`Kanepe hangi renk?|Azul|Blanco;Negro
Sandalyeli masa ne kadar?|80 euros|120 euros;84 euros
Marcos nerede oturuyor?|Cerca del hospital|Cerca del mercado;En el centro
Eşyalar ne zaman görülebilir?|El viernes por la tarde|El viernes por la mañana;Todos los días`}],
l:[{t:`Vendedora f2: ¡Buenos días! ¿Qué quiere?|Günaydın! Ne istersiniz?
Marcos m: Un kilo de tomates, por favor. ¿Cuánto cuestan las patatas?|Bir kilo domates lütfen. Patates ne kadar?
Vendedora f2: Un euro el kilo.|Kilosu bir avro.
Marcos m: Entonces, dos kilos de patatas. ¿Las naranjas son buenas?|O zaman iki kilo patates. Portakallar güzel mi?
Vendedora f2: ¡Muy buenas! ¿Quiere una?|Çok güzel! Bir tane ister misiniz?
Marcos m: Mmm, ¡sí! Pero no quiero más fruta, ya tengo mucha en casa. Gracias.|Hımm, evet! Ama daha fazla meyve istemiyorum, evde çok var zaten. Teşekkürler.`,q:`Marcos kaç kilo patates alıyor?|Dos|Uno;Tres
Patatesin kilosu ne kadar?|1 euro|2 euros;3 euros
Marcos neyi satın almıyor?|Naranjas|Tomates;Patatas`},
{t:`Dependiente m2: ¡Buenas tardes! ¿Puedo ayudar?|İyi günler! Yardımcı olabilir miyim?
Sofía f: Sí, busco un regalo para mi padre.|Evet, babama bir hediye arıyorum.
Dependiente m2: ¿Qué le gusta a su padre?|Babanız ne sever?
Sofía f: Le gusta leer y le gusta la música.|Okumayı ve müziği sever.
Dependiente m2: Este libro es muy bueno. Cuesta veinte euros.|Bu kitap çok iyi. Yirmi avro.
Sofía f: Ya tiene muchos libros. ¿Y esa camisa verde?|Zaten çok kitabı var. Peki şu yeşil gömlek?
Dependiente m2: Treinta euros. ¿Qué talla?|Otuz avro. Kaç beden?
Sofía f: La cincuenta y dos. Sí, quiero esta camisa.|Elli iki. Evet, bu gömleği istiyorum.`,q:`Hediye kime?|A su padre|A su hermano;A su marido
Neden kitap almıyor?|Ya tiene muchos.|Es muy caro.;No le gusta leer.
Sofía ne alıyor?|Una camisa|Un libro;Un bolso
Ne kadar ödüyor?|30 euros|20 euros;52 euros`},
{t:`Sofía f: Mamá, ¿qué hora es?|Anne, saat kaç?
Mamá f2: Son las seis menos cuarto. ¿Por qué?|Altıya çeyrek var. Neden?
Sofía f: ¡La fiesta empieza a las siete y no hay tarta!|Parti yedide başlıyor ve pasta yok!
Mamá f2: La tarta está en la nevera. ¿Has comprado el vino?|Pasta buzdolabında. Şarabı aldın mı?
Sofía f: No, el tío Luis trae el vino.|Hayır, şarabı Luis amca getiriyor.`,q:`Saat kaç?|5:45|6:15;6:45
Parti kaçta?|A las 7:00|A las 6:00;A las 7:15
Şarabı kim getiriyor?|El tío|La madre;Sofía`}],
y:`Çorba sıcak.|La sopa está caliente.
Ayakkabılar ne kadar?|¿Cuánto cuestan los zapatos?
Elma severim.|Me gustan las manzanas.
Mutfakta bir masa var.|En la cocina hay una mesa.;Hay una mesa en la cocina.
Siyah bir ceket arıyorum.|Busco una chaqueta negra.`,
m:{task:"Arkadaşına bu haftaki alışverişini yaz. En az 5 cümle, 30 kelime civarı.",points:["Nereye gittiğin ya da gideceğin","Ne aldığın ya da alacağın","Fiyatlar","Arkadaşına bir soru"],must:[["cuesta|euro|car[oa]|barat","Fiyattan söz ettin"],["compr|busc|quiero|necesit","Ne aldığını yazdın"]],sample:"¡Hola, Sofía!\n\nLos sábados siempre voy al mercado. La fruta es buena y no es cara. Compro dos kilos de manzanas y un queso. Hoy también busco un bolso nuevo. En el centro los bolsos cuestan cien euros, ¡en el mercado, veinte!\n\n¿Vienes conmigo?\n\nDeniz"},
s:`Hesabı iste.|La cuenta, por favor.
Başka beden olup olmadığını sor.|¿Tiene otra talla?;¿Tienen otra talla?;¿Hay otra talla?
Et yemediğini söyle.|No como carne.
Nerede ödeyebileceğini sor.|¿Dónde puedo pagar?
Saati sor.|¿Qué hora es?
Balık sevdiğini söyle.|Me gusta el pescado.`});
