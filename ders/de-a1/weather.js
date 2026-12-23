K({k:"weather",name:"Hava, doğa ve hayvanlar",story:"Melike İzmir'in güneşini özlüyor. Frankfurt'ta ilk kar düşmek üzere. Bu konuda havadan, doğadan ve mevsimlerden söz etmeyi öğreneceksin.",
can:["Kısa bir hava durumunu ve doğa mesajını anlarsın.","Hava üzerine yapılan konuşmayı anlarsın.","Havayı ve sevdiğin mevsimi anlatırsın.","Yaşadığın yerdeki havayı anlatan kısa bir mesaj yazarsın."],
w:`Bugün hava nasıl?|Melike perdeyi açıyor.
das Wetter|hava (durumu)|Das Wetter ist heute schön.|Hava bugün güzel.
die Sonne|güneş|Die Sonne scheint.|Güneş parlıyor.
scheinen|parlamak (güneş)|Morgen soll die Sonne scheinen.|Yarın güneş açacakmış.
der Regen|yağmur|Der Regen ist kalt.|Yağmur soğuk.
regnen|yağmur yağmak|Morgen soll es regnen.|Yarın yağmur yağacakmış.
der Wind|rüzgâr|Der Wind ist stark.|Rüzgâr kuvvetli.
die Wolke|bulut|Die Wolke ist grau.|Bulut gri.
der Himmel|gökyüzü|Der Himmel ist blau.|Gökyüzü mavi.
warm|ılık, sıcak|Heute ist es warm.|Bugün hava ılık.
heiß|çok sıcak|Im August ist es heiß.|Ağustosta hava çok sıcak.
kalt|soğuk|Im Winter ist es kalt.|Kışın hava soğuk.
kühl|serin|Am Abend ist es kühl.|Akşam hava serin.
das Grad|derece|Es sind nur fünf Grad.|Hava sadece beş derece.

Dört mevsim|Frau Krüger'in bahçesi her mevsim başka.
der Frühling|ilkbahar|Der Frühling beginnt im März.|İlkbahar martta başlıyor.
der Sommer|yaz|Der Sommer ist kurz.|Yaz kısa.
der Herbst|sonbahar|Der Herbst ist schön hier.|Sonbahar burada güzel.
der Winter|kış|Der Winter ist lang.|Kış uzun.
der Schnee|kar|Der Schnee ist weiß.|Kar beyaz.
schneien|kar yağmak|Morgen soll es schneien.|Yarın kar yağacakmış.
der Februar|şubat|Im Februar schneit es oft.|Şubatta sık sık kar yağar.
der April|nisan|Im April regnet es viel.|Nisanda çok yağmur yağar.
der Juni|haziran|Im Juni sind die Tage lang.|Haziranda günler uzun.
der August|ağustos|Im August sind wir am Meer.|Ağustosta denizdeyiz.
der September|eylül|Im September ist es noch warm.|Eylülde hava hâlâ ılık.
der November|kasım|Im November ist es dunkel.|Kasımda hava karanlık.

Doğada|Pazar günü ormana gidiyorlar.
der Baum|ağaç|Der Baum ist sehr alt.|Ağaç çok yaşlı.
die Blume|çiçek|Die Blume ist gelb.|Çiçek sarı.
der Wald|orman|Der Wald ist ruhig.|Orman sessiz.
der See|göl|Der See ist kalt.|Göl soğuk.
der Fluss|nehir|Der Fluss heißt Main.|Nehrin adı Main.
wie|nasıl|Wie ist das Wetter?|Hava nasıl?
schon|zaten, çoktan|Es ist schon dunkel.|Hava çoktan karardı.
in|içinde; içine|Wir gehen in den Wald.|Ormana gidiyoruz.
aus|-den (köken, içinden)|Der Wind kommt aus Norden.|Rüzgâr kuzeyden geliyor.
glauben|inanmak, sanmak|Wir glauben das nicht.|Buna inanmıyoruz.

Hayvanlar|Frau Krüger'in kedisi yine kayıp.
das Tier|hayvan|Das Tier hat Angst.|Hayvan korkuyor.
der Hund|köpek|Der Hund spielt im Garten.|Köpek bahçede oynuyor.
die Katze|kedi|Die Katze schläft auf dem Sofa.|Kedi kanepede uyuyor.
leben|yaşamak|Im Wald leben viele Tiere.|Ormanda çok hayvan yaşar.
kennen|tanımak, bilmek|Kennen Sie meine Katze?|Kedimi tanıyor musunuz?
verlieren|kaybetmek|Ich möchte den Schlüssel nicht verlieren.|Anahtarı kaybetmek istemiyorum.
gehören|ait olmak|Die Tiere gehören Frau Krüger.|Hayvanlar Bayan Krüger'e ait.
denken|düşünmek|Wir denken oft an Izmir.|Sık sık İzmir'i düşünüyoruz.
werden|olmak (bir şeye dönüşmek)|Die Tage werden kurz.|Günler kısalıyor.
möglich|mümkün|Schnee im April ist möglich.|Nisanda kar mümkün.`,
g:{title:"es ist, es regnet ve war, hatte",scene:"Melike hem bugünün hem dünün havasını anlatıyor.",rules:[
{h:"Hava: es",p:"Havadan söz ederken özne hep es olur: es ist kalt, es regnet, es schneit. Derecede çoğul kullanılır: Es sind 20 Grad.",t:[["Es ist kalt.","","Hava soğuk."],["Es regnet.","","Yağmur yağıyor."],["Es schneit.","","Kar yağıyor."],["Die Sonne scheint.","","Güneş parlıyor."]],ex:[["Heute regnet es.","Bugün yağmur yağıyor."],["Es sind zehn Grad.","Hava on derece."]],
gaps:[["___ regnet heute.","Es",["Er","Das"],"Bugün yağmur yağıyor.","Havada özne es."],["Im Winter ___ es oft.","schneit",["schneien","schneie"],"Kışın sık sık kar yağar.","es: schneit."],["Heute ___ es kalt.","ist",["hat","sind"],"Bugün hava soğuk.","Sıfatla es ist."],["Die Sonne ___.","scheint",["scheinen","scheine"],"Güneş parlıyor.","die Sonne = sie: scheint."]]},
{h:"Dün: war ve hatte",p:"Geçmişte sein için war, haben için hatte kullanılır. Ich ve er / sie / es aynıdır.",t:[["ich bin → ich war","","… idim"],["du bist → du warst","","… idin"],["wir sind → wir waren","","… idik"],["ich habe → ich hatte","","… -im vardı"],["wir haben → wir hatten","","… -imiz vardı"]],ex:[["Gestern war es warm.","Dün hava ılıktı."],["Wir hatten keine Zeit.","Vaktimiz yoktu."]],
gaps:[["Gestern ___ es sehr kalt.","war",["ist","warst"],"Dün hava çok soğuktu.","Geçmiş: es war."],["Wir ___ am Sonntag im Wald.","waren",["war","sind"],"Pazar günü ormandaydık.","wir: waren."],["Ich ___ gestern keine Zeit.","hatte",["habe","war"],"Dün vaktim yoktu.","haben → hatte."],["___ du auch im Park?","Warst",["War","Bist"],"Sen de parkta mıydın?","du: warst."],["Wir ___ gestern Glück mit dem Wetter.","hatten",["hatte","waren"],"Dün hava konusunda şanslıydık.","wir: hatten."]]}]},
c:{title:"Havayı anlat",scene:"Annesi telefonda havayı soruyor.",b:`Heute scheint die Sonne.|Bugün güneş parlıyor.
Gestern war es sehr kalt.|Dün hava çok soğuktu.
Im Winter schneit es oft.|Kışın sık sık kar yağar.
Wie ist das Wetter?|Hava nasıl?
Wir waren gestern im Wald.|Dün ormandaydık.
Die Katze schläft im Garten.|Kedi bahçede uyuyor.`,y:`Yağmur yağıyor.|Es regnet.|Özne es
Dün hava sıcaktı.|Gestern war es warm.;Es war gestern warm.;Gestern war es heiß.|war
Bir köpeğim var.|Ich habe einen Hund.|der Hund → einen
Vaktim yoktu.|Ich hatte keine Zeit.|haben → hatte`},
r:{title:"Hafta sonu havası",scene:"Lena pazar gezisi için hava durumuna bakıyor.",intro:"Bir hava durumu okuyorsun. Önce bir kez baştan sona oku.",gloss:"Norden=kuzey;Süden=güney;stark=kuvvetli;bis zu=…-e kadar;Vorsicht=dikkat",text:["Das Wetter am Wochenende","Am Freitag regnet es im Norden. Im Süden scheint die Sonne, es sind 12 Grad.","Am Samstag kommt starker Wind. Es ist kalt, nur drei Grad. In Frankfurt ist der Himmel grau, aber es regnet nicht.","Am Sonntag schneit es in den Bergen. Vorsicht auf der Straße! In der Stadt ist es sonnig und kalt.","Am Montag wird es warm, bis zu 14 Grad."],qs:`Cuma günü güneyde hava nasıl?|Sonnig|Kalt;Windig|Im Süden scheint die Sonne, es sind 12 Grad.
Cumartesi kaç derece?|Drei|Zwölf;Vierzehn|Es ist kalt, nur drei Grad.
Cumartesi Frankfurt'ta ne yok?|Regen|Wind;Wolken|In Frankfurt ist der Himmel grau, aber es regnet nicht.
Pazar günü nerede kar yağıyor?|In den Bergen|In der Stadt;Im Norden|Am Sonntag schneit es in den Bergen.
Hava ne zaman ısınıyor?|Am Montag|Am Sonntag;Am Freitag|Am Montag wird es warm, bis zu 14 Grad.`},
l:{title:"Kedi nerede?",scene:"Frau Krüger kapıyı çalıyor, telaşlı.",lines:`Krüger f2: Frau Yılmaz, kennen Sie meine Katze?|Bayan Yılmaz, kedimi tanıyor musunuz?
Melike f: Ja, natürlich. Sie ist schwarz und heißt Mimi.|Evet, tabii. Siyah, adı da Mimi.
Krüger f2: Sie ist weg! Gestern Abend war sie noch im Garten.|Kayıp! Dün akşam hâlâ bahçedeydi.
Melike f: Oh nein! Und in der Nacht war es so kalt.|Ah hayır! Gece de hava çok soğuktu.
Krüger f2: Ja, es waren nur zwei Grad!|Evet, sadece iki dereceydi!
Melike f: Vielleicht ist sie im Keller. Dort ist es warm.|Belki bodrumdadır. Orası sıcak.
Krüger f2: Nein, dort war ich schon.|Hayır, oraya baktım bile.
Melike f: Moment! Was ist das auf dem Balkon?|Bir dakika! Balkondaki o şey ne?
Krüger f2: Mimi! Da bist du!|Mimi! Buradaymışsın!
Melike f: Sie hat Hunger. Ich hole Milch.|Karnı aç. Süt getireyim.`,qs:`Kedi ne renk?|Schwarz|Weiß;Grau|1
Dün akşam kedi neredeydi?|Im Garten|Im Keller;Auf dem Sofa|2
Gece kaç dereceydi?|Zwei|Zwölf;Zehn|4
Kediyi nerede buluyorlar?|Auf dem Balkon|Im Keller;Im Garten|7
Melike ne getiriyor?|Milch|Wasser;Fisch|9`},
s:{title:"Havadan sudan",scene:"Komşunla asansörü bekliyorsun.",rep:`Wie ist das Wetter heute?|Bugün hava nasıl?
Es ist kalt und es regnet.|Hava soğuk ve yağmur yağıyor.
Gestern war es schön.|Dün hava güzeldi.
Ich mag den Sommer.|Yazı severim.
Wir waren am See.|Göldeydik.`,me:"Sen",other:"Frau Krüger",g:"f2",role:`Guten Morgen! Es ist kalt heute.|Ja, es sind nur drei Grad.|Evet de, sadece üç derece olduğunu söyle.
Mögen Sie den Winter?|Nein, ich mag den Sommer.|Hayır de, yazı sevdiğini söyle.
Wie ist das Wetter in der Türkei?|Im Sommer ist es sehr heiß.|Yazın çok sıcak olduğunu söyle.
Schön! Waren Sie gestern im Park?|Nein, ich hatte keine Zeit.|Hayır de, vaktin olmadığını söyle.
Schade. Ist das Ihr Hund?|Ja, das ist mein Hund.|Evet de, senin köpeğin olduğunu söyle.`,own:["Havayı ve sevdiğin mevsimi anlat. Yaklaşık 30 saniye konuş ve bunları söyle:",["Bugün hava nasıl","Dün nasıldı","En sevdiğin mevsim","O mevsimde ne yaptığın"],["Heute ist es …","Gestern war es …","Ich mag den …","Im Sommer …","Dann gehe ich …"],"Heute ist es kalt und der Himmel ist grau. Gestern war es warm, aber wir hatten viel Wind. Ich mag den Frühling. Im Frühling gehe ich gern in den Park."]},
y:{title:"Sizde hava nasıl?",scene:"Tim soruyor: “Wie ist das Wetter in der Türkei?”",order:["Hallo Papa,","in Frankfurt ist es schon Winter.","Heute sind es nur zwei Grad und es schneit.","Gestern war ich mit Lena im Wald.","Wie ist das Wetter in Izmir?","Melike"],task:"Şimdi Tim'e yaşadığın yerdeki havayı yaz. En az 5 cümle, 30 kelime civarı.",points:["Selam ver","Bugünkü havayı yaz","Dünkü havayı yaz","Sevdiğin mevsimi yaz","Bir soru sor"],starts:["Hallo Tim,","heute ist es …","Gestern war es …","Im Sommer …","Wie ist das Wetter in …?"],must:[["\\bes (ist|sind|regnet|schneit)|ist es|sind es|regnet es|schneit es|sonne|wetter","Havayı anlattın"],["\\b(war|waren|hatte|hatten)\\b","Dünü war ya da hatte ile yazdın"]],sample:"Hallo Tim,\n\nheute ist das Wetter in Istanbul schön. Es sind 15 Grad und die Sonne scheint. Gestern war es kalt und wir hatten viel Wind. Ich mag den Sommer. Im Sommer ist es heiß und wir sind oft am Meer.\n\nWie ist das Wetter in Frankfurt?\n\nDeniz"},
t:{scene:"Kar yağıyor, Mimi içeride.",r:`Heute in Hamburg: Regen und Wind, acht Grad.|Hamburg'da hava nasıl?|Yağmurlu ve rüzgârlı|Güneşli;Karlı
Gestern waren wir am See. Das Wasser war sehr kalt.|Dün neredeydiler?|Am See|Am Meer;Im Wald
Mein Hund Bello ist zwei Jahre alt. Er ist braun und sehr groß.|Bello nasıl?|Braun und groß|Schwarz und klein;Braun und klein`,l:`m: Schneit es? ~f: Nein, es regnet nur.|Hava nasıl?|Yağmurlu|Karlı;Güneşli
f: Wie war das Wetter in Berlin? ~m: Sehr schön, 25 Grad!|Berlin'de hava nasıldı?|Güzel ve sıcak|Soğuk;Yağmurlu
m: Magst du den Winter? ~f: Nein, ich mag den Frühling.|Hangi mevsimi sever?|İlkbahar|Kış;Sonbahar`,y:`Bugün hava soğuk.|Heute ist es kalt.;Es ist heute kalt.
Güneş parlıyor.|Die Sonne scheint.
Dün evdeydim.|Ich war gestern zu Hause.;Gestern war ich zu Hause.`,s:`Havanın nasıl olduğunu sor.|Wie ist das Wetter?
Yağmur yağdığını söyle.|Es regnet.
Dün havanın sıcak olduğunu söyle.|Gestern war es warm.`}});
