K({k:"home",name:"Ev ve mahalle",story:"Don Vicente'nin denize yakın eski evi boşalacak. Kerem ve Paco eşyaları toplamaya gidiyor. Avluda kurumuş bir ağaç var: bir portakal ağacı mı? Bu konuda evi, taşınmayı ve “eskiden nasıldı”yı anlatmayı öğreneceksin.",
can:["Ev ilanlarını ve bir ev hikâyesini anlarsın.","Eski günleri anlatan birini anlarsın.","Eskiden yaşadığın yeri anlatırsın.","Eski evini anlatan bir yazı yazarsın."],
w:`Mahalle değişiyor|Balıkçı evlerinin arasında yeni oteller yükseliyor.
las afueras|şehrin dışı, banliyö|Mi prima vive en las afueras.|Kuzenim şehrin dışında oturuyor.
el barrio|mahalle|Es un barrio de pescadores.|Burası bir balıkçı mahallesi.
el dueño|sahip|El dueño quiere vender la casa.|Sahibi evi satmak istiyor.
el inquilino|kiracı|El inquilino paga el día uno.|Kiracı ayın birinde ödüyor.
alquilar|kiralamak; kiraya vermek|Quiero alquilar un piso pequeño.|Küçük bir daire kiralamak istiyorum.
mudarse|taşınmak|Mucha gente quiere mudarse al centro.|Birçok kişi merkeze taşınmak istiyor.
la mudanza|taşınma|La mudanza costó trescientos euros.|Taşınma üç yüz avro tuttu.
antiguo|eski, antika|Es un edificio muy antiguo.|Çok eski bir bina.
moderno|modern|El hotel nuevo es moderno.|Yeni otel modern.
ancho|geniş|El río es muy ancho aquí.|Irmak burada çok geniş.
estrecho|dar|El baño es estrecho.|Banyo dar.
construir|inşa etmek|Van a construir un colegio.|Bir okul inşa edecekler.

Evin içinde|Paco her odada bir şey hatırlıyor.
la terraza|teras|En verano cenamos en la terraza.|Yazın terasta yemek yeriz.
el balcón|balkon|Desde el balcón se ve el mar.|Balkondan deniz görünüyor.
el patio|avlu|En el patio hay un árbol seco.|Avluda kuru bir ağaç var.
la pared|duvar|La pared es azul.|Duvar mavi.
el techo|tavan; dam|Hay agua en el techo.|Tavanda su var.
la escalera|merdiven|La escalera hace ruido.|Merdiven gıcırdıyor.
la planta|kat; bitki|Vivimos en la segunda planta.|İkinci katta oturuyoruz.
el pasillo|koridor|El pasillo es largo y oscuro.|Koridor uzun ve karanlık.
el garaje|garaj|La moto está en el garaje.|Motosiklet garajda.
arriba|yukarıda|Los dormitorios están arriba.|Yatak odaları yukarıda.
abajo|aşağıda|La cocina está abajo.|Mutfak aşağıda.
dentro|içeride|Dentro hace más frío.|İçerisi daha soğuk.
fuera|dışarıda|El perro duerme fuera.|Köpek dışarıda uyuyor.

Eşyalar|Hangisi atılacak, hangisi kalacak?
el mueble|mobilya (parça)|Este mueble pesa cien kilos.|Bu mobilya yüz kilo.
la calefacción|kalorifer, ısıtma|La calefacción no funciona.|Kalorifer çalışmıyor.
la luz|ışık; elektrik|No hay luz en la escalera.|Merdivende ışık yok.
el ruido|gürültü|El ruido de la calle me molesta.|Sokağın gürültüsü beni rahatsız ediyor.
la manta|battaniye|Dame una manta, tengo frío.|Bana bir battaniye ver, üşüyorum.
la almohada|yastık|La almohada es muy blanda.|Yastık çok yumuşak.
la alfombra|halı|La alfombra es de Turquía.|Halı Türkiye'den.
encender|açmak (ışık, cihaz)|¿Puedes encender la lámpara?|Lambayı yakar mısın?
apagar|kapatmak (ışık, cihaz)|No quiero apagar la radio.|Radyoyu kapatmak istemiyorum.
romper|kırmak|¡Cuidado, vas a romper el espejo!|Dikkat, aynayı kıracaksın!
arreglar|tamir etmek; düzenlemek|Paco sabe arreglar muebles.|Paco mobilya tamir etmeyi bilir.
cómodo|rahat|Este sillón es muy cómodo.|Bu koltuk çok rahat.
vacío|boş|El armario está vacío.|Dolap boş.`,
g:{title:"Eskiden: vivía, había, era",scene:"Paco mahallenin eski hâlini anlatıyor.",rules:[
{h:"Oynardım, yaşardım: jugaba, vivía",p:"Geçmişteki alışkanlığı ve süren durumu anlatan zaman imperfecto'dur; Türkçedeki -irdi, -iyordu gibi. -ar fiilleri -aba, -abas, -aba, -ábamos, -aban alır; -er ve -ir fiilleri -ía, -ías, -ía, -íamos, -ían. Ben ve o biçimleri aynıdır. İpuçları: antes, de niño, siempre, todos los días.",t:[["jugaba","vivía","ben / o"],["jugabas","vivías","sen"],["jugábamos","vivíamos","biz"],["jugaban","vivían","onlar"]],ex:[["De niño jugaba en la calle.","Çocukken sokakta oynardım."],["Los domingos comíamos en la playa.","Pazarları plajda yemek yerdik."]],
gaps:[["Antes yo ___ en las afueras.","vivía",["vivíamos","vivían"],"Eskiden şehrin dışında yaşardım.","yo: -ía."],["Los vecinos ___ las puertas abiertas.","dejaban",["dejaba","dejábamos"],"Komşular kapıları açık bırakırdı.","ellos: -aban."],["Nosotros ___ agua del patio.","bebíamos",["bebían","bebemos"],"Avlunun suyunu içerdik.","nosotros: -íamos."],["Mi abuela siempre ___ la ventana por la noche.","cerraba",["cerraban","cierro"],"Ninem geceleri hep pencereyi kapatırdı.","ella: -aba."]]},
{h:"Vardı, idi, giderdi: había, era, iba",p:"Yalnız üç fiil düzensizdir: ser → era, ir → iba, ver → veía. “Vardı” için tekilde de çoğulda da había dersin: Había un horno, había dos hornos. Eski bir yeri, insanı, havayı, yaşı hep bu zamanla anlatırsın: Tenía seis años.",t:[["era, eras, era, éramos, eran","idim, idin, idi …"],["iba, ibas, iba, íbamos, iban","giderdim …"],["había","vardı"],["tenía diez años","on yaşındaydım"]],ex:[["La casa era fría, pero alegre.","Ev soğuktu ama neşeliydi."],["No había calefacción.","Kalorifer yoktu."]],
gaps:[["En el patio ___ dos árboles.","había",["habían","habíamos"],"Avluda iki ağaç vardı.","Çoğulda da había."],["La cocina ___ pequeña y oscura.","era",["eran","iba"],"Mutfak küçük ve karanlıktı.","ser, tekil: era."],["Yo ___ ocho años y tenía miedo de la oscuridad.","tenía",["era","estaba"],"Sekiz yaşındaydım ve karanlıktan korkardım.","Yaş tener ile: tenía."],["Paco y Vicente ___ juntos al puerto.","iban",["iba","eran"],"Paco'yla Vicente birlikte limana giderdi.","ir, ellos: iban."],["Desde la terraza ___ el mar.","veíamos",["víamos","veían"],"Terastan denizi görürdük.","ver, nosotros: veíamos."]]}]},
c:{title:"Eski evim",scene:"Herkes ilk evini anlatıyor.",b:`De niño vivía en un barrio tranquilo.|Çocukken sakin bir mahallede yaşardım.
En el patio había un naranjo muy viejo.|Avluda çok yaşlı bir portakal ağacı vardı.
Mi habitación era pequeña pero cómoda.|Odam küçük ama rahattı.
Antes no teníamos calefacción.|Eskiden kaloriferimiz yoktu.
Me mudé a Valencia el año pasado.|Geçen yıl Valencia'ya taşındım.
El dueño vivía en la primera planta.|Ev sahibi birinci katta yaşardı.`,y:`Çocukken Trabzon'da yaşardım.|De niño vivía en Trabzon.;De niña vivía en Trabzon.;Cuando era niño vivía en Trabzon.;Cuando era niña vivía en Trabzon.;De pequeño vivía en Trabzon.;De pequeña vivía en Trabzon.|vivía
Bir teras vardı.|Había una terraza.|había
Ev eski ve sakindi.|La casa era antigua y tranquila.;La casa era vieja y tranquila.|casa dişil
Bir daire kiralamak istiyorum.|Quiero alquilar un piso.;Quería alquilar un piso.;Quiero alquilar un apartamento.|alquilar`},
r:{title:"Calle de la Reina 46",scene:"Emlakçının ilanı ve kapının arkasında bulunan eski bir gazete kesiği.",intro:"İlanı ve Vicente'nin eski yazısını oku.",gloss:"pescadores=balıkçılar;peluquería=berber dükkânı;ladrillos=tuğlalar;sombra=gölge;reforma=tadilat",text:["SE VENDE. Casa antigua en el Cabanyal, a cinco minutos de la playa. Dos plantas, tres dormitorios, patio de veinte metros y garaje. Necesita reforma: no tiene calefacción y la escalera es estrecha. La casa estará vacía en junio. 185.000 euros.","Del periódico del barrio, 1994: “Mi casa”, por Vicente Soler.","“Yo nací en esta casa. Mi padre era pescador y la construyó con sus manos. Abajo estaba la cocina y arriba dormíamos los cinco hermanos en una habitación. No había cuarto de baño: nos lavábamos en el patio, también en enero.","En aquella época nadie cerraba la puerta. Mi madre dejaba las llaves debajo de una piedra y todos los vecinos lo sabían. En el patio plantamos un naranjo cuando nació mi hija. A su sombra corté el pelo a medio barrio. Un día se lo cortaba al panadero y al otro, al cura. ¡Qué tiempos!”"],qs:`Evin nesi eksik?|La calefacción|El patio;El garaje|no tiene calefacción y la escalera es estrecha
Evi kim yapmış?|Vicente'nin babası|Vicente'nin kendisi;Mahalleli birlikte|Mi padre era pescador y la construyó con sus manos.
Nerede yıkanırlardı?|En el patio|En la playa;En la cocina|nos lavábamos en el patio, también en enero
Portakal ağacını ne zaman dikmişler?|Kızı doğunca|Ev yapılınca;Evlendiklerinde|En el patio plantamos un naranjo cuando nació mi hija.
Vicente ağacın altında ne yapardı?|Saç keserdi|Balık temizlerdi;Kitap okurdu|A su sombra corté el pelo a medio barrio.`},
l:{title:"Avludaki ağaç",scene:"Paco ve Kerem eski evin avlusunda. Kafes masanın üstünde.",lines:`Paco m2: ¡Cuántos recuerdos! Aquí había una mesa larga.|Ne çok anı! Burada uzun bir masa vardı.
Kerem m: ¿Usted venía mucho a esta casa?|Bu eve çok gelir miydiniz?
Paco m2: Todos los domingos. Vicente cocinaba y yo traía el vino.|Her pazar. Vicente yemek yapardı, ben şarap getirirdim.
Kerem m: No sabía que eran amigos.|Arkadaş olduğunuzu bilmiyordum.
Paco m2: Íbamos al mismo colegio. ¡Era un niño terrible!|Aynı okula giderdik. Korkunç bir çocuktu!
Kerem m: ¿Y ese árbol seco?|Peki şu kuru ağaç?
Paco m2: Era un naranjo precioso. Daba cien kilos de naranjas.|Harika bir portakal ağacıydı. Yüz kilo portakal verirdi.
Kerem m: ¿Un naranjo? ¡“Debajo del naranjo”! Capitán lo repite cada día.|Portakal ağacı mı? “Portakal ağacının altında!” Capitán her gün bunu tekrarlıyor.
Paco m2: Ese loro ve mucho la tele. Venga, ayúdame con el mueble.|O papağan çok televizyon izliyor. Hadi, mobilyaya yardım et.`,qs:`Paco bu eve ne sıklıkta gelirdi?|Her pazar|Her gün;Yılda bir|2
Paco ne getirirdi?|El vino|La comida;Las naranjas|2
Paco ve Vicente nereden tanışıyor?|Del colegio|Del trabajo;De la playa|4
Kuru ağaç ne ağacı?|Un naranjo|Un limonero;Un manzano|6
Paco'ya göre papağan neden öyle konuşuyor?|Çok televizyon izliyor|Ağacı hatırlıyor;Aç|8`},
s:{title:"Eskiden nasıldı?",scene:"Yeni komşun sana eski evini soruyor.",rep:`De niño vivía en un pueblo.|Çocukken bir köyde yaşardım.
La casa era grande y tranquila.|Ev büyük ve sakindi.
En el patio había un árbol.|Avluda bir ağaç vardı.
Me mudé el año pasado.|Geçen yıl taşındım.
La calefacción no funciona.|Kalorifer çalışmıyor.`,me:"Sen",other:"Komşu",g:"m2",role:`¿Usted es el nuevo inquilino? ¡Bienvenido!|Sí, me mudé ayer.|Evet de, dün taşındığını söyle.
¿Dónde vivía antes?|Vivía en un piso en el centro.|Merkezde bir dairede yaşadığını söyle.
¿Y cómo era?|Era pequeño y había mucho ruido.|Küçük olduğunu, çok gürültü olduğunu söyle.
Aquí se está tranquilo. ¿Ya tiene muebles?|No, el salón todavía está vacío.|Hayır de, salonun hâlâ boş olduğunu söyle.
Tengo una mesa vieja en el garaje. ¿La quiere?|¡Sí, gracias! Es usted muy amable.|Evet de, teşekkür et ve çok kibar olduğunu söyle.`,own:["Çocukken oturduğun evi anlat. Yaklaşık 45 saniye konuş ve bunları söyle:",["Nerede yaşadığın ve kaç yaşında olduğun","Evin nasıl olduğu","Odanda neler olduğu","Kimlerle yaşadığın","Neyi sevdiğin ya da sevmediğin"],["De niño / niña vivía …","La casa era …","Había …","Vivía con …","Me gustaba …"],"De niña vivía en un edificio de cinco plantas en Izmir. El piso era pequeño, pero tenía mucha luz. En mi habitación había dos camas y una alfombra roja. Vivía con mis padres y mi abuela. Desde el balcón veíamos el mar. Me gustaba mucho, pero la calle tenía mucho ruido."]},
y:{title:"Benim evim",scene:"Mahalle gazetesi eski ev hikâyelerini yeniden topluyor.",order:["“Mi primera casa”, por Mateo","De niño vivía con mis abuelos en las afueras.","La casa era fría, pero en la cocina siempre había sopa caliente.","Por la noche mi abuelo contaba historias del mar.","¿Y vosotros? ¿Dónde vivíais de niños?","Mateo"],task:"Çocukken ya da eskiden oturduğun evi yaz. En az 5 cümle, 45 kelime civarı.",points:["Nerede ve kiminle yaşadığın","Evin nasıl olduğu (era)","Neler olduğu (había)","Her zaman yaptığın bir şey","Okurlara bir soru"],starts:["De niño / niña …","La casa era …","Había …","Los domingos …","¿Y vosotros, …?"],must:[["\\w+aba|v[ií]v[ií]a|ten[ií]a|com[ií]a|\\w+[ií]amos","imperfecto kullandın"],["\\bera\\b|hab[ií]a","era ya da había kullandın"]],sample:"“Mi primera casa”\n\nDe niño vivía con mis padres y dos hermanos en las afueras de Ankara. El piso era pequeño, pero cómodo. En nuestra habitación había tres camas y un armario muy viejo. Los domingos jugábamos en la escalera y el dueño siempre gritaba.\n\n¿Y vosotros? ¿Teníais una habitación para vosotros solos?\n\nDeniz"},
t:{scene:"Mobilya kamyona sığdı. Capitán avluya son bir kez bakıp bağırdı.",r:`Alquilo estudio con muebles, tercera planta sin ascensor. Barrio tranquilo, balcón, 480 euros al mes.|Dairede ne yok?|Ascensor|Balcón;Muebles
Antes aquí había una fábrica de jabón. En 2005 construyeron un centro comercial moderno.|Burada eskiden ne vardı?|Una fábrica|Un centro comercial;Un colegio
La mudanza fue un desastre: llovía, la escalera era estrecha y el sofá se quedó fuera toda la noche.|Kanepeye ne oldu?|Gece dışarıda kaldı|Kırıldı;Merdivende kaldı`,l:`f: ¿Cómo era tu casa antigua? ~m: Cómoda, pero muy oscura.|Eski evin sorunu neymiş?|Karanlıktı|Rahatsızdı;Gürültülüydü
m: ¿Quién vive arriba? ~f2: Nadie. El piso está vacío desde enero.|Üst katta kim oturuyor?|Hiç kimse|Ev sahibi;Yeni bir kiracı
f: ¿Dónde está la alfombra? ~m2: Fuera, en la terraza. Estaba sucia.|Halı nerede?|Terasta|Salonda;Garajda`,y:`Mutfak küçüktü.|La cocina era pequeña.
İki oda vardı.|Había dos habitaciones.;Había dos dormitorios.
Kalorifer çalışmıyor.|La calefacción no funciona.`,s:`Çocukken köyde yaşadığını söyle.|De niño vivía en un pueblo.;De niña vivía en un pueblo.;Cuando era niño vivía en un pueblo.;Cuando era niña vivía en un pueblo.
Bir daire kiralamak istediğini söyle.|Quiero alquilar un piso.;Quería alquilar un piso.
Eski evin sakin olduğunu söyle.|La casa antigua era tranquila.;Mi casa antigua era tranquila.;La casa vieja era tranquila.`}});
