E({n:2,title:"Pazarda bir gün",r:[
{t:["Marché de la place Sainte-Anne : le mercredi et le samedi, de sept heures à une heure. Vous trouvez ici des fruits, des légumes, du fromage et du poisson de la région.","Le samedi, il y a aussi des vêtements et des livres. Le café Chez Momo ouvre à six heures et demie : le petit déjeuner coûte cinq euros. Ne venez pas en voiture : il n’y a pas de place. Prenez le bus 12 !"],q:`Pazar haftada kaç gün?|Deux jours|Un jour;Trois jours
Çarşamba günü ne bulunmaz?|Des livres|Du poisson;Des fruits
Kafe kaçta açılıyor?|À six heures et demie|À sept heures;À une heure
Pazara neyle gitmek iyi olur?|En bus|En voiture;En métro`},
{t:["Salut Hélène ! Je suis à la maison, je suis malade. J’ai mal à la gorge et j’ai de la fièvre depuis mardi. Est-ce que tu peux aller à la pharmacie pour moi ? Le médicament s’appelle Dolfan.","Je voudrais aussi du thé et deux pommes. J’ai seulement vingt euros. La clé est chez la voisine, madame Klein. Merci beaucoup ! Simon"],q:`Simon'un neresi ağrıyor?|La gorge|La tête;Le ventre
Simon ne zamandan beri hasta?|Depuis mardi|Depuis lundi;Depuis vendredi
Hélène önce nereye gitmeli?|À la pharmacie|À l’hôpital;À la poste
Anahtar nerede?|Chez la voisine|Chez Simon;À la pharmacie`},
{t:["Appartement de vacances à la mer. Deux chambres, une grande cuisine et une salle de bains. Il y a un lit pour deux personnes et deux petits lits. Prix : 80 euros la nuit.","La plage est à dix minutes à pied. Le supermarché est en face de la maison. Vous ne pouvez pas venir avec des animaux. En hiver, l’appartement est fermé."],q:`Dairede kaç yatak odası var?|Deux|Une;Trois
Plaj ne kadar uzakta?|Dix minutes à pied|Deux minutes à pied;Dix minutes en bus
Süpermarket nerede?|En face de la maison|Derrière la maison;Sur la plage
Kimler gelemez?|Les chiens|Les enfants;Les familles`}],
l:[{t:`Vendeuse f: Bonjour ! Vous désirez ?|Merhaba! Ne istersiniz?
Simon m: Un kilo de tomates et six œufs, s’il vous plaît.|Bir kilo domates ve altı yumurta lütfen.
Vendeuse f: Voilà. Et avec ça ?|Buyurun. Başka?
Simon m: Les fraises, c’est combien ?|Çilek ne kadar?
Vendeuse f: Quatre euros. Elles sont très bonnes !|Dört avro. Çok güzeller!
Simon m: D’accord, je prends aussi des fraises.|Tamam, çilek de alıyorum.
Vendeuse f: Ça fait onze euros.|On bir avro ediyor.`,q:`Simon kaç yumurta alıyor?|Six|Dix;Quatre
Çilek ne kadar?|4 euros|11 euros;6 euros
Simon toplam ne kadar ödüyor?|11 euros|12 euros;4 euros`},
{t:`Hélène f2: Simon, comment tu vas aujourd’hui ?|Simon, bugün nasılsın?
Simon m: Mieux, merci. Mais je suis encore fatigué.|Daha iyi, teşekkürler. Ama hâlâ yorgunum.
Hélène f2: Tu as mangé ?|Yemek yedin mi?
Simon m: J’ai bu du thé et j’ai mangé une pomme.|Çay içtim ve bir elma yedim.
Hélène f2: C’est tout ? Je viens ce soir et je fais une soupe.|O kadar mı? Bu akşam gelip çorba yapıyorum.
Simon m: Tu es gentille ! À quelle heure ?|Çok iyisin! Kaçta?
Hélène f2: À sept heures et demie, après le travail.|Yedi buçukta, işten sonra.`,q:`Simon bugün nasıl?|Fatigué|Triste;Très malade
Simon ne yedi?|Une pomme|Une soupe;Du pain
Hélène ne yapacak?|Une soupe|Un gâteau;Du thé
Hélène kaçta geliyor?|À 7 h 30|À 6 h 30;À 8 h 30`},
{t:`Femme f: Pardon, le bus 12 va au marché ?|Affedersiniz, 12 numaralı otobüs pazara gidiyor mu?
Homme m2: Non, madame. Le bus 12 va à la gare.|Hayır hanımefendi. 12 numara gara gidiyor.
Femme f: Oh ! Et pour aller au marché ?|Ah! Peki pazara gitmek için?
Homme m2: Prenez le bus 21, devant la banque.|21 numaraya binin, bankanın önünden.
Femme f: Il part à quelle heure ?|Kaçta kalkıyor?
Homme m2: Dans cinq minutes. Vite !|Beş dakika sonra. Çabuk!`,q:`Kadın nereye gitmek istiyor?|Au marché|À la gare;À la banque
Hangi otobüse binmeli?|Le 21|Le 12;Le 5
Durak nerede?|Devant la banque|Devant la gare;Devant le marché`}],
y:`Asansör yok.|Il n’y a pas d’ascenseur.
Bu elbise ne kadar?|Combien coûte cette robe ?;Cette robe coûte combien ?;C’est combien, cette robe ?
Saat yedi buçuk.|Il est sept heures et demie.
Müzeye gidiyoruz.|On va au musée.;Nous allons au musée.
Kahveyi severim.|J’aime le café.`,
m:{task:"Hasta bir arkadaşına yardım teklif eden bir mesaj yaz. En az 5 cümle, 30 kelime civarı.",points:["Selam ver ve nasıl olduğunu sor","Ne getireceğini ya da ne yapacağını yaz","Ne zaman geleceğini yaz","Bir öğüt ver"],must:[["heure|midi|soir|matin|demain","Ne zaman geleceğini yazdın"],["\\bvais\\b|viens|peux","Ne yapacağını yazdın"]],sample:"Salut Simon !\n\nComment tu vas aujourd’hui ? Je vais aller au supermarché après le travail. Je peux acheter des fruits et du pain pour toi. Je viens chez toi à six heures. Tu dois dormir et boire beaucoup de thé chaud.\n\nTu veux aussi un livre ?\n\nDeniz"},
s:`Et yemediğini söyle.|Je ne mange pas de viande.
Saati sor.|Il est quelle heure ?;Quelle heure est-il ?
Bir randevu istediğini söyle.|Je voudrais un rendez-vous.;Je voudrais prendre rendez-vous.
Hesabı iste.|L’addition, s’il vous plaît.
Otobüsle geldiğini söyle (şimdi).|Je viens en bus.
Doğum gününün mayısta olduğunu söyle.|Mon anniversaire est en mai.`});
