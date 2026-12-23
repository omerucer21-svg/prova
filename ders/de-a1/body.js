K({k:"body",name:"Vücut ve sağlık",story:"Bu kez hasta olan hemşirenin kendisi. Melike sabah boğaz ağrısıyla uyandı. Bu konuda nerenin ağrıdığını söylemeyi ve randevu almayı öğreneceksin.",
can:["Muayenehane tabelasını ve kısa bir hastalık mesajını anlarsın.","Doktordaki konuşmayı anlarsın.","Şikâyetini söyler, doktorun tavsiyesini anlarsın.","Gelemeyeceğini bildiren kısa bir mesaj yazarsın."],
w:`Vücudumuz|Mia vücudun bölümlerini öğreniyor.
der Körper|vücut|Der Körper braucht Wasser.|Vücudun suya ihtiyacı var.
der Kopf|baş, kafa|Mein Kopf ist heiß.|Başım çok sıcak.
das Auge|göz|Das Auge ist rot.|Göz kırmızı.
das Ohr|kulak|Mein Ohr tut weh.|Kulağım ağrıyor.
die Nase|burun|Die Nase ist kalt.|Burun soğuk.
der Mund|ağız|Machen Sie bitte den Mund auf!|Lütfen ağzınızı açın!
der Zahn|diş|Der Zahn tut weh.|Diş ağrıyor.
der Hals|boyun; boğaz|Mein Hals tut weh.|Boğazım ağrıyor.
der Arm|kol|Mein Arm tut weh.|Kolum ağrıyor.
die Hand|el|Die Hand ist klein.|El küçük.
das Bein|bacak|Mein Bein ist müde.|Bacağım yorgun.
der Fuß|ayak|Der Fuß tut weh.|Ayak ağrıyor.

Hastayım|Melike işe gidemiyor.
der Bauch|karın|Mein Bauch tut weh.|Karnım ağrıyor.
der Rücken|sırt|Der Rücken tut weh.|Sırt ağrıyor.
der Schmerz|ağrı|Der Schmerz ist stark.|Ağrı şiddetli.
das Fieber|ateş|Das Fieber ist hoch.|Ateş yüksek.
krank|hasta|Ich bin heute krank.|Bugün hastayım.
gesund|sağlıklı|Obst ist gesund.|Meyve sağlıklıdır.
müde|yorgun|Ich bin sehr müde.|Çok yorgunum.
wehtun|acımak, ağrımak|Das kann ein bisschen wehtun.|Bu biraz acıtabilir.
schlafen|uyumak|Sie müssen viel schlafen.|Çok uyumanız gerek.
Gute Besserung!|Geçmiş olsun!|Du bist krank? Gute Besserung!|Hasta mısın? Geçmiş olsun!
Es tut mir leid.|Üzgünüm.|Es tut mir leid. Ich kann nicht kommen.|Üzgünüm. Gelemiyorum.
warum|neden|Warum bist du so müde?|Neden bu kadar yorgunsun?

Doktorda|Melike bekleme odasında.
der Arzt|doktor (erkek)|Der Arzt hat heute keine Zeit.|Doktorun bugün vakti yok.
die Ärztin|doktor (kadın)|Die Ärztin ist sehr freundlich.|Doktor çok güler yüzlü.
das Krankenhaus|hastane|Das Krankenhaus ist groß.|Hastane büyük.
die Praxis|muayenehane|Die Praxis ist am Mittwoch geschlossen.|Muayenehane çarşamba kapalı.
das Medikament|ilaç|Das Medikament ist neu.|İlaç yeni.
die Tablette|tablet, hap|Die Tablette ist klein.|Hap küçük.
das Rezept|reçete; tarif|Ich brauche ein Rezept.|Bir reçeteye ihtiyacım var.
der Termin|randevu|Der Termin ist um elf.|Randevu on birde.
sollen|-meli (başkasının isteği)|Wir sollen viel trinken.|Çok sıvı almamız söylendi.
dürfen|izinli olmak, -ebilmek|Dürfen wir hier warten?|Burada bekleyebilir miyiz?
rauchen|sigara içmek|Hier darf man nicht rauchen.|Burada sigara içmek yasak.
freundlich|güler yüzlü, nazik|Der Arzt ist freundlich.|Doktor güler yüzlü.

İyileşirken|Jonas Melike'ye bakıyor.
liegen|yatmak; bulunmak|Sie müssen im Bett liegen.|Yatakta yatmanız gerek.
öffnen|açmak|Können Sie das Fenster öffnen?|Pencereyi açabilir misiniz?
schließen|kapatmak|Können Sie die Tür schließen?|Kapıyı kapatabilir misiniz?
duschen|duş almak|Ich möchte warm duschen.|Sıcak duş almak istiyorum.
traurig|üzgün|Mia ist heute traurig.|Mia bugün üzgün.
etwas|bir şey; biraz|Möchtest du etwas trinken?|Bir şey içmek ister misin?
nichts|hiçbir şey|Ich möchte nichts essen.|Hiçbir şey yemek istemiyorum.
sehr|çok|Danke, das ist sehr nett.|Teşekkürler, bu çok nazikçe.
noch|hâlâ; daha|Ich bin noch krank.|Hâlâ hastayım.
bald|yakında|Ich bin bald gesund.|Yakında iyileşirim.
denn|çünkü|Ich bleibe zu Hause, denn ich bin krank.|Evde kalıyorum çünkü hastayım.
doch|(olumsuz soruya) evet, aksine|Hast du kein Fieber? Doch, 39 Grad.|Ateşin yok mu? Var, 39 derece.`,
g:{title:"tut weh, sollen, dürfen ve emir",scene:"Melike derdini anlatıyor, doktor ne yapması gerektiğini söylüyor.",rules:[
{h:"Ağrıyor: tut weh, Schmerzen",p:"Tek yer için tut weh, birden çok yer için tun weh denir. Ağrı ismini vücut bölümüne de ekleyebilirsin: Kopfschmerzen haben.",t:[["Mein Kopf tut weh.","","Başım ağrıyor."],["Meine Beine tun weh.","","Bacaklarım ağrıyor."],["Ich habe Kopfschmerzen.","","Başım ağrıyor."],["Ich habe Fieber.","","Ateşim var."]],ex:[["Was tut Ihnen weh?","Nereniz ağrıyor?"],["Ich habe seit gestern Halsschmerzen.","Dünden beri boğazım ağrıyor."]],
gaps:[["Mein Hals ___ weh.","tut",["tun","tust"],"Boğazım ağrıyor.","Tek yer: tut."],["Meine Augen ___ weh.","tun",["tut","tust"],"Gözlerim ağrıyor.","Çoğul: tun."],["Ich ___ Bauchschmerzen.","habe",["bin","tue"],"Karnım ağrıyor.","Schmerzen ile haben."],["Ich ___ krank.","bin",["habe","tue"],"Hastayım.","krank sıfat: sein."]]},
{h:"sollen, dürfen ve tavsiye",p:"Başkasının dediğini aktarırken sollen: Ich soll viel trinken. İzin ve yasak için dürfen: Hier darf man nicht rauchen. Arkadaşa emirde du ve -st düşer: Trink viel! Resmî: Trinken Sie viel!",t:[["ich soll, du sollst, er soll","","…-meliyim (doktor dedi)"],["ich darf, du darfst, er darf","","iznim var"],["Trink Tee!","","Çay iç! (arkadaşa)"],["Trinken Sie Tee!","","Çay için! (resmî)"]],ex:[["Der Arzt sagt, ich soll schlafen.","Doktor uyumamı söylüyor."],["Bleib heute im Bett!","Bugün yatakta kal!"]],
gaps:[["Ich ___ drei Tabletten nehmen.","soll",["sollt","sollst"],"Üç hap almam söylendi.","ich: soll, ek yok."],["Hier ___ man nicht rauchen.","darf",["dürft","dürfen"],"Burada sigara içmek yasak.","man ile darf."],["___ viel Wasser, Jonas!","Trink",["Trinkst","Trinken"],"Çok su iç Jonas!","Arkadaşa emir: Trink!"],["___ im Bett, Frau Yılmaz!","Bleiben Sie",["Bleib Sie","Sie bleiben"],"Yatakta kalın Bayan Yılmaz!","Resmî emir: fiil + Sie."],["Darf ich morgen ___?","arbeiten",["arbeite","arbeitet"],"Yarın çalışabilir miyim?","Asıl fiil yalın hâliyle sonda."]]}]},
c:{title:"Şikâyetini söyle",scene:"Melike muayenehaneyi arıyor.",b:`Mein Hals tut weh.|Boğazım ağrıyor.
Ich habe seit gestern Fieber.|Dünden beri ateşim var.
Ich brauche einen Termin.|Bir randevuya ihtiyacım var.
Sie sollen viel Wasser trinken.|Çok su içmeniz gerek.
Hier darf man nicht rauchen.|Burada sigara içmek yasak.
Ich kann heute nicht arbeiten.|Bugün çalışamam.`,y:`Başım ağrıyor.|Mein Kopf tut weh.;Ich habe Kopfschmerzen.|tut weh
Bugün hastayım.|Ich bin heute krank.;Heute bin ich krank.|sein + krank
Bir reçeteye ihtiyacım var.|Ich brauche ein Rezept.|das Rezept
Geçmiş olsun!|Gute Besserung!|İyileşme dileği`},
r:{title:"Bugün gelemiyorum",scene:"Melike iş arkadaşı Tim'e yazıyor.",intro:"Bir mesaj okuyorsun. Önce bir kez baştan sona oku.",gloss:"seit gestern=dünden beri;zu Hause=evde;Nachbarin=komşu (kadın);Hühnersuppe=tavuk suyu çorba;hoffe=umarım",text:["Hallo Tim,","es tut mir leid, ich kann heute nicht arbeiten. Ich bin krank. Mein Hals tut weh und ich habe seit gestern Fieber, 38,5 Grad.","Um elf Uhr habe ich einen Termin bei Doktor Lang. Die Praxis ist zum Glück nicht weit.","Jonas geht für mich zur Apotheke und Frau Krüger, die Nachbarin, kocht eine Hühnersuppe. Alle sind so nett!","Kannst du bitte Frau Doktor Wolf informieren? Ich komme am Donnerstag wieder. Danke! Melike"],qs:`Melike'nin neresi ağrıyor?|Der Hals|Der Kopf;Der Bauch|Mein Hals tut weh und ich habe seit gestern Fieber, 38,5 Grad.
Melike ne zamandan beri ateşli?|Seit gestern|Seit heute;Seit Donnerstag|Mein Hals tut weh und ich habe seit gestern Fieber, 38,5 Grad.
Eczaneye kim gidiyor?|Jonas|Frau Krüger;Melike|Jonas geht für mich zur Apotheke und Frau Krüger, die Nachbarin, kocht eine Hühnersuppe.
Tim ne yapmalı?|Die Chefin informieren|Eine Suppe kochen;Einen Termin machen|Kannst du bitte Frau Doktor Wolf informieren?
Melike işe ne zaman dönüyor?|Am Donnerstag|Am Dienstag;Um elf Uhr|Ich komme am Donnerstag wieder.`},
l:{title:"Doktorda",scene:"Melike Doktor Lang'ın odasında.",lines:`Arzt m2: Guten Tag, Frau Yılmaz! Was tut Ihnen weh?|İyi günler Bayan Yılmaz! Nereniz ağrıyor?
Melike f: Mein Hals tut weh und ich habe Kopfschmerzen.|Boğazım ağrıyor, başım da ağrıyor.
Arzt m2: Haben Sie auch Fieber?|Ateşiniz de var mı?
Melike f: Ja, seit gestern.|Evet, dünden beri.
Arzt m2: Machen Sie bitte den Mund auf. Ja, der Hals ist sehr rot.|Lütfen ağzınızı açın. Evet, boğaz çok kızarmış.
Melike f: Muss ich Medikamente nehmen?|İlaç almam gerekiyor mu?
Arzt m2: Ja, dreimal am Tag eine Tablette. Nach dem Essen.|Evet, günde üç kez bir hap. Yemekten sonra.
Melike f: Darf ich morgen arbeiten?|Yarın çalışabilir miyim?
Arzt m2: Nein! Bleiben Sie zwei Tage im Bett und trinken Sie viel Tee.|Hayır! İki gün yatakta kalın ve çok çay için.
Melike f: Gut. Vielen Dank, Herr Doktor.|Tamam. Çok teşekkürler doktor bey.`,qs:`Melike'nin boğazı nasıl?|Sehr rot|Nicht rot;Sehr kalt|4
Günde kaç hap alacak?|Drei|Zwei;Eine|6
Hapı ne zaman alacak?|Nach dem Essen|Vor dem Essen;In der Nacht|6
Yarın çalışabilir mi?|Hayır|Evet;Söylenmiyor|8
Ne içmeli?|Tee|Kaffee;Saft|8`},
s:{title:"Randevu al",scene:"Muayenehaneyi arıyorsun.",rep:`Mein Kopf tut weh.|Başım ağrıyor.
Ich habe Fieber.|Ateşim var.
Ich brauche einen Termin.|Bir randevuya ihtiyacım var.
Darf ich morgen arbeiten?|Yarın çalışabilir miyim?
Gute Besserung!|Geçmiş olsun!`,me:"Hasta",other:"Sekreter",g:"f",role:`Praxis Doktor Lang, guten Morgen!|Guten Morgen! Ich brauche einen Termin.|Selam ver, randevuya ihtiyacın olduğunu söyle.
Was tut Ihnen weh?|Mein Bauch tut weh.|Karnının ağrıdığını söyle.
Haben Sie Fieber?|Nein, ich habe kein Fieber.|Hayır de, ateşin olmadığını söyle.
Können Sie um elf Uhr kommen?|Ja, das ist gut.|Evet de, bunun iyi olduğunu söyle.
Bis später und gute Besserung!|Vielen Dank!|Çok teşekkür et.`,own:["Hasta olduğunu düşün. Yaklaşık 30 saniye konuş ve bunları söyle:",["Nasıl olduğun","Nerenin ağrıdığı","Ne zamandan beri","Ne yapman gerektiği"],["Ich bin …","Mein … tut weh.","Seit …","Ich habe …","Ich soll …"],"Ich bin heute krank. Mein Kopf tut weh und ich habe Fieber. Seit gestern bin ich sehr müde. Ich kann nicht arbeiten. Um zehn Uhr habe ich einen Termin. Ich soll viel trinken und lange schlafen."]},
y:{title:"Kursa gelemiyorum",scene:"Bugün kursa gidemiyorsun. Öğretmenine yaz.",order:["Liebe Frau Berger,","ich kann heute leider nicht zum Kurs kommen.","Ich bin krank und habe Fieber.","Um zwölf gehe ich zum Arzt.","Welche Übungen soll ich machen?","Viele Grüße, Melike"],task:"Şimdi kendi mesajını yaz. En az 5 cümle, 30 kelime civarı.",points:["Selam ver","Gelemeyeceğini yaz","Nerenin ağrıdığını yaz","Ne zaman döneceğini yaz","Ödevle ilgili bir soru sor"],starts:["Liebe Frau … / Lieber Herr …,","ich kann heute leider nicht …","Mein … tut weh.","Ich komme am … wieder.","Was soll ich …?"],must:[["kann .*nicht|nicht kommen","Gelemeyeceğini yazdın"],["tut weh|tun weh|schmerzen|fieber|krank","Şikâyetini yazdın"]],sample:"Liebe Frau Berger,\n\nes tut mir leid, ich kann heute nicht zum Kurs kommen. Ich bin krank. Mein Bauch tut weh und ich habe Fieber. Am Nachmittag gehe ich zum Arzt. Ich komme am Mittwoch wieder.\n\nWas soll ich zu Hause lernen?\n\nViele Grüße\nDeniz"},
t:{scene:"Melike iyileşti, çorba da bitti.",r:`Praxis Dr. Lang: Mittwochnachmittag und Samstag geschlossen.|Muayenehane ne zaman kapalı?|Am Samstag|Am Freitag;Am Mittwochmorgen
Nehmen Sie zweimal am Tag eine Tablette, am Morgen und am Abend.|Hap ne zaman alınacak?|Sabah ve akşam|Sadece akşam;Öğlen
Mia kann heute nicht Fußball spielen. Ihr Fuß tut weh.|Mia'nın neresi ağrıyor?|Der Fuß|Die Hand;Das Bein`,l:`m: Hast du Kopfschmerzen? ~f: Nein, mein Rücken tut weh.|Neresi ağrıyor?|Sırtı|Başı;Boğazı
f: Ich brauche einen Termin, bitte. ~m: Können Sie am Dienstag um neun kommen?|Randevu hangi gün?|Salı|Perşembe;Pazartesi
m: Darf ich hier rauchen? ~f: Nein, das ist ein Krankenhaus!|Neredeler?|Hastanede|Restoranda;Parkta`,y:`Boğazım ağrıyor.|Mein Hals tut weh.;Ich habe Halsschmerzen.
Ateşim var.|Ich habe Fieber.
Çok yorgunum.|Ich bin sehr müde.`,s:`Başının ağrıdığını söyle.|Mein Kopf tut weh.
Bir randevuya ihtiyacın olduğunu söyle.|Ich brauche einen Termin.
Hasta birine geçmiş olsun de.|Gute Besserung!`}});
