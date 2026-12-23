K({k:"people",name:"İnsanlar ve aile",story:"Kerem Trabzon'dan Valencia'ya taşındı. Bugün ev arkadaşı Lucía'yla tanışıyor. Bu konuda selam vermeyi, kendini ve aileni tanıtmayı öğreneceksin.",
can:["Birinin kendini ve ailesini tanıttığı kısa mesajı anlarsın.","İki kişinin tanışma konuşmasını anlarsın.","Kendini ve aileni sesli tanıtır, basit soru sorarsın.","Kendini tanıtan kısa bir mesaj yazarsın."],
w:`Merhaba!|Kerem zile basıyor. Lucía açıyor.
hola|merhaba|¡Hola! Soy Kerem.|Merhaba! Ben Kerem.
buenos días|günaydın|Buenos días, señora López.|Günaydın Bayan López.
buenas tardes|iyi günler (öğleden sonra)|Buenas tardes, soy Lucía.|İyi günler, ben Lucía.
buenas noches|iyi akşamlar; iyi geceler|Buenas noches, Paco.|İyi geceler Paco.
adiós|hoşça kal|¡Adiós, Lucía!|Hoşça kal Lucía!
¿qué tal?|nasılsın?, ne haber?|Hola, Diego, ¿qué tal?|Merhaba Diego, ne haber?
gracias|teşekkürler|Muy bien, gracias. ¿Y tú?|Çok iyiyim, teşekkürler. Ya sen?
sí|evet|Sí, soy de Trabzon.|Evet, Trabzonluyum.
no|hayır|No, soy Kerem.|Hayır, ben Kerem.
encantado|memnun oldum|Soy Diego, encantado.|Ben Diego, memnun oldum.
llamarse|adı … olmak|Me llamo Kerem.|Adım Kerem.
ser|olmak (kim, nereli, nasıl)|Somos de Turquía.|Biz Türkiyeliyiz.
tener|sahip olmak|Tengo una maleta grande.|Büyük bir bavulum var.

Anne, baba, kardeş|Lucía salondaki aile fotoğrafını gösteriyor.
la familia|aile|Mi familia es grande.|Ailem büyük.
la madre|anne|Mi madre es de Valencia.|Annem Valencialı.
el padre|baba|Mi padre se llama Hasan.|Babamın adı Hasan.
el hermano|erkek kardeş, ağabey|Mi hermano es Mateo.|Erkek kardeşim Mateo.
la hermana|kız kardeş, abla|Tengo una hermana.|Bir kız kardeşim var.
el hijo|oğul|Mi hijo tiene tres años.|Oğlum üç yaşında.
la hija|kız evlat|Su hija se llama Vera.|Kızının adı Vera.
el marido|koca|Mi marido es español.|Kocam İspanyol.
la mujer|kadın; karı (eş)|Su mujer es turca.|Karısı Türk.
casado|evli|Mateo está casado.|Mateo evli.
soltero|bekâr|Kerem está soltero.|Kerem bekâr.
quién|kim|¿Quién es ella?|O kim?

Dede, kuzen, arkadaş|Fotoğraftaki herkes sırayla anlatılıyor.
el abuelo|dede|Mi abuelo se llama Paco.|Dedemin adı Paco.
la abuela|büyükanne|La abuela es de Sevilla.|Büyükanne Sevillalı.
el tío|amca, dayı|Mi tío es médico.|Amcam doktor.
la tía|teyze, hala|La tía Carmen está soltera.|Carmen teyze bekâr.
el primo|kuzen (erkek)|Diego es mi primo.|Diego kuzenim.
el niño|erkek çocuk|El niño tiene dos años.|Çocuk iki yaşında.
la niña|kız çocuk|La niña se llama Vera.|Kızın adı Vera.
el amigo|arkadaş (erkek)|Kerem es un amigo.|Kerem bir arkadaş.
la amiga|arkadaş (kadın)|Mei es una amiga de Kerem.|Mei, Kerem'in bir arkadaşı.
joven|genç|Mi tía es muy joven.|Teyzem çok genç.
y|ve|Soy Lucía y tengo un gato.|Ben Lucía ve bir kedim var.

Kim bu insanlar?|Apartmanda tanımadığı çok kişi var.
el hombre|adam, erkek|¿Quién es ese hombre?|Şu adam kim?
el chico|delikanlı, genç erkek|El chico es de Madrid.|Delikanlı Madridli.
la chica|genç kız|La chica se llama Mei.|Genç kızın adı Mei.
la persona|kişi|Es una persona simpática.|Sevimli bir insan.
la gente|insanlar|La gente aquí es amable.|Buradaki insanlar kibar.
el nombre|ad, isim|Mi nombre es Kerem.|Benim adım Kerem.
el apellido|soyadı|Mi apellido es Aydın.|Soyadım Aydın.
el señor|bay, beyefendi|El señor es de Bilbao.|Beyefendi Bilbaolu.
la señora|bayan, hanımefendi|La señora se llama Rosa.|Hanımefendinin adı Rosa.
amable|kibar, nazik|Lucía es muy amable.|Lucía çok kibar.
simpático|sevimli, cana yakın|Diego es simpático.|Diego cana yakın.
de|-in, -nin; -li, -den|Mateo es el hermano de Lucía.|Mateo, Lucía'nın erkek kardeşi.`,
g:{title:"ser ve tener",scene:"Kerem kendini ve ailesini tanıtacak.",rules:[
{h:"Ben …im: ser fiili",p:"Türkçedeki -im, -sin, -dir eklerinin yerini ser tutar ve kişiye göre tamamen değişir. Fiil kişiyi gösterdiği için yo, tú çoğu zaman söylenmez. Olumsuzda fiilin önüne no gelir. Nereli olduğunu ser de ile söylersin.",t:[["(yo) soy","","ben …im"],["(tú) eres","","sen …sin"],["(él / ella) es","","o …dir"],["(nosotros) somos","","biz …iz"],["(ellos) son","","onlar …dir"]],ex:[["Soy Kerem.","Ben Kerem."],["¿Eres de Madrid?","Madridli misin?"],["Diego no es turco.","Diego Türk değil."]],
gaps:[["Yo ___ Kerem.","soy",["es","eres"],"Ben Kerem.","Yo ile soy gelir."],["Tú ___ muy simpática.","eres",["es","soy"],"Çok cana yakınsın.","Tú ile eres gelir."],["Lucía ___ de Valencia.","es",["eres","son"],"Lucía Valencialı.","Lucía = ella, tek kişi: es."],["Nosotros ___ de Turquía.","somos",["son","soy"],"Biz Türkiyeliyiz.","Nosotros ile somos gelir."],["Mi tío ___ es español.","no",["sí","nada"],"Amcam İspanyol değil.","Olumsuzda fiilin önüne no gelir."]]},
{h:"Kardeşim var, 28 yaşındayım: tener",p:"“Var, sahibim” demek için tener kullanılır. İspanyolcada yaş da tener ile söylenir: Tengo veintiocho años, kelimesi kelimesine “yirmi sekiz yılım var”.",t:[["(yo) tengo","","benim … var"],["(tú) tienes","","senin … var"],["(él / ella) tiene","","onun … var"],["(nosotros) tenemos","","bizim … var"],["(ellos) tienen","","onların … var"]],ex:[["Tengo un hermano.","Bir erkek kardeşim var."],["¿Cuántos años tienes?","Kaç yaşındasın?"]],
gaps:[["Yo ___ una hermana.","tengo",["tiene","soy"],"Bir kız kardeşim var.","Yo ile tengo gelir."],["¿Cuántos años ___ tú?","tienes",["eres","tiene"],"Kaç yaşındasın?","Yaş tener ile söylenir: tienes."],["Mi abuelo ___ ochenta años.","tiene",["es","tengo"],"Dedem seksen yaşında.","Yaşta ser değil tener: tiene."],["Nosotros ___ dos hijos.","tenemos",["somos","tienen"],"İki çocuğumuz var.","Nosotros ile tenemos gelir."]]}]},
c:{title:"Kendini tanıt",scene:"Kerem kurstaki ilk gününe hazırlanıyor.",b:`Me llamo Kerem.|Adım Kerem.
Soy de Trabzon.|Trabzonluyum.
Tengo veintiocho años.|Yirmi sekiz yaşındayım.
Mi hermana se llama Zeynep.|Kız kardeşimin adı Zeynep.
¿Cómo te llamas?|Adın ne?
Mis padres son de Turquía.|Annemle babam Türkiyeli.`,y:`Bir erkek kardeşim var.|Tengo un hermano.;Yo tengo un hermano.|var = tengo
Lucía Valencialı.|Lucía es de Valencia.|ser de …
Kaç yaşındasın?|¿Cuántos años tienes?;¿Cuántos años tienes tú?|Yaş tener ile: tienes
Diego kim?|¿Quién es Diego?|kim = quién`},
r:{title:"Lucía'nın mesajı",scene:"Taşınmadan önce Lucía Kerem'e yazmıştı.",intro:"Bir mesaj okuyorsun. Önce bir kez baştan sona oku.",gloss:"vivo=yaşıyorum, oturuyorum;estudio=okuyorum;derecho=hukuk;con=ile;hasta pronto=yakında görüşürüz",text:["¡Hola, Kerem!","Me llamo Lucía y tengo veinticinco años. Soy de Valencia. Estudio derecho.","Vivo con mi abuelo. Se llama Paco y tiene setenta y nueve años. ¡Es muy simpático! Mis padres son de Sevilla. Mi madre se llama Pilar y mi padre se llama Andrés.","Tengo un hermano, Mateo. Está casado y tiene una hija: Vera tiene cuatro años.","¿Y tú? ¿Tienes hermanos?","¡Hasta pronto! Lucía"],qs:`Lucía nereli?|De Valencia|De Sevilla;De Madrid|Soy de Valencia.
Paco kim?|El abuelo de Lucía|El padre de Lucía;El hermano de Lucía|Vivo con mi abuelo. Se llama Paco y tiene setenta y nueve años.
“Lucía vive con sus padres.” Doğru mu, yanlış mı?|Falso (yanlış)|Verdadero (doğru);No se sabe (belli değil)|Vivo con mi abuelo.
Mateo evli mi?|Evet|Hayır;Söylenmiyor|Está casado y tiene una hija: Vera tiene cuatro años.
Vera kaç yaşında?|Cuatro años|Catorce años;Cinco años|Está casado y tiene una hija: Vera tiene cuatro años.`},
l:{title:"Kapıda tanışma",scene:"Kerem bavuluyla kapının önünde.",lines:`Lucía f: ¡Hola! ¿Eres Kerem?|Merhaba! Sen Kerem misin?
Kerem m: Sí, soy Kerem. Encantado.|Evet, ben Kerem. Memnun oldum.
Lucía f: Encantada, soy Lucía. ¿Qué tal?|Ben de memnun oldum, ben Lucía. Nasılsın?
Kerem m: Bien, gracias. ¿Y tú?|İyiyim, teşekkürler. Ya sen?
Lucía f: ¡Muy bien! ¿Eres de Ankara?|Çok iyiyim! Ankaralı mısın?
Kerem m: No, soy de Trabzon.|Hayır, Trabzonluyum.
Lucía f: Mira, él es mi abuelo Paco.|Bak, bu dedem Paco.
Paco m2: ¡Hola, chico! ¿Tienes hermanos?|Merhaba delikanlı! Kardeşin var mı?
Kerem m: Sí, tengo una hermana. Se llama Zeynep y tiene quince años.|Evet, bir kız kardeşim var. Adı Zeynep, on beş yaşında.
Paco m2: ¡Bienvenido a Valencia!|Valencia'ya hoş geldin!`,qs:`Kerem nasıl?|Bien|Mal;Söylenmiyor|3
Kerem nereli?|De Trabzon|De Ankara;De Valencia|5
Paco kim?|El abuelo de Lucía|El tío de Kerem;El marido de Lucía|6
Zeynep kim?|La hermana de Kerem|La hija de Paco;La amiga de Lucía|8
Zeynep kaç yaşında?|Quince|Cinco;Cincuenta|8`},
s:{title:"Tanış",scene:"Kursta yanına biri oturdu. Tanışıyorsunuz.",rep:`¡Hola! Me llamo Kerem.|Merhaba! Adım Kerem.
Soy de Trabzon.|Trabzonluyum.
¿Cómo te llamas?|Adın ne?
Tengo una hermana.|Bir kız kardeşim var.
Bien, gracias. ¿Y tú?|İyiyim, teşekkürler. Ya sen?`,me:"Yeni kursiyer",other:"Mei",g:"f2",role:`¡Hola! ¿Qué tal?|Bien, gracias. ¿Y tú?|İyi olduğunu söyle, teşekkür et ve ona sor.
Muy bien. Yo soy Mei. ¿Y tú?|Me llamo Kerem. Encantado.|Adının Kerem olduğunu ve memnun olduğunu söyle.
Encantada. Soy de Taipéi. ¿Y tú?|Soy de Turquía.|Türkiyeli olduğunu söyle.
¿Tienes hermanos?|Sí, tengo una hermana.|Evet de, bir kız kardeşin olduğunu söyle.
¿Cuántos años tiene?|Tiene quince años.|On beş yaşında olduğunu söyle.`,own:["Kendini tanıt. Yaklaşık 30 saniye konuş ve bunları söyle:",["Adın","Nereli olduğun","Yaşın","Ailenden iki kişi"],["Me llamo …","Soy de …","Tengo … años.","Mi madre se llama …","Tengo un hermano / una hermana."],"¡Hola! Me llamo Deniz y soy de Ankara. Tengo treinta años y estoy casado. Mi mujer se llama Ela. Tenemos una hija. Mis padres son de Turquía también."]},
y:{title:"Kendini tanıt",scene:"Kursun mesaj grubunda herkes kendini tanıtıyor.",order:["¡Hola a todos!","Me llamo Kerem y soy de Trabzon.","Tengo veintiocho años.","Tengo una hermana, se llama Zeynep.","¿Y vosotros? ¿De dónde sois?","Kerem"],task:"Şimdi kendi mesajını yaz. En az 5 cümle, 30 kelime civarı.",points:["Selam ver","Adını ve nereli olduğunu yaz","Yaşını yaz","Ailenden söz et","Bir soru sor"],starts:["¡Hola a todos!","Me llamo …","Soy de …","Tengo … años.","Mi madre …"],must:[["\\bme llamo\\b|\\bmi nombre\\b|\\bsoy\\b","Kendini tanıttın"],["madre|padre|herman|mujer|marido|hij|familia|abuel","Ailenden söz ettin"]],sample:"¡Hola a todos!\n\nMe llamo Deniz y soy de Ankara. Tengo treinta años. Estoy casado. Mi mujer se llama Ela y tenemos una hija. Ella tiene cuatro años. Mis padres son de Turquía.\n\n¿Y vosotros? ¿Tenéis hijos?\n\nDeniz"},
t:{scene:"Kerem artık herkesi tanıyor.",r:`Me llamo Mei. Soy de Taipéi y tengo un hermano en Valencia.|Mei nereli?|De Taipéi|De Valencia;De Trabzon
La señora Rosa está casada. Tiene dos hijas y un hijo.|Rosa'nın kaç kızı var?|Dos|Una;Tres
Ella es Vera. Es la hija de Mateo.|Vera kim?|La hija de Mateo|La hermana de Mateo;La mujer de Mateo`,l:`m: ¿Ella es tu hermana? ~f: No, es una amiga.|Fotoğraftaki kim?|Arkadaşı|Kız kardeşi;Annesi
f: ¡Buenos días, Paco! ~m2: ¡Buenos días, Lucía!|Günün hangi vakti?|Sabah|Öğleden sonra;Gece
m: ¿Cuántos años tiene tu hijo? ~f: Tiene siete años.|Çocuk kaç yaşında?|Yedi|Altı;On yedi`,y:`Adım Kerem.|Me llamo Kerem.;Soy Kerem.;Mi nombre es Kerem.
Annem Valencialı.|Mi madre es de Valencia.
Yirmi yaşındayım.|Tengo veinte años.`,s:`Birine adını sor.|¿Cómo te llamas?
Bir erkek kardeşin olduğunu söyle.|Tengo un hermano.
İyi olduğunu söyle ve teşekkür et.|Bien, gracias.;Muy bien, gracias.;Estoy bien, gracias.`}});
