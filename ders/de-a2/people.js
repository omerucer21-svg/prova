K({k:"people",name:"Aile, karakter ve görünüş",story:"Melike'nin kuzeni Selin İzmir'den ziyarete geldi. Bütün akşam eski fotoğraflara bakıyorlar. Bu konuda insanları tarif etmeyi ve karşılaştırmayı öğreneceksin.",
can:["Birinin ailesini anlattığı e-postayı anlarsın.","Fotoğraftaki kişiler üzerine bir konuşmayı anlarsın.","Bir insanın karakterini ve görünüşünü anlatırsın.","Aileni tanıtan bir e-posta yazarsın."],
w:`Büyük aile|Selin telefonundan aile fotoğraflarını açıyor.
der Onkel|amca, dayı|Mein Onkel hat ein Restaurant in Izmir.|Amcamın İzmir'de bir restoranı var.
die Tante|teyze, hala|Meine Tante ist Lehrerin.|Teyzem öğretmen.
der Cousin|kuzen (erkek)|Mein Cousin ist so alt wie ich.|Kuzenim benimle yaşıt.
die Cousine|kuzen (kadın)|Selin ist meine Cousine.|Selin benim kuzenim.
der Enkel|torun|Sein Enkel ist erst zwei Jahre alt.|Torunu daha iki yaşında.
die Oma|nine, babaanne, anneanne|Unsere Oma kocht am besten.|En güzel yemeği ninemiz yapar.
der Opa|dede|Mein Opa liest jeden Tag die Zeitung.|Dedem her gün gazete okur.
der Verwandte|akraba|Ein Verwandter wohnt in Köln. Der Verwandte heißt Ali.|Köln'de bir akrabamız oturuyor. Akrabanın adı Ali.
der Nachbar|komşu|Unser Nachbar hat drei Hunde.|Komşumuzun üç köpeği var.

O nasıl biri?|Selin herkesi tek kelimeyle anlatıyor.
kennenlernen|tanışmak, tanımak|Ich möchte deine Freunde kennenlernen.|Arkadaşlarınla tanışmak istiyorum.
lustig|komik, eğlenceli|Mein Onkel ist sehr lustig.|Amcam çok komik.
ernst|ciddi|Warum bist du heute so ernst?|Bugün neden bu kadar ciddisin?
fleißig|çalışkan|Meine Schwester ist fleißig und lernt viel.|Kız kardeşim çalışkandır, çok ders çalışır.
faul|tembel|Am Sonntag bin ich gern faul.|Pazar günleri tembellik yapmayı severim.
ehrlich|dürüst|Sie ist immer ehrlich.|O her zaman dürüsttür.
höflich|kibar|Der junge Mann war sehr höflich.|Genç adam çok kibardı.
sympathisch|sempatik, cana yakın|Ich finde deinen Chef sympathisch.|Şefini sempatik buluyorum.
neugierig|meraklı|Unsere Nachbarin ist ein bisschen neugierig.|Komşumuz biraz meraklı.

Dış görünüş|Fotoğrafta kim kim, tarif etmek gerekiyor.
das Haar|saç|Das Haar von Selin ist sehr lang.|Selin'in saçı çok uzun.
das Gesicht|yüz|Er hat ein freundliches Gesicht.|Güler yüzlü biri.
der Bart|sakal|Mein Vater hat jetzt einen Bart.|Babamın artık sakalı var.
die Brille|gözlük|Ohne meine Brille sehe ich nichts.|Gözlüğüm olmadan hiçbir şey görmem.
dick|şişman; kalın|Dieses Buch ist sehr dick.|Bu kitap çok kalın.
dünn|zayıf; ince|Als Kind war mein Bruder sehr dünn.|Erkek kardeşim çocukken çok zayıftı.
hübsch|hoş, güzel|Das ist ein hübsches Foto. Es ist wirklich hübsch.|Bu hoş bir fotoğraf. Gerçekten hoş.
ähnlich|benzer|Die zwei Schwestern sind sehr ähnlich.|İki kız kardeş birbirine çok benziyor.

Çevremizdeki insanlar|Köşedeki fotoğraf bir mahalle şenliğinden.
der Erwachsene|yetişkin|Der Erwachsene bezahlt zehn Euro, das Kind fünf.|Yetişkin on euro öder, çocuk beş.
der Jugendliche|genç (ergen)|Der Jugendliche neben mir hört laut Musik.|Yanımdaki genç yüksek sesle müzik dinliyor.
das Mädchen|kız çocuk|Das Mädchen mit dem roten Rock ist Mia.|Kırmızı etekli kız Mia.
der Junge|erkek çocuk|Der Junge links ist mein Bruder.|Soldaki çocuk erkek kardeşim.
die Dame|bayan, hanımefendi|Die Dame am Fenster ist unsere Nachbarin.|Pencerenin yanındaki hanım komşumuz.
der Partner|partner, hayat arkadaşı|Lena und ihr Partner haben zwei Kinder.|Lena ve eşinin iki çocuğu var.
der Kontakt|irtibat, bağlantı|Hast du noch Kontakt zu Ali?|Ali'yle hâlâ görüşüyor musun?
sich streiten|kavga etmek, tartışmak|Die Kinder streiten sich jeden Tag.|Çocuklar her gün kavga ediyor.`,
g:{title:"sein, ihr, unser ve älter als",scene:"Selin soruyor: “Bu kimin kocası, bu kimin kızı?”",rules:[
{h:"Onun, bizim, onların: sein, ihr, unser",p:"Sahip erkekse sein, kadınsa ihr, bizsek unser kullanılır. “Onların” da ihr'dir. Ek, sahibe değil sonraki isme bakar: die alan isimde ve çoğulda sonuna -e gelir.",t:[["Jonas → sein Vater, seine Mutter","onun (erkek)"],["Lena → ihr Vater, ihre Mutter","onun (kadın)"],["wir → unser Vater, unsere Mutter","bizim"],["Lena und Tom → ihr Sohn, ihre Kinder","onların"]],ex:[["Das ist Lena mit ihrem Mann.","Bu Lena, kocasıyla."],["Unsere Großeltern wohnen am Meer.","Büyükannemle büyükbabamız deniz kenarında oturuyor."]],
gaps:[["Jonas liebt ___ Schwester.","seine",["ihre","sein"],"Jonas kız kardeşini sever.","Sahip erkek, die Schwester: seine."],["Selin zeigt ___ Fotos.","ihre",["seine","ihr"],"Selin fotoğraflarını gösteriyor.","Sahip kadın, çoğul: ihre."],["Wir besuchen ___ Oma.","unsere",["unser","ihr"],"Ninemizi ziyaret ediyoruz.","wir, die Oma: unsere."],["Herr Müller sucht ___ Hund. „Er ist weg“, sagt er.","seinen",["ihren","seine"],"Bay Müller köpeğini arıyor.","Erkek sahip, der Hund, Akkusativ: seinen."],["Frau Krüger und ___ Sohn sind da.","ihr",["sein","ihre"],"Bayan Krüger ve oğlu geldi.","Sahip kadın, der Sohn: ihr."]]},
{h:"Daha yaşlı, daha genç: -er als",p:"Karşılaştırırken sıfata -er eklenir, “-den” için als gelir. Kısa sıfatların çoğunda a, o, u noktalanır: alt → älter. Eşitlikte so … wie kullanılır.",t:[["lustig → lustiger als","-den daha komik"],["alt → älter, jung → jünger, groß → größer","yaşlı, genç, uzun"],["gut → besser, viel → mehr, gern → lieber","düzensizler"],["so alt wie","… kadar yaşlı, yaşıt"]],ex:[["Mein Onkel ist lustiger als mein Vater.","Amcam babamdan daha komik."],["Selin ist so groß wie ich.","Selin benim boyumda."]],
gaps:[["Can ist jünger ___ ich.","als",["wie","so"],"Can benden küçük.","-er varsa als gelir."],["Meine Schwester ist ___ als ich.","älter",["alt","alter"],"Ablam benden büyük.","alt → älter."],["Er ist so faul ___ sein Bruder.","wie",["als","auch"],"Kardeşi kadar tembel.","so … wie."],["Tante Elif kocht ___ als mein Onkel.","besser",["guter","gut"],"Elif teyzem amcamdan iyi pişirir.","gut → besser."]]}]},
c:{title:"Fotoğrafı anlat",scene:"Selin sırayla herkesi soruyor.",b:`Mein Bruder ist größer als ich.|Erkek kardeşim benden uzun.
Unsere Oma ist sehr lustig.|Ninemiz çok komik.
Das ist Lena mit ihrem Mann.|Bu Lena, kocasıyla.
Der Junge mit der Brille ist mein Cousin.|Gözlüklü çocuk benim kuzenim.
Er hat braune Augen und einen Bart.|Kahverengi gözleri ve sakalı var.
Hast du noch Kontakt zu ihm?|Onunla hâlâ görüşüyor musun?`,y:`Ablam benden büyük.|Meine Schwester ist älter als ich.|alt → älter … als
Amcamız çok kibar.|Unser Onkel ist sehr höflich.|unser + der Onkel
Komşumun bir köpeği var.|Mein Nachbar hat einen Hund.;Meine Nachbarin hat einen Hund.|der Hund → einen
Selin benim boyumda.|Selin ist so groß wie ich.|so … wie`},
r:{title:"Selin'den bir e-posta",scene:"Gelmeden önce Selin, Jonas'a kendini tanıtmıştı.",intro:"E-postayı bir kez baştan sona oku. Kimin kime benzediğine dikkat et.",gloss:"beide=ikisi de;Lehrerin=öğretmen (kadın);sprechen über=… hakkında konuşmak;Koffer=bavul;dieselbe=aynı",text:["Hallo Jonas,","ich bin Selin, die Cousine von Melike. Am Freitag komme ich nach Frankfurt, und Melike muss bis sechs arbeiten. Kannst du mich am Bahnhof abholen? Das ist sehr nett von dir!","Du kennst mich nicht, also schreibe ich dir, wie ich aussehe. Ich bin so groß wie Melike, aber mein Haar ist kürzer und ich trage eine Brille. Alle sagen: Wir sind sehr ähnlich.","Melike ist ruhiger als ich. Ich spreche viel und ich bin ziemlich neugierig! Mein Vater und ihre Mutter sind Geschwister. Als Kinder haben wir jeden Sommer bei unserer Oma gewohnt und uns oft gestritten. Heute ist sie meine beste Freundin.","Ich habe einen gelben Koffer. Den siehst du sofort!","Viele Grüße, Selin"],qs:`Selin neden Jonas'a yazıyor?|Er soll sie abholen.|Er soll ein Hotel suchen.;Er soll Melike helfen.|Kannst du mich am Bahnhof abholen?
Selin nasıl görünüyor?|Sie trägt eine Brille.|Sie ist größer als Melike.;Sie hat langes Haar.|mein Haar ist kürzer und ich trage eine Brille
Melike nasıl biri?|Ruhiger als Selin|Neugieriger als Selin;Lustiger als Selin|Melike ist ruhiger als ich.
Kim kardeş?|Selins Vater und Melikes Mutter|Selin und Melike;Selins Mutter und Melikes Vater|Mein Vater und ihre Mutter sind Geschwister.
Jonas Selin'i en kolay nasıl tanır?|Am gelben Koffer|An der gelben Brille;Am langen Haar|Ich habe einen gelben Koffer.`},
l:{title:"Bu kim?",scene:"Akşam Jonas da fotoğraflara katılıyor.",lines:`Jonas m: Wer ist der Mann mit dem Bart? Dein Vater?|Sakallı adam kim? Baban mı?
Selin f2: Nein, das ist unser Onkel Kemal. Mein Vater steht links, mit der Brille.|Hayır, o Kemal amcamız. Babam solda duran, gözlüklü.
Jonas m: Dein Onkel sieht sehr ernst aus.|Amcan çok ciddi görünüyor.
Melike f: Nur auf Fotos! Er ist der lustigste Mensch in der Familie.|Sadece fotoğraflarda! Ailenin en komik insanıdır.
Jonas m: Und das Mädchen vorne? Das bist du, Melike!|Peki öndeki kız? Bu sensin Melike!
Melike f: Falsch! Das ist Selin. Ich bin die Dünne neben ihr.|Yanlış! O Selin. Ben yanındaki zayıf olanım.
Jonas m: Ihr seid wirklich ähnlich. Wer ist älter?|Gerçekten çok benziyorsunuz. Kim daha büyük?
Selin f2: Ich, aber nur zwei Monate. Und Can ist der Jüngste.|Ben, ama sadece iki ay. Can da en küçüğümüz.
Jonas m: Can kenne ich. Er war im Sommer hier.|Can'ı tanıyorum. Yazın buradaydı.
Melike f: Genau. Und das hier ist unsere Oma. Sie ist achtzig und fleißiger als wir alle.|Evet. Bu da ninemiz. Seksen yaşında ve hepimizden çalışkan.
Jonas m: Die möchte ich kennenlernen!|Onunla tanışmak isterim!`,qs:`Selin'in babası nerede duruyor?|Links|Vorne;Neben der Oma|1
Kemal amca nasıl biri?|Lustig|Ernst;Faul|3
Öndeki kız kim?|Selin|Melike;Lena|5
Selin ne kadar büyük?|Zwei Monate älter|Zwei Jahre älter;Zwei Monate jünger|7
Jonas kimi zaten tanıyor?|Can|Die Oma;Onkel Kemal|8`},
s:{title:"İnsanları tarif et",scene:"Bir partidesin. Arkadaşın kimin kim olduğunu soruyor.",rep:`Wer ist die Frau mit der Brille?|Gözlüklü kadın kim?
Sie ist jünger als ihr Mann.|Kocasından genç.
Unser Nachbar ist sehr höflich.|Komşumuz çok kibar.
Er ist so alt wie mein Vater.|Babamla yaşıt.
Ich möchte deine Familie kennenlernen.|Ailenle tanışmak istiyorum.`,me:"Sen",other:"Tobias",g:"m2",role:`Wer ist der Mann mit dem Bart?|Das ist mein Onkel.|Amcan olduğunu söyle.
Er sieht sehr ernst aus.|Nein, er ist sehr lustig.|Hayır de, çok komik olduğunu söyle.
Und die Frau neben ihm?|Das ist seine Tochter.|Onun kızı olduğunu söyle.
Ist sie älter als du?|Nein, sie ist jünger als ich.|Hayır de, senden küçük olduğunu söyle.
Sie ist sehr sympathisch!|Möchtest du sie kennenlernen?|Onunla tanışmak isteyip istemediğini sor.`,own:["Ailenden birini anlat. Yaklaşık 45 saniye konuş ve bunları söyle:",["Kim olduğu ve yaşı","Nasıl göründüğü","Karakteri","Seninle karşılaştırması","Birlikte ne yaptığınız"],["Ich spreche über …","Er / Sie hat …","Er / Sie ist sehr …","… ist … als ich.","Wir … oft zusammen."],"Ich spreche über meine Tante. Sie heißt Nur und ist fünfzig. Sie hat kurzes, braunes Haar und trägt eine Brille. Sie ist sehr fleißig und immer höflich. Meine Tante ist viel ruhiger als ich, aber sie lacht gern. Wir kochen oft zusammen, und sie kocht besser als meine Mutter!"]},
y:{title:"Aileni tanıt",scene:"Gelecek ay Almanya'da bir ailenin yanında kalacaksın. Onlar seni ve aileni merak ediyor.",task:"Aileye bir e-posta yaz. En az 5 cümle, 45 kelime civarı.",points:["Kendini kısaca tanıt","Ailenden iki kişiyi anlat","İki kişiyi karşılaştır (-er als)","Nasıl göründüğünü yaz","Bir soru sor"],starts:["Liebe Familie …,","Ich heiße …","Mein … ist … als …","Ich habe … Haare und …","Haben Sie …?","Viele Grüße"],must:[["\\w(er|r) als\\b|\\bso \\w+ wie\\b","Karşılaştırma yaptın"],["\\b(mein|meine|unser|unsere|sein|seine|ihr|ihre)\\b","mein, unser, sein ya da ihr kullandın"]],sample:"Liebe Familie Weber,\n\nich heiße Deniz und bin 24 Jahre alt. Ich habe kurze, schwarze Haare und trage eine Brille. Meine Schwester Ela ist älter als ich und arbeitet als Ärztin. Sie ist sehr ernst, aber ihr Mann ist lustig. Unsere Eltern wohnen in Ankara.\n\nHaben Sie auch Kinder?\n\nViele Grüße\nDeniz"},
t:{scene:"Selin gitmeden önce Jonas'ı sınıyor: Kim kimdi?",r:`Mein Cousin Emre ist 30, also zwei Jahre älter als ich. Seine Schwester ist erst 19.|Yazan kişi kaç yaşında?|28|32;19
Unser neuer Nachbar ist höflich, aber er spricht fast nie. Seine Frau ist viel offener.|Komşu nasıl biri?|Höflich und ruhig|Laut und lustig;Neugierig
Die Jugendlichen bezahlen 5 Euro, Erwachsene 9 Euro. Kinder unter sechs kommen ohne Ticket hinein.|Dört yaşındaki çocuk ne öder?|Nichts|5 Euro;9 Euro`,l:`f: Ist das dein Bruder? ~m: Nein, das ist mein Cousin. Mein Bruder hat keinen Bart.|Fotoğraftaki kim?|Kuzeni|Erkek kardeşi;Amcası
m: Wie sieht Frau Beck aus? ~f: Sie ist klein, hat graue Haare und trägt immer eine Brille.|Bayan Beck nasıl görünüyor?|Kısa boylu, gözlüklü|Uzun boylu, gözlüklü;Kısa boylu, siyah saçlı
f: Streitet ihr euch oft? ~m2: Früher ja. Heute ist sie meine beste Freundin.|İlişkileri bugün nasıl?|Çok iyi|Hiç görüşmüyorlar;Hep kavga ediyorlar`,y:`Kız kardeşim benden küçük.|Meine Schwester ist jünger als ich.
Ninemiz İzmir'de oturuyor.|Unsere Oma wohnt in Izmir.;Unsere Großmutter wohnt in Izmir.
Gözlüklü adam kim?|Wer ist der Mann mit der Brille?;Wer ist der Mann mit Brille?`,s:`Erkek kardeşinin senden uzun olduğunu söyle.|Mein Bruder ist größer als ich.
Komşunun çok kibar olduğunu söyle.|Mein Nachbar ist sehr höflich.
Arkadaşına, ailesiyle tanışmak istediğini söyle.|Ich möchte deine Familie kennenlernen.`}});
