/* Prova · IELTS General Training · Deneme 2 — bu site için yazılmış özgün içerik, resmi sınav formatında (Cambridge/IDP/British Council materyali değildir). */
window.PROVA_SETS = window.PROVA_SETS || [];
window.PROVA_SETS.push({
  id: "en-gt-2",
  lang: "en",
  level: "GT",
  title: _("Deneme 2"),
  exam: "IELTS General Training",
  levelNote: "(IELTS General Training, band scale 0–9)",
  note: _("Bölüm sayısı, soru sayısı, soru tipleri ve süreler gerçek sınavla aynı; metinler ve sorular bu site için özgün yazıldı."),
  ui: { part: "Part", tfng: [["T", "TRUE"], ["F", "FALSE"], ["NG", "NOT GIVEN"]], yng: [["Y", "YES"], ["N", "NO"], ["NG", "NOT GIVEN"]], exLabel: "Example" },
  order: ["hoeren", "lesen", "schreiben", "sprechen"],
  voiceTest: "Hello. This is how the recording will sound. Good luck with your test.",
  scoring: {
    type: "band", target: 6.5,
    rule: _("Geçme ya da kalma yok: her bölüm 0–9 arası band alır, genel band dört bölümün ortalamasıdır. Gereken bandı başvurduğun kurum belirler; çoğu yer 6.0–7.0 ister."),
    tables: {
      hoeren: [[39, 9], [37, 8.5], [35, 8], [32, 7.5], [30, 7], [26, 6.5], [23, 6], [18, 5.5], [16, 5], [13, 4.5], [11, 4], [8, 3.5], [6, 3], [4, 2.5], [3, 2], [1, 1]],
      lesen: [[40, 9], [39, 8.5], [37, 8], [36, 7.5], [34, 7], [32, 6.5], [30, 6], [27, 5.5], [23, 5], [19, 4.5], [15, 4], [12, 3.5], [9, 3], [6, 2.5]]
    }
  },
  mods: {
    hoeren: { name: "Listening", tr: _("Dinleme"), kind: "obj", max: 9, info: _("Yaklaşık 30 dakika, 4 part, 40 soru. Her kayıt yalnızca bir kez çalınır. Sonda cevapları kontrol etmek için 2 dakika.") },
    lesen: { name: "Reading", tr: _("Okuma"), kind: "obj", max: 9, info: _("60 dakika, 3 bölüm, 40 soru. Metinler kolaydan zora: günlük yaşam, iş hayatı, genel ilgi. Cevapları aktarmak için ek süre yok.") },
    schreiben: { name: "Writing", tr: _("Yazma"), kind: "write", max: 9, info: _("60 dakika, 2 görev: en az 150 kelimelik bir mektup (Task 1, yaklaşık 20 dakika) ve en az 250 kelimelik bir deneme (Task 2, yaklaşık 40 dakika). Task 2 iki kat ağırlıklıdır.") },
    sprechen: { name: "Speaking", tr: _("Konuşma"), kind: "speak", max: 9, info: _("11–14 dakika, examiner ile birebir, 3 part: kendinle ilgili sorular, 1 dakika hazırlıkla 2 dakikalık konuşma, konuyla ilgili tartışma. Ayrı hazırlık süresi yok.") }
  },

  /* ======================= LISTENING ======================= */
  hoeren: {
    minutes: 32,
    speakers: {
      nar: { name: "Narrator", g: "f2" },
      rhona: { name: "Rhona", g: "f" },
      daniel: { name: "Daniel Treharne", g: "m" },
      fiona: { name: "Fiona Reid", g: "f" },
      nadia: { name: "Nadia", g: "f" },
      sam: { name: "Sam", g: "m2" },
      lec: { name: "Lecturer", g: "m" }
    },
    parts: [
      /* ---------- PART 1 · form completion ---------- */
      {
        n: 1, type: "gap", plays: 1, layout: "clips",
        intro: "Questions 1–10. Complete the form below. Write NO MORE THAN TWO WORDS AND/OR A NUMBER for each answer.",
        clips: [{
          title: "Kestrel Van Hire: booking form",
          lines: [
            { s: "nar", t: "Part 1. You will hear a man phoning a company to hire a van. First, you have some time to look at questions 1 to 4.", pause: 20 },
            { s: "nar", t: "Now listen carefully and answer questions 1 to 4." },
            { s: "rhona", t: "Kestrel Van Hire, Rhona speaking. How can I help you?" },
            { s: "daniel", t: "Hi there. I'm helping my sister move house next month, and I'd like to book a van for it, please." },
            { s: "rhona", t: "No problem. I'll just take a few details first. What's your name?" },
            { s: "daniel", t: "Daniel Treharne." },
            { s: "rhona", t: "Could you spell the surname for me?" },
            { s: "daniel", t: "Sure. T, R, E, H, A, R, N, E." },
            { s: "rhona", t: "T, R, E, H, A, R, N, E. Thanks. Now, we ask all our drivers to have held a full licence for at least two years. Is that okay for you?" },
            { s: "daniel", t: "Oh, easily. I passed my test when I was eighteen, so that's, let me think, it'll be twelve years in May, so eleven years at the moment." },
            { s: "rhona", t: "I'll put eleven. And when would you like to collect the van?" },
            { s: "daniel", t: "The move is on Saturday the fifteenth of March. But the flat she's leaving is quite a long way out, so I was wondering if I could pick it up the evening before, on Friday the fourteenth?" },
            { s: "rhona", t: "That's fine, as long as you come before we close at six. Lots of people do that for weekend moves." },
            { s: "daniel", t: "Great, Friday the fourteenth, then." },
            { s: "rhona", t: "Now, we've got two depots. One's on Station Road, in the town centre, and the other's out on Fenwick Road, by the retail park." },
            { s: "daniel", t: "Station Road would be much easier for me. I could walk there." },
            { s: "rhona", t: "The trouble is, Station Road only has small vans. Anything bigger than that is kept at Fenwick Road, because there isn't room for them in town." },
            { s: "daniel", t: "Ah. Well, I'll definitely need something bigger than a small one, so it'll have to be Fenwick Road. How do you spell that?" },
            { s: "rhona", t: "F, E, N, W, I, C, K." },
            { s: "nar", t: "Before you hear the rest of the conversation, you have some time to look at questions 5 to 10.", pause: 20 },
            { s: "nar", t: "Now listen and answer questions 5 to 10." },
            { s: "rhona", t: "So, what size of van were you thinking of?" },
            { s: "daniel", t: "I was hoping for a large one. My sister's got a lot of books, and there's a wardrobe that doesn't come apart." },
            { s: "rhona", t: "Let me check. I'm sorry, all our large vans are already booked for that weekend. Weekends in March are always busy. How many rooms is she moving?" },
            { s: "daniel", t: "It's only a one-bedroom flat, really." },
            { s: "rhona", t: "Then a medium van should be plenty. It's still over three metres long inside, so the wardrobe will fit lying down." },
            { s: "daniel", t: "Okay, I'll take a medium one, then." },
            { s: "rhona", t: "Would you like any extras? We have moving blankets at five pounds, straps at three pounds, and we can lend you a trolley for heavy items, which is free of charge." },
            { s: "daniel", t: "My sister's already got plenty of old blankets, and we can borrow straps from a neighbour, but I'd like the trolley, please. The books are going to be really heavy." },
            { s: "rhona", t: "I'll add that. Then there's insurance. Basic cover is included in the price, but if there's any damage you pay the first thousand pounds. With full cover, you pay nothing at all, and it's an extra sixteen pounds a day." },
            { s: "daniel", t: "A thousand pounds? No, I'd rather not take the risk. I'll go for full cover." },
            { s: "rhona", t: "Very sensible. The other thing to mention is mileage. You get a hundred miles a day included, and after that it's twenty pence a mile." },
            { s: "daniel", t: "Sorry, did you say a hundred and fifty? I'm sure I read that on your website." },
            { s: "rhona", t: "A hundred and fifty is for the small vans. For the medium ones, it's a hundred a day." },
            { s: "daniel", t: "Right. Well, the round trip is only about sixty miles, so that's no problem." },
            { s: "rhona", t: "And finally, we take a deposit when you collect the van. You might see three hundred pounds mentioned in our old leaflets, but it's two hundred now, and you get it back when the van is returned undamaged." },
            { s: "daniel", t: "Two hundred, okay. Do I need to bring anything with me?" },
            { s: "rhona", t: "Your driving licence, obviously. We used to ask for proof of address as well, but we don't need that any more. What you must bring is a credit card in your own name for the deposit. I'm afraid we can't accept debit cards." },
            { s: "daniel", t: "That's fine, I've got one. Thanks very much for your help." },
            { s: "rhona", t: "You're welcome. I'll email you the booking confirmation now." },
            { s: "nar", t: "That is the end of Part 1." }
          ],
          items: [
            { n: 1, pre: "KESTREL VAN HIRE · Booking form", q: "Surname: ___", a: "Treharne", accept: ["Treharne"], band: 5, tags: ["detail"],
              ev: "Sure. T, R, E, H, A, R, N, E.", why: "The surname is spelled letter by letter: T-R-E-H-A-R-N-E." },
            { n: 2, q: "Has held a full driving licence for: ___ years", a: "11", accept: ["11", "eleven"], band: 5.5, tags: ["detail", "trap"],
              ev: "it'll be twelve years in May, so eleven years at the moment.", why: "Two years is the company's minimum and twelve years is the figure in May. At the moment it is eleven years." },
            { n: 3, q: "Collection date: Friday ___ March", a: "14", accept: ["14", "14th", "fourteenth", "the 14th", "the fourteenth"], band: 5.5, tags: ["time", "trap"],
              ev: "so I was wondering if I could pick it up the evening before, on Friday the fourteenth?", why: "The move itself is on Saturday the 15th, but he collects the van the evening before: Friday the 14th." },
            { n: 4, q: "Collect from: ___ Road depot", a: "Fenwick", accept: ["Fenwick"], band: 6, tags: ["place", "trap"],
              ev: "Well, I'll definitely need something bigger than a small one, so it'll have to be Fenwick Road.", why: "He would prefer Station Road, but it only has small vans. He needs a bigger van, so he must use Fenwick Road." },
            { n: 5, pre: "Van and extras", q: "Size of van: ___", a: "medium", accept: ["medium", "medium-sized", "medium sized", "a medium van", "medium van"], band: 5.5, tags: ["trap", "change"],
              ev: "Okay, I'll take a medium one, then.", why: "He wanted a large van, but none are available that weekend, so he takes a medium one." },
            { n: 6, q: "Extra item: a ___", a: "trolley", accept: ["trolley"], band: 6, tags: ["trap", "neg"],
              ev: "but I'd like the trolley, please.", why: "He refuses the blankets (his sister has some) and the straps (a neighbour has some). The trolley is free of charge." },
            { n: 7, q: "Insurance: ___ cover", a: "full", accept: ["full"], band: 5.5, tags: ["detail"],
              ev: "I'll go for full cover.", why: "Basic cover would mean paying the first £1,000 of any damage, so he chooses full cover for £16 a day." },
            { n: 8, q: "Free mileage: ___ miles per day", a: "100", accept: ["100", "a hundred", "one hundred", "hundred"], band: 6.5, tags: ["trap", "detail"],
              ev: "For the medium ones, it's a hundred a day.", why: "150 miles a day is for small vans only. He is hiring a medium van, so he gets 100 miles a day." },
            { n: 9, pre: "Payment and documents", q: "Deposit: £___", a: "200", accept: ["200", "£200", "two hundred", "200.00"], band: 6, tags: ["trap", "change"],
              ev: "it's two hundred now, and you get it back when the van is returned undamaged.", why: "£300 appears in old leaflets, but the current deposit is £200." },
            { n: 10, q: "Must bring: driving licence and a ___", a: "credit card", accept: ["credit card"], band: 6.5, tags: ["trap", "neg"],
              ev: "What you must bring is a credit card in your own name for the deposit.", why: "Proof of address is no longer needed and debit cards are not accepted. Only a credit card fits." }
          ]
        }]
      },

      /* ---------- PART 2 · multiple choice + matching ---------- */
      {
        n: 2, type: "abc", plays: 1, layout: "clips",
        intro: "Questions 11–20. You will hear a festival organiser talking on local radio about a food festival.",
        list: { title: "Questions 16–20 · What does the speaker say about each event? Choose FIVE answers from the box, A–G.",
          items: [["A", "It is already fully booked."], ["B", "It will take place at a different time."], ["C", "It is new this year."], ["D", "It is only for children."], ["E", "Visitors have to pay extra for it."], ["F", "It has been cancelled."], ["G", "Winners will receive a prize."]] },
        clips: [{
          title: "Ashby Food Festival: radio interview",
          lines: [
            { s: "nar", t: "Part 2. You will hear the organiser of a food festival talking on a local radio programme. First, you have some time to look at questions 11 to 15.", pause: 20 },
            { s: "nar", t: "Now listen carefully and answer questions 11 to 15." },
            { s: "fiona", t: "Thanks for having me on the programme. I'm Fiona Reid, and I've been organising the Ashby Food Festival for six years now. It takes place on the second weekend of September, and I'd like to tell your listeners about some of the changes this year." },
            { s: "fiona", t: "The first and biggest change is the location. For the last five years we've been in the market square, but the square is being resurfaced this summer, and the work won't be finished in time. We looked at the county showground, which has plenty of space, but it's four miles out of town, and we really want people to be able to walk to the festival. So this year we'll be in Riverside Park, on the big field next to the bandstand." },
            { s: "fiona", t: "Tickets. Adults still pay five pounds at the gate, just as before. A few people asked us to sell tickets online only, but a lot of our older visitors don't like booking things on the internet, so we've decided against that. What is new is that, for the first time, anyone under sixteen gets in free. We want families to come along without worrying about the cost." },
            { s: "fiona", t: "Now, parking. I'm afraid the station car park, which we usually rely on, will be closed for repairs that weekend, and there's very little parking near the park itself. So we've arranged a free bus that will run every fifteen minutes from the leisure centre car park on Grove Lane. It's called a park and ride, and I'd really encourage people to use it." },
            { s: "fiona", t: "We've also introduced some new rules for the people who run the stalls. A lot of listeners have told us they'd like every stall to use local ingredients, and many of them do, but we can't make that a requirement, because some of our most popular traders sell things like coffee and spices that simply aren't grown in this country. What we have made a rule is that no stall can serve food in plastic packaging. Everything has to be paper, card or something that can go on the compost heap." },
            { s: "fiona", t: "People always ask me what I'm most proud of. They expect me to say the size of the festival, and it's true that we've grown from twenty stalls to over a hundred and twenty. And our volunteers are wonderful. But honestly, the thing that means most to me is the money we raise for the children's hospice. Last year it came to just over eight thousand pounds, and that's what makes all the hard work worthwhile." },
            { s: "nar", t: "Before you hear the rest of the talk, you have some time to look at questions 16 to 20.", pause: 20 },
            { s: "nar", t: "Now listen and answer questions 16 to 20." },
            { s: "fiona", t: "Let me tell you about some of the events. The cookery demonstration has been part of the festival since the very first year, so it's certainly not new. This year it'll be given by Marco Bellini from the Old Mill restaurant. It was going to be on the Saturday morning, but Marco has a wedding to cater that day, so we've moved it to Sunday afternoon at three." },
            { s: "fiona", t: "Then there's the cheese-tasting tent, which was so popular last year that people had to book a place. This year you don't need to book, but there is a charge. You buy a three-pound token at the entrance to the tent, and that lets you try ten different cheeses. It's not included in the entry ticket, because the cheesemakers' costs are quite high." },
            { s: "fiona", t: "The bread-making workshop is aimed mainly at children, but adults are very welcome to join in, and lots of parents do. If you were hoping to take part, though, I'm sorry to say that every place has already gone. We had over two hundred requests for sixty places." },
            { s: "fiona", t: "Some of you may have seen posters for a chilli-eating contest, with a prize of a hundred pounds for the winner. Unfortunately, we've had to drop that event. We took some medical advice, and we were told the risks were just too high, so it won't be going ahead this year." },
            { s: "fiona", t: "And finally, something we've never tried before: a night market. On the Saturday, the festival will stay open until ten in the evening, with lights in the trees, live music and street food. We're really excited about it, and if it works, we'll make it a regular part of the festival." },
            { s: "fiona", t: "So I hope to see lots of you there. Thanks again for having me." },
            { s: "nar", t: "That is the end of Part 2." }
          ],
          items: [
            { n: 11, pre: "Questions 11–15 · Choose the correct letter, A, B or C.", q: "This year the festival will be held", o: { A: "in the market square.", B: "at the county showground.", C: "in a park." }, a: "C", band: 5.5, tags: ["trap", "place"],
              ev: "So this year we'll be in Riverside Park, on the big field next to the bandstand.", why: "The square is being resurfaced, and the showground was rejected because it is four miles out of town. The festival moves to Riverside Park." },
            { n: 12, q: "What is different about tickets this year?", o: { A: "Young people under sixteen do not have to pay.", B: "Tickets can only be bought online.", C: "The price for adults has increased." }, a: "A", band: 5.5, tags: ["change", "para"],
              ev: "What is new is that, for the first time, anyone under sixteen gets in free.", why: "Online-only tickets were rejected, and adults pay £5 'just as before'. The new thing is free entry for under-16s." },
            { n: 13, q: "Visitors who come by car are advised to", o: { A: "use the station car park.", B: "park at the leisure centre and take a bus.", C: "park in the streets near the park." }, a: "B", band: 6, tags: ["trap", "para"],
              ev: "So we've arranged a free bus that will run every fifteen minutes from the leisure centre car park on Grove Lane.", why: "The station car park is closed for repairs, and there is very little parking near the park. Visitors should use the park and ride from the leisure centre." },
            { n: 14, q: "What is the new rule for people running stalls?", o: { A: "They must use ingredients from the local area.", B: "They must sell drinks as well as food.", C: "They must not use plastic packaging." }, a: "C", band: 6.5, tags: ["trap", "neg"],
              ev: "What we have made a rule is that no stall can serve food in plastic packaging.", why: "Local ingredients are something listeners want, but it is not a requirement. The plastic packaging ban is the rule." },
            { n: 15, q: "What is Fiona most proud of?", o: { A: "the money raised for a charity", B: "the growth in the number of stalls", C: "the work done by the volunteers" }, a: "A", band: 6.5, tags: ["opinion", "trap"],
              ev: "But honestly, the thing that means most to me is the money we raise for the children's hospice.", why: "She mentions the size of the festival and the volunteers, but 'the thing that means most to me' is the money raised for the hospice." },
            { n: 16, type: "list", q: "cookery demonstration", a: "B", band: 6, tags: ["trap", "time"],
              ev: "so we've moved it to Sunday afternoon at three.", why: "It is 'certainly not new'. It has been moved from Saturday morning to Sunday afternoon." },
            { n: 17, type: "list", q: "cheese tasting", a: "E", band: 6.5, tags: ["trap", "para"],
              ev: "You buy a three-pound token at the entrance to the tent, and that lets you try ten different cheeses.", why: "Booking was needed last year but not this year. The £3 token is not included in the entry ticket, so visitors pay extra." },
            { n: 18, type: "list", q: "bread-making workshop", a: "A", band: 6.5, tags: ["trap", "para"],
              ev: "If you were hoping to take part, though, I'm sorry to say that every place has already gone.", why: "It is aimed mainly at children, but adults are welcome too, so D is wrong. 'Every place has already gone' = fully booked." },
            { n: 19, type: "list", q: "chilli-eating contest", a: "F", band: 7, tags: ["trap", "para"],
              ev: "Unfortunately, we've had to drop that event.", why: "A £100 prize was advertised, but the event has been dropped: it is cancelled, so nobody will win a prize." },
            { n: 20, type: "list", q: "night market", a: "C", band: 6, tags: ["para"],
              ev: "And finally, something we've never tried before: a night market.", why: "'Something we've never tried before' = new this year." }
          ]
        }]
      },

      /* ---------- PART 3 · multiple choice + matching ---------- */
      {
        n: 3, type: "abc", plays: 1, layout: "clips",
        intro: "Questions 21–30. You will hear two geography students, Nadia and Sam, discussing their project on a town-centre street that was closed to traffic.",
        list: { title: "Questions 26–30 · What do the students say about each source? Choose FIVE answers from the box, A–F.",
          items: [["A", "It is too old to be useful."], ["B", "It is difficult to understand."], ["C", "It is the most reliable source."], ["D", "It presents only one side."], ["E", "It is useful only for background."], ["F", "It is hard to get hold of."]] },
        clips: [{
          title: "Project meeting: the Castle Street study",
          lines: [
            { s: "nar", t: "Part 3. You will hear two geography students, Nadia and Sam, talking about their project on Castle Street, a shopping street that was recently closed to traffic. First, you have some time to look at questions 21 to 25.", pause: 20 },
            { s: "nar", t: "Now listen carefully and answer questions 21 to 25." },
            { s: "nadia", t: "Right, Sam, we need to get the methods section finished this week. Can you remind me what we said about why we chose Castle Street? I want to get the wording right." },
            { s: "sam", t: "Well, our tutor originally suggested we look at the high street in Danbury, because there's a lot of published data on it." },
            { s: "nadia", t: "And I thought it was a good idea at first, because it's only twenty minutes from the university on the train." },
            { s: "sam", t: "But the point was that Castle Street was only closed to cars eighteen months ago, so the effects are still developing, and nobody else has studied it yet. Danbury was done back in the nineties." },
            { s: "nadia", t: "Okay, so the recent change was the main reason. Now, the pedestrian counts. I've written that we counted people at three points for an hour each, on two weekdays and a Saturday." },
            { s: "sam", t: "Yes, and we need to say what went wrong, too. The weather was fine, luckily, so that wasn't an issue." },
            { s: "nadia", t: "No, the issue was that a lot of people walk up the street and then come back down again, and at the middle counting point we were recording them both times. So our total for that point is too high." },
            { s: "sam", t: "I think if we're honest about it, it's fine. We can say we'd use a different counting position next time." },
            { s: "nadia", t: "Agreed. Then the interviews with shop owners. What's the main finding there? I was expecting most of them to be against the closure." },
            { s: "sam", t: "So was I, but it wasn't like that at all. The cafés and the clothes shops were mostly happy, because people now stop and look around. But the hardware shop and the dry cleaner's were unhappy, because their customers need to bring heavy things in a car. So it really depended on the type of business." },
            { s: "nadia", t: "That's a nice point. Now, Dr Okafor said the report needs something extra to show the change over time. I wondered about comparing Castle Street with another pedestrianised street somewhere else." },
            { s: "sam", t: "I think that would double our workload, honestly. We've already got a map of the street in the introduction. What about photographs of how the street looked before the closure? The local history library has some from the last twenty years, and they've said we can use them." },
            { s: "nadia", t: "Oh, that would work well. Let's do that." },
            { s: "sam", t: "And what about the conclusion? Shall I start writing it?" },
            { s: "nadia", t: "I'd rather do that myself, if you don't mind, because I've been writing the analysis. Could you contact the council's traffic office? They may have official figures for the number of shoppers, and that would be much more convincing than ours." },
            { s: "sam", t: "Sure, I'll email them this afternoon." },
            { s: "nar", t: "Before you hear the rest of the conversation, you have some time to look at questions 26 to 30.", pause: 20 },
            { s: "nar", t: "Now listen and answer questions 26 to 30." },
            { s: "nadia", t: "Now, the list of sources. Let's go through them quickly, so we know what to say about each one. First, the council's consultation report." },
            { s: "sam", t: "It's got all the right information, but it's written in such technical language. Every page is full of traffic engineering terms. I had to read some sections three times to work out what they meant." },
            { s: "nadia", t: "Same here. We should explain the key terms if we quote from it. What about the article in the local newspaper?" },
            { s: "sam", t: "It's quite recent, which is good. But it was written by the chair of the shopkeepers' association, and it only gives the arguments against the closure. There's nothing at all from the people who wanted it." },
            { s: "nadia", t: "So we'll need to point that out. Then the textbook chapter on town planning." },
            { s: "sam", t: "It's very well written, and it's up to date. But it's about towns in general, not about Castle Street. I'd only use it in the introduction, to set the scene." },
            { s: "nadia", t: "Fine. And the university study of shopping streets in the region?" },
            { s: "sam", t: "That was carried out in two thousand and four. Twenty years ago, people didn't shop online very much, so its figures don't really tell us anything about the situation today. I'd leave it out." },
            { s: "nadia", t: "I agree. And last, the footfall data from the town's business group. That would be really useful, but they say we'd have to become members, or sign some kind of agreement, before they'll let us see it." },
            { s: "sam", t: "Let's keep trying, but we shouldn't depend on it." },
            { s: "nar", t: "That is the end of Part 3." }
          ],
          items: [
            { n: 21, pre: "Questions 21–25 · Choose the correct letter, A, B or C.", q: "Why did the students choose Castle Street for their study?", o: { A: "It was closed to traffic quite recently.", B: "Their tutor recommended it.", C: "It is easy to reach from the university." }, a: "A", band: 6, tags: ["trap", "para"],
              ev: "Okay, so the recent change was the main reason.", why: "The tutor suggested Danbury, and the twenty-minute train ride is about Danbury too. Castle Street was chosen because it closed to cars only eighteen months ago." },
            { n: 22, q: "What problem did they have with the pedestrian counts?", o: { A: "Bad weather kept people away.", B: "Some people were counted more than once.", C: "They could only count at certain times of day." }, a: "B", band: 6, tags: ["trap", "para"],
              ev: "at the middle counting point we were recording them both times.", why: "The weather was fine. People who walked up and back were recorded twice, so the total is too high." },
            { n: 23, q: "What did the interviews with shop owners show?", o: { A: "Most owners were against the closure.", B: "Most owners had gained new customers.", C: "Owners' views depended on what they sold." }, a: "C", band: 6.5, tags: ["trap", "para"],
              ev: "So it really depended on the type of business.", why: "Both students expected most owners to be against it, but 'it wasn't like that at all'. Cafés were happy, the hardware shop was not: it depended on the business." },
            { n: 24, q: "What will the students add to show how the street has changed?", o: { A: "a comparison with another town", B: "old photographs of the street", C: "a map of the area" }, a: "B", band: 6.5, tags: ["trap", "change"],
              ev: "What about photographs of how the street looked before the closure?", why: "Sam thinks a comparison would double their work, and the map is already in the introduction. They agree on old photographs from the local history library." },
            { n: 25, q: "What will Sam do next?", o: { A: "write the conclusion", B: "repeat the pedestrian counts", C: "ask the council for information" }, a: "C", band: 6.5, tags: ["who", "trap"],
              ev: "Sure, I'll email them this afternoon.", why: "Sam offers to write the conclusion, but Nadia wants to do it herself. Sam will email the council's traffic office." },
            { n: 26, type: "list", q: "the council's consultation report", a: "B", band: 6.5, tags: ["para"],
              ev: "It's got all the right information, but it's written in such technical language.", why: "Full of technical terms, sections read three times = difficult to understand." },
            { n: 27, type: "list", q: "the local newspaper article", a: "D", band: 6.5, tags: ["para", "trap"],
              ev: "it only gives the arguments against the closure.", why: "It is recent, so A is wrong. It only gives one side of the argument." },
            { n: 28, type: "list", q: "the textbook chapter", a: "E", band: 7, tags: ["trap", "para"],
              ev: "I'd only use it in the introduction, to set the scene.", why: "It is up to date, so A is wrong. 'Set the scene' in the introduction = useful only for background." },
            { n: 29, type: "list", q: "the university study", a: "A", band: 6.5, tags: ["para"],
              ev: "so its figures don't really tell us anything about the situation today.", why: "The study is from 2004, before most people shopped online, so it is too old to be useful." },
            { n: 30, type: "list", q: "the business group's footfall data", a: "F", band: 7, tags: ["para"],
              ev: "but they say we'd have to become members, or sign some kind of agreement, before they'll let us see it.", why: "It 'would be really useful', but they cannot see it without becoming members: it is hard to get hold of." }
          ]
        }]
      },

      /* ---------- PART 4 · note completion ---------- */
      {
        n: 4, type: "gap", plays: 1, layout: "clips",
        intro: "Questions 31–40. Complete the notes below. Write ONE WORD AND/OR A NUMBER for each answer.",
        clips: [{
          title: "Lecture: how lighthouses developed",
          lines: [
            { s: "nar", t: "Part 4. You will hear part of a lecture on the history of lighthouses. First, you have some time to look at questions 31 to 40.", pause: 30 },
            { s: "nar", t: "Now listen carefully and answer questions 31 to 40." },
            { s: "lec", t: "Good morning. In today's lecture in our series on the history of engineering, I'm going to look at lighthouses: how they were built to survive in some of the most hostile places on earth, and how the light itself was improved." },
            { s: "lec", t: "For most of history, a lighthouse was simply a fire. In Britain, the earliest coastal lights were open fires burning on hills or on top of towers. At first they burned wood, but by the seventeenth century most of them burned coal, which gave a stronger and longer-lasting light. Keeping them going was exhausting work: a single coal fire could get through several hundred tonnes of fuel in a year." },
            { s: "lec", t: "The real engineering challenge, though, was to build a lighthouse not on the coast, but out at sea, on rocks that were dangerous to ships. The most famous example is the Eddystone Rocks, about twelve miles off Plymouth, in the south-west of England. The first lighthouse there was finished in 1698 by Henry Winstanley. It was made of wood, and in 1703 a great storm swept it away completely, with Winstanley inside it." },
            { s: "lec", t: "A second tower was built, again mainly of timber, and it lasted almost fifty years. But it wasn't the sea that destroyed it. In 1755, fire broke out in the lantern at the top, and the whole tower burned down." },
            { s: "lec", t: "The third tower was designed by John Smeaton, and it's this one that changed lighthouse building. Smeaton noticed how an oak tree stands up to strong winds, and he based the shape of his tower on the trunk of an oak: wide and heavy at the base, curving inwards as it rises. He also chose stone, not wood. The granite blocks were cut so that they would interlock, a bit like the pieces of a jigsaw, so that the waves couldn't pull them apart." },
            { s: "lec", t: "And there was another problem to solve. Ordinary mortar won't set if it gets wet, and on a rock in the sea, everything gets wet. So Smeaton carried out a long series of experiments, and he developed a hydraulic lime, a material that could set even under water. This work was an important step towards modern cement." },
            { s: "lec", t: "Smeaton's tower was completed in 1759 and stood for well over a hundred years. In the end, it wasn't the tower that failed. It was the rock beneath it, which the sea was gradually wearing away. So a new lighthouse was built nearby, and the upper part of Smeaton's tower was taken down and rebuilt on Plymouth Hoe, where you can still visit it today." },
            { s: "lec", t: "Let's turn now to the light itself. A flame on its own sends light in all directions, and most of it is wasted. Mirrors helped, but the big breakthrough came from the French engineer Augustin Fresnel. A conventional lens large enough for a lighthouse would have been enormously thick and heavy. Fresnel's design is made up of concentric rings of prisms, which bend the light into a single strong beam while using far less glass. His lens was first installed at the Cordouan lighthouse in France in 1823, and within a few decades it was being used all over the world." },
            { s: "lec", t: "The fuel changed as well. In the early nineteenth century many lighthouses burned whale oil, but it was expensive. Vegetable oils were tried next, and in the second half of the century most lights switched to paraffin, which some of you may know as kerosene. Electricity came later still." },
            { s: "lec", t: "Finally, the keepers. For centuries, lighthouses needed people to keep the lamps lit and the glass clean, often living for weeks at a time on isolated rocks. In Britain, the work of automating lighthouses began in the nineteen sixties, but it was a slow process, and most of the work was done in the eighties and nineties. It wasn't until 1998 that the last keepers left their lighthouse. Today, every lighthouse in the country is controlled remotely." },
            { s: "nar", t: "That is the end of Part 4." }
          ],
          items: [
            { n: 31, pre: "Early lights", q: "By the 17th century, most open fires burned ___", a: "coal", accept: ["coal"], band: 6, tags: ["trap", "time"],
              ev: "At first they burned wood, but by the seventeenth century most of them burned coal", why: "Wood was the fuel 'at first'. By the seventeenth century, most fires burned coal." },
            { n: 32, pre: "The Eddystone lighthouses", q: "First tower (1698): made of ___ and destroyed by a storm", a: "wood", accept: ["wood", "timber"], band: 6, tags: ["detail"],
              ev: "It was made of wood, and in 1703 a great storm swept it away completely", why: "Winstanley's tower was made of wood. The storm in 1703 swept it away." },
            { n: 33, q: "Second tower: destroyed by ___ in 1755", a: "fire", accept: ["fire"], band: 6.5, tags: ["trap", "neg"],
              ev: "In 1755, fire broke out in the lantern at the top, and the whole tower burned down.", why: "'It wasn't the sea that destroyed it': the second tower burned down." },
            { n: 34, q: "Smeaton's tower: shape based on the ___ of an oak tree", a: "trunk", accept: ["trunk"], band: 6.5, tags: ["detail"],
              ev: "he based the shape of his tower on the trunk of an oak", why: "The tower copies the trunk of an oak: wide at the base, curving inwards." },
            { n: 35, q: "Granite blocks were cut to ___, so the waves could not pull them apart", a: "interlock", accept: ["interlock"], band: 7.5, tags: ["detail"],
              ev: "The granite blocks were cut so that they would interlock", why: "The blocks interlock like jigsaw pieces. The answer must be a verb after 'to'." },
            { n: 36, q: "Smeaton developed a hydraulic ___ that set under water", a: "lime", accept: ["lime"], band: 7, tags: ["trap", "para"],
              ev: "he developed a hydraulic lime, a material that could set even under water.", why: "Ordinary mortar won't set when wet, so 'mortar' is wrong. Cement is what this work later led to." },
            { n: 37, q: "Replaced because the ___ underneath was being worn away", a: "rock", accept: ["rock"], band: 7, tags: ["trap", "para"],
              ev: "It was the rock beneath it, which the sea was gradually wearing away.", why: "'It wasn't the tower that failed.' The rock beneath it was being worn away by the sea." },
            { n: 38, pre: "The light", q: "Fresnel lens: made of concentric rings of ___", a: "prisms", accept: ["prisms"], band: 7, tags: ["detail"],
              ev: "Fresnel's design is made up of concentric rings of prisms", why: "The rings are made of prisms, which bend the light into one beam using less glass." },
            { n: 39, q: "Second half of the 19th century: most lights used ___", a: "paraffin", accept: ["paraffin", "kerosene"], band: 7, tags: ["para", "time"],
              ev: "in the second half of the century most lights switched to paraffin, which some of you may know as kerosene.", why: "Whale oil came first and vegetable oils were tried next, but in the second half of the century most lights used paraffin. Kerosene is another name for the same fuel, so both are accepted." },
            { n: 40, pre: "Keepers", q: "Last keepers in Britain left in ___", a: "1998", accept: ["1998"], band: 7.5, tags: ["trap", "time"],
              ev: "It wasn't until 1998 that the last keepers left their lighthouse.", why: "Automation began in the 1960s, but the last keepers left only in 1998." }
          ]
        }]
      }
    ]
  },

  /* ======================= READING (General Training) ======================= */
  lesen: {
    minutes: 60,
    parts: [
      /* ---------- SECTION 1 · everyday texts ---------- */
      {
        n: 1, minutes: 20, type: "tfng", layout: "perText",
        intro: "Questions 1–14. Read the two texts below and answer the questions that follow each one.",
        list: { title: "Questions 9–14 · Which market, A–E, matches each statement? NB You may use any letter more than once.",
          items: [["A", "Canal Wharf Market"], ["B", "Abbey Farmers' Market"], ["C", "Old Station Vintage Fair"], ["D", "Riverside Night Market"], ["E", "Greenhill Makers' Market"]] },
        texts: [
          {
            title: "Northgate Council · Residents' parking permits: changes from 1 April",
            forItems: [1, 2, 3, 4, 5, 6, 7, 8],
            body: [
              "Who can apply. Permits are available to anyone whose main home is in one of the council's eleven parking zones. From 1 April, each household will be limited to two permits, rather than three as at present. Businesses located in a parking zone cannot use the residents' scheme and should apply for a business permit, which is covered by a separate set of rules.",
              "Cost. The first permit for a household costs £45 a year, and a second permit costs £90 a year. Drivers who hold a Blue Badge for disabled people do not need a permit at all and may park in any residents' bay free of charge.",
              "How to apply. Applications are now accepted online only. You will need to upload a copy of your vehicle registration document and one proof of address dated within the last three months, such as a council tax bill or a tenancy agreement. If you do not have internet access, staff at any council library will be happy to complete the online application with you.",
              "Visitors. Each household may buy up to 60 visitor vouchers a year at £1.20 each. A voucher allows one vehicle to park in the zone from 8 a.m. to 8 p.m. on a single day. From 1 April, all new vouchers will be digital: instead of displaying a paper voucher in the car, you simply enter your visitor's registration number on the council website or app. Paper vouchers bought before 1 April will remain valid until 30 September.",
              "Changing your vehicle. Permits are linked to a vehicle's registration number, not to a household. If you buy a different car, you must update your details online before you park the new vehicle in a residents' bay. There is no charge for this."
            ]
          },
          {
            title: "Out and about · Five weekend markets in and around Northgate",
            forItems: [9, 10, 11, 12, 13, 14],
            body: [
              "A  Canal Wharf Market. Every Sunday, all year round, 10 a.m.–4 p.m. Around forty stalls line the towpath, selling street food from around the world, plants and secondhand books. Every trader now accepts cards. It gets very busy at lunchtime, so come early if you want to browse in peace. The office car park next to the wharf is free to use at weekends.",
              "B  Abbey Farmers' Market. First and third Saturday of every month, 8 a.m.–1 p.m. Everything on sale, from vegetables and meat to cakes and honey, must be grown or produced within 30 miles of Northgate by the people selling it. Bring cash, as many of the farmers are not able to take card payments. Arrive before ten for the best choice: popular items often sell out.",
              "C  Old Station Vintage Fair. Last Sunday of every month, 9 a.m.–3 p.m. The beautifully restored waiting rooms and ticket hall of the former railway station are filled with antiques, vintage clothing, old records and furniture. Entry is £2, which goes towards the upkeep of the building; this is the only market on our list that charges an entrance fee. Dealers are usually willing to discuss prices.",
              "D  Riverside Night Market. Saturdays from June to September only, 5–10 p.m. As the sun goes down, the riverside path comes alive with food stalls, live music and small independent traders. There is a fenced play area for younger children, and plenty of benches along the water. Parking nearby is limited, so walking or cycling is recommended.",
              "E  Greenhill Makers' Market. Every Saturday, 10 a.m.–4 p.m., in Greenhill Square. All the goods on sale, including jewellery, pottery, prints and woodwork, are made by the people selling them, and makers travel from all over the north of England to take part. On the first Saturday of each month, visitors can have a go at throwing a pot on a potter's wheel, free of charge. Anyone wanting to sell their own work can book a stall for £15 a day."
            ]
          }
        ],
        items: [
          { n: 1, pre: "Questions 1–8 · Do the following statements agree with the information in the text? Choose TRUE, FALSE or NOT GIVEN.", q: "After 1 April, a household will be able to have three parking permits.", a: "F", band: 5, tags: ["change", "detail"],
            ev: "From 1 April, each household will be limited to two permits, rather than three as at present.", why: "Three is the number allowed at present. From 1 April the limit is two, so the statement contradicts the text." },
          { n: 2, q: "Business permits cost more than residents' permits.", a: "NG", band: 6, tags: ["trap"],
            ev: "Businesses located in a parking zone cannot use the residents' scheme and should apply for a business permit, which is covered by a separate set of rules.", why: "Business permits are mentioned, but the text gives no price for them, so we cannot compare." },
          { n: 3, q: "A household's second permit costs twice as much as its first.", a: "T", band: 5.5, tags: ["detail", "para"],
            ev: "The first permit for a household costs £45 a year, and a second permit costs £90 a year.", why: "£90 is twice £45, so the statement is true." },
          { n: 4, q: "Blue Badge holders have to pay a reduced price for a permit.", a: "F", band: 5.5, tags: ["neg"],
            ev: "Drivers who hold a Blue Badge for disabled people do not need a permit at all and may park in any residents' bay free of charge.", why: "They do not need a permit at all and park free, so they pay nothing, not a reduced price." },
          { n: 5, q: "Paper application forms can still be handed in at council libraries.", a: "F", band: 6.5, tags: ["trap", "neg"],
            ev: "Applications are now accepted online only.", why: "Libraries are mentioned, but only to help people complete the online application. Paper forms are not accepted." },
          { n: 6, q: "A tenancy agreement is an acceptable proof of address.", a: "T", band: 5, tags: ["detail"],
            ev: "You will need to upload a copy of your vehicle registration document and one proof of address dated within the last three months, such as a council tax bill or a tenancy agreement.", why: "A tenancy agreement is given as an example of proof of address." },
          { n: 7, q: "People over sixty-five can buy visitor vouchers at a lower price.", a: "NG", band: 6, tags: ["trap"],
            ev: "Each household may buy up to 60 visitor vouchers a year at £1.20 each.", why: "The number 60 is the maximum number of vouchers, not an age. The text says nothing about discounts for older people." },
          { n: 8, q: "Paper visitor vouchers cannot be used after 1 April.", a: "F", band: 6.5, tags: ["time", "trap"],
            ev: "Paper vouchers bought before 1 April will remain valid until 30 September.", why: "New vouchers are digital from 1 April, but old paper vouchers can still be used until 30 September." },
          { n: 9, type: "list", q: "charges visitors to get in", a: "C", band: 5, tags: ["para"],
            ev: "Entry is £2, which goes towards the upkeep of the building; this is the only market on our list that charges an entrance fee.", why: "Market E charges £15, but that is for sellers who book a stall, not for visitors." },
          { n: 10, type: "list", q: "is open during only part of the year", a: "D", band: 5.5, tags: ["time", "para"],
            ev: "Saturdays from June to September only, 5–10 p.m.", why: "Market A is open 'all year round'. Only D runs from June to September." },
          { n: 11, type: "list", q: "warns that some sellers may not take cards", a: "B", band: 6, tags: ["trap", "para"],
            ev: "Bring cash, as many of the farmers are not able to take card payments.", why: "Market A says that every trader accepts cards. Market B tells visitors to bring cash." },
          { n: 12, type: "list", q: "takes place inside a building", a: "C", band: 6, tags: ["place", "para"],
            ev: "The beautifully restored waiting rooms and ticket hall of the former railway station are filled with antiques, vintage clothing, old records and furniture.", why: "The other markets are on a towpath, a riverside path or a square. Only C is inside a building, the old station." },
          { n: 13, type: "list", q: "gives visitors the chance to try a craft themselves", a: "E", band: 6.5, tags: ["para", "trap"],
            ev: "On the first Saturday of each month, visitors can have a go at throwing a pot on a potter's wheel, free of charge.", why: "'Have a go at throwing a pot' = try a craft. D has a play area for children, which is not a craft." },
          { n: 14, type: "list", q: "only sells products from the local area", a: "B", band: 7, tags: ["trap", "para"],
            ev: "Everything on sale, from vegetables and meat to cakes and honey, must be grown or produced within 30 miles of Northgate by the people selling it.", why: "At E the goods are made by the sellers, but makers come 'from all over the north of England', so not only locally. B sets a 30-mile limit." }
        ]
      },

      /* ---------- SECTION 2 · work-related texts ---------- */
      {
        n: 2, minutes: 20, type: "gap", layout: "perText",
        intro: "Questions 15–27. Read the two texts below and answer the questions that follow each one.",
        texts: [
          {
            title: "Grantley Coast Hotels · Information for seasonal staff: living in the staff house",
            forItems: [15, 16, 17, 18, 19, 20],
            body: [
              "Rooms. Most seasonal staff live in our staff house on Marine Terrace, a ten-minute walk from the hotel. Rooms are normally shared between two people; single rooms are available only to supervisors. Each room has a washbasin, a wardrobe and a desk, while bathrooms and the kitchen are shared by everyone living on the same floor.",
              "Rent. Rent is £75 a week and is deducted directly from your wages, so you do not need to set up any payments yourself. The rent includes heating, electricity and wifi. In addition, one week's rent is kept from your first payslip as a deposit. This is returned with your final pay, provided that your room is left clean and nothing has been damaged.",
              "House rules. Overnight guests are not permitted in the staff house under any circumstances. Please keep noise to a minimum between 11 p.m. and 7 a.m.: many of your colleagues start breakfast shifts at 6 a.m. Smoking is not allowed anywhere in the house or garden. A covered smoking shelter is provided near the hotel's back entrance, and this is the only place where staff may smoke.",
              "Meals. All staff receive one free meal in the staff canteen during each shift. For other meals, you are welcome to use the kitchen in the staff house, which has cookers, fridges and freezers. Please label any food you keep in the shared fridges.",
              "Moving in. Please arrive the day before your first shift. If you arrive before 6 p.m., collect your keys from the Human Resources office. After that time, the office is closed, and keys can be collected from the night porter at the hotel's main reception. Bed linen is provided and changed every week, but you will need to bring your own towels.",
              "Leaving. On your last day, please return all keys to the Human Resources office by 10 a.m."
            ]
          },
          {
            title: "Handling customer complaints: guidance for front-line staff",
            forItems: [21, 22, 23, 24, 25, 26, 27],
            body: [
              "Dealing with a complaint well can turn an unhappy customer into a loyal one. Customers who complain are often angry or upset, and the way you respond in the first few minutes will usually decide how the conversation goes. The following steps apply whether the complaint is made face to face, by phone or in writing.",
              "Listen first. Let the customer explain the whole problem without interruption, even if you think you already know what they are going to say. Many customers become more annoyed if they are stopped halfway through. Make notes as they speak, so that you do not have to ask them to repeat anything later.",
              "Stay calm. Customers sometimes say things in anger that they would not normally say. Remember that the complaint is about the service they received, not about you as a person, and try not to take any criticism personally. If a customer becomes abusive or threatening, you are not expected to continue the conversation: politely end it and inform your supervisor.",
              "Apologise. A sincere apology costs nothing. You can say that you are sorry for the customer's experience without admitting that the company was at fault, which is a decision for the customer relations team. Avoid phrases such as 'It's company policy', which customers tend to hear as an excuse.",
              "Check you have understood. Before you suggest a solution, repeat the main points of the problem in your own words. This shows understanding and gives the customer a chance to correct anything you have got wrong.",
              "Offer a solution. You may offer a replacement, a repair or a refund of up to £50 without asking anyone. A supervisor can advise you on what to offer, but any refund above £50 must be approved by the duty manager. Whatever you agree, never make promises that you are not certain the company can keep, for example about delivery dates.",
              "Record it. Every complaint, including those that are resolved on the spot, must be entered in the complaints log within 24 hours. This allows managers to spot recurring problems and put them right."
            ]
          }
        ],
        items: [
          { n: 15, pre: "Questions 15–20 · Answer the questions below. Write NO MORE THAN THREE WORDS AND/OR A NUMBER for each answer.", q: "Which staff can have a room to themselves?", a: "supervisors", accept: ["supervisors", "supervisor", "only supervisors", "the supervisors"], band: 5.5, tags: ["para"],
            ev: "Rooms are normally shared between two people; single rooms are available only to supervisors.", why: "'A room to themselves' = a single room, which only supervisors can have." },
          { n: 16, q: "How much rent do staff pay each week?", a: "£75", accept: ["£75", "75", "75 pounds", "£75 a week", "seventy-five pounds"], band: 5, tags: ["detail"],
            ev: "Rent is £75 a week and is deducted directly from your wages, so you do not need to set up any payments yourself.", why: "The weekly rent is £75. Heating, electricity and wifi are included in this amount." },
          { n: 17, q: "What is the rent taken out of?", a: "wages", accept: ["wages", "your wages", "the wages", "staff wages"], band: 6, tags: ["para"],
            ev: "Rent is £75 a week and is deducted directly from your wages, so you do not need to set up any payments yourself.", why: "'Deducted from your wages' = taken out of your wages. The deposit, not the rent, comes from the first payslip." },
          { n: 18, q: "Where is the only place staff are allowed to smoke?", a: "smoking shelter", accept: ["smoking shelter", "the smoking shelter", "a smoking shelter", "covered smoking shelter", "shelter", "the shelter"], band: 6.5, tags: ["place", "neg"],
            ev: "A covered smoking shelter is provided near the hotel's back entrance, and this is the only place where staff may smoke.", why: "Smoking is not allowed in the house or garden. The only place is the covered smoking shelter near the back entrance." },
          { n: 19, q: "What do new staff need to bring with them?", a: "towels", accept: ["towels", "their own towels", "own towels", "towel"], band: 6, tags: ["trap"],
            ev: "Bed linen is provided and changed every week, but you will need to bring your own towels.", why: "Bed linen is provided, so it is not needed. Staff must bring towels." },
          { n: 20, q: "Who gives out keys to staff arriving after 6 p.m.?", a: "night porter", accept: ["night porter", "the night porter", "a night porter"], band: 6.5, tags: ["trap", "who", "time"],
            ev: "After that time, the office is closed, and keys can be collected from the night porter at the hotel's main reception.", why: "The Human Resources office gives out keys before 6 p.m. After 6 p.m. it is closed, so the night porter has the keys." },
          { n: 21, pre: "Questions 21–27 · Complete the notes below. Choose ONE WORD ONLY from the text for each answer. — Handling complaints: key points", q: "Let the customer describe the problem without ___", a: "interruption", accept: ["interruption"], band: 6, tags: ["detail"],
            ev: "Let the customer explain the whole problem without interruption, even if you think you already know what they are going to say.", why: "The word after 'without' in the text is 'interruption'. It must be copied from the text, so 'interrupting' is not accepted." },
          { n: 22, q: "Do not take negative comments ___", a: "personally", accept: ["personally"], band: 6, tags: ["para"],
            ev: "Remember that the complaint is about the service they received, not about you as a person, and try not to take any criticism personally.", why: "Criticism = negative comments. The complaint is about the service, so you should not take it personally." },
          { n: 23, q: "It is possible to say sorry for the customer's ___ without accepting that the company was wrong", a: "experience", accept: ["experience"], band: 6.5, tags: ["para"],
            ev: "You can say that you are sorry for the customer's experience without admitting that the company was at fault, which is a decision for the customer relations team.", why: "'At fault' = wrong. You apologise for the customer's experience, not for a mistake by the company." },
          { n: 24, q: "Summarise the problem in your own words to show ___", a: "understanding", accept: ["understanding"], band: 6.5, tags: ["para"],
            ev: "This shows understanding and gives the customer a chance to correct anything you have got wrong.", why: "Repeating the main points in your own words 'shows understanding'." },
          { n: 25, q: "A ___ can give advice on what to offer but cannot approve refunds over £50", a: "supervisor", accept: ["supervisor"], band: 7, tags: ["trap", "who"],
            ev: "A supervisor can advise you on what to offer, but any refund above £50 must be approved by the duty manager.", why: "The supervisor only advises; refunds above £50 must be approved by the duty manager. The gap needs the person who advises: supervisor." },
          { n: 26, q: "Do not make ___ unless you are sure they can be kept", a: "promises", accept: ["promises"], band: 6.5, tags: ["para", "neg"],
            ev: "Whatever you agree, never make promises that you are not certain the company can keep, for example about delivery dates.", why: "'Not certain the company can keep' = unless you are sure they can be kept. The noun is plural: promises." },
          { n: 27, q: "Recording every complaint helps managers to identify ___ problems", a: "recurring", accept: ["recurring"], band: 7, tags: ["para"],
            ev: "This allows managers to spot recurring problems and put them right.", why: "'Spot' = identify. Problems that happen again and again are recurring problems." }
        ]
      },

      /* ---------- SECTION 3 · general-interest text ---------- */
      {
        n: 3, minutes: 20, type: "list", layout: "split",
        intro: "Questions 28–40. Read the text below and answer Questions 28–40.",
        list: { title: "List of headings",
          items: [["i", "A health risk in everyday objects"], ["ii", "Guarding a valuable resource"], ["iii", "A system to suit different users"], ["iv", "An unexpected find and its first use"], ["v", "Why an old tool has not disappeared"], ["vi", "The popularity of one type of wood"], ["vii", "A material mistaken for something else"], ["viii", "A new method born of shortage"], ["ix", "A legend that turned out to be true"], ["x", "Making the writing material easier to hold"]] },
        texts: [{
          title: "The humble pencil",
          body: [
            "A  Few objects are as ordinary as the pencil. Billions are made every year, and most of us have chewed the end of one at some point. Yet the pencil's most familiar name is based on a misunderstanding. People still talk about pencil 'lead', but pencils have never contained lead. The dark material inside is graphite, a form of carbon. When graphite was first found in large quantities, nobody knew what it was. It looked like lead, left a grey mark like lead and was heavy and shiny like lead, so it was called 'black lead' or 'plumbago', from the Latin word for lead. The name stuck long after chemists proved that the two substances had nothing in common.",
            "B  The story of the pencil really begins in Borrowdale, a valley in the English Lake District, some time in the sixteenth century. According to local legend, a storm blew down a tree, and a black, shiny material was discovered among its roots. Whatever the truth of the story, the deposit was remarkable. Elsewhere in the world, graphite is usually found as a powder mixed with other minerals, but the Borrowdale graphite was solid and almost perfectly pure. It could simply be sawn into sticks. The first people to make use of it were local shepherds, who used it to mark their sheep so that they could tell whose animals were whose.",
            "C  It was not long before the material became far more valuable than anyone in the valley could have imagined. As well as being used for writing, graphite was found to be useful for lining the moulds in which cannonballs were cast, which made it important to the state. The mine was guarded by armed men, and at times it was opened for only a few weeks a year, so that the price stayed high. Smuggling was common, and miners were searched as they left work. In 1752, Parliament passed a law that made the theft of graphite a serious crime, punishable by imprisonment or transportation to a distant colony.",
            "D  A stick of pure graphite is soft and brittle, and it leaves marks on the hands of anyone who uses it. Early users wrapped their sticks in string or sheepskin. Later, craftsmen began to place the graphite inside a hollow wooden holder, and eventually the familiar design appeared: a thin rod of graphite glued between two halves of a wooden case. Cedar became the most popular wood, because it is soft enough to sharpen easily and does not split.",
            "E  For a long time, England had an advantage that other countries could not match, because no other known deposit of graphite was pure enough to be cut into sticks. This became a serious problem for France in the 1790s, when war with Britain cut off its supply. The French government asked an engineer and inventor, Nicolas-Jacques Conté, to find a solution, and in 1795 he patented a new method. He ground lower-quality graphite into a powder, mixed it with clay and water, shaped the mixture into rods and fired them in a kiln. Above all, Conté's method meant that pencils no longer depended on rare, perfect graphite. Remarkably, more than two hundred years later, pencil leads are still made in essentially the same way.",
            "F  Conté's method had another benefit: by changing the proportion of clay to graphite, manufacturers could make leads that were harder or softer. More clay produces a harder lead, which wears down slowly and keeps a fine point; more graphite produces a softer, darker line. A system of letters developed to describe the result. H stands for hardness and B for blackness, so a 4H pencil is very hard and pale, while a 4B is soft and dark. HB sits in the middle. Artists who need rich, dark shading tend to choose soft B pencils, whereas the harder grades are preferred by engineers and draughtsmen, who need precise lines that do not smudge.",
            "G  It might seem that the pencil should have disappeared in the age of the computer and the tablet, but it remains in use everywhere, from building sites to exam halls. Some people credit its survival to nostalgia, and others to its reliability: it never needs charging, it works in freezing temperatures and it can be used upside down. These are real advantages, but I suspect the main reason is simpler. A pencil costs almost nothing, so nobody worries when one is lost, borrowed or broken. In a world full of expensive devices, there will always be room for something so cheap that it can be left on every desk."
          ]
        }],
        items: [
          { n: 28, pre: "Questions 28–34 · The text has seven paragraphs, A–G. Choose the correct heading for each paragraph from the list of headings.", q: "Paragraph A", a: "vii", band: 6, tags: ["gist", "trap"],
            ev: "It looked like lead, left a grey mark like lead and was heavy and shiny like lead, so it was called 'black lead' or 'plumbago', from the Latin word for lead.", why: "Graphite was mistaken for lead. Lead is mentioned, but the paragraph is not about lead being a health risk, so i is wrong." },
          { n: 29, q: "Paragraph B", a: "iv", band: 6, tags: ["gist", "para"],
            ev: "The first people to make use of it were local shepherds, who used it to mark their sheep so that they could tell whose animals were whose.", why: "The deposit was found by chance (unexpected find) and shepherds used it first. The legend is not confirmed ('whatever the truth of the story'), so ix is wrong." },
          { n: 30, q: "Paragraph C", a: "ii", band: 6, tags: ["gist", "para"],
            ev: "The mine was guarded by armed men, and at times it was opened for only a few weeks a year, so that the price stayed high.", why: "Armed guards, searches and a law against theft = guarding a valuable resource." },
          { n: 31, q: "Paragraph D", a: "x", band: 6.5, tags: ["gist"],
            ev: "Early users wrapped their sticks in string or sheepskin.", why: "String, sheepskin and wooden holders all made graphite easier and cleaner to hold. Cedar is only one detail, so vi is too narrow." },
          { n: 32, q: "Paragraph E", a: "viii", band: 6.5, tags: ["gist", "para"],
            ev: "This became a serious problem for France in the 1790s, when war with Britain cut off its supply.", why: "France was short of graphite because of the war, and Conté invented a new method as a result." },
          { n: 33, q: "Paragraph F", a: "iii", band: 7, tags: ["gist", "trap"],
            ev: "Artists who need rich, dark shading tend to choose soft B pencils, whereas the harder grades are preferred by engineers and draughtsmen, who need precise lines that do not smudge.", why: "The paragraph explains the H/B grading system and which users need which grade. The paragraph is not about how pencils are made." },
          { n: 34, q: "Paragraph G", a: "v", band: 6.5, tags: ["gist", "para"],
            ev: "It might seem that the pencil should have disappeared in the age of the computer and the tablet, but it remains in use everywhere, from building sites to exam halls.", why: "The paragraph discusses why the pencil is still used in the computer age." },
          { n: 35, type: "abc", pre: "Questions 35–37 · Choose the correct letter, A, B or C.", q: "What made the Borrowdale graphite unusual?", o: { A: "It was discovered under the roots of a tree.", B: "It could be used without being processed.", C: "It was mixed with other useful minerals." }, a: "B", band: 6.5, tags: ["para", "trap"],
            ev: "It could simply be sawn into sticks.", why: "The tree is only part of a legend about how it was found. Graphite elsewhere is mixed with other minerals, so C describes ordinary graphite. Borrowdale graphite was pure and solid: it could be cut into sticks directly." },
          { n: 36, type: "abc", q: "According to the writer, what was the most important result of Conté's method?", o: { A: "It made it possible to produce leads of different hardness.", B: "It used clay instead of graphite powder.", C: "It meant that pure graphite was no longer necessary." }, a: "C", band: 7, tags: ["para"],
            ev: "Above all, Conté's method meant that pencils no longer depended on rare, perfect graphite.", why: "Different hardness is called 'another benefit', so it is not the main point, and the method mixed clay with graphite powder rather than replacing it. The key point is that pure graphite was no longer needed." },
          { n: 37, type: "abc", q: "What does the writer believe is the main reason the pencil is still used?", o: { A: "It is very inexpensive.", B: "It works in difficult conditions.", C: "People feel nostalgic about it." }, a: "A", band: 7.5, tags: ["opinion", "trap"],
            ev: "A pencil costs almost nothing, so nobody worries when one is lost, borrowed or broken.", why: "Nostalgia and reliability are what 'some people' say. The writer accepts they are real advantages, but 'I suspect the main reason is simpler': the low cost." },
          { n: 38, type: "gap", pre: "Questions 38–40 · Complete the summary below. Choose ONE WORD ONLY from the text for each answer. — Pencil grades: Leads are made from graphite mixed with clay, and the mixture decides how hard they are.", q: "Adding more ___ to the mixture makes a lead harder, so it keeps a fine point.", a: "clay", accept: ["clay"], band: 6.5, tags: ["para"],
            ev: "More clay produces a harder lead, which wears down slowly and keeps a fine point; more graphite produces a softer, darker line.", why: "More graphite gives a softer line, so the ingredient that makes a lead harder is clay." },
          { n: 39, type: "gap", q: "On the letter scale, HB is in the ___.", a: "middle", accept: ["middle"], band: 6.5, tags: ["detail"],
            ev: "HB sits in the middle.", why: "4H is very hard and 4B is very soft; HB 'sits in the middle' of the scale." },
          { n: 40, type: "gap", q: "Soft grades are chosen by artists, while hard grades are popular with draughtsmen and ___.", a: "engineers", accept: ["engineers"], band: 7, tags: ["para", "who"],
            ev: "Artists who need rich, dark shading tend to choose soft B pencils, whereas the harder grades are preferred by engineers and draughtsmen, who need precise lines that do not smudge.", why: "Draughtsmen are already in the sentence, so the missing group is engineers." }
        ]
      }
    ]
  },

  /* ======================= WRITING (General Training) ======================= */
  schreiben: {
    minutes: 60,
    examinerNote: "Use the public IELTS Writing band descriptors and be strict, not generous. Task 1 is a General Training letter: judge Task Achievement on whether all three bullet points are covered and extended, whether the purpose is clear and whether the tone suits the reader (here an informal letter to a friend: a very formal tone is a weakness). Task 2 is an essay: judge Task Response on whether both views are discussed, whether the writer's own opinion is clear throughout and whether the main ideas are well supported. A Task 1 text under 150 words or a Task 2 text under 250 words loses marks in TA/TR. Memorised phrases that are not linked to the task, and content that is off-topic, are penalised. Repeated errors in grammar, word choice or spelling limit LR and GRA even when the meaning is clear. Give whole bands only.",
    tasks: [
      { n: 1, kind: "text", minutes: 20, words: 150, register: "informal",
        rubric: [
          { k: "ta", name: "Task Achievement", tr: _("Görev: üç madde de var ve geliştirilmiş mi, amaç net mi, ton okura uygun mu"), steps: [9, 8, 7, 6, 5, 4, 3, 2, 1, 0] },
          { k: "cc", name: "Coherence and Cohesion", tr: _("Düzen: paragraflar, mantıklı sıra, bağlaçların doğru ve doğal kullanımı"), steps: [9, 8, 7, 6, 5, 4, 3, 2, 1, 0] },
          { k: "lr", name: "Lexical Resource", tr: _("Kelime: çeşitlilik, doğru kelime seçimi, yazım"), steps: [9, 8, 7, 6, 5, 4, 3, 2, 1, 0] },
          { k: "gra", name: "Grammatical Range and Accuracy", tr: _("Gramer: cümle yapılarının çeşitliliği ve hatasızlığı, noktalama"), steps: [9, 8, 7, 6, 5, 4, 3, 2, 1, 0] }
        ],
        situation: "A friend from another country is going to visit your city and will stay in your home for a week. Unfortunately, you will be away during that week.",
        prompt: "Write a letter to your friend. In your letter:",
        points_list: ["explain why you will not be at home", "give instructions about getting into and using your home", "suggest some things your friend could do during the week"],
        hint: "Write at least 150 words. You do NOT need to write any addresses. Begin your letter as follows: Dear …,",
        checks: [
          { re: "^\\s*dear\\b", t: _("Hitap (Dear …,)") },
          { re: "(best wishes|all the best|love|take care|see you|cheers)", t: _("Samimi kapanış (Best wishes / Take care)") },
          { re: "\\b(because|have to|trip|work|conference|away)\\b", t: _("Madde 1: neden evde olmayacağın") },
          { re: "\\b(key|keys|door|code|neighbour|neighbor)\\b", t: _("Madde 2: eve giriş ve kullanım talimatı") },
          { re: "\\b(you could|you should|why not|don't miss|I recommend|I'd recommend|try)\\b", t: _("Madde 3: öneriler") }
        ] },
      { n: 2, kind: "text", minutes: 40, words: 250, weight: 2, register: "essay",
        rubric: [
          { k: "tr", name: "Task Response", tr: _("Görev: iki görüş de tartışılmış mı, kendi görüşün net mi, fikirler desteklenmiş mi"), steps: [9, 8, 7, 6, 5, 4, 3, 2, 1, 0] },
          { k: "cc", name: "Coherence and Cohesion", tr: _("Düzen: paragraflar, mantıklı sıra, bağlaçların doğru ve doğal kullanımı"), steps: [9, 8, 7, 6, 5, 4, 3, 2, 1, 0] },
          { k: "lr", name: "Lexical Resource", tr: _("Kelime: çeşitlilik, doğru kelime seçimi, yazım"), steps: [9, 8, 7, 6, 5, 4, 3, 2, 1, 0] },
          { k: "gra", name: "Grammatical Range and Accuracy", tr: _("Gramer: cümle yapılarının çeşitliliği ve hatasızlığı, noktalama"), steps: [9, 8, 7, 6, 5, 4, 3, 2, 1, 0] }
        ],
        situation: "Write about the following topic:",
        prompt: "Some people believe that parents should pay their children for helping with jobs around the house. Others think that children should help at home without receiving any reward. Discuss both these views and give your own opinion. Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
        points_list: [],
        hint: "Write at least 250 words.",
        checks: [
          { re: "\\b(some people|on the one hand|supporters|those who)\\b", t: _("Birinci görüş tartışılmış (Some people believe …)") },
          { re: "\\b(others|on the other hand|however|in contrast|whereas)\\b", t: _("İkinci görüş tartışılmış (On the other hand …)") },
          { re: "\\b(in my (view|opinion)|i (believe|think|would argue)|personally)\\b", t: _("Kendi görüşün (In my view / Personally)") },
          { re: "\\b(in conclusion|to conclude|to sum up|overall)\\b", t: _("Sonuç paragrafı (In conclusion / Overall)") },
          { re: "\\n\\s*\\n|\\n.*\\n.*\\n", t: _("Paragraflara bölünmüş") }
        ] }
    ]
  },

  /* ======================= SPEAKING ======================= */
  sprechen: {
    talkMinutes: 14,
    note: _("Telaffuz (Pronunciation) burada puanlanamaz. Gerçek sınavda dört ölçütten biri telaffuzdur; buradaki band üç ölçütün ortalamasıdır."),
    examinerNote: "Use the public IELTS Speaking band descriptors for Fluency and Coherence, Lexical Resource and Grammatical Range and Accuracy (Pronunciation cannot be judged here). Be strict: very short answers that are not extended, long pauses marked in the text, memorised-sounding answers and repeated basic errors keep the band low. In Part 2, a talk that does not cover the points on the card or is clearly shorter than about two minutes (roughly 200–300 words) is penalised in Fluency and Coherence. Give whole bands only.",
    teile: [
      { n: 1, title: "Introduction and interview", minutes: 5, mode: "chat",
        partnerName: "Examiner (Claude)",
        situation: "The examiner asks you questions about yourself and two familiar topics: public transport, and birthdays.",
        task: "Answer each question in two or three sentences. Give a reason or an example; don't answer with one word.",
        hint: "Well, … To be honest, … The main reason is that … For instance, …",
        partnerPrompt: "You are an IELTS Speaking examiner conducting Part 1 of the test. Speak only English. Ask exactly ONE question per turn and nothing else: no feedback, no praise, no corrections, no comments on the answer (a brief 'Thank you.' or 'And …' is allowed). Follow this order: first say 'Good afternoon. My name is Claude. Can you tell me your full name, please?' Then ask where they are from, followed by whether they work or study and one question about their work or studies. Then say 'Now let's talk about public transport.' and ask 4 questions on that topic, e.g. how they usually travel around their town, whether public transport is good where they live, whether they prefer buses or trains, and how public transport in their town could be improved. Then say 'Let's move on to birthdays.' and ask 4 questions, e.g. how they usually celebrate their birthday, whether birthdays were more important to them as a child, what the best birthday present they have received was, and whether they prefer giving or receiving presents. Do not repeat a question that has already been asked. If the candidate goes off topic or gives a very long answer, simply move on to the next question. After all the questions, say exactly: 'Thank you. That is the end of Part 1.' and nothing else. Output only your turn, without names or quotation marks.",
        rubric: [
          { k: "fc", name: "Fluency and Coherence", tr: _("Akıcılık ve tutarlılık: cevabı uzatma, duraksamadan, mantıklı bağlantılarla konuşma"), steps: [9, 8, 7, 6, 5, 4, 3, 2, 1, 0] },
          { k: "lr", name: "Lexical Resource", tr: _("Kelime: çeşitlilik, doğru seçim, gerekince başka sözcükle anlatma"), steps: [9, 8, 7, 6, 5, 4, 3, 2, 1, 0] },
          { k: "gra", name: "Grammatical Range and Accuracy", tr: _("Gramer: yapı çeşitliliği ve hatasızlık"), steps: [9, 8, 7, 6, 5, 4, 3, 2, 1, 0] }
        ] },
      { n: 2, title: "Individual long turn", minutes: 4, mode: "solo",
        situation: "You will have one minute to prepare and make notes. Then talk about the topic for one to two minutes. The examiner will not interrupt you.",
        task: "Describe a piece of useful advice that someone gave you. You should say:",
        list: ["who gave you the advice", "when they gave it to you", "what the advice was", "and explain why this advice was useful to you."],
        hint: "I'd like to talk about some advice I got from … It was when … What they told me was … The reason it helped was …",
        words: _("1 dakika not al, sonra 2 dakika konuş. 2 dakikalık konuşma yaklaşık 250–300 kelimedir."),
        rubric: [
          { k: "fc", name: "Fluency and Coherence", tr: _("Akıcılık ve tutarlılık: 2 dakika boyunca kesintisiz, düzenli anlatım"), steps: [9, 8, 7, 6, 5, 4, 3, 2, 1, 0] },
          { k: "lr", name: "Lexical Resource", tr: _("Kelime: çeşitlilik, doğru seçim, gerekince başka sözcükle anlatma"), steps: [9, 8, 7, 6, 5, 4, 3, 2, 1, 0] },
          { k: "gra", name: "Grammatical Range and Accuracy", tr: _("Gramer: geçmiş zamanlar dahil yapı çeşitliliği ve hatasızlık"), steps: [9, 8, 7, 6, 5, 4, 3, 2, 1, 0] }
        ] },
      { n: 3, title: "Discussion", minutes: 5, mode: "chat",
        partnerName: "Examiner (Claude)",
        situation: "The examiner asks you more general and abstract questions connected to the topic of Part 2: giving and receiving advice.",
        task: "Give your opinion, explain your reasons and compare situations. Longer, well-supported answers are expected here.",
        hint: "It depends on … One reason is that … On the other hand, … In my country, …",
        partnerPrompt: "You are an IELTS Speaking examiner conducting Part 3 of the test. The Part 2 topic was 'a piece of useful advice that someone gave you'. Speak only English. Ask exactly ONE question per turn and nothing else: no feedback, no praise, no corrections. You may ask a short follow-up such as 'Why do you think that is?' or 'Can you give an example?' when the answer is short or vague. Begin with: 'We've been talking about advice that someone gave you. I'd like to discuss with you some more general questions related to this.' and then your first question. Cover two themes with about three questions each. Theme 1, advice in families: whether young people listen to their parents' advice less than in the past, whether older people always give the best advice, and when it is better not to give advice at all. Theme 2, advice from strangers and experts: why people look for advice online, whether advice from social media can be trusted, and whether people should pay professionals such as financial advisers or career coaches for advice. Ask one question at a time and adapt the wording naturally. After about six questions, say exactly: 'Thank you. That is the end of the Speaking test.' and nothing else. Output only your turn, without names or quotation marks.",
        rubric: [
          { k: "fc", name: "Fluency and Coherence", tr: _("Akıcılık ve tutarlılık: fikri geliştirme, gerekçe ve örnekle bağlama"), steps: [9, 8, 7, 6, 5, 4, 3, 2, 1, 0] },
          { k: "lr", name: "Lexical Resource", tr: _("Kelime: soyut konularda çeşitli ve doğru kelime"), steps: [9, 8, 7, 6, 5, 4, 3, 2, 1, 0] },
          { k: "gra", name: "Grammatical Range and Accuracy", tr: _("Gramer: karmaşık cümleler (koşul, karşılaştırma) ve hatasızlık"), steps: [9, 8, 7, 6, 5, 4, 3, 2, 1, 0] }
        ] }
    ]
  }
});
