/* Prova · IELTS General Training · Deneme 4 — bu site için yazılmış özgün içerik, resmi sınav formatında (Cambridge/IDP/British Council materyali değildir). */
window.PROVA_SETS = window.PROVA_SETS || [];
(function () {
  const ST = [9, 8, 7, 6, 5, 4, 3, 2, 1, 0];
  const L = (s, t, pause) => pause ? { s, t, pause } : { s, t };
  /* gap: boşluk · mc: çoktan seçmeli · ls: kutudan eşleştirme · tf: TRUE/FALSE/NOT GIVEN */
  const gap = (n, q, a, accept, band, tags, ev, why, pre) => ({ n, type: "gap", ...(pre ? { pre } : {}), q, a, accept: [a, ...accept], band, tags, ev, why });
  const mc = (n, q, o, a, band, tags, ev, why, pre) => ({ n, type: "abc", ...(pre ? { pre } : {}), q, o, a, band, tags, ev, why });
  const ls = (n, q, a, band, tags, ev, why, pre) => ({ n, type: "list", ...(pre ? { pre } : {}), q, a, band, tags, ev, why });
  const tf = (n, q, a, band, tags, ev, why, pre) => ({ n, type: "tfng", ...(pre ? { pre } : {}), q, a, band, tags, ev, why });
  window.PROVA_SETS.push({
  id: "en-gt-4",
  lang: "en",
  level: "GT",
  title: _("Deneme 4"),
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
      paula: { name: "Paula", g: "f" },
      ewan: { name: "Ewan Lisle", g: "m" },
      guide: { name: "Hannah Reeve", g: "f" },
      ines: { name: "Ines", g: "f" },
      owen: { name: "Owen", g: "m" },
      brandt: { name: "Dr Brandt", g: "m2" },
      lec: { name: "Lecturer", g: "f" }
    },
    parts: [
      /* ---------- PART 1 · note completion ---------- */
      {
        n: 1, type: "gap", plays: 1, layout: "clips",
        intro: "Questions 1–10. Complete the notes below. Write NO MORE THAN TWO WORDS AND/OR A NUMBER for each answer.",
        clips: [{
          title: "Corn Hall Theatre: enquiry about evening work",
          lines: [
            L("nar", "Part 1. You will hear a man phoning a theatre about a part-time job. First, you have some time to look at questions 1 to 6.", 20),
            L("nar", "Now listen carefully and answer questions 1 to 6."),
            L("paula", "Corn Hall Theatre, front of house. Paula speaking."),
            L("ewan", "Hello. I saw a notice in your window saying that you're looking for evening staff, and I wondered if I could find out a bit more."),
            L("paula", "Of course. We did have two jobs going, one in the ticket office and one as an usher. The ticket office job went yesterday, I'm afraid, so it's just the usher's job now."),
            L("ewan", "That's fine. It's the one I was more interested in, actually. What does an usher do, exactly? I suppose you show people to their seats."),
            L("paula", "That's part of it. You check tickets at the door, and you help anyone who can't find their row. Then in the interval you sell ice cream. We used to have programmes as well, but they're all on people's phones now."),
            L("ewan", "Okay, that sounds fun. And how many evenings would it be?"),
            L("paula", "The theatre's open six nights a week, but nobody works all of those. We ask people to do three evenings, and we try to give everyone at least one Friday or Saturday off."),
            L("ewan", "Three would suit me very well. What time would I need to be there?"),
            L("paula", "The shows begin at half past seven, and we open the doors to the public at seven. But there's a short staff meeting before that, so ushers have to be here by quarter past six."),
            L("ewan", "Quarter past six. I finish my day job at five, so that's no problem. And can I ask about the pay?"),
            L("paula", "It's twelve pounds forty an hour. When the notice went up, it still said eleven ninety, but the rate went up at the beginning of the month."),
            L("ewan", "Even better. Is there a uniform?"),
            L("paula", "We give you a red waistcoat and a name badge. You just need your own black trousers, and a white shirt. Most people have those already."),
            L("ewan", "I've got the trousers. I'll have to buy a shirt, but that's not a problem."),
            L("nar", "Before you hear the rest of the conversation, you have some time to look at questions 7 to 10.", 20),
            L("nar", "Now listen and answer questions 7 to 10."),
            L("paula", "So, would you like to apply? I can take your details now if you like."),
            L("ewan", "Yes, please. My name's Ewan Lisle. That's L, I, S, L, E. People tend to leave out the S."),
            L("paula", "L, I, S, L, E. Got it. And a phone number?"),
            L("ewan", "It's oh, double seven, double oh. Nine, double oh. Three, five, eight."),
            L("paula", "Thanks. Now, have you done anything like this before?"),
            L("ewan", "Not in a theatre. I worked in a shoe shop when I was a student, but that was years ago. More recently, I spent a summer working at a museum, looking after visitors and answering their questions."),
            L("paula", "Oh, that's much closer to what we do, so I'll write that down. Do you have any other skills that might be useful? A lot of our staff speak a second language, for example."),
            L("ewan", "I'm afraid my French is terrible. But I did a course in first aid last year, and I've still got the certificate."),
            L("paula", "That's extremely useful. We have to have somebody with first aid training in the building for every performance. I'll make a note of that."),
            L("ewan", "Great. So what happens next?"),
            L("paula", "We'd like you to come in for a chat with our house manager. She was going to see people on Monday, but there's a rehearsal on that day, so it's been moved to Wednesday. Could you manage two o'clock?"),
            L("ewan", "Wednesday at two. Yes, I can take a late lunch break."),
            L("paula", "Lovely. You don't have to bring any references at this stage. We'll ask for those later. But we do need to see your passport, just to check who you are."),
            L("ewan", "All right. And do I come to the main entrance?"),
            L("paula", "Yes, just press the buzzer and ask for me. See you on Wednesday, Ewan."),
            L("nar", "That is the end of Part 1.")
          ],
          items: [
            gap(1, "Job available: ___", "usher", ["an usher", "ushers"], 5.5, ["trap", "change"], "The ticket office job went yesterday, I'm afraid, so it's just the usher's job now.", "There were two jobs, but the one in the ticket office has been filled. Only the usher's job is left.", "CORN HALL THEATRE · Evening work"),
            gap(2, "Duties: checking tickets, helping people find their row, selling ___", "ice cream", ["ice-cream", "ice creams", "icecream"], 5.5, ["trap"], "Then in the interval you sell ice cream.", "Programmes used to be sold but are now on people's phones. Ushers sell ice cream."),
            gap(3, "Number of evenings per week: ___", "3", ["three", "3 evenings", "three evenings"], 5.5, ["detail", "trap"], "We ask people to do three evenings, and we try to give everyone at least one Friday or Saturday off.", "The theatre is open six nights a week, but each person works three evenings."),
            gap(4, "Staff must arrive by: ___ p.m.", "6.15", ["6:15", "quarter past six", "quarter past 6", "18.15", "18:15", "six fifteen", "6 15"], 6, ["time", "trap"], "But there's a short staff meeting before that, so ushers have to be here by quarter past six.", "7.30 is when the show begins and 7.00 is when the doors open. Ushers arrive at 6.15 for a meeting."),
            gap(5, "Pay: £___ per hour", "12.40", ["12.4", "£12.40", "12,40", "twelve pounds forty", "twelve forty"], 6, ["change", "trap"], "It's twelve pounds forty an hour.", "£11.90 is the old rate, which is still on the notice."),
            gap(6, "Clothes: must have black trousers and a white ___", "shirt", [], 5.5, ["detail"], "You just need your own black trousers, and a white shirt.", "The theatre supplies the waistcoat and badge. Staff need their own trousers and shirt."),
            gap(7, "Surname: ___", "Lisle", [], 6, ["detail"], "That's L, I, S, L, E.", "The surname is spelled letter by letter: L-I-S-L-E.", "Applicant: Ewan"),
            gap(8, "Relevant experience: worked in a ___", "museum", ["a museum"], 6, ["trap"], "I spent a summer working at a museum, looking after visitors and answering their questions.", "He also worked in a shoe shop, but Paula writes down the museum because it is 'much closer to what we do'."),
            gap(9, "Useful skill: has a certificate in ___", "first aid", ["first-aid"], 6, ["detail"], "But I did a course in first aid last year, and I've still got the certificate.", "He says that his French is terrible. The certificate is in first aid."),
            gap(10, "Interview: Wednesday, 2 p.m. Bring: ___", "passport", ["a passport", "his passport", "your passport"], 6, ["trap", "neg"], "But we do need to see your passport, just to check who you are.", "References are not needed at this stage. He has to bring his passport.")
          ]
        }]
      },

      /* ---------- PART 2 · matching + multiple choice ---------- */
      {
        n: 2, type: "abc", plays: 1, layout: "clips",
        intro: "Questions 11–20. You will hear a guide talking to a group of visitors on a boat trip to an island.",
        list: { title: "Questions 15–20 · What does the guide say about each place on the island? Choose SIX answers from the box, A–H.",
          items: [["A", "It can only be visited with a guide."], ["B", "It is a good place to eat."], ["C", "It is not open today."], ["D", "It has the best view."], ["E", "Visitors must not take photographs there."], ["F", "It has recently been repaired."], ["G", "The path to it is difficult."], ["H", "It is still used for its original purpose."]] },
        clips: [{
          title: "Day trip to Skerra Island: guide's talk",
          lines: [
            L("nar", "Part 2. You will hear a guide talking to visitors on a boat trip to Skerra Island. First, you have some time to look at questions 11 to 14.", 20),
            L("nar", "Now listen carefully and answer questions 11 to 14."),
            L("guide", "Good morning, everyone, and welcome aboard. My name's Hannah Reeve, and I'll be your guide today. We've got about forty minutes before we reach Skerra, so let me tell you a little about the day."),
            L("guide", "First of all, I'm sorry about the late start. The sea's beautifully calm this morning, as you can see, so it wasn't the weather, for once. And the engine's running perfectly. What happened was that we were waiting for a party of twelve people whose coach had got stuck in traffic. They're here now, so we're all together, and we'll make up some of the time."),
            L("guide", "People often ask who lives on the island. In eighteen fifty there were nearly two hundred people there, most of them fishing families. The school closed in nineteen thirty-six, and the last families left soon afterwards. Until a few years ago, scientists used to spend the whole summer there studying the seabirds, but they come out for just a day at a time now. So these days the only residents are a married couple, the wardens, who look after the place all year round. You'll meet them when we land."),
            L("guide", "Now, a word about what to wear. I can see that most of you have got good strong shoes, which is great. It'll be warm on the island, but don't be fooled by that. There are almost no trees, so there's nowhere to hide from the sun, and every week somebody goes home bright red. If you haven't got a hat, we have a box of them by the cabin door, so please borrow one. You won't need your raincoats, so you can leave those on the boat."),
            L("guide", "The most important thing is the time we leave. The boat will be at the jetty from three o'clock, and it departs at half past three. On some days we can stay until five, and I know that's what it says in the brochure, but today the tide goes out earlier, and if we don't leave by half past, we don't leave at all. So please be back in good time."),
            L("nar", "Before you hear the rest of the talk, you have some time to look at questions 15 to 20.", 20),
            L("nar", "Now listen and answer questions 15 to 20."),
            L("guide", "So, what is there to see? You've each got a map, so let me go through the main places."),
            L("guide", "As you come off the jetty, the first building you'll see is the old school. It's a lovely little place, with the desks still in rows and the children's names on the wall. Sadly, a storm damaged the roof last month, and the builders are in there at the moment, so you'll have to make do with looking through the window. It should be ready for visitors again next season."),
            L("guide", "Behind the school you'll find the chapel. What I love about it is that it isn't a museum. A priest comes over from the mainland on the first Sunday of every month, and people still get married there in summer. In fact, there was a wedding only last week. So do go in, and take as many pictures as you like, but please be respectful."),
            L("guide", "Then there's the lighthouse, on the northern tip. I should warn you that it looks closer on the map than it really is. The track is steep, and there are a lot of loose stones, so take your time, and don't try it unless you're confident on your feet. People expect a wonderful view when they get there, but you can't go inside, and there's a hill between you and the rest of the island."),
            L("guide", "If it's a view you're after, go up to the watchtower instead. It's only a five-minute stroll from the chapel, and from the top you can see all the way to the mountains on the mainland. There's nowhere better on Skerra. It was built two hundred years ago to look out for enemy ships, though these days all you'll see is the ferry."),
            L("guide", "On the western side are the seabird cliffs, and at this time of year there are thousands of puffins there. Now, because the birds make their nests in holes in the ground, it's very easy to step on one without noticing. So the wardens don't allow anyone to go there alone. They lead groups out at eleven and at one, and you just need to put your name down when we land. Bring your cameras. The puffins don't mind at all."),
            L("guide", "And finally, Sandy Bay, on the south side. The water's freezing, so I don't recommend a swim. But it's sheltered from the wind, there are some big flat rocks that make perfect tables, and it's where I always go with my sandwiches. There's no café on the island, by the way, so I hope you've all remembered to bring something."),
            L("guide", "Right, if you look over to your left, you may just be able to see some dolphins."),
            L("nar", "That is the end of Part 2.")
          ],
          items: [
            mc(11, "Why did the boat leave late?", { A: "The sea was too rough.", B: "Some passengers were delayed.", C: "There was a problem with the engine." }, "B", 5.5, ["trap", "para"], "What happened was that we were waiting for a party of twelve people whose coach had got stuck in traffic.", "The sea is calm and the engine is running perfectly. The boat waited for a group whose coach was late.", "Questions 11–14 · Choose the correct letter, A, B or C."),
            mc(12, "Who lives on the island now?", { A: "a few fishing families", B: "a team of scientists", C: "two people who take care of it" }, "C", 6, ["change", "trap"], "So these days the only residents are a married couple, the wardens, who look after the place all year round.", "The fishing families left long ago and the scientists only come for a day. A married couple = two people."),
            mc(13, "What does the guide advise people to do?", { A: "protect themselves from the sun", B: "put on stronger shoes", C: "take a raincoat with them" }, "A", 6, ["para", "trap"], "There are almost no trees, so there's nowhere to hide from the sun, and every week somebody goes home bright red.", "Most people already have good shoes, and raincoats can stay on the boat. She tells people to borrow a hat because of the sun."),
            mc(14, "What time will the boat leave the island?", { A: "3.00 p.m.", B: "3.30 p.m.", C: "5.00 p.m." }, "B", 6, ["time", "trap"], "The boat will be at the jetty from three o'clock, and it departs at half past three.", "The boat is at the jetty from 3.00, but leaves at 3.30. Five o'clock is the time in the brochure."),
            ls(15, "the old school", "C", 6, ["para", "trap"], "so you'll have to make do with looking through the window.", "The builders are still working there, so visitors cannot go in today. The repair is not finished, so F is wrong."),
            ls(16, "the chapel", "H", 6.5, ["para"], "A priest comes over from the mainland on the first Sunday of every month, and people still get married there in summer.", "There are still services and weddings, so it is used for its original purpose. Photographs are allowed."),
            ls(17, "the lighthouse", "G", 6, ["para", "trap"], "The track is steep, and there are a lot of loose stones", "People expect a view there, but visitors cannot go inside and a hill is in the way. The steep, stony track = a difficult path."),
            ls(18, "the watchtower", "D", 6, ["para"], "There's nowhere better on Skerra.", "The guide recommends it for the view over to the mainland. It was built to look out for enemy ships, but it is no longer used for that."),
            ls(19, "the seabird cliffs", "A", 6.5, ["para", "neg"], "So the wardens don't allow anyone to go there alone.", "The wardens lead groups at 11 and 1. Cameras are welcome, so E is wrong."),
            ls(20, "Sandy Bay", "B", 6.5, ["para"], "there are some big flat rocks that make perfect tables, and it's where I always go with my sandwiches.", "The guide eats her sandwiches there, so it is a good place to eat.")
          ]
        }]
      },

      /* ---------- PART 3 · matching first, then multiple choice ---------- */
      {
        n: 3, type: "abc", plays: 1, layout: "clips",
        intro: "Questions 21–30. You will hear two film students, Ines and Owen, talking to their tutor, Dr Brandt, about a documentary they are making.",
        list: { title: "Questions 21–25 · What problem do they mention with each part of the film? Choose FIVE answers from the box, A–G.",
          items: [["A", "The sound is poor."], ["B", "It is too long."], ["C", "The pictures are too dark."], ["D", "The facts have not been checked."], ["E", "Permission has not been received."], ["F", "It does not match the rest of the film."], ["G", "It comes at the wrong point."]] },
        clips: [{
          title: "Tutorial: a documentary about a bell foundry",
          lines: [
            L("nar", "Part 3. You will hear two film students, Ines and Owen, talking to their tutor, Dr Brandt, about a documentary on a factory that makes bells. First, you have some time to look at questions 21 to 25.", 20),
            L("nar", "Now listen carefully and answer questions 21 to 25."),
            L("brandt", "Come in and sit down. So, I've watched the first version of your documentary, and I enjoyed it. A family that's been making bells for two hundred years is a wonderful subject. Shall we go through it from the beginning?"),
            L("ines", "Yes, please. We know it needs work. The opening, for example, where the workers pour the hot metal into the mould."),
            L("brandt", "It's a beautiful scene. I was worried that it would be too dark, but the glow of the metal lights up the faces very well. What did you feel was wrong with it?"),
            L("owen", "It's the order, really. It's the most dramatic moment in the whole film, and we use it up in the first minute. The audience doesn't know yet what's being made, or why it matters."),
            L("brandt", "I agree. I'd save it until they understand the process. Then there's the interview with the owner, Mrs Aldous."),
            L("ines", "She was great. She talked for nearly two hours, and we've cut that down to four minutes, so I'm happy with the length. But we recorded it next to the workshop, and there's a machine humming all the way through. You have to concentrate to catch what she's saying."),
            L("brandt", "Yes, I noticed that. You may be able to improve it, but I'd go back and record her again if she'll let you. What about the section on the history of the company?"),
            L("owen", "I wrote that. I took most of it from a leaflet that they give to visitors. It says that the foundry made the bells for a cathedral in Canada, and that's a lovely detail, but I haven't found it confirmed anywhere else."),
            L("brandt", "Then you mustn't use it until you have. Company leaflets are often more romantic than accurate."),
            L("ines", "We've contacted the cathedral, so hopefully they'll be able to tell us."),
            L("brandt", "Good. And the old photographs? They're marvellous."),
            L("owen", "They belong to the town museum. They're happy for us to look at them, but if we want to show them in public, we need a letter from the director. We emailed her three weeks ago, and we're still waiting for an answer."),
            L("brandt", "Give them a ring. People ignore emails. And finally, the closing scene, with the bell being lifted into the church tower."),
            L("ines", "It's my favourite part. We filmed it with a drone. But when we put it together with everything else, it looked like something out of an advertisement. All our other shots are close and quiet, with natural sound, and then suddenly there's this huge view with music."),
            L("brandt", "That was my feeling, too. It's impressive, but it seems to come from another film. You could keep the scene and use the shots you took from the ground."),
            L("nar", "Before you hear the rest of the conversation, you have some time to look at questions 26 to 30.", 20),
            L("nar", "Now listen and answer questions 26 to 30."),
            L("brandt", "Now, let me ask you something more general. When you started, what did you expect the film to be about?"),
            L("owen", "To be honest, we thought it would be a sad story, about an old craft that's dying out. I'd even thought of a title, 'The Last Bell'."),
            L("ines", "And then we got there and found they had orders for the next three years. They've just taken on four young people. So we had to throw away our plan and think again."),
            L("brandt", "That's what good documentary makers do. I'd like to hear more from those young workers, actually. At the moment, we only see them carrying things."),
            L("owen", "We did speak to one of them, a girl called Freya. She used to be a baker, and she said the two jobs had a lot in common, because in both of them you have to judge the temperature by eye. But she was so nervous in front of the camera that we left it out."),
            L("brandt", "That's a pity, because it's a fascinating comparison. You don't need to show her face. You could film her hands while she's working, and we could hear her voice over the pictures."),
            L("ines", "Oh, that's clever. Then she could forget about the camera. We'll try that."),
            L("brandt", "Now, the narrator. Who's going to do it? At the moment it's you, Owen, isn't it?"),
            L("owen", "Yes, but only as a test. We were thinking of asking a professional actor."),
            L("ines", "Actually, I've been wondering whether we need a narrator at all. The workers explain everything so clearly themselves."),
            L("owen", "I hadn't thought of that. We'd need a few lines of text on the screen, for the dates and so on, but yes, I think it would be stronger. Let's do it without one."),
            L("brandt", "I'm glad you said it before I did. Now, have you thought about where to show it? There's the student film festival in May, of course."),
            L("owen", "We'll enter that, but everybody does. What we'd really like is to show it at the foundry first, to the people who are in it. Mrs Aldous has offered us the big workshop for an evening."),
            L("ines", "And the local television station has asked to see it, but we'd rather wait until the workers have had a chance to comment."),
            L("brandt", "Quite right. So, what's the next step? I'll need to see a new version by the end of the month."),
            L("ines", "I think we should go back and do the recording with Mrs Aldous and Freya before we touch the editing. There's no point in moving scenes around if we're going to get new material."),
            L("owen", "Agreed. I'll phone the foundry this afternoon and fix a day."),
            L("nar", "That is the end of Part 3.")
          ],
          items: [
            ls(21, "the opening scene", "G", 6.5, ["para", "trap"], "It's the order, really.", "The tutor was worried about the light, but the scene is bright enough. The problem is that the most dramatic moment comes too early."),
            ls(22, "the interview with the owner", "A", 6, ["para", "trap"], "there's a machine humming all the way through.", "They are happy with the length. The noise of a machine makes it hard to hear the owner."),
            ls(23, "the history of the company", "D", 6.5, ["para"], "I haven't found it confirmed anywhere else.", "The information comes from a company leaflet and has not been confirmed."),
            ls(24, "the old photographs", "E", 6.5, ["para"], "We emailed her three weeks ago, and we're still waiting for an answer.", "They need a letter from the museum director before they can show the photographs, and it has not arrived."),
            ls(25, "the closing scene", "F", 7, ["para"], "It's impressive, but it seems to come from another film.", "The drone shots and music are very different from the quiet, close style of the other scenes."),
            mc(26, "What surprised the students when they visited the foundry?", { A: "The business was doing well.", B: "The workers did not want to be filmed.", C: "The owner was planning to close it." }, "A", 6.5, ["para", "change"], "And then we got there and found they had orders for the next three years.", "They expected a dying craft, but the foundry has orders for three years and is taking on young people.", "Questions 26–30 · Choose the correct letter, A, B or C."),
            mc(27, "What does Dr Brandt suggest about the young worker Freya?", { A: "filming her in her previous job", B: "letting her practise in front of the camera", C: "using her voice without showing her face" }, "C", 6.5, ["para", "trap"], "You could film her hands while she's working, and we could hear her voice over the pictures.", "Freya was nervous, so the tutor suggests filming only her hands. Her job as a baker is mentioned only as a comparison."),
            mc(28, "What do they decide about the narrator?", { A: "A professional actor will do it.", B: "Owen will continue to do it.", C: "The film will not have one." }, "C", 7, ["change", "trap"], "Actually, I've been wondering whether we need a narrator at all.", "Owen's voice was only a test, and the idea of an actor is dropped. The workers explain everything, with a few lines of text."),
            mc(29, "Where do the students want to show the film first?", { A: "at a student festival", B: "at the foundry itself", C: "on local television" }, "B", 6.5, ["trap", "para"], "What we'd really like is to show it at the foundry first, to the people who are in it.", "They will enter the festival too, and television has to wait. The first showing will be at the foundry."),
            mc(30, "What will the students do next?", { A: "make some new recordings", B: "change the order of the scenes", C: "write the text for the screen" }, "A", 6.5, ["para", "trap"], "I think we should go back and do the recording with Mrs Aldous and Freya before we touch the editing.", "Moving scenes is part of the editing, which comes later. First they will record Mrs Aldous and Freya.")
          ]
        }]
      },

      /* ---------- PART 4 · note completion ---------- */
      {
        n: 4, type: "gap", plays: 1, layout: "clips",
        intro: "Questions 31–40. Complete the notes below. Write ONE WORD AND/OR A NUMBER for each answer.",
        clips: [{
          title: "Lecture: how the railways changed the clock",
          lines: [
            L("nar", "Part 4. You will hear part of a lecture about how clocks came to show the same time across a whole country. First, you have some time to look at questions 31 to 40.", 30),
            L("nar", "Now listen carefully and answer questions 31 to 40."),
            L("lec", "Good afternoon. If I asked you what time it was, I hope we'd all give roughly the same answer. That seems so natural that we rarely think about it. But for most of history, the time depended on where you were standing, and in today's lecture I want to look at how that changed in Britain in the nineteenth century."),
            L("lec", "Before the railways, every town kept its own time. Midday was simply the moment when the sun was at its highest point, and people set the town clock with the help of a sundial. But as the earth turns, the sun reaches its highest point in the east of the country earlier than it does in the west. So when it was noon in London, it was still only about ten to twelve in Bristol. In other words, Bristol was ten minutes behind. And in Plymouth, even further west, the difference was more than a quarter of an hour."),
            L("lec", "Did anybody mind? Not really. The fastest way to travel was by mail coach, and a journey from London to Bristol took most of a day, so ten minutes made very little difference. The guards on the coaches did carry a timepiece, and some of these were adjusted so that they'd gain or lose a few minutes on the way and match the local time on arrival."),
            L("lec", "Then came the railways, and suddenly it mattered a great deal. Imagine trying to write a timetable when every station has its own time. Passengers missed their connections. More seriously, with trains running in both directions on the same track, a misunderstanding of a few minutes could lead to accidents. So in November eighteen forty, the Great Western Railway decided to use London time at all of its stations. Other companies soon followed, and by the end of the decade, most of the network was running on what people called railway time."),
            L("lec", "The towns themselves, however, were slower to change. For some years, many places lived with two different times. In Bristol there's a famous example, which you can still see today. On the front of the Corn Exchange, there's a public clock which was given an extra minute hand. One of them showed the time in Bristol, and the other showed the time in London, so that people wouldn't miss their trains."),
            L("lec", "What finally made a single time practical was another invention, the telegraph. From eighteen fifty-two, the Royal Observatory at Greenwich sent out an electrical signal along the wires, and clocks in stations and post offices all over the country could be checked against it."),
            L("lec", "Not everyone was pleased. In several towns, people wrote angry letters to the newspapers, saying that London had no right to tell them when to have lunch. In the city of Exeter, the clock on the cathedral was controlled by the dean, and he refused for several years to have it changed, although the mayor and most of the shopkeepers were in favour. He only gave way in eighteen fifty-two."),
            L("lec", "You may be wondering what the law had to say. Surprisingly, for a long time it said nothing. By the middle of the eighteen fifties, almost all public clocks showed Greenwich time, and yet it had no legal status. In one well-known case in eighteen fifty-eight, a court had to decide whether a man had arrived late, and the judges ruled that local time was the correct one. It wasn't until eighteen eighty that Parliament passed an act making Greenwich time the legal time throughout Great Britain."),
            L("lec", "Now, my favourite character in this story is a woman called Ruth Belville. Her family had a very unusual business: they sold the time. Her father had started it in the eighteen thirties, her mother carried it on after his death, and Ruth continued it until nineteen forty. Every Monday, she went to the observatory at Greenwich with a pocket watch, which she called Arnold, after the man who'd made it. The staff checked it and gave her a certificate, and then she walked around London and let her customers, many of whom were watchmakers, set their own clocks by it. She carried on for years after the telephone and the radio had made it possible to get the time for nothing."),
            L("lec", "Finally, let me say a word about North America, where the problem was on a completely different scale. In the early eighteen eighties, the railways there were using around fifty different times. In the autumn of eighteen eighty-three, the companies agreed to divide the continent into a small number of zones, each one hour apart. The change was made on a Sunday, and in the eastern part of each zone, the clocks had to be put back. So people there heard the bells ring for midday twice, and newspapers called it the day of two noons."),
            L("lec", "Next week, we'll look at what happened when governments tried to agree on a system for the whole world."),
            L("nar", "That is the end of Part 4. You now have two minutes to check your answers.")
          ],
          items: [
            gap(31, "Towns set their clocks with the help of a ___", "sundial", ["sun dial"], 6, ["detail"], "Midday was simply the moment when the sun was at its highest point, and people set the town clock with the help of a sundial.", "The town clock was set according to the sun, using a sundial.", "BEFORE THE RAILWAYS"),
            gap(32, "Time in Bristol was ___ minutes behind London", "10", ["ten"], 5.5, ["detail", "trap"], "In other words, Bristol was ten minutes behind.", "More than a quarter of an hour is the difference for Plymouth. Bristol was ten minutes behind."),
            gap(33, "Different times caused missed connections and could lead to ___", "accidents", ["accident"], 6, ["detail"], "a misunderstanding of a few minutes could lead to accidents.", "Trains ran in both directions on one track, so a mistake about the time was dangerous.", "RAILWAY TIME"),
            gap(34, "First company to use London time at all its stations (1840): Great ___ Railway", "Western", [], 6, ["who"], "So in November eighteen forty, the Great Western Railway decided to use London time at all of its stations.", "The company was the Great Western Railway."),
            gap(35, "Public clock in Bristol was given an extra minute ___", "hand", ["minute hand"], 6.5, ["detail"], "there's a public clock which was given an extra minute hand.", "One minute hand showed Bristol time and the other showed London time."),
            gap(36, "A single time became practical thanks to a new invention, the ___, which carried signals from Greenwich", "telegraph", ["the telegraph"], 6.5, ["para"], "What finally made a single time practical was another invention, the telegraph.", "The electrical signal travelled along the telegraph wires. The telephone and radio came much later."),
            gap(37, "In Exeter, the ___ would not allow the cathedral clock to be changed", "dean", ["the dean"], 7, ["who", "trap"], "the clock on the cathedral was controlled by the dean, and he refused for several years to have it changed, although the mayor and most of the shopkeepers were in favour.", "The mayor and the shopkeepers were in favour. It was the dean who refused.", "OPPOSITION AND THE LAW"),
            gap(38, "Greenwich time became the legal time in the year ___", "1880", ["eighteen eighty"], 6.5, ["time", "trap"], "It wasn't until eighteen eighty that Parliament passed an act making Greenwich time the legal time throughout Great Britain.", "In 1858 a court still decided in favour of local time. The law changed in 1880."),
            gap(39, "Ruth Belville took her watch to the observatory every ___ to have it checked", "Monday", ["Mondays"], 6.5, ["time"], "Every Monday, she went to the observatory at Greenwich with a pocket watch, which she called Arnold, after the man who'd made it.", "She had the watch checked every Monday before visiting her customers.", "TWO EXAMPLES"),
            gap(40, "North America, 1883: railways divided the continent into several ___", "zones", ["zone", "time zones"], 6.5, ["para"], "the companies agreed to divide the continent into a small number of zones, each one hour apart.", "'A small number of' = several. The zones replaced around fifty different times.")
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
        n: 1, minutes: 20, type: "gap", layout: "perText",
        intro: "Questions 1–14. Read the two texts below and answer the questions that follow each one.",
        list: { title: "Questions 7–14 · Which workspace, A–E, matches each statement? NB You may use any letter more than once.",
          items: [["A", "The Print Room"], ["B", "Dockside Desks"], ["C", "The Greenhouse"], ["D", "Number Nine"], ["E", "Mill Lane Studios"]] },
        texts: [
          {
            title: "Thornbury Library of Things · How it works",
            forItems: [1, 2, 3, 4, 5, 6],
            body: [
              "Why buy a drill that you will use for ten minutes a year? At the Library of Things you can borrow over 400 useful objects, from carpet cleaners and tents to sewing machines and party decorations.",
              "Joining. Anyone aged 18 or over who lives in the Thornbury area can become a member. Bring some photo identification with you on your first visit. Membership itself costs nothing, but we ask everybody to give two hours of their time each year, for example by helping at the counter or repairing something in our workshop.",
              "Borrowing. You can see what is available on our website and reserve up to five items at once. Most things are lent for a week, and there is a small charge for each, starting at £1. Electrical items are tested by an engineer every six months, and a green sticker shows the date of the last check. Before you take home a power tool, a volunteer will show you how to use it safely.",
              "Returning. Please bring things back clean and on time. If you need something for longer, call us before the end of the loan, and we will extend it if nobody else is waiting. If an item is late, we do not charge a fine, but you will not be able to borrow anything else until it has been returned. We know that accidents happen. If something breaks, just tell us honestly, and in most cases you will not have to pay for it.",
              "Giving. We are always glad to receive good-quality tools and camping equipment. Please contact us before bringing in anything large, as our storage space is limited. We are sorry, but we cannot accept heaters of any kind.",
              "Opening hours. Wednesday and Friday 4 p.m.–7 p.m., Saturday 10 a.m.–3 p.m. You will find us in the basement of the town hall. Use the ramp at the back of the building if you are collecting something heavy."
            ]
          },
          {
            title: "A desk of your own · Five shared workspaces in the city",
            forItems: [7, 8, 9, 10, 11, 12, 13, 14],
            body: [
              "A  The Print Room. Forty desks in a former newspaper building, three minutes from the central station. This is the place for people who like a buzz: there is music, a table-tennis table and a free breakfast every Friday, when members get to know one another. If you need silence, look elsewhere. From £18 a day; no contract needed.",
              "B  Dockside Desks. Open day and night, 365 days a year, which makes it popular with people who work with customers on other continents. Members enter with a fingerprint, and there is always a security guard on duty. Meeting rooms must be paid for separately. £190 a month, with a minimum stay of three months.",
              "C  The Greenhouse. Work among hundreds of plants under a glass roof. Phone calls may only be made in the three soundproof boxes by the entrance, so the main room is wonderfully quiet. It can get hot in July and August, but there are fans on every table. £15 a day, or £140 a month. Closed on Sundays.",
              "D  Number Nine. A small, friendly space above a bakery, with just twelve desks. What makes it special is the playroom next door, where trained staff look after children under five while their parents work. Places in the playroom fill up fast, so reserve at least two weeks in advance. £25 a day, including two hours of childcare.",
              "E  Mill Lane Studios. Designed for people who make things. As well as desks, there are workbenches, a 3D printer and a photography studio, all covered by the monthly fee of £210. It is a little way out of town, but there is plenty of free parking. New members are invited to try it for a day without paying before they decide."
            ]
          }
        ],
        items: [
          gap(1, "What do new members need to take with them the first time they go?", "photo identification", ["photo id", "photo i.d.", "some photo identification", "identification", "photographic identification", "id"], 5, ["para"], "Bring some photo identification with you on your first visit.", "'On your first visit' = the first time they go.", "Questions 1–6 · Answer the questions below. Write NO MORE THAN THREE WORDS AND/OR A NUMBER from the text for each answer."),
          gap(2, "How much time does each member have to give per year?", "two hours", ["2 hours"], 5.5, ["detail", "trap"], "Membership itself costs nothing, but we ask everybody to give two hours of their time each year", "Six months is the time between electrical tests. Members give two hours a year."),
          gap(3, "What shows when an electrical item was last tested?", "green sticker", ["a green sticker", "sticker", "the green sticker", "a sticker"], 5.5, ["para"], "Electrical items are tested by an engineer every six months, and a green sticker shows the date of the last check.", "'The date of the last check' = when the item was last tested."),
          gap(4, "Who explains how to use a power tool safely?", "a volunteer", ["volunteer", "volunteers"], 6, ["who", "trap"], "Before you take home a power tool, a volunteer will show you how to use it safely.", "The engineer only tests the items. A volunteer shows members how to use them."),
          gap(5, "What kind of item does the library refuse to take?", "heaters", ["heater", "heaters of any kind", "any heaters"], 6, ["neg", "para"], "We are sorry, but we cannot accept heaters of any kind.", "'Cannot accept' = refuse to take. Large items are possible if you contact the library first."),
          gap(6, "In which part of the town hall is the library?", "basement", ["the basement", "in the basement"], 5.5, ["place"], "You will find us in the basement of the town hall.", "The ramp at the back is only the entrance for heavy items. The library is in the basement."),
          ls(7, "allows people to use it at any time", "B", 5, ["para"], "Open day and night, 365 days a year, which makes it popular with people who work with customers on other continents.", "'Open day and night, 365 days a year' = at any time."),
          ls(8, "offers care for young children", "D", 5, ["para"], "What makes it special is the playroom next door, where trained staff look after children under five while their parents work.", "'Look after children under five' = care for young children."),
          ls(9, "has a rule about where people can use the phone", "C", 5.5, ["para"], "Phone calls may only be made in the three soundproof boxes by the entrance, so the main room is wonderfully quiet.", "Calls are allowed only in the three boxes."),
          ls(10, "would not suit somebody who is easily disturbed by noise", "A", 6, ["para", "neg"], "If you need silence, look elsewhere.", "There is music and table tennis. The advertisement itself tells people who need silence to go somewhere else."),
          ls(11, "offers a free visit so that people can see if they like it", "E", 6, ["para", "trap"], "New members are invited to try it for a day without paying before they decide.", "A offers a free breakfast, but only E offers a free day."),
          ls(12, "organises a regular event where members can meet", "A", 6.5, ["para"], "a free breakfast every Friday, when members get to know one another.", "The Friday breakfast is a regular event. The letter A is used twice."),
          ls(13, "asks members to pay extra if they want to hold a meeting", "B", 6.5, ["para"], "Meeting rooms must be paid for separately.", "'Paid for separately' = members pay extra."),
          ls(14, "includes the use of special equipment in the price", "E", 6.5, ["para"], "there are workbenches, a 3D printer and a photography studio, all covered by the monthly fee of £210.", "'Covered by the monthly fee' = included in the price.")
        ]
      },

      /* ---------- SECTION 2 · work-related texts ---------- */
      {
        n: 2, minutes: 20, type: "tfng", layout: "perText",
        intro: "Questions 15–27. Read the two texts below and answer the questions that follow each one.",
        list: { title: "List of headings",
          items: [["i", "Choose your words with the reader's mood in mind"], ["ii", "Say what you need at the beginning"], ["iii", "When not to write at all"], ["iv", "The best time of day to send a message"], ["v", "One message, one subject"], ["vi", "Leave time before you press 'send'"], ["vii", "Think about who really needs a copy"], ["viii", "How to deal with a full inbox"], ["ix", "A title that does its job"], ["x", "Why attachments cause problems"]] },
        texts: [
          {
            title: "Calder Foods · Using a company van: rules for drivers",
            forItems: [15, 16, 17, 18, 19, 20],
            body: [
              "Who may drive. Only employees who have been added to the company's insurance may drive our vans. To be added, you must be at least 23 and have held a full licence for two years. Show your licence to the transport office, which will take a copy. If you receive any penalty for a driving offence, even in your own car, you must inform the transport office within seven days.",
              "Before you set off. Walk around the vehicle and check the lights, tyres and mirrors. Record any damage on the form in the driver's door, even if it looks old. If you fail to do so, it will be assumed that the damage happened while you were using the van.",
              "On the road. You must take a break of at least 15 minutes after every two hours of driving. Mobile phones may not be used by the driver while the engine is running, and this includes hands-free calls. Smoking and vaping are forbidden in all vehicles. All our vans are fitted with a tracking device, which records their speed and position.",
              "Private use. Vans are for work purposes only and must be left at the depot overnight. The one exception is for drivers who begin a delivery before 6 a.m.: they may take the van home the evening before if their supervisor agrees. Family members and friends may not travel in the van at any time.",
              "Fuel. Use the fuel card that you will find with the keys. It is accepted at most large petrol stations. If you have to pay with your own money, keep the receipt and hand it in at the end of your shift.",
              "Fines. The company pays for road tolls. Parking and speeding fines, however, are the responsibility of the driver."
            ]
          },
          {
            title: "Emails that get answered: advice from our communications team",
            forItems: [21, 22, 23, 24, 25, 26, 27],
            body: [
              "A  The average office worker receives dozens of emails a day and decides in a second or two which of them to open. Your subject line is all they have to go on. 'Question' or 'Hello' tells them nothing. 'Room needed for Thursday's training: please confirm by noon' tells them what the message is about, what they have to do and by when.",
              "B  Many of us were taught at school to give the background first and work towards a conclusion. In an email, do the opposite. Busy people read the first two lines and skim the rest, so if your request is hidden in the fourth paragraph, it may never be seen. Put it at the top and explain the reasons afterwards.",
              "C  It is tempting to save time by asking about the holiday rota, the broken printer and next month's budget all together. The usual result is that the easiest point gets a reply and the other two are forgotten. If the points are not connected, send them separately. Each one can then be answered, passed on or filed without confusion.",
              "D  On paper, nobody can hear your voice or see you smile. A sentence that sounds friendly in your head, such as 'You still haven't sent me the figures', can seem cold or even angry to somebody who is having a difficult day. Read your message as if you had received it yourself, and add a word or two to soften it where necessary.",
              "E  Copying in half the department may feel polite, or safe, but it has a cost. If ten people spend one minute each on a message that does not concern them, ten minutes have been lost. What is more, when a request goes to several people, everyone tends to assume that somebody else will deal with it.",
              "F  Never send an important message the moment you have finished it. Get a cup of tea, or work on something else for a quarter of an hour, and then look at it again. You will be surprised by how often you find a missing attachment, a wrong date or a sentence that you are very glad nobody else has seen.",
              "G  Finally, remember that email is only one of the tools you have. If you have already exchanged four messages about the same problem, a fifth is unlikely to solve it. Pick up the phone or walk down the corridor. Bad news, criticism and anything complicated are nearly always better dealt with face to face."
            ]
          }
        ],
        items: [
          tf(15, "Drivers must tell the company about penalties they receive while driving their own vehicles.", "T", 5.5, ["para"], "If you receive any penalty for a driving offence, even in your own car, you must inform the transport office within seven days.", "'Even in your own car' means that penalties received in private vehicles must be reported too.", "Questions 15–20 · Do the following statements agree with the information in the text? Choose TRUE, FALSE or NOT GIVEN."),
          tf(16, "Drivers need to record only the damage that they have caused themselves.", "F", 6, ["para", "neg"], "Record any damage on the form in the driver's door, even if it looks old.", "Drivers must record any damage they see before setting off, including old damage."),
          tf(17, "Drivers may make hands-free phone calls while the van is moving.", "F", 6, ["neg"], "Mobile phones may not be used by the driver while the engine is running, and this includes hands-free calls.", "The ban on phones includes hands-free calls."),
          tf(18, "The information from the tracking devices is checked by supervisors every week.", "NG", 6.5, ["trap"], "All our vans are fitted with a tracking device, which records their speed and position.", "We know what the devices record, but the text does not say who checks the information or how often."),
          tf(19, "Some drivers can keep a van at home overnight.", "T", 6.5, ["para", "trap"], "they may take the van home the evening before if their supervisor agrees.", "Vans normally stay at the depot, but there is an exception for deliveries that begin before 6 a.m."),
          tf(20, "Drivers who receive a speeding fine will lose the right to use a van.", "NG", 7, ["trap"], "Parking and speeding fines, however, are the responsibility of the driver.", "The driver has to pay the fine, but the text does not mention any other consequence."),
          ls(21, "Paragraph A", "ix", 6, ["gist", "para"], "Your subject line is all they have to go on.", "The paragraph is about the subject line, which is the title of an email.", "Questions 21–27 · The text 'Emails that get answered' has seven paragraphs, A–G. Choose the correct heading for each paragraph from the list of headings."),
          ls(22, "Paragraph B", "ii", 6, ["gist", "para"], "Put it at the top and explain the reasons afterwards.", "'It' is the request. The writer advises us to put it at the top of the message."),
          ls(23, "Paragraph C", "v", 6, ["gist", "para"], "If the points are not connected, send them separately.", "Three different topics should be sent in three separate messages."),
          ls(24, "Paragraph D", "i", 6.5, ["gist", "para"], "can seem cold or even angry to somebody who is having a difficult day.", "The paragraph is about how the words will feel to the person who reads them."),
          ls(25, "Paragraph E", "vii", 6.5, ["gist", "trap"], "Copying in half the department may feel polite, or safe, but it has a cost.", "The advice is not to send copies to people who do not need them. The minutes lost are only an example of the cost."),
          ls(26, "Paragraph F", "vi", 6.5, ["gist", "trap"], "Never send an important message the moment you have finished it.", "The writer recommends waiting a little and reading the message again. A missing attachment is only one of the examples, so x is wrong."),
          ls(27, "Paragraph G", "iii", 6.5, ["gist", "para"], "Pick up the phone or walk down the corridor.", "The paragraph describes situations in which it is better to talk than to write.")
        ]
      },

      /* ---------- SECTION 3 · general-interest text ---------- */
      {
        n: 3, minutes: 20, type: "list", layout: "split",
        intro: "Questions 28–40. Read the text below and answer Questions 28–40.",
        list: { title: "List of people",
          items: [["A", "Agner Erlang"], ["B", "Richard Larson"], ["C", "David Maister"], ["D", "Ziv Carmon and Daniel Kahneman"], ["E", "Rongrong Zhou and Dilip Soman"]] },
        texts: [{
          title: "The art of waiting in line",
          body: [
            "Some years ago, managers at the airport in Houston, Texas, faced a wave of complaints about the time it took for suitcases to arrive. They hired more baggage staff, and the average wait fell to eight minutes, which is respectable by any standard. The complaints continued. When the managers looked more closely, they found that passengers needed one minute to walk from the plane to the baggage hall and then stood there for seven. Their solution was to move the arrival gates further away. Passengers now had to walk six times as far, and by the time they reached the hall, most of the bags were already there. The complaints almost stopped, although nobody was getting their suitcase any sooner.",
            "The story is a favourite among people who study queues, because it shows that waiting is as much a matter of feeling as of minutes. The subject began, however, with mathematics. In 1909, Agner Erlang, a Danish engineer working for the Copenhagen telephone company, published the first of several papers on a very practical question: how many lines and operators did an exchange need, if callers were not to be kept waiting too long? Calls arrive at random, so there will always be sudden rushes and quiet moments. Erlang's formulas made it possible to plan for them, and they are still used today, in call centres and hospitals and on the internet.",
            "Erlang was interested in the length of the wait. It was only much later that researchers turned to the experience of it. In an article published in 1985, David Maister, who then taught at Harvard Business School, set out a number of principles that now seem obvious, though nobody had put them so clearly before. Above all, he argued, an unfair wait feels longer than a fair one. But time also passes more slowly when we have nothing to do, which is why hotels put mirrors beside their lifts. And waits of unknown length feel longer than those we have been told about, which is why theme parks display the waiting time for each ride. Many of them, it is said, deliberately show a figure that is too high, so that visitors reach the front feeling that they have won something.",
            "Richard Larson, a professor at the Massachusetts Institute of Technology who is sometimes known as 'Dr Queue', goes further. In his view, the psychology of queueing matters more than the statistics of the wait itself. He has paid particular attention to fairness. Most of us will put up with a long line if the rule is 'first come, first served', but we become furious when somebody who arrived after us is served before us. That is the great advantage of the single winding queue now found in banks and airports. It is not necessarily quicker than several separate lines, but nobody has to watch the line next to theirs moving faster.",
            "Other researchers have looked at how our feelings change while we stand there. Ziv Carmon and Daniel Kahneman found that people's mood depended largely on whether the line was moving, and that what they remembered afterwards was shaped by how it ended. If the queue speeded up in the last few minutes, they looked back on the whole wait more kindly. Rongrong Zhou and Dilip Soman, meanwhile, were interested in what goes on behind us. You might think that only the number of people in front would matter. But in their studies, the more people there were behind, the less likely a person was to give up and leave. It seems that we take comfort from comparing ourselves with those who are worse off.",
            "Businesses have learned a great deal from all this, and not always to our benefit. If a shop can make a ten-minute wait feel like five, it has little reason to open another till. The screens above our heads and the sweets beside the checkout are there to keep us busy, but they are also there to sell. I do not object to a mirror by the lift. What I do object to is the idea that a customer's time has no value as long as the customer can be distracted.",
            "More worrying still is the growing habit of selling a place at the front. Airlines, theme parks and even some ski resorts now offer a 'priority' ticket to anyone who is willing to pay for it. Those who defend the practice say that it simply gives people a choice, and that the extra money keeps prices down for everybody else. Perhaps it does. But a queue is one of the few places where a company director and a cleaner are treated in exactly the same way, and something is lost when that is no longer true. Waiting your turn may be boring, but it is also a small, daily lesson in living with other people."
          ]
        }],
        items: [
          ls(28, "Knowing how long you will have to wait makes the time seem shorter.", "C", 6.5, ["para", "who"], "And waits of unknown length feel longer than those we have been told about", "This is one of Maister's principles, in the words of someone who knows the waiting time.", "Questions 28–32 · Look at the following statements and the list of people. Match each statement with the correct person or people, A–E. NB You may use any letter more than once."),
          ls(29, "People are more willing to stay in a queue if there are many others behind them.", "E", 6.5, ["para", "who"], "the more people there were behind, the less likely a person was to give up and leave.", "'Less likely to give up' = more willing to stay. This is the finding of Zhou and Soman."),
          ls(30, "The final part of a wait affects how people remember it.", "D", 6.5, ["para", "who"], "what they remembered afterwards was shaped by how it ended.", "'How it ended' = the final part. This was found by Carmon and Kahneman."),
          ls(31, "It is possible to calculate what is needed to deal with unpredictable demand.", "A", 7, ["para", "who"], "Erlang's formulas made it possible to plan for them, and they are still used today, in call centres and hospitals and on the internet.", "'Calls arrive at random' = unpredictable demand. Erlang's formulas tell a company how many lines and operators it needs."),
          ls(32, "Having something to occupy you makes a wait seem shorter.", "C", 7, ["para", "who"], "But time also passes more slowly when we have nothing to do", "This is Maister's principle seen from the other side. The letter C is used twice."),
          { n: 33, type: "yng", pre: "Questions 33–36 · Do the following statements agree with the views of the writer? Choose YES, NO or NOT GIVEN.", q: "Moving the arrival gates at Houston airport meant that passengers got their suitcases back sooner.", a: "N", band: 7, tags: ["trap", "para"], ev: "The complaints almost stopped, although nobody was getting their suitcase any sooner.", why: "Moving the gates changed how the wait felt, not how long it was." },
          { n: 34, type: "yng", q: "A single winding queue is always faster than several separate ones.", a: "N", band: 7, tags: ["neg", "para"], ev: "It is not necessarily quicker than several separate lines, but nobody has to watch the line next to theirs moving faster.", why: "'Not necessarily quicker' contradicts 'always faster'. Its advantage is fairness." },
          { n: 35, type: "yng", q: "Theme parks were the first businesses to sell places at the front of a queue.", a: "NG", band: 7, tags: ["trap"], ev: "Airlines, theme parks and even some ski resorts now offer a 'priority' ticket to anyone who is willing to pay for it.", why: "Three kinds of business are named, but the writer does not say which of them did it first." },
          { n: 36, type: "yng", q: "Queues have a social value because everyone in them is equal.", a: "Y", band: 7.5, tags: ["opinion", "para"], ev: "But a queue is one of the few places where a company director and a cleaner are treated in exactly the same way, and something is lost when that is no longer true.", why: "'Treated in exactly the same way' = equal. The writer thinks that something valuable is lost when people can pay to go first." },
          gap(37, "Shops may feel no need to open an additional ___ if customers do not notice how long they are waiting.", "till", [], 7, ["para"], "If a shop can make a ten-minute wait feel like five, it has little reason to open another till.", "'Little reason to open another till' = no need to open an additional till.", "Questions 37–40 · Complete the summary below. Choose ONE WORD ONLY from the text for each answer. — How businesses use this knowledge: Research into queues has not always helped the customer."),
          gap(38, "Things such as screens and ___ keep people occupied, but they also help the shop to sell more.", "sweets", [], 6.5, ["para"], "The screens above our heads and the sweets beside the checkout are there to keep us busy, but they are also there to sell.", "'Keep us busy' = keep people occupied. The two examples are screens and sweets."),
          gap(39, "Some companies also offer a ___ ticket, which allows people to avoid the queue.", "priority", [], 6.5, ["para"], "Airlines, theme parks and even some ski resorts now offer a 'priority' ticket to anyone who is willing to pay for it.", "The ticket that lets people go to the front is called a 'priority' ticket."),
          gap(40, "Supporters of this system believe that it gives people a ___ and helps to keep prices low.", "choice", [], 7, ["para"], "Those who defend the practice say that it simply gives people a choice, and that the extra money keeps prices down for everybody else.", "'Those who defend the practice' = supporters. Their two arguments are choice and lower prices.")
        ]
      }
    ]
  },

  /* ======================= WRITING (General Training) ======================= */
  schreiben: {
    minutes: 60,
    examinerNote: "Use the public IELTS Writing band descriptors and be strict, not generous. Task 1 is a General Training letter: judge Task Achievement on whether all three bullet points are covered and extended, whether the purpose is clear and whether the tone suits the reader (here a semi-formal letter to a neighbour: a very formal, business-like tone or careless slang is a weakness). Task 2 is an essay: judge Task Response on whether the writer says clearly how far they agree or disagree, keeps the same position throughout and supports the main ideas well. A Task 1 text under 150 words or a Task 2 text under 250 words loses marks in TA/TR. Memorised phrases that are not linked to the task, and content that is off-topic, are penalised. Repeated errors in grammar, word choice or spelling limit LR and GRA even when the meaning is clear. Give whole bands only.",
    tasks: [
      { n: 1, kind: "text", minutes: 20, words: 150, register: "semi-formal",
        rubric: [
          { k: "ta", name: "Task Achievement", tr: _("Görev: üç madde de var ve geliştirilmiş mi, amaç net mi, ton okura uygun mu"), steps: ST },
          { k: "cc", name: "Coherence and Cohesion", tr: _("Düzen: paragraflar, mantıklı sıra, bağlaçların doğru ve doğal kullanımı"), steps: ST },
          { k: "lr", name: "Lexical Resource", tr: _("Kelime: çeşitlilik, doğru kelime seçimi, yazım"), steps: ST },
          { k: "gra", name: "Grammatical Range and Accuracy", tr: _("Gramer: cümle yapılarının çeşitliliği ve hatasızlığı, noktalama"), steps: ST }
        ],
        situation: "You recently spent two weeks away from home. While you were away, one of your neighbours looked after your garden. When you came back, you found that everything was in excellent condition.",
        prompt: "Write a letter to your neighbour. In your letter:",
        points_list: ["thank your neighbour and say what you noticed when you came home", "tell your neighbour something about your time away", "offer to do something for your neighbour in return"],
        hint: "Write at least 150 words. You do NOT need to write any addresses. Begin your letter as follows: Dear Mr/Mrs …,",
        checks: [
          { re: "^\\s*dear\\b", t: _("Hitap (Dear Mr/Mrs …,)") },
          { re: "(best wishes|kind regards|best regards|warm regards|yours sincerely)", t: _("Uygun kapanış (Kind regards / Best wishes)") },
          { re: "\\b(thank|thanks|grateful|appreciate)", t: _("Madde 1: teşekkür ve fark ettiklerin") },
          { re: "\\b(trip|holiday|visit|visited|stayed|travel|weather|while I was away|time away|family)", t: _("Madde 2: uzakta geçirdiğin zaman") },
          { re: "\\b(in return|let me|would like to|I'd like to|I could|happy to|dinner|invite|offer)\\b", t: _("Madde 3: karşılığında teklifin (In return, I would like to …)") }
        ] },
      { n: 2, kind: "text", minutes: 40, words: 250, weight: 2, register: "essay",
        rubric: [
          { k: "tr", name: "Task Response", tr: _("Görev: ne ölçüde katıldığın net mi, görüşün yazı boyunca aynı mı, fikirler desteklenmiş mi"), steps: ST },
          { k: "cc", name: "Coherence and Cohesion", tr: _("Düzen: paragraflar, mantıklı sıra, bağlaçların doğru ve doğal kullanımı"), steps: ST },
          { k: "lr", name: "Lexical Resource", tr: _("Kelime: çeşitlilik, doğru kelime seçimi, yazım"), steps: ST },
          { k: "gra", name: "Grammatical Range and Accuracy", tr: _("Gramer: cümle yapılarının çeşitliliği ve hatasızlığı, noktalama"), steps: ST }
        ],
        situation: "Write about the following topic:",
        prompt: "Some people think that schools should spend less time on academic subjects and more time teaching practical skills, such as cooking and managing money. To what extent do you agree or disagree? Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
        points_list: [],
        hint: "Write at least 250 words.",
        checks: [
          { re: "\\b(i (strongly |completely |partly |largely |fully |generally )?(agree|disagree)|in my (view|opinion)|i (believe|think|would argue))\\b", t: _("Görüşün net (I largely agree / I disagree)") },
          { re: "\\b(although|while|however|admittedly|it is true that|on the other hand|nevertheless)\\b", t: _("Karşı görüş de ele alınmış (Although … / It is true that …)") },
          { re: "\\b(for example|for instance|such as)\\b", t: _("Örnek verilmiş (For example / For instance)") },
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
        situation: "The examiner asks you questions about yourself and two familiar topics: mornings, and music.",
        task: "Answer each question in two or three sentences. Give a reason or an example; don't answer with one word.",
        hint: "Usually, … It depends, but … I'm not very keen on … because … For example, …",
        partnerPrompt: "You are an IELTS Speaking examiner conducting Part 1 of the test. Speak only English. Ask exactly ONE question per turn and nothing else: no feedback, no praise, no corrections, no comments on the answer (a brief 'Thank you.' or 'And …' is allowed). Follow this order: first say 'Good afternoon. My name is Claude. Can you tell me your full name, please?' Then ask whether they live in a house or a flat, followed by two questions about their home. Then say 'Let's talk about mornings.' and ask 4 questions on that topic, e.g. what time they usually get up, what they do first in the morning, whether they prefer mornings or evenings, and whether their mornings are different at weekends. Then say 'Now let's talk about music.' and ask 4 questions, e.g. what kind of music they like, when they usually listen to music, whether they have ever learned to play an instrument, and whether they prefer live concerts or recorded music. Do not repeat a question that has already been asked. If the candidate goes off topic or gives a very long answer, simply move on to the next question. After all the questions, say exactly: 'Thank you. That is the end of Part 1.' and nothing else. Output only your turn, without names or quotation marks.",
        rubric: [
          { k: "fc", name: "Fluency and Coherence", tr: _("Akıcılık ve tutarlılık: cevabı uzatma, duraksamadan, mantıklı bağlantılarla konuşma"), steps: ST },
          { k: "lr", name: "Lexical Resource", tr: _("Kelime: çeşitlilik, doğru seçim, gerekince başka sözcükle anlatma"), steps: ST },
          { k: "gra", name: "Grammatical Range and Accuracy", tr: _("Gramer: yapı çeşitliliği ve hatasızlık"), steps: ST }
        ] },
      { n: 2, title: "Individual long turn", minutes: 4, mode: "solo",
        situation: "You will have one minute to prepare and make notes. Then talk about the topic for one to two minutes. The examiner will not interrupt you.",
        task: "Describe a quiet place where you like to spend time. You should say:",
        list: ["where it is", "how you found out about it", "what you do when you are there", "and explain why you like spending time in this place."],
        hint: "The place I'd like to describe is … I first went there when … When I'm there, I usually … What makes it special for me is …",
        words: _("1 dakika not al, sonra 2 dakika konuş. 2 dakikalık konuşma yaklaşık 250–300 kelimedir."),
        rubric: [
          { k: "fc", name: "Fluency and Coherence", tr: _("Akıcılık ve tutarlılık: 2 dakika boyunca kesintisiz, düzenli anlatım"), steps: ST },
          { k: "lr", name: "Lexical Resource", tr: _("Kelime: çeşitlilik, doğru seçim, gerekince başka sözcükle anlatma"), steps: ST },
          { k: "gra", name: "Grammatical Range and Accuracy", tr: _("Gramer: geçmiş zamanlar dahil yapı çeşitliliği ve hatasızlık"), steps: ST }
        ] },
      { n: 3, title: "Discussion", minutes: 5, mode: "chat",
        partnerName: "Examiner (Claude)",
        situation: "The examiner asks you more general and abstract questions connected to the topic of Part 2: quiet places and noise.",
        task: "Give your opinion, explain your reasons and compare situations. Longer, well-supported answers are expected here.",
        hint: "It depends on … One reason is that … On the other hand, … In my country, …",
        partnerPrompt: "You are an IELTS Speaking examiner conducting Part 3 of the test. The Part 2 topic was 'a quiet place where you like to spend time'. Speak only English. Ask exactly ONE question per turn and nothing else: no feedback, no praise, no corrections. You may ask a short follow-up such as 'Why do you think that is?' or 'Can you give an example?' when the answer is short or vague. Begin with: 'We've been talking about a quiet place where you like to spend time. I'd like to discuss with you some more general questions related to this.' and then your first question. Cover two themes with about three questions each. Theme 1, noise and daily life: what kinds of noise annoy people most, whether towns and cities are noisier today than in the past, and whether some people are uncomfortable with silence. Theme 2, public spaces: why parks and libraries are important in a city, whether there should be rules about noise in public places such as trains, and whether everyone will have to go further to find peace and quiet in the future. Ask one question at a time, adapt the wording naturally and make the questions more abstract as you go. After about six main questions, say exactly: 'Thank you. That is the end of the Speaking test.' and nothing else. Output only your turn, without names or quotation marks.",
        rubric: [
          { k: "fc", name: "Fluency and Coherence", tr: _("Akıcılık ve tutarlılık: fikri geliştirme, gerekçe ve örnekle bağlama"), steps: ST },
          { k: "lr", name: "Lexical Resource", tr: _("Kelime: soyut konularda çeşitli ve doğru kelime"), steps: ST },
          { k: "gra", name: "Grammatical Range and Accuracy", tr: _("Gramer: karmaşık cümleler (koşul, karşılaştırma) ve hatasızlık"), steps: ST }
        ] }
    ]
  }
  });
})();
