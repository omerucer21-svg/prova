/* Prova · IELTS General Training · Deneme 3 — bu site için yazılmış özgün içerik, resmi sınav formatında (Cambridge/IDP/British Council materyali değildir). */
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
  id: "en-gt-3",
  lang: "en",
  level: "GT",
  title: _("Deneme 3"),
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
      colm: { name: "Colm", g: "m" },
      judith: { name: "Judith Wrexley", g: "f" },
      martin: { name: "Martin Sully", g: "m2" },
      leila: { name: "Leila", g: "f" },
      tom: { name: "Tom", g: "m" },
      lec: { name: "Lecturer", g: "m2" }
    },
    parts: [
      /* ---------- PART 1 · note completion ---------- */
      {
        n: 1, type: "gap", plays: 1, layout: "clips",
        intro: "Questions 1–10. Complete the notes below. Write NO MORE THAN TWO WORDS AND/OR A NUMBER for each answer.",
        clips: [{
          title: "Linden Music School: enquiry about lessons",
          lines: [
            L("nar", "Part 1. You will hear a woman phoning a music school about lessons for her son. First, you have some time to look at questions 1 to 5.", 20),
            L("nar", "Now listen carefully and answer questions 1 to 5."),
            L("colm", "Good morning, Linden Music School. You're speaking to Colm."),
            L("judith", "Oh, good morning. I'm ringing about lessons for my son. Do you still have any places for this term?"),
            L("colm", "We've got a few left, yes. It depends on the instrument. Can I take his name first?"),
            L("judith", "It's Toby. Toby Wrexley. People always get the surname wrong. It's W, R, E, X, L, E, Y."),
            L("colm", "W, R, E, X, L, E, Y. Lovely. And how old is Toby? Our junior programme starts at seven and goes up to eleven."),
            L("judith", "Then he fits nicely. He's going to be ten in July, so he's nine at the moment."),
            L("colm", "Great. And what would he like to learn?"),
            L("judith", "Well, my husband's hoping he'll choose the piano, because we've already got one at home. And Toby was talking about the violin for weeks. But then he heard the cello at a school concert, and since then he hasn't mentioned anything else. So that's what we'd like to go for."),
            L("colm", "Good choice. There's a waiting list for piano in any case. Has he done any music before?"),
            L("judith", "Not much. His cousin showed him a few things on the guitar, but I don't think that counts. He did have a year of recorder lessons at school, though, so he can read simple music."),
            L("colm", "That's really helpful. I'll make a note of the recorder. Now, individual lessons for juniors are either thirty minutes or forty-five minutes long."),
            L("judith", "I was thinking of the longer one, so that he gets more out of it."),
            L("colm", "You can, of course, but to be honest, most children of his age get tired after half an hour, especially with a big instrument. We usually suggest they move up after the first year."),
            L("judith", "All right, I'll take your advice. Let's start with the shorter one."),
            L("nar", "Before you hear the rest of the conversation, you have some time to look at questions 6 to 10.", 20),
            L("nar", "Now listen and answer questions 6 to 10."),
            L("colm", "Let me look at the timetable. For cello I can offer you a Tuesday at half past four, or a Thursday at five."),
            L("judith", "Tuesday would have been perfect, but he's just joined a swimming club, and that's on Tuesdays. So it'll have to be the other one."),
            L("colm", "Thursday at five, then. His teacher will be Anna Pellow. That's P, E, double L, O, W. Our other cello teacher, Mr Strand, only takes adults."),
            L("judith", "And how much are the lessons?"),
            L("colm", "It's a hundred and eighty pounds a term for ten lessons. But you mentioned that this would be his first term with us, and new pupils get fifteen pounds off, so for you it'd be a hundred and sixty-five."),
            L("judith", "Oh, that's nice. And do we have to buy a cello? I've looked at the prices, and they're frightening."),
            L("colm", "No, please don't. Children grow out of them so quickly. You can hire one from us. We lend the smaller string instruments to families free for the first term, but for cellos there's a charge of twelve pounds a month."),
            L("judith", "That's still much better than buying one. Is there anything else he'll need?"),
            L("colm", "We provide all the sheet music, and there are chairs of the right height in every room. The one thing I'd ask you to get for practising at home is a music stand. You can find a perfectly good one for about ten pounds."),
            L("judith", "Fine. I'll order one today. And where exactly are you? Are you the building next to the library on Bridge Street?"),
            L("colm", "That's us. But the main doors on Bridge Street are locked at half past four, so for a five o'clock lesson you'll need to go round to the side entrance, on Chapel Street. Just ring the bell and somebody will let you in."),
            L("judith", "Chapel Street. I know it. There's a baker's on the corner."),
            L("colm", "Exactly. So I'll send you a registration form by email, and we'll see Toby next week."),
            L("judith", "Wonderful. He'll be so excited. Thank you very much."),
            L("nar", "That is the end of Part 1.")
          ],
          items: [
            gap(1, "Name of pupil: Toby ___", "Wrexley", [], 5, ["detail"], "It's W, R, E, X, L, E, Y.", "The surname is spelled letter by letter: W-R-E-X-L-E-Y.", "LINDEN MUSIC SCHOOL · Notes on new pupil"),
            gap(2, "Age now: ___", "9", ["nine", "9 years", "nine years", "9 years old", "nine years old"], 5.5, ["detail", "trap"], "He's going to be ten in July, so he's nine at the moment.", "Ten is his age from July. At the moment he is nine."),
            gap(3, "Instrument: ___", "cello", ["the cello"], 5.5, ["trap", "change"], "But then he heard the cello at a school concert, and since then he hasn't mentioned anything else.", "The piano is the father's wish and the violin was Toby's earlier idea. After the concert he only wants the cello."),
            gap(4, "Previous experience: ___ lessons at school", "recorder", ["the recorder"], 6, ["trap"], "He did have a year of recorder lessons at school, though, so he can read simple music.", "The guitar was only shown to him by a cousin and 'doesn't count'. The lessons at school were on the recorder."),
            gap(5, "Length of each lesson: ___ minutes", "30", ["thirty", "30 minutes"], 6, ["trap", "change"], "Let's start with the shorter one.", "She first wanted 45 minutes, but takes the advice that children get tired after half an hour. The shorter lesson is 30 minutes."),
            gap(6, "Day of lesson: ___", "Thursday", ["Thursdays", "on Thursday", "Thu", "Thurs"], 5.5, ["time", "trap"], "Thursday at five, then.", "Tuesday is impossible because of the swimming club, so the lesson is on Thursday.", "Arrangements"),
            gap(7, "Teacher: Anna ___", "Pellow", [], 6, ["detail"], "That's P, E, double L, O, W.", "'Double L' means two Ls: P-E-L-L-O-W. Mr Strand only teaches adults."),
            gap(8, "Cost of first term: £___", "165", ["£165", "165.00", "one hundred and sixty-five", "a hundred and sixty-five"], 6.5, ["trap", "detail"], "new pupils get fifteen pounds off, so for you it'd be a hundred and sixty-five.", "£180 is the normal price. New pupils pay £15 less in the first term: £165."),
            gap(9, "Parents should buy: a ___", "music stand", ["stand"], 6.5, ["trap", "neg"], "The one thing I'd ask you to get for practising at home is a music stand.", "The cello can be hired, and sheet music and chairs are provided. Only the music stand has to be bought."),
            gap(10, "For late-afternoon lessons, use entrance on ___ Street", "Chapel", ["Chapel Street"], 6.5, ["place", "trap"], "so for a five o'clock lesson you'll need to go round to the side entrance, on Chapel Street.", "The main doors on Bridge Street are locked at 4.30, so for a five o'clock lesson they must use the side entrance on Chapel Street.")
          ]
        }]
      },

      /* ---------- PART 2 · multiple choice + matching ---------- */
      {
        n: 2, type: "abc", plays: 1, layout: "clips",
        intro: "Questions 11–20. You will hear the manager of an apartment building talking to a group of new residents.",
        list: { title: "Questions 16–20 · What do residents have to do if they want to use each facility? Choose FIVE answers from the box, A–G.",
          items: [["A", "reserve it online"], ["B", "pay a fee"], ["C", "bring their own equipment"], ["D", "collect a key"], ["E", "attend a short introduction"], ["F", "clean it afterwards"], ["G", "inform their neighbours"]] },
        clips: [{
          title: "Marlow Court: welcome talk for new residents",
          lines: [
            L("nar", "Part 2. You will hear the manager of an apartment building welcoming a group of new residents. First, you have some time to look at questions 11 to 15.", 20),
            L("nar", "Now listen carefully and answer questions 11 to 15."),
            L("martin", "Good evening, everybody, and welcome to Marlow Court. I'm Martin Sully, the building manager. I know most of you are still surrounded by boxes, so I'll try not to keep you too long."),
            L("martin", "Let me start with a bit of history, because people often ask me what this place used to be. From the outside it looks like a school, and one of the local newspapers once wrote that it had been a hospital. In fact, those big windows were put in for the women who worked here, because they needed good light to sew by. For almost seventy years, this was a factory that made gloves. It closed in the nineteen eighties, and it stood empty until the conversion began six years ago."),
            L("martin", "Next, parcels. When we first opened, the front desk accepted deliveries for everyone, but it got completely out of hand, and some things went missing. Then we tried asking couriers to go up to each flat, and they simply wouldn't do it. So now we have a wall of lockers just inside the main door. When something arrives for you, you'll get a code on your phone, and you use that to open the locker. Please empty it within two days."),
            L("martin", "Now, rubbish and recycling. The bins are in the yard behind the building, and they're collected on Wednesdays. That hasn't changed. What has changed is that the city now wants food waste to be kept separate from everything else. You'll find a small brown container under your kitchen sink for that. Glass and paper still go together in the blue bins, as they always have."),
            L("martin", "Let me say something about noise, as it's the subject I get the most emails about. You might think it would be parties, and we do have the occasional one, but people are usually very good about warning their neighbours. And we haven't had a single complaint about musical instruments, even though there's a trumpet player on the third floor. No, what drives people mad is washing machines running in the middle of the night. These are old floors, and the sound travels. So please, nothing after ten in the evening."),
            L("martin", "And if something breaks in your flat? Please don't ring me at the weekend unless it's a real emergency, such as water coming through the ceiling. For everything else, there's a page on the residents' website where you can report the problem and add a photo. I know some of you would prefer to drop a note in at the office, and until last year that was fine, but notes get lost, and online we can both see what's been done and when."),
            L("nar", "Before you hear the rest of the talk, you have some time to look at questions 16 to 20.", 20),
            L("nar", "Now listen and answer questions 16 to 20."),
            L("martin", "Right, let's move on to the facilities, which are probably the reason some of you chose to live here. I'll go through them one by one, because the arrangements aren't the same for all of them."),
            L("martin", "First, the gym on the ground floor. It's included in your service charge, so there's nothing extra to pay, and it's open from six in the morning until ten at night. You don't need to reserve a time. However, your door card won't open the gym until you've been to one of our twenty-minute sessions, where a trainer shows you how to use the machines safely. They're held every Monday evening."),
            L("martin", "Then there's the roof terrace, which has a wonderful view over the river. You're free to go up there whenever you like in daylight hours, and there's no need to tell anybody. There are two barbecues, and you're welcome to use them. All I ask is that you leave everything as you'd want to find it. That means scrubbing the barbecue and wiping down the tables before you go. The cleaners don't go up there."),
            L("martin", "Next, the guest flat. If you've got family coming to stay, this is much nicer than a sofa bed. It sleeps two, and sheets and towels are supplied. We don't charge for it, which surprises people, but as you can imagine it's extremely popular, especially in the summer. So you have to book your dates on the residents' website, and you can do that up to three months ahead."),
            L("martin", "In the basement we've got a workshop, with a proper workbench and plenty of space for painting furniture or mending a bicycle. It's never very busy, so you won't need to plan ahead. Just remember that there's nothing in there apart from the bench. We used to keep a set of tools, but they kept disappearing, so these days people use their own."),
            L("martin", "And last of all, the garden room, on the ground floor at the back. It's perfect for a birthday party or a meeting, and it holds about thirty people. The door is always locked, for security reasons. When you want to use it, just come to the front desk, and they'll give you the key, and you hand it back when you've finished. There used to be a fee of twenty pounds, but the residents' committee voted to drop it."),
            L("martin", "So, that's everything from me. There's tea and coffee at the back, and I'm happy to answer any questions."),
            L("nar", "That is the end of Part 2.")
          ],
          items: [
            mc(11, "What was the building originally used as?", { A: "a school", B: "a factory", C: "a hospital" }, "B", 5.5, ["trap"], "For almost seventy years, this was a factory that made gloves.", "It only looks like a school, and a newspaper wrote that it had been a hospital. It was really a glove factory.", "Questions 11–15 · Choose the correct letter, A, B or C."),
            mc(12, "How do residents receive their parcels now?", { A: "Staff at the front desk look after them.", B: "Couriers take them up to each flat.", C: "They are left in lockers near the entrance." }, "C", 5.5, ["change", "trap"], "So now we have a wall of lockers just inside the main door.", "The front desk and deliveries to each flat were both tried in the past and did not work. Now there are lockers."),
            mc(13, "What is new about the rubbish collection?", { A: "Food waste must be separated.", B: "The bins are emptied on a different day.", C: "Glass and paper go in different bins." }, "A", 6, ["change", "trap"], "What has changed is that the city now wants food waste to be kept separate from everything else.", "Wednesday 'hasn't changed', and glass and paper still go together. Only the rule about food waste is new."),
            mc(14, "What do residents complain about most often?", { A: "parties in other flats", B: "neighbours playing instruments", C: "household machines used late at night" }, "C", 6, ["trap", "para"], "No, what drives people mad is washing machines running in the middle of the night.", "Parties are usually announced and there has been no complaint about instruments. Washing machines = household machines."),
            mc(15, "If something in a flat needs repairing, residents should normally", { A: "phone the manager.", B: "report it on a website.", C: "leave a note at the office." }, "B", 6, ["trap", "change"], "For everything else, there's a page on the residents' website where you can report the problem and add a photo.", "Phoning is only for emergencies, and notes were accepted only until last year. Problems are now reported online."),
            ls(16, "the gym", "E", 6, ["para", "trap"], "However, your door card won't open the gym until you've been to one of our twenty-minute sessions, where a trainer shows you how to use the machines safely.", "There is nothing to pay and no need to reserve. A short session with a trainer = a short introduction."),
            ls(17, "the roof terrace", "F", 6.5, ["para", "trap"], "That means scrubbing the barbecue and wiping down the tables before you go.", "'No need to tell anybody' rules out G. Scrubbing and wiping = cleaning it afterwards."),
            ls(18, "the guest flat", "A", 6, ["para", "trap"], "So you have to book your dates on the residents' website, and you can do that up to three months ahead.", "There is no charge. 'Book on the website' = reserve it online."),
            ls(19, "the workshop", "C", 6.5, ["para", "change"], "We used to keep a set of tools, but they kept disappearing, so these days people use their own.", "The building no longer provides tools, so residents bring their own equipment."),
            ls(20, "the garden room", "D", 6.5, ["trap", "change"], "When you want to use it, just come to the front desk, and they'll give you the key, and you hand it back when you've finished.", "The £20 fee was dropped. Residents have to get the key from the front desk.")
          ]
        }]
      },

      /* ---------- PART 3 · multiple choice + flow chart ---------- */
      {
        n: 3, type: "abc", plays: 1, layout: "clips",
        intro: "Questions 21–30. You will hear two psychology students, Leila and Tom, talking about an experiment they are planning on sleep and memory.",
        clips: [{
          title: "Planning an experiment: naps and memory",
          lines: [
            L("nar", "Part 3. You will hear two psychology students, Leila and Tom, planning an experiment about sleep and memory. First, you have some time to look at questions 21 to 25.", 20),
            L("nar", "Now listen carefully and answer questions 21 to 25."),
            L("leila", "Hi, Tom. Did you manage to read the articles I sent you?"),
            L("tom", "Most of them. I'm glad we changed the topic, by the way. I'd have been happy to go on with stress, but there were already four groups doing it."),
            L("leila", "I know. Though for me that wasn't really the point. I work night shifts at the weekend, and I'm always amazed at how much I forget the day after. I wanted to understand what was going on. When I told Dr Lindqvist that, she said personal curiosity was as good a reason as any."),
            L("tom", "Fair enough. So, what did you make of the big American study? The one with six hundred people."),
            L("leila", "It was impressive, but I kept thinking about who they'd tested. Every single one of them was a student, between eighteen and twenty-two. I don't see how you can say anything about older people from that."),
            L("tom", "That's true. I'd been wondering whether an hour's sleep was too long, but they do explain why they chose that. No, you're right, it's the age range that's the problem."),
            L("leila", "Which means we should try to do better. I thought we could put up a notice in the staff room as well as the student union. Then we'd get lecturers, office staff, cleaners, all sorts."),
            L("tom", "Good idea. I was going to suggest paying people, but we haven't got a budget. And if we only asked our friends, they'd all be the same age again."),
            L("leila", "So we agree on the notice. Now, where are we going to do it? The sleep laboratory would be ideal."),
            L("tom", "I asked about that. The equipment's great, and it's free in the afternoons. But the technician says that people sleep badly there the first time, because it's all wires and white walls. They'd need to come for a practice visit, and nobody's going to give up two afternoons for us."),
            L("leila", "Hmm. So it isn't really worth it. What about the small seminar room on the top floor? It's quiet, and we could borrow some camp beds."),
            L("tom", "Yes, let's do that. And what are we asking them to remember? Most of the studies use lists of words."),
            L("leila", "They do, and it's easy to mark. But it's not much like real life, is it? When do you ever need to learn thirty words that have nothing to do with each other? I'd like to try faces with names. That's something everybody struggles with."),
            L("tom", "I like that. I did think about using a short film, but then you'd have to decide which details count, and it'd take us weeks to mark. Faces and names it is."),
            L("nar", "Before you hear the rest of the conversation, you have some time to look at questions 26 to 30.", 20),
            L("nar", "Now listen and answer questions 26 to 30."),
            L("leila", "Okay, let's go through the procedure step by step, so that I can write it up as a flow chart for Dr Lindqvist."),
            L("tom", "Right. Before anything else, we have to be sure that people know what they're agreeing to. So when they arrive, we explain the experiment, and they sign a consent form. We can't do anything until we've got that signature."),
            L("leila", "Yes, she was very strict about that. And then I think they should fill in a questionnaire about how they slept the night before. If someone's only had three hours' sleep, that's going to affect the results."),
            L("tom", "Agreed. And we ought to ask about coffee, too. Anyone who's had caffeine since the morning won't be able to nap, so we'd have to leave them out."),
            L("leila", "Good point. I'll add a question about caffeine. Then comes the learning stage. They look at twenty photographs on a screen, one after another, with a name under each one."),
            L("tom", "How long for each? I'd say ten seconds."),
            L("leila", "The studies I read used five, and people did fine. Let's stick with that."),
            L("tom", "Five seconds, then. After that, we divide them into two groups. How do we decide who goes where? We can't let them choose, or all the tired ones will want to sleep."),
            L("leila", "No, it's got to be random. The simplest thing is to toss a coin for each person as they come out."),
            L("tom", "Ha! Low-tech, but it works. So one group has a forty-minute nap. And the other group? They can't just sit and look at their phones."),
            L("leila", "No, because then they'd be taking in new information. I thought about giving them a crossword, but that uses words as well. What about a jigsaw? It keeps you awake, but it doesn't involve language."),
            L("tom", "Perfect. We've got a couple of jigsaws at home. Then everybody comes back together for the test."),
            L("leila", "Not straight away, though. When you wake up from a nap, you feel slow for a while. If we test them immediately, the nap group will do badly, and it won't have anything to do with memory. We need a break of about twenty minutes."),
            L("tom", "Okay, so a break, and then the test. We show them the same photographs in a different order, and they write down the names. And I'd like to finish by asking them how confident they feel about their answers. I read that people who've slept often feel surer, even when they're wrong."),
            L("leila", "Oh, that's interesting. So we record their confidence as well. That would give us something extra to discuss."),
            L("tom", "Great. Shall we go and look at that room?"),
            L("nar", "That is the end of Part 3.")
          ],
          items: [
            mc(21, "Why did Leila want to study sleep and memory?", { A: "Too many students were working on other topics.", B: "Her tutor recommended the subject.", C: "It is connected with her own experience." }, "C", 6, ["who", "trap"], "I work night shifts at the weekend, and I'm always amazed at how much I forget the day after.", "Tom mentions the four groups working on stress, but for Leila 'that wasn't really the point'. The tutor only approved of her reason.", "Questions 21–25 · Choose the correct letter, A, B or C."),
            mc(22, "What do the students see as the weakness of the American study?", { A: "The people tested were all young.", B: "Too few people took part.", C: "The sleep period was too long." }, "A", 6, ["trap", "para"], "Every single one of them was a student, between eighteen and twenty-two.", "Six hundred people is a large number, and the authors explain the hour of sleep. 'It's the age range that's the problem.'"),
            mc(23, "How will the students find people to take part?", { A: "by offering them money", B: "by advertising in two places", C: "by asking people they know" }, "B", 6.5, ["trap", "para"], "I thought we could put up a notice in the staff room as well as the student union.", "They have no budget, and friends would all be the same age. A notice in two different places = advertising in two places."),
            mc(24, "Why do they decide against using the sleep laboratory?", { A: "It is not available at the right time.", B: "The equipment is not good enough.", C: "Participants would have to come twice." }, "C", 7, ["para", "trap"], "They'd need to come for a practice visit, and nobody's going to give up two afternoons for us.", "The laboratory is free in the afternoons and the equipment is great. A practice visit would mean coming twice."),
            mc(25, "Why does Leila prefer to use faces and names in the memory test?", { A: "It is closer to everyday life.", B: "It is quicker to mark.", C: "It was used in most other studies." }, "A", 6.5, ["para", "trap"], "But it's not much like real life, is it?", "Easy marking is an advantage of word lists, which most other studies used. She rejects lists because they are not like real life, and prefers something 'everybody struggles with'."),
            gap(26, "On arrival, participants hear about the experiment and sign a ___ form.", "consent", [], 6, ["detail"], "So when they arrive, we explain the experiment, and they sign a consent form.", "Participants must sign a consent form before anything else happens.", "Questions 26–30 · Complete the flow chart below. Write ONE WORD ONLY for each answer. — Procedure"),
            gap(27, "They complete a questionnaire about their sleep. Anyone who has recently had ___ is excluded.", "caffeine", ["coffee"], 6.5, ["para", "trap"], "Anyone who's had caffeine since the morning won't be able to nap, so we'd have to leave them out.", "'Leave them out' = exclude. The question they add is about caffeine; 'coffee' is accepted too."),
            gap(28, "They study 20 photographs with names, for five seconds each. A ___ is used to put each person in one of two groups.", "coin", [], 6.5, ["para"], "The simplest thing is to toss a coin for each person as they come out.", "The groups must be random, so they toss a coin for each person."),
            gap(29, "Group 1 has a 40-minute nap. Group 2 does a ___.", "jigsaw", ["jigsaw puzzle"], 6.5, ["trap"], "What about a jigsaw? It keeps you awake, but it doesn't involve language.", "A crossword is rejected because it uses words. A jigsaw does not involve language."),
            gap(30, "After a 20-minute break, participants take the memory test. They also state their level of ___ in their answers.", "confidence", [], 7, ["para"], "So we record their confidence as well.", "They ask how confident people feel about their answers. The gap needs the noun: confidence.")
          ]
        }]
      },

      /* ---------- PART 4 · note completion ---------- */
      {
        n: 4, type: "gap", plays: 1, layout: "clips",
        intro: "Questions 31–40. Complete the notes below. Write ONE WORD ONLY for each answer.",
        clips: [{
          title: "Lecture: swifts in the city",
          lines: [
            L("nar", "Part 4. You will hear part of a lecture about swifts, birds that live in towns and cities. First, you have some time to look at questions 31 to 40.", 30),
            L("nar", "Now listen carefully and answer questions 31 to 40."),
            L("lec", "Good morning. We've been looking at wild animals that share our cities, and today I'd like to turn to a bird that many people have heard but few could describe: the common swift. If you've ever sat outside on a summer evening and heard a group of dark, narrow-winged birds screaming as they race between the rooftops, those were swifts."),
            L("lec", "Swifts weren't always city birds, of course. Long before there were any buildings, they nested in cliffs, and in holes in very old trees. A few still do, in the forests of Scotland, for example, and in Poland. But when people began to put up tall stone buildings, the swifts found that a gap under a roof was just as good as a crack in a cliff, and they've lived alongside us ever since."),
            L("lec", "In Britain they're with us for only a short time. Most of them arrive in early May, a little later than the swallows, which usually appear in April, and by the middle of August they've gone again, back to Africa, where they spend our winter."),
            L("lec", "Now, what do they do for the rest of the year? For a long time, scientists suspected that they never landed at all outside the breeding season, but nobody could prove it. Then, in twenty sixteen, a team from Lund University in Sweden published some remarkable results. They'd fitted a number of birds with tiny electronic loggers, weighing about a gram, which recorded whether the bird was flapping its wings or resting. It turned out that some of the birds had stayed in the air for ten months without coming down once. They eat, drink and apparently even sleep on the wing."),
            L("lec", "The swift's body is completely adapted to this way of life. The wings are long and curved, but the legs, by contrast, are extremely short. In fact, the scientific name of the species means 'without feet'. A swift can cling to a wall, but it can hardly walk, and if it comes down on flat ground, it may have trouble taking off again."),
            L("lec", "Let's move on to breeding. Because swifts don't land on the ground, they can't collect mud or twigs from the ground as other birds do. Instead, they catch whatever is floating in the air, such as feathers, seeds and bits of dry grass, and they stick it all together with saliva. The result is a small, shallow cup, and the same pair will usually return to it year after year."),
            L("lec", "Feeding the young depends very much on the weather, since flying insects disappear when it's cold and wet. The adults may have to travel a very long way to find food, and be absent for hours or even days. You'd expect the chicks to starve, but they have an extraordinary way of coping. They let their body temperature fall and become almost completely still, in a state rather like hibernation, and they can survive like that for several days until their parents come back."),
            L("lec", "When the parents do return, they bring an enormous meal. A swift doesn't carry insects one at a time in its beak. It packs hundreds of them together into a ball, which it holds in its throat, and you can sometimes see the bulge as the bird flies in."),
            L("lec", "Sadly, swifts are in trouble. In Britain, their numbers have fallen by more than half since the mid nineteen nineties. There's probably more than one cause. The decline in insects is certainly a factor, and conditions in Africa may play a part as well. But the one that we can do most about is the loss of nesting places. When an old roof is repaired, or when a house is given modern insulation to save energy, the little gaps that the birds depend on are filled in. The owners usually have no idea the birds were ever there, because swifts are so quiet and tidy at the nest."),
            L("lec", "Fortunately, there's a simple solution. It's called a swift brick. It's the same size as an ordinary brick, or a little larger, but it's hollow, with a small entrance hole at the front, and it can be built into the wall of any new house. It costs very little and needs no maintenance. There are just a couple of rules. It has to be high up, ideally five metres or more above the ground, so that the birds can drop into the air when they leave. And it should be placed in the shade, since a wall in full sun can become dangerously hot for the chicks."),
            L("lec", "The final difficulty is getting the birds to notice their new home. Swifts are creatures of habit, and a new brick may stay empty for years. What seems to help is to play recordings of their calls from a loudspeaker near the entrance during the early summer, when young birds are looking for a place to settle. In several towns, this has brought swifts back to streets where they hadn't been seen for decades."),
            L("lec", "Next week, we'll look at an animal that's had rather less trouble adapting to modern cities, and that's the fox."),
            L("nar", "That is the end of Part 4. You now have two minutes to check your answers.")
          ],
          items: [
            gap(31, "Before there were buildings, swifts nested in cliffs and old ___", "trees", ["tree"], 5.5, ["detail"], "Long before there were any buildings, they nested in cliffs, and in holes in very old trees.", "The two natural nesting places are cliffs and holes in old trees.", "THE COMMON SWIFT · Background"),
            gap(32, "Arrive in Britain in early ___", "May", [], 5.5, ["time", "trap"], "Most of them arrive in early May, a little later than the swallows, which usually appear in April, and by the middle of August they've gone again", "April is when the swallows appear. Swifts arrive in early May and leave in August."),
            gap(33, "Swedish team used electronic ___ to show that swifts can fly for ten months without landing", "loggers", ["logger"], 7, ["detail"], "They'd fitted a number of birds with tiny electronic loggers, weighing about a gram, which recorded whether the bird was flapping its wings or resting.", "The devices fitted to the birds are called loggers.", "Life in the air"),
            gap(34, "Very short ___, so walking and taking off from the ground are difficult", "legs", ["leg"], 6, ["trap"], "but the legs, by contrast, are extremely short.", "The wings are long; it is the legs that are extremely short."),
            gap(35, "Nest made of material caught in the air and held together with ___", "saliva", [], 7, ["para"], "such as feathers, seeds and bits of dry grass, and they stick it all together with saliva.", "'Stick together' = hold together. The birds cannot collect mud, so they use saliva.", "Breeding"),
            gap(36, "In cold weather, chicks survive in a state similar to ___", "hibernation", [], 7, ["para"], "in a state rather like hibernation, and they can survive like that for several days until their parents come back.", "'Rather like' = similar to. Their temperature falls and they stay still, as in hibernation."),
            gap(37, "Adults bring insects as a ball carried in the ___", "throat", [], 6.5, ["trap"], "It packs hundreds of them together into a ball, which it holds in its throat", "The speaker says swifts do not carry insects one at a time in the beak. The ball is held in the throat."),
            gap(38, "Nesting places are lost because of roof repairs and modern ___", "insulation", [], 6.5, ["para"], "or when a house is given modern insulation to save energy, the little gaps that the birds depend on are filled in.", "Roof repairs and insulation both close the gaps the birds need.", "Decline and protection"),
            gap(39, "Swift bricks: should be high up and in the ___", "shade", [], 6.5, ["detail", "para"], "And it should be placed in the shade, since a wall in full sun can become dangerously hot for the chicks.", "Full sun is dangerous for the chicks, so the brick must be in the shade."),
            gap(40, "Birds can be attracted by playing recordings of their ___", "calls", ["call"], 6.5, ["para"], "What seems to help is to play recordings of their calls from a loudspeaker near the entrance during the early summer", "Recorded calls help young birds to notice the new nesting place.")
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
        list: { title: "Questions 8–14 · Which cottage, A–E, matches each statement? NB You may use any letter more than once.",
          items: [["A", "Weaver's End"], ["B", "The Old Signal Box"], ["C", "Harbour View"], ["D", "Fold Farm Barn"], ["E", "Rowan Lodge"]] },
        texts: [
          {
            title: "IMPORTANT SAFETY NOTICE · Tarnbrook TK20 electric kettle",
            forItems: [1, 2, 3, 4, 5, 6, 7],
            body: [
              "What is the problem? We have discovered a fault in some of our TK20 kettles. In a small number of cases, the handle can become loose when the kettle is full, and there is a danger that hot water could be spilled. Three customers have reported this fault to us. Nobody has been hurt, but we are not prepared to take any risks with your safety.",
              "Is my kettle affected? The fault concerns only TK20 kettles made between March and August last year. The colour makes no difference. Turn your empty kettle upside down and look for the silver label on the base. If the batch number begins with the letters HB, your kettle is affected. No other Tarnbrook product, including the larger TK30, uses the same handle.",
              "What should I do? If your kettle is affected, stop using it immediately, even if the handle seems firm. Please do not try to repair the handle yourself, and do not take the kettle back to the shop where you bought it, as shops are not able to deal with this problem. Instead, fill in the short form at tarnbrook.example/tk20 or call our free helpline on 0800 555 0142. We will send you a prepaid box in which to return the kettle, so there will be no postage to pay.",
              "What will I receive? You can choose between a new kettle and your money back. New kettles are normally delivered within ten working days of our receiving the old one. Refunds take a little longer, up to fifteen working days. You do not need to have kept your receipt: the batch number is all that we require.",
              "Our helpline is open from 8 a.m. to 8 p.m. on weekdays and from 9 a.m. to 1 p.m. on Saturdays. Lines are busiest in the mornings, so you may find it quicker to use the online form. We are sorry for the inconvenience."
            ]
          },
          {
            title: "Dales and Coast Cottages · Five places to stay this autumn",
            forItems: [8, 9, 10, 11, 12, 13, 14],
            body: [
              "A  Weaver's End. A stone cottage for four in the centre of the village of Askby, with a pub and a small shop just across the road. The bedrooms are reached by a steep, narrow staircase, so the cottage may not suit very young children or anyone who has difficulty walking. A basket of logs for the open fire is waiting when you arrive, and more can be bought from the shop. One well-behaved dog is welcome.",
              "B  The Old Signal Box. Sleep in a converted railway building with windows on all four sides. Trains stopped running here in 1964, and the line is now a level cycle path, which starts at the front door. Two adult bicycles are provided for guests to use at no extra cost. There is one double bedroom, and we regret that we cannot accept pets or children.",
              "C  Harbour View. A bright, modern apartment for six on the second floor, overlooking the fishing boats at Staveness. There is a lift, and all the doors are wide enough for a wheelchair. Parking in the old town is very limited: guests receive a permit for the public car park, which is a ten-minute walk away, but you may stop outside to unload your bags.",
              "D  Fold Farm Barn. This large barn on a working sheep farm sleeps ten, and in autumn guests are invited to join the farmer on his morning rounds. The nearest shop is seven miles away, so most people bring food with them, although a home-cooked meal can be ordered for your first evening if you let us know two days in advance. There is no mobile phone signal in the valley, but the barn has wifi. Dogs are not allowed because of the sheep.",
              "E  Rowan Lodge. A wooden lodge for four, deep in the forest, with a hot tub on the terrace. All our other properties are let by the week from Saturday to Saturday, but Rowan Lodge can be booked for as little as two nights, starting on any day. Up to two dogs can stay for £20 each. From November, the last mile of the track can be icy, and a suitable vehicle is recommended."
            ]
          }
        ],
        items: [
          tf(1, "Some customers have been injured by the kettle.", "F", 5, ["neg"], "Nobody has been hurt, but we are not prepared to take any risks with your safety.", "Three customers reported the fault, but 'nobody has been hurt', so the statement contradicts the text.", "Questions 1–7 · Do the following statements agree with the information in the text? Choose TRUE, FALSE or NOT GIVEN."),
          tf(2, "Owners can find out from a label whether their kettle is one of those affected.", "T", 5, ["para"], "If the batch number begins with the letters HB, your kettle is affected.", "The batch number on the silver label under the kettle shows whether it is affected."),
          tf(3, "The TK30 kettle costs more than the TK20.", "NG", 5.5, ["trap"], "No other Tarnbrook product, including the larger TK30, uses the same handle.", "The TK30 is larger, but the text says nothing about the price of either kettle."),
          tf(4, "Customers can hand in a faulty kettle at the shop that sold it.", "F", 5.5, ["neg", "para"], "do not take the kettle back to the shop where you bought it, as shops are not able to deal with this problem.", "Customers are told not to take the kettle back to the shop. It must be returned in the prepaid box."),
          tf(5, "Customers who ask for their money back have to wait longer than those who want a new kettle.", "T", 6, ["para", "detail"], "Refunds take a little longer, up to fifteen working days.", "A new kettle normally takes ten working days and a refund up to fifteen."),
          tf(6, "Customers need proof of purchase to receive a refund.", "F", 6, ["para", "neg"], "You do not need to have kept your receipt: the batch number is all that we require.", "A receipt is a proof of purchase, and it is not needed."),
          tf(7, "The online form takes less than five minutes to complete.", "NG", 6.5, ["trap"], "Lines are busiest in the mornings, so you may find it quicker to use the online form.", "The form is 'short' and may be quicker than calling, but no number of minutes is given."),
          ls(8, "is suitable for a stay of only a few days", "E", 5.5, ["para"], "Rowan Lodge can be booked for as little as two nights, starting on any day.", "The other properties are let by the week. Only Rowan Lodge can be booked for two nights."),
          ls(9, "provides something for guests to travel around on", "B", 5.5, ["para"], "Two adult bicycles are provided for guests to use at no extra cost.", "Bicycles are something to travel around on. C only offers a parking permit."),
          ls(10, "is a good choice for a guest who cannot use stairs", "C", 6, ["para", "trap"], "There is a lift, and all the doors are wide enough for a wheelchair.", "C is on the second floor, but it has a lift and wide doors. A has a steep staircase."),
          ls(11, "offers guests the chance to join a local person at work", "D", 6.5, ["para", "trap"], "in autumn guests are invited to join the farmer on his morning rounds.", "Guests can go with the farmer while he looks after his sheep. C overlooks fishing boats, but it does not offer guests any activity."),
          ls(12, "supplies guests with fuel for heating when they arrive", "A", 6.5, ["para"], "A basket of logs for the open fire is waiting when you arrive, and more can be bought from the shop.", "Logs for the fire = fuel for heating."),
          ls(13, "requires guests to leave their car some distance away", "C", 6.5, ["para", "trap"], "guests receive a permit for the public car park, which is a ten-minute walk away, but you may stop outside to unload your bags.", "Guests can stop outside only to unload. The car park is a ten-minute walk away. E only warns about ice on the track."),
          ls(14, "charges extra for animals", "E", 6, ["para", "trap"], "Up to two dogs can stay for £20 each.", "A also accepts a dog, but it does not mention a charge. B and D do not accept pets.")
        ]
      },

      /* ---------- SECTION 2 · work-related texts ---------- */
      {
        n: 2, minutes: 20, type: "gap", layout: "perText",
        intro: "Questions 15–27. Read the two texts below and answer the questions that follow each one.",
        list: { title: "List of endings",
          items: [["A", "lasts for no more than half a day."], ["B", "is something that the mentor should not do."], ["C", "is decided by the two people together."], ["D", "is discussed with the employee's line manager."], ["E", "can be ended by either person without giving a reason."], ["F", "should be recorded in writing after every meeting."], ["G", "must take place outside working hours."], ["H", "is normally someone from a different department."]] },
        texts: [
          {
            title: "Belford Engineering · Claiming travel expenses",
            forItems: [15, 16, 17, 18, 19, 20, 21],
            body: [
              "If you have to travel for work, the company will pay all reasonable costs. Please read these guidelines before you make any arrangements, as claims that do not follow them may be refused.",
              "Before you travel. Every journey must be approved by your line manager in advance. Once you have approval, train tickets and hotel rooms should be booked through our travel desk, which has special rates with several companies. Please do not book them yourself. If you do, you will only be paid back the amount that the travel desk would have spent. Employees who prefer to drive their own car can claim 40p per mile, but they must first show the travel desk that their insurance covers business use.",
              "While you are away. You may spend up to £32 a day on meals. This limit covers food and soft drinks, but alcohol cannot be claimed under any circumstances. Taxis may be used only when there is no public transport, or when you are carrying heavy equipment.",
              "Keep a receipt for everything you buy. A card statement is not enough, because it does not show what was purchased. If you lose a receipt, ask your line manager for a declaration form, on which you explain what the money was spent on. You may use this form no more than twice in a year.",
              "After your trip. Enter your costs in the online system and attach a photograph of each receipt. Claims must be submitted within 30 days of your return; anything received after that will be paid only in exceptional cases. Your line manager will check the claim and pass it to the finance team. Approved claims are paid into your bank account together with your next salary. If part of a claim is rejected, you will be sent an email explaining the reason, and you then have two weeks in which to appeal."
            ]
          },
          {
            title: "Thinking of becoming a mentor? A guide for experienced staff",
            forItems: [22, 23, 24, 25, 26, 27],
            body: [
              "Our mentoring scheme brings together new employees and more experienced colleagues who can help them find their feet. More than sixty pairs have taken part since it began, and most say that both people gained something from it.",
              "Who can be a mentor? You do not have to be a manager, and you do not need any special qualifications. What matters is that you know how things work here, so we ask that mentors have been with us for two years or more. You should also be a good listener. Before you begin, you will attend a half-day workshop.",
              "How are pairs formed? The Human Resources team matches people according to their interests and the skills they hope to develop. We avoid pairing people who work side by side. In almost all cases, your mentor will come from another part of the company, because new staff find it easier to speak openly to someone who is not involved in their daily work.",
              "What happens in the meetings? Pairs usually meet once a month for about an hour, during the working day. There is no fixed programme. At the first meeting, you should agree between you what you would like to achieve and which subjects you want to cover. You may take notes if you find them useful, but nobody will ask to see them.",
              "What is a mentor's role? A mentor asks questions, shares experience and suggests people who might be able to help. A mentor is not a second boss. It is not your job to check your partner's work or to solve problems on their behalf, however tempting it may be: people learn far more by finding their own answers.",
              "Is it confidential? Yes. Whatever is said in a meeting stays between the two of you, and it is never passed on to the new employee's line manager. The only exception is when somebody's safety is at risk: in that case, you should speak to the line manager at once.",
              "What if it does not work out? Pairs are expected to stay together for a year, but not every match is a success. Either of you may bring the arrangement to an end at any time, and you will not be asked to explain why. Simply inform Human Resources, who will try to find a new partner for both of you."
            ]
          }
        ],
        items: [
          gap(15, "Get approval for the journey from your ___", "line manager", ["manager"], 5.5, ["who"], "Every journey must be approved by your line manager in advance.", "The person who approves the journey is the line manager.", "Questions 15–21 · Complete the notes below. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the text for each answer. — Business travel: before the trip"),
          gap(16, "Use the ___ to arrange trains and accommodation", "travel desk", [], 5.5, ["para"], "Once you have approval, train tickets and hotel rooms should be booked through our travel desk, which has special rates with several companies.", "Accommodation = hotel rooms. They are booked through the travel desk."),
          gap(17, "If using your own car, prove that you have the right ___", "insurance", ["car insurance"], 6, ["para"], "but they must first show the travel desk that their insurance covers business use.", "'Show' = prove. The insurance must cover business use."),
          gap(18, "The daily amount allowed for meals and drinks does not include ___", "alcohol", [], 6, ["neg", "trap"], "This limit covers food and soft drinks, but alcohol cannot be claimed under any circumstances.", "Food and soft drinks are covered by the £32 limit. Alcohol is not.", "During the trip"),
          gap(19, "If a receipt is missing, complete a ___", "declaration form", ["declaration"], 6, ["para"], "If you lose a receipt, ask your line manager for a declaration form, on which you explain what the money was spent on.", "'Lose a receipt' = a receipt is missing. The document needed is a declaration form."),
          gap(20, "Send in your claim no later than ___ after you get back", "30 days", ["thirty days"], 6, ["time", "trap"], "Claims must be submitted within 30 days of your return; anything received after that will be paid only in exceptional cases.", "Two weeks is the time for an appeal. The claim itself must be sent within 30 days.", "After the trip"),
          gap(21, "The money will be paid at the same time as your ___", "next salary", ["salary"], 6.5, ["para"], "Approved claims are paid into your bank account together with your next salary.", "'Together with' = at the same time as. The claim is paid with the next salary."),
          ls(22, "The training given to new mentors", "A", 6, ["para"], "Before you begin, you will attend a half-day workshop.", "The training is a workshop that takes half a day.", "Questions 22–27 · Complete each sentence with the correct ending, A–H, from the list of endings."),
          ls(23, "The mentor chosen for a new employee", "H", 6, ["para", "trap"], "In almost all cases, your mentor will come from another part of the company", "'Another part of the company' = a different department. 'In almost all cases' = normally."),
          ls(24, "The content of the meetings", "C", 6.5, ["para", "trap"], "At the first meeting, you should agree between you what you would like to achieve and which subjects you want to cover.", "'Agree between you' = decided by the two people together. Notes are optional, so F is wrong."),
          ls(25, "Correcting the new employee's work", "B", 6.5, ["para", "neg"], "It is not your job to check your partner's work or to solve problems on their behalf", "'It is not your job' = something the mentor should not do."),
          ls(26, "Information about a possible danger to someone", "D", 7.5, ["para", "trap"], "The only exception is when somebody's safety is at risk: in that case, you should speak to the line manager at once.", "Normally nothing is passed on to the line manager. The only exception is a danger to somebody's safety, so in that case the mentor speaks to the line manager."),
          ls(27, "The relationship between mentor and employee", "E", 6.5, ["para"], "Either of you may bring the arrangement to an end at any time, and you will not be asked to explain why.", "'Not asked to explain why' = without giving a reason.")
        ]
      },

      /* ---------- SECTION 3 · general-interest text ---------- */
      {
        n: 3, minutes: 20, type: "abc", layout: "split",
        intro: "Questions 28–40. Read the text below and answer Questions 28–40.",
        list: { title: "Questions 28–33 · The text has seven paragraphs, A–G. Which paragraph contains the following information? NB You may use any letter more than once.",
          items: [["A", "Paragraph A"], ["B", "Paragraph B"], ["C", "Paragraph C"], ["D", "Paragraph D"], ["E", "Paragraph E"], ["F", "Paragraph F"], ["G", "Paragraph G"]] },
        texts: [{
          title: "The town that was not there",
          body: [
            "A  In the 1930s, anyone driving through the Catskill Mountains of New York State with a road map from a petrol station might have noticed a place called Agloe, at the point where two dirt roads met. A driver who stopped to look for it would have found nothing but trees. Agloe had no houses, no people and no history. It had been invented by two men at the company that drew the map, Otto Lindberg and his assistant Ernest Alpers, who had mixed up the initials of their own names to create it.",
            "B  It was not a joke. Making an accurate map is slow and expensive, because every road has to be measured and every name checked. Copying one, on the other hand, is quick and cheap. And a thief has a perfect excuse: since the real world is the same for everybody, two honest maps of the same area ought to look alike. How, then, can a mapmaker prove that a rival has stolen his work instead of doing his own? The answer that many companies arrived at was to add a small, deliberate mistake. If the same mistake turned up on somebody else's map, there could be only one explanation.",
            "C  Such inventions are known as 'trap streets', although they are not always streets. They may be a bend in a river that is really straight, a hill a few metres too high or a tiny lane leading nowhere. A good trap must be small enough to do no harm. Nobody wants an ambulance to be sent down a road that does not exist. For this reason, publishers have rarely liked to talk about the practice, and most of those who have been asked about it have preferred to change the subject.",
            "D  Lindberg and Alpers must have been pleased, therefore, when Agloe appeared some years later on a map produced by one of their biggest competitors, Rand McNally. They threatened to take the company to court. But Rand McNally had a surprising defence. Its own mapmakers, it said, had looked at the official records of the county, and there they had found a business at that very spot: the Agloe General Store. The people who built the store had seen the name on one of Lindberg's own maps, which were given away at Esso petrol stations, assumed that the place was real and named their shop after it. An imaginary town had become, in a small way, an actual one.",
            "E  The store did not last, but the name was slow to die. Agloe went on being printed on maps for decades, and disappeared from most of them only in the 1990s. Then, in 2008, the American author John Green used it in a novel for teenagers, 'Paper Towns', and readers began to travel to the empty crossroads to have their pictures taken. A sign was later put up there to welcome them.",
            "F  Not every mapmaker has needed invented places in order to catch a copier. In 2001, the British motoring organisation the AA agreed to pay £20 million to Ordnance Survey, the national mapping agency, which had accused it of copying. According to Ordnance Survey, there were no false streets on its maps. What gave the game away was a matter of style: small, unusual choices, such as the width of particular roads, which nobody working independently would have made in the same way. In my view, this is a far more satisfying kind of proof than a trap street. A map that contains lies, however small, has broken a promise to the person who uses it.",
            "G  Today, when most of us find our way with a phone, it is tempting to suppose that such stories belong to the past. Satellites, after all, do not make up villages. Yet digital maps are still put together from many different sources, and errors pass from one to another faster than ever before. What has changed is how quickly they are noticed. When millions of people carry the same map in their pockets, a street that is not there will be reported within days. The false town survived for so long because hardly anyone went to look for it."
          ]
        }],
        items: [
          ls(28, "a description of how an invented name was put together", "A", 6, ["para"], "who had mixed up the initials of their own names to create it.", "Paragraph A explains that 'Agloe' was made from the initials of two men.", "Questions 28–33 · Choose the correct paragraph, A–G."),
          ls(29, "examples of false details other than streets and towns", "C", 6.5, ["para"], "They may be a bend in a river that is really straight, a hill a few metres too high or a tiny lane leading nowhere.", "A river bend and the height of a hill are false details that are neither streets nor towns."),
          ls(30, "a reason why copying can be difficult to prove", "B", 6.5, ["para", "trap"], "since the real world is the same for everybody, two honest maps of the same area ought to look alike.", "Two honest maps will look the same anyway, so a copier has 'a perfect excuse'. Paragraph F describes a successful proof, not the difficulty."),
          ls(31, "a mention of a place attracting visitors because of a work of fiction", "E", 6, ["para"], "and readers began to travel to the empty crossroads to have their pictures taken.", "A novel = a work of fiction. Its readers began to visit the crossroads."),
          ls(32, "a reference to a company defending itself with evidence from public documents", "D", 7, ["para"], "Its own mapmakers, it said, had looked at the official records of the county, and there they had found a business at that very spot: the Agloe General Store.", "Official county records = public documents. Rand McNally used them in its defence."),
          ls(33, "a possible danger of including false information on a map", "C", 7, ["para", "trap"], "Nobody wants an ambulance to be sent down a road that does not exist.", "The ambulance is an example of the harm that a false street could do. The letter C is used twice."),
          mc(34, "Why did mapmakers add mistakes to their maps?", { A: "to amuse the people who bought them", B: "to show that their work had been copied", C: "to make their maps look different from others", D: "to save the cost of checking every detail" }, "B", 6.5, ["gist", "trap"], "If the same mistake turned up on somebody else's map, there could be only one explanation.", "'It was not a joke' rules out A. Checking is expensive, but the mistakes were deliberate and were added to catch thieves.", "Questions 34–37 · Choose the correct letter, A, B, C or D."),
          mc(35, "What does the writer say about publishers' attitude to trap streets?", { A: "They say that false streets are always harmless.", B: "They admit that they copied the idea from rivals.", C: "They are unwilling to discuss them.", D: "They disagree about how harmful they are." }, "C", 7, ["para"], "publishers have rarely liked to talk about the practice, and most of those who have been asked about it have preferred to change the subject.", "'Rarely liked to talk' and 'preferred to change the subject' = unwilling to discuss them."),
          mc(36, "Why did the Agloe General Store have that name?", { A: "Its owners had found the name on a map.", B: "Its owners knew the men who had invented the name.", C: "The mapmakers had asked for the name to be used.", D: "The county had officially named the area Agloe." }, "A", 6.5, ["trap", "para"], "The people who built the store had seen the name on one of Lindberg's own maps, which were given away at Esso petrol stations, assumed that the place was real and named their shop after it.", "The county records only listed the store. The owners took the name from a map given away at petrol stations."),
          mc(37, "What is the writer's opinion of the evidence used by Ordnance Survey?", { A: "It was weaker than the evidence of a false street.", B: "It would have been hard to explain in court.", C: "It was better because it did not involve deceiving map users.", D: "It showed that the style of its maps was old-fashioned." }, "C", 7.5, ["opinion", "para"], "A map that contains lies, however small, has broken a promise to the person who uses it.", "The writer finds this proof 'far more satisfying' than a trap street, because a trap street is a lie to the user."),
          gap(38, "Digital maps combine information from a variety of ___, so mistakes can spread quickly.", "sources", [], 6.5, ["para"], "Yet digital maps are still put together from many different sources, and errors pass from one to another faster than ever before.", "'Put together from many different sources' = combine information from a variety of sources.", "Questions 38–40 · Complete the summary below. Choose ONE WORD ONLY from the text for each answer. — Maps today: Technology has not removed errors from maps."),
          gap(39, "However, because so many people use the same map, a ___ that drivers cannot find in the real world is likely to be reported within days.", "street", ["road"], 7, ["trap", "para"], "When millions of people carry the same map in their pockets, a street that is not there will be reported within days.", "'A street that is not there' = a street that drivers cannot find in the real world. The false town belongs to the 1930s story."),
          gap(40, "The false town of Agloe, in contrast, ___ for a very long time, since few people ever tried to find it.", "survived", [], 7.5, ["para"], "The false town survived for so long because hardly anyone went to look for it.", "'Hardly anyone went to look for it' = few people tried to find it. The missing verb is 'survived'.")
        ]
      }
    ]
  },

  /* ======================= WRITING (General Training) ======================= */
  schreiben: {
    minutes: 60,
    examinerNote: "Use the public IELTS Writing band descriptors and be strict, not generous. Task 1 is a General Training letter: judge Task Achievement on whether all three bullet points are covered and extended, whether the purpose is clear and whether the tone suits the reader (here a formal letter of complaint to a business: an aggressive or chatty tone is a weakness). Task 2 is an essay: judge Task Response on whether both questions (causes and solutions) are fully answered and whether the main ideas are well supported. A Task 1 text under 150 words or a Task 2 text under 250 words loses marks in TA/TR. Memorised phrases that are not linked to the task, and content that is off-topic, are penalised. Repeated errors in grammar, word choice or spelling limit LR and GRA even when the meaning is clear. Give whole bands only.",
    tasks: [
      { n: 1, kind: "text", minutes: 20, words: 150, register: "formal",
        rubric: [
          { k: "ta", name: "Task Achievement", tr: _("Görev: üç madde de var ve geliştirilmiş mi, amaç net mi, ton okura uygun mu"), steps: ST },
          { k: "cc", name: "Coherence and Cohesion", tr: _("Düzen: paragraflar, mantıklı sıra, bağlaçların doğru ve doğal kullanımı"), steps: ST },
          { k: "lr", name: "Lexical Resource", tr: _("Kelime: çeşitlilik, doğru kelime seçimi, yazım"), steps: ST },
          { k: "gra", name: "Grammatical Range and Accuracy", tr: _("Gramer: cümle yapılarının çeşitliliği ve hatasızlığı, noktalama"), steps: ST }
        ],
        situation: "A restaurant has recently opened on the street where you live. Since it opened, you and your neighbours have been disturbed by it in the evenings.",
        prompt: "Write a letter to the manager of the restaurant. In your letter:",
        points_list: ["describe the problem", "explain how it is affecting you and your neighbours", "suggest what the restaurant could do about it"],
        hint: "Write at least 150 words. You do NOT need to write any addresses. Begin your letter as follows: Dear Sir or Madam,",
        checks: [
          { re: "^\\s*dear\\b", t: _("Hitap (Dear Sir or Madam,)") },
          { re: "(yours faithfully|yours sincerely|kind regards)", t: _("Resmi kapanış (Yours faithfully)") },
          { re: "\\b(noise|noisy|loud|music|smell|rubbish|parking|parked|customers|deliver)", t: _("Madde 1: sorunun ne olduğu") },
          { re: "\\b(sleep|children|wake|woken|affect|tired|unable|disturb)", t: _("Madde 2: seni ve komşuları nasıl etkilediği") },
          { re: "\\b(suggest|could you|would it be possible|I would be grateful|perhaps you|propose|recommend)", t: _("Madde 3: çözüm önerisi (I would suggest / Would it be possible …)") }
        ] },
      { n: 2, kind: "text", minutes: 40, words: 250, weight: 2, register: "essay",
        rubric: [
          { k: "tr", name: "Task Response", tr: _("Görev: iki soru da (nedenler ve çözümler) cevaplanmış mı, fikirler desteklenmiş mi"), steps: ST },
          { k: "cc", name: "Coherence and Cohesion", tr: _("Düzen: paragraflar, mantıklı sıra, bağlaçların doğru ve doğal kullanımı"), steps: ST },
          { k: "lr", name: "Lexical Resource", tr: _("Kelime: çeşitlilik, doğru kelime seçimi, yazım"), steps: ST },
          { k: "gra", name: "Grammatical Range and Accuracy", tr: _("Gramer: cümle yapılarının çeşitliliği ve hatasızlığı, noktalama"), steps: ST }
        ],
        situation: "Write about the following topic:",
        prompt: "Many people who live in large cities say that they find it difficult to make new friends. What are the reasons for this? What can be done to help people in cities get to know one another? Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
        points_list: [],
        hint: "Write at least 250 words.",
        checks: [
          { re: "\\b(reason|reasons|cause|causes|because|due to|as a result of)\\b", t: _("Nedenler açıklanmış (One reason is …)") },
          { re: "\\b(solution|solutions|solve|tackle|could|should|one way)\\b", t: _("Çözümler önerilmiş (One way to … / … should …)") },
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
        situation: "The examiner asks you questions about yourself and two familiar topics: your neighbourhood, and reading.",
        task: "Answer each question in two or three sentences. Give a reason or an example; don't answer with one word.",
        hint: "Well, … I suppose … What I like most is … For instance, …",
        partnerPrompt: "You are an IELTS Speaking examiner conducting Part 1 of the test. Speak only English. Ask exactly ONE question per turn and nothing else: no feedback, no praise, no corrections, no comments on the answer (a brief 'Thank you.' or 'And …' is allowed). Follow this order: first say 'Good morning. My name is Claude. Can you tell me your full name, please?' Then ask whether they work or study, followed by two questions about their work or studies. Then say 'Let's talk about the area where you live.' and ask 4 questions on that topic, e.g. how long they have lived there, what they like about the area, whether they know many of their neighbours, and whether the area has changed in recent years. Then say 'Now let's move on to reading.' and ask 4 questions, e.g. what kinds of things they enjoy reading, whether they read more now or when they were a child, whether they prefer reading on paper or on a screen, and whether they have ever read the same book twice. Do not repeat a question that has already been asked. If the candidate goes off topic or gives a very long answer, simply move on to the next question. After all the questions, say exactly: 'Thank you. That is the end of Part 1.' and nothing else. Output only your turn, without names or quotation marks.",
        rubric: [
          { k: "fc", name: "Fluency and Coherence", tr: _("Akıcılık ve tutarlılık: cevabı uzatma, duraksamadan, mantıklı bağlantılarla konuşma"), steps: ST },
          { k: "lr", name: "Lexical Resource", tr: _("Kelime: çeşitlilik, doğru seçim, gerekince başka sözcükle anlatma"), steps: ST },
          { k: "gra", name: "Grammatical Range and Accuracy", tr: _("Gramer: yapı çeşitliliği ve hatasızlık"), steps: ST }
        ] },
      { n: 2, title: "Individual long turn", minutes: 4, mode: "solo",
        situation: "You will have one minute to prepare and make notes. Then talk about the topic for one to two minutes. The examiner will not interrupt you.",
        task: "Describe something you own that you have had for a long time. You should say:",
        list: ["what it is", "when and how you got it", "how often you use it or look at it", "and explain why you have kept it for so long."],
        hint: "I'd like to tell you about … I've had it since … It was given to me by … The reason I've never got rid of it is …",
        words: _("1 dakika not al, sonra 2 dakika konuş. 2 dakikalık konuşma yaklaşık 250–300 kelimedir."),
        rubric: [
          { k: "fc", name: "Fluency and Coherence", tr: _("Akıcılık ve tutarlılık: 2 dakika boyunca kesintisiz, düzenli anlatım"), steps: ST },
          { k: "lr", name: "Lexical Resource", tr: _("Kelime: çeşitlilik, doğru seçim, gerekince başka sözcükle anlatma"), steps: ST },
          { k: "gra", name: "Grammatical Range and Accuracy", tr: _("Gramer: geçmiş zamanlar dahil yapı çeşitliliği ve hatasızlık"), steps: ST }
        ] },
      { n: 3, title: "Discussion", minutes: 5, mode: "chat",
        partnerName: "Examiner (Claude)",
        situation: "The examiner asks you more general and abstract questions connected to the topic of Part 2: the things people own.",
        task: "Give your opinion, explain your reasons and compare situations. Longer, well-supported answers are expected here.",
        hint: "It depends on … One reason is that … On the other hand, … In my country, …",
        partnerPrompt: "You are an IELTS Speaking examiner conducting Part 3 of the test. The Part 2 topic was 'something you own that you have had for a long time'. Speak only English. Ask exactly ONE question per turn and nothing else: no feedback, no praise, no corrections. You may ask a short follow-up such as 'Why do you think that is?' or 'Can you give an example?' when the answer is short or vague. Begin with: 'We've been talking about something you have owned for a long time. I'd like to discuss with you some more general questions related to this.' and then your first question. Cover two themes with about three questions each. Theme 1, keeping things: what kinds of possessions people tend to keep for many years, why some people find it hard to throw things away, and whether older people value their possessions more than younger people do. Theme 2, buying things: whether people today buy more than they really need, whether products were made to last longer in the past, and how advertising affects what people think they need. Ask one question at a time, adapt the wording naturally and make the questions more abstract as you go. After about six main questions, say exactly: 'Thank you. That is the end of the Speaking test.' and nothing else. Output only your turn, without names or quotation marks.",
        rubric: [
          { k: "fc", name: "Fluency and Coherence", tr: _("Akıcılık ve tutarlılık: fikri geliştirme, gerekçe ve örnekle bağlama"), steps: ST },
          { k: "lr", name: "Lexical Resource", tr: _("Kelime: soyut konularda çeşitli ve doğru kelime"), steps: ST },
          { k: "gra", name: "Grammatical Range and Accuracy", tr: _("Gramer: karmaşık cümleler (koşul, karşılaştırma) ve hatasızlık"), steps: ST }
        ] }
    ]
  }
  });
})();
