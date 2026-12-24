K({k:"free",name:"Spor, kültür ve kutlamalar",story:"Hugo'nun grubu şehir tiyatrosunda çalacak. Aynı akşam salonun girişinde eski fotoğraflardan bir sergi açılıyor: “Nantes, 1974 yazı”. Ceyda bir fotoğrafın önünde donup kalıyor. Bu konuda boş zamanını, bir gösteriyi ve bir işi nasıl yaptığını anlatmayı öğreneceksin.",
can:["Bir etkinlik programını anlarsın.","Bir gösteri üzerine konuşmayı anlarsın.","Birini davet eder, boş zamanını anlatırsın.","Bir davet mesajı yazarsın."],
w:`Sahada ve dağda|Karim'in kolu iyileşti, şimdi herkesi hareket ettirmek istiyor.
le loisir|boş zaman etkinliği|Le vélo est un loisir et un sport.|Bisiklet hem bir hobi hem bir spor.
une équipe|takım, ekip|Notre équipe est la meilleure !|Bizim takım en iyisi!
un entraînement|antrenman|L’entraînement est à six heures.|Antrenman altıda.
s’entraîner|antrenman yapmak|Nora veut s’entraîner tous les jours.|Nora her gün antrenman yapmak istiyor.
le joueur|oyuncu|Ce joueur est très rapide.|Bu oyuncu çok hızlı.
perdre|kaybetmek|Karim déteste perdre.|Karim kaybetmekten nefret eder.
la natation|yüzme|Je fais de la natation le jeudi.|Perşembeleri yüzmeye gidiyorum.
la randonnée|doğa yürüyüşü|La randonnée dure quatre heures.|Yürüyüş dört saat sürüyor.
le ski|kayak|Le ski est un sport cher.|Kayak pahalı bir spor.
contre|karşı|Nous jouons contre une équipe de Rennes.|Rennes'li bir takıma karşı oynuyoruz.
chaque|her, her bir|Il court chaque matin.|Her sabah koşar.

Perde açılıyor|Tiyatronun fuayesinde eski siyah beyaz fotoğraflar asılı.
un spectacle|gösteri|C’est un spectacle pour toute la famille.|Bütün aile için bir gösteri.
une exposition|sergi|L’exposition finit demain.|Sergi yarın bitiyor.
le théâtre|tiyatro|Le théâtre est plein ce soir.|Tiyatro bu akşam dolu.
la pièce de théâtre|tiyatro oyunu|La pièce de théâtre dure deux heures.|Oyun iki saat sürüyor.
la peinture|resim; boya|Madame Roche fait de la peinture.|Bayan Roche resim yapıyor.
dessiner|çizmek|Noé aime dessiner des bateaux.|Noé gemi çizmeyi sever.
le roman|roman|Le roman est sur la table de nuit.|Roman komodinin üstünde.
un écrivain|yazar|C’est un écrivain très connu.|Çok tanınmış bir yazar.
le chanteur|şarkıcı|Le chanteur est malade.|Şarkıcı hasta.
la voix|ses (insan)|Nora a la voix claire.|Nora'nın sesi berrak.
le concert|konser|Le concert commence à neuf heures.|Konser dokuzda başlıyor.
la place assise|oturma yeri|La place assise coûte dix euros.|Oturma yeri on avro.
intéressant|ilginç|C’est un livre intéressant.|İlginç bir kitap.

Kutlama zamanı|Bayan Roche seksen üç yaşında ve pastada tek mum istiyor.
une invitation|davet|Merci pour l’invitation !|Davet için teşekkürler!
inviter|davet etmek|Je voudrais inviter Maurice.|Maurice'i davet etmek isterim.
fêter|kutlamak|On va fêter ton diplôme.|Diplomanı kutlayacağız.
Noël|Noel|À Noël, toute la famille est là.|Noel'de bütün aile burada.
le feu d’artifice|havai fişek|Le feu d’artifice est à minuit.|Havai fişek gece yarısı.
s’amuser|eğlenmek|Les enfants veulent s’amuser.|Çocuklar eğlenmek istiyor.
s’ennuyer|sıkılmak|On ne peut pas s’ennuyer avec Hugo.|Hugo ile sıkılmak mümkün değil.
se rencontrer|buluşmak, tanışmak|Ils vont se rencontrer devant le théâtre.|Tiyatronun önünde buluşacaklar.
ennuyeux|sıkıcı|Ce film est long et ennuyeux.|Bu film uzun ve sıkıcı.
vraiment|gerçekten|C’était vraiment super.|Gerçekten harikaydı.
comme|gibi; olarak|Il chante comme un oiseau.|Kuş gibi şarkı söylüyor.
alors|o zaman, öyleyse|Alors, on y va ?|O zaman gidiyor muyuz?`,
g:{title:"lui, leur ve lentement, vraiment",scene:"Nora ile Hugo kimi davet edeceklerini konuşuyor.",rules:[
{h:"Ona, onlara: lui, leur",p:"“Kime?” sorusunun cevabı fiilin önünde durur: me, te, lui, nous, vous, leur. Lui hem erkek hem kadın içindir: Je téléphone à Nora → Je lui téléphone. Parler à, écrire à, répondre à, demander à, montrer à, donner à böyle çalışır. Inviter, voir, écouter ise doğrudan alır: Je l’invite. Olumlu emirde arkaya geçer: Écris-lui !",t:[["Il me parle.","Benimle konuşuyor."],["Il te parle.","Seninle konuşuyor."],["Il lui parle.","Onunla konuşuyor."],["Il nous / vous parle.","Bizimle / Sizinle konuşuyor."],["Il leur parle.","Onlarla konuşuyor."]],ex:[["Je lui ai montré la photo.","Ona fotoğrafı gösterdim."],["Tu leur as répondu ?","Onlara cevap verdin mi?"]],
gaps:[["Nora est malade. Je ___ téléphone ce soir.","lui",["la","leur"],"Nora hasta. Bu akşam ona telefon edeceğim.","téléphoner à + tek kişi: lui."],["Mes parents sont loin, alors je ___ écris souvent.","leur",["les","lui"],"Annemle babam uzakta, o yüzden onlara sık yazarım.","écrire à + çoğul: leur."],["Karim ? Je ___ invite aussi.","l'",["lui","leur"],"Karim mi? Onu da davet ediyorum.","inviter doğrudan alır: l'."],["Tu ___ prêtes ton vélo, s’il te plaît ? Le mien est cassé.","me",["lui","te"],"Bisikletini bana ödünç verir misin? Benimki bozuk.","Bana: me."],["Nos voisins ont aidé, nous ___ offrons des places.","leur",["les","lui"],"Komşularımız yardım etti, onlara bilet hediye ediyoruz.","offrir à + çoğul: leur."]]},
{h:"Yavaşça, gerçekten: lentement, vraiment",p:"Bir işin nasıl yapıldığını zarf söyler. Sıfatın dişil biçimine -ment eklenir: lente → lentement, heureuse → heureusement. Ünlüyle biten eril sıfata doğrudan eklenir: vrai → vraiment. Düzensizler: bon → bien, mauvais → mal, rapide → rapidement ya da vite. Zarf değişmez ve genelde fiilden sonra gelir: Elle chante bien.",t:[["lent → lentement","","yavaşça"],["facile → facilement","","kolayca"],["vrai → vraiment","","gerçekten"],["bon → bien","","iyi"],["mauvais → mal","","kötü"]],ex:[["Il joue bien de la guitare.","İyi gitar çalıyor."],["Elle parle très doucement.","Çok alçak sesle konuşuyor."]],
gaps:[["Karim marche ___ depuis son accident.","lentement",["lent","lente"],"Karim kazasından beri yavaş yürüyor.","Nasıl yürüyor? Zarf: lentement."],["Nora chante très ___ .","bien",["bonne","bon"],"Nora çok iyi şarkı söylüyor.","bon → bien."],["Hier, notre équipe a ___ joué.","mal",["mauvais","mauvaise"],"Dün takımımız kötü oynadı.","mauvais → mal."],["C’est une exposition ___ intéressante.","vraiment",["vrai","vraie"],"Gerçekten ilginç bir sergi.","vrai → vraiment."]]}]},
c:{title:"Davet telefonları",scene:"Hugo herkesi tek tek arıyor.",b:`Je lui ai téléphoné hier soir.|Dün akşam ona telefon ettim.
Nous leur avons envoyé une invitation.|Onlara bir davetiye gönderdik.
Notre équipe a perdu contre Rennes.|Takımımız Rennes'e yenildi.
Elle chante vraiment bien, comme sa mère.|Annesi gibi, gerçekten iyi şarkı söylüyor.
On s’est bien amusés au concert.|Konserde çok eğlendik.
Il n’y a plus de place assise.|Oturacak yer kalmadı.`,y:`Ona (Nora'ya) yazıyorum.|Je lui écris.|écrire à → lui
Onlara cevap verdin mi?|Tu leur as répondu ?;Est-ce que tu leur as répondu ?;Leur as-tu répondu ?|répondre à → leur
Film sıkıcıydı.|Le film était ennuyeux.;C’était un film ennuyeux.|était
Yavaş konuş, lütfen.|Parle lentement, s’il te plaît.;Parlez lentement, s’il vous plaît.;Parle doucement, s’il te plaît.|lent → lentement`},
r:{title:"Tiyatroda bir akşam",scene:"Program kapıda. Ceyda konser arasında serginin son fotoğrafının altındaki yazıyı telefonuna kopyaladı.",intro:"Programı ve fotoğraf yazısını oku. Ceyda ne buldu?",gloss:"quai=rıhtım;photographe=fotoğrafçı;épaule=omuz;torse nu=üstü çıplak;taille=(burada) boy",text:["THÉÂTRE DU PORT, samedi 20 mai. 19 h : exposition “Nantes, été 1974”, entrée gratuite. Le photographe Jean Morvan vous parlera de ses images. 20 h 30 : concert du groupe Les Voisins, avec Nora Belkacem et Hugo Petit. Places assises : 8 euros. Places debout : 4 euros. Le bar sera ouvert, mais on ne peut pas emporter de verres dans la salle.","PHOTO 31. “Trois copains sur le quai, août 1974.” Il faisait très chaud et les garçons s’ennuyaient. Je leur ai demandé de sourire. Le plus petit fumait comme un adulte. Le deuxième dessinait avec une pierre sur le sol.","Le troisième avait quinze ans, mais il était déjà très grand. Il ne m’a pas regardé. Il tenait un tandem rouge et il avait l’air d’avoir peur. Je lui ai demandé son prénom. Il m’a répondu très doucement : “Maurice.”"],qs:`Sergiye girmek ne kadar?|Gratuit|4 euros;8 euros|exposition “Nantes, été 1974”, entrée gratuite
Salona ne götürülemez?|Un verre|Un sac;Un appareil photo|on ne peut pas emporter de verres dans la salle
Fotoğraftaki çocuklar neden oradaydı?|Canları sıkılıyordu|Balık tutuyorlardı;Yarış yapıyorlardı|Il faisait très chaud et les garçons s’ennuyaient.
Maurice'in elinde ne vardı?|Un tandem|Une pierre;Une cigarette|Il tenait un tandem rouge
Maurice nasıl görünüyordu?|Korkmuş|Mutlu;Kızgın|il avait l’air d’avoir peur`},
l:{title:"Konser arası",scene:"Fuaye kalabalık. Ceyda, Nora'yı kolundan çekip fotoğrafın önüne getiriyor.",lines:`Nora f2: Alors, tu t’amuses ? J’ai mal chanté la deuxième chanson !|Ee, eğleniyor musun? İkinci şarkıyı kötü söyledim!
Ceyda f: Non, tu as une très belle voix. Mais viens voir cette photo, vite !|Hayır, sesin çok güzel. Ama gel şu fotoğrafa bak, çabuk!
Nora f2: Trois garçons sur un quai. Et alors ?|Rıhtımda üç çocuk. Ne olmuş?
Ceyda f: Regarde le tandem. Il y a deux lettres sur le cadre.|Tandeme bak. Gövdede iki harf var.
Nora f2: J… et M. Comme Jeanne et Marcel ! C’est le tandem de madame Roche !|J… ve M. Jeanne ve Marcel gibi! Bu, Bayan Roche'un tandemi!
Ceyda f: Et le garçon s’appelle Maurice.|Çocuğun adı da Maurice.
Hugo m: Nora ! On recommence dans deux minutes !|Nora! İki dakika sonra yeniden başlıyoruz!
Nora f2: J’arrive ! Ceyda, tu vas lui dire ? À madame Roche ?|Geliyorum! Ceyda, ona söyleyecek misin? Bayan Roche'a?
Ceyda f: Pas encore. Je dois d’abord lui parler, à lui.|Henüz değil. Önce onunla konuşmam gerek, Maurice'le.`,qs:`Nora neden memnun değil?|Bir şarkıyı kötü söyledi|Salon boştu;Sesi kısıldı|0
Tandemin üstünde ne var?|Deux lettres|Un numéro;Une fleur|3
Tandem kimin?|Bayan Roche'un|Fotoğrafçının;Hugo'nun|4
Konser ne zaman yeniden başlıyor?|İki dakika sonra|On dakika sonra;Yarım saat sonra|6
Ceyda önce kiminle konuşmak istiyor?|Maurice'le|Bayan Roche'la;Fotoğrafçıyla|8`},
s:{title:"Birini davet et",scene:"Cumartesi için iki konser biletin var. Bir arkadaşını arıyorsun.",rep:`Je voudrais t’inviter au concert.|Seni konsere davet etmek istiyorum.
Le spectacle commence à huit heures.|Gösteri sekizde başlıyor.
Je lui ai demandé, elle vient aussi.|Ona sordum, o da geliyor.
On s’est bien amusés hier.|Dün çok eğlendik.
Le roman était vraiment intéressant.|Roman gerçekten ilginçti.`,me:"Sen",other:"Camille",g:"f2",role:`Allô ? Salut ! Ça va ?|Oui, ça va. Tu es libre samedi soir ?|İyi olduğunu söyle, cumartesi akşamı boş mu diye sor.
Oui, pourquoi ?|Je voudrais t’inviter au concert.|Onu konsere davet etmek istediğini söyle.
Oh, super ! C’est quel groupe ?|C’est le groupe de Hugo.|Hugo'nun grubu olduğunu söyle.
Et Tomasz, il vient aussi ?|Je ne sais pas, je lui téléphone ce soir.|Bilmediğini, bu akşam ona telefon edeceğini söyle.
On se rencontre où ?|Devant le théâtre, à huit heures.|Sekizde tiyatronun önünde de.`,own:["Boş zamanını ve son gittiğin bir etkinliği anlat. Yaklaşık 45 saniye konuş ve bunları söyle:",["Boş zamanında ne yaptığın","Bunu ne kadar sık ve nasıl yaptığın (bien, mal, lentement …)","Son gittiğin gösteri, konser ya da maç","Kiminle gittiğin","Beğenip beğenmediğin"],["Pendant mon temps libre, je …","Je m’entraîne …","Le mois dernier, je suis allé(e) …","J’ai invité …","C’était vraiment …"],"Pendant mon temps libre, je fais de la natation. Je m’entraîne deux fois par semaine, mais je nage lentement. J’aime aussi le théâtre. Le mois dernier, je suis allé voir une pièce avec ma cousine. Je lui ai offert la place pour son anniversaire. Les acteurs jouaient très bien, mais la pièce durait trois heures. Ma cousine s’est amusée et moi, je me suis endormi !"]},
y:{title:"Bir davetiye",scene:"Bayan Roche'un doğum günü için Camille davetiyeleri yazıyor.",order:["Chers amis,","Lundi 20 mars, madame Roche aura quatre-vingt-trois ans.","Nous allons fêter son anniversaire dans la cour, à six heures.","Hugo lui jouera ses chansons préférées.","Ne lui dites rien, c’est une surprise !","Est-ce que vous pouvez apporter une chaise ?","Camille"],task:"Arkadaşlarını bir kutlamaya ya da etkinliğe davet et. En az 5 cümle, 45 kelime civarı.",points:["Selam ver, neyi kutladığını yaz","Tarihi, saati ve yeri yaz","Ne yapacağınızı yaz","Biri için bir şey planla (lui, leur …)","Bir soru sor"],starts:["Chers amis,","Samedi, nous allons fêter …","On se rencontre …","Je lui / leur …","Vous pouvez … ?"],must:[["\\blui\\b|\\bleur\\b|\\bvous\\b|\\bte\\b","Kime olduğunu zamirle yazdın"],["heure|samedi|dimanche|vendredi|lundi|mardi|mercredi|jeudi","Zamanı yazdın"]],sample:"Chers amis,\n\nSamedi 27 mai, nous allons fêter le diplôme de ma sœur. On se rencontre à sept heures dans le jardin de mes parents. Il y aura un petit concert, un gâteau et un feu d’artifice à minuit. Je lui ai acheté un roman, mais vous pouvez lui apporter des fleurs. Elle adore vraiment les surprises, alors ne lui dites rien !\n\nVous venez en voiture ou en train ?\n\nDeniz"},
t:{scene:"Konser bitti, alkışlar sürüyor. 31 numaralı fotoğrafın önünde Ceyda'dan başka, çok uzun boylu bir adam durmuş. Ceyda dönüp bakana kadar gitmiş.",r:`Match de dimanche : nous avons perdu 4 à 1 contre Angers, mais tout le monde s’est amusé. Prochain entraînement mardi.|Maç nasıl bitmiş?|Kaybetmişler|Kazanmışlar;Berabere kalmışlar
J’ai lu ce roman en deux jours. Le début est un peu lent, mais la fin est vraiment intéressante.|Romanın neresi daha az iyi?|Le début|La fin;Le milieu
Pour Noël, le théâtre offre une place gratuite à chaque enfant de moins de dix ans. Les adultes paient douze euros.|Sekiz yaşındaki çocuk ne öder?|Rien|Dix euros;Douze euros`,l:`f: Elle t’a plu, la pièce ? ~m: Non, c’était long et ennuyeux.|Adam oyunu nasıl bulmuş?|Sıkıcı|Komik;Kısa
m2: Tu as invité tes voisins ? ~f2: Oui, je leur ai écrit hier.|Kadın komşularını nasıl davet etmiş?|Yazarak|Telefonla;Kapıda
f: Il reste des places assises ? ~m: Non, seulement debout.|Hangi yerler kalmış?|Ayakta|Oturarak;Hiçbiri`,y:`Ona (Karim'e) telefon ediyorum.|Je lui téléphone.
Konser gerçekten ilginçti.|Le concert était vraiment intéressant.
Her sabah antrenman yapıyorum.|Je m’entraîne chaque matin.;Je m’entraîne tous les matins.;Chaque matin, je m’entraîne.;Tous les matins, je m’entraîne.`,s:`Birini tiyatroya davet et.|Je t’invite au théâtre.;Je voudrais t’inviter au théâtre.;Tu veux aller au théâtre ?;Tu veux venir au théâtre ?;Tu veux aller au théâtre avec moi ?
Çok eğlendiğini söyle.|Je me suis bien amusé.;Je me suis bien amusée.;Je me suis beaucoup amusé.;Je me suis beaucoup amusée.
Takımının kaybettiğini söyle.|Mon équipe a perdu.;Notre équipe a perdu.`}});
