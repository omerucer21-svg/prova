/* Prova · IELTS General Training · Deneme 1 — bu site için yazılmış özgün içerik, resmi sınav formatında (Cambridge/IDP/British Council materyali değildir). */
window.PROVA_SETS = window.PROVA_SETS || [];
window.PROVA_SETS.push({
  id: "en-gt-1",
  lang: "en",
  level: "GT",
  title: _("Deneme 1"),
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
      callum: { name: "Callum", g: "m" },
      annie: { name: "Annie Halloran", g: "f" },
      gareth: { name: "Gareth Doyle", g: "m" },
      maya: { name: "Maya", g: "f" },
      josh: { name: "Josh", g: "m" },
      pearce: { name: "Dr Pearce", g: "m2" },
      lec: { name: "Lecturer", g: "f" }
    },
    parts: [
      /* ---------- PART 1 · form completion ---------- */
      {
        n: 1, type: "gap", plays: 1, layout: "clips",
        intro: "Questions 1–10. Complete the form below. Write NO MORE THAN TWO WORDS AND/OR A NUMBER for each answer.",
        clips: [{
          title: "Riverside Allotments: plot application",
          lines: [
            { s: "nar", t: "Part 1. You will hear a woman phoning a community garden association about renting a garden plot. First, you have some time to look at questions 1 to 4.", pause: 20 },
            { s: "nar", t: "Now listen carefully and answer questions 1 to 4." },
            { s: "callum", t: "Good morning, Riverside Allotments Association, Callum speaking. How can I help?" },
            { s: "annie", t: "Oh, hello. I saw your notice in the library about garden plots, and I'd like to put my name down for one, if that's still possible." },
            { s: "callum", t: "It certainly is. We've got a few plots coming free in the spring, so I can take your details now and add you to the list. The waiting time at the moment is about four months, which is much better than last year, when it was nearly two years. Can I start with your name?" },
            { s: "annie", t: "Yes, it's Annie Halloran." },
            { s: "callum", t: "And how do you spell your surname?" },
            { s: "annie", t: "H, A, double L, O, R, A, N." },
            { s: "callum", t: "H, A, L, L, O, R, A, N. Lovely. And your address?" },
            { s: "annie", t: "It's forty-two Quarry Lane. That's in Westfield, just behind the old railway station." },
            { s: "callum", t: "Quarry, as in a stone quarry?" },
            { s: "annie", t: "That's right. Q, U, A, R, R, Y." },
            { s: "callum", t: "Got it. And the postcode?" },
            { s: "annie", t: "B, S, seven, four, Q, B. Oh no, sorry, it ends in Q, D, not Q, B. I always get that wrong." },
            { s: "callum", t: "So that's B, S, seven, four, Q, D. And what's the best number to reach you on?" },
            { s: "annie", t: "My mobile, which is oh seven seven double two, four nine one, three oh six." },
            { s: "callum", t: "And is there a good time to call? Our volunteers usually phone people in the evenings." },
            { s: "annie", t: "Well, I finish work at half past five, so any time after five thirty. Actually, no, I'm on the bus until about six, and it's really noisy, so could you say after six?" },
            { s: "callum", t: "After six p.m. I'll make a note of that." },
            { s: "nar", t: "Before you hear the rest of the conversation, you have some time to look at questions 5 to 10.", pause: 20 },
            { s: "nar", t: "Now listen and answer questions 5 to 10." },
            { s: "callum", t: "Now, the plots themselves. We have two sizes. A full plot is about two hundred and fifty square metres, and a half plot is, well, half that. Do you know which you'd prefer?" },
            { s: "annie", t: "I was originally thinking of a full plot, because my neighbour has one and grows an amazing amount. But to be honest, with my job and the children, I just don't have enough time to look after that much ground. So I'd better go for the half." },
            { s: "callum", t: "That's sensible. A lot of people take on a full plot and it's out of control by July. And what are you planning to grow? We ask because some parts of the site are better for certain crops." },
            { s: "annie", t: "Mainly soft fruit, I think. Strawberries, raspberries, maybe some gooseberries. The kids eat them faster than I can buy them. I'd like a few herbs too, but fruit is the main thing." },
            { s: "callum", t: "Then I'll note that you'd like a sunny plot. The ones near the river get a lot of shade from the trees. Have you done any gardening before? It isn't a requirement, it just helps us decide whether to give you a mentor." },
            { s: "annie", t: "Not on my own. But I worked at a garden centre for two summers when I was a student, so I know a bit about plants. I wouldn't say no to a mentor, though." },
            { s: "callum", t: "I'll put you down for one. Now, the fees. For a full plot it's sixty-four pounds a year, and a half plot is thirty-seven." },
            { s: "annie", t: "Is there any reduction? I think I read something about discounts on your website." },
            { s: "callum", t: "There's ten pounds off for students and for people over sixty-five, but I'm guessing that doesn't apply to you." },
            { s: "annie", t: "Sadly not, on either count." },
            { s: "callum", t: "There's also a deposit of fifteen pounds for the gate key, but you get that back when you leave, and you pay it separately when you collect the key." },
            { s: "annie", t: "That's fine. And is there anything else I need to do before I can start?" },
            { s: "callum", t: "Yes, you'll need to come to a short induction session on a Saturday morning. We show you round and go over the rules. No bonfires, no keeping chickens, that sort of thing." },
            { s: "annie", t: "What do I need to bring? My passport?" },
            { s: "callum", t: "No, we don't need photo ID. What we do need is proof that you live in the area, because the plots are only for local residents. So a recent utility bill is best. We don't accept bank statements any more, I'm afraid, because people kept bringing ones with an old address on them." },
            { s: "annie", t: "Fine, I'll dig one out." },
            { s: "callum", t: "Great. You'll get an email within a week with the induction dates. Thanks for calling, Ms Halloran." },
            { s: "annie", t: "Thank you. Bye." },
            { s: "nar", t: "That is the end of Part 1." }
          ],
          items: [
            { n: 1, pre: "RIVERSIDE ALLOTMENTS · Application form", q: "Surname: ___", a: "Halloran", accept: ["Halloran"], band: 5, tags: ["detail"],
              ev: "H, A, double L, O, R, A, N.", why: "Spelling questions test letter names and 'double'. Double L means two Ls: H-A-L-L-O-R-A-N." },
            { n: 2, q: "Address: 42 ___ Lane, Westfield", a: "Quarry", accept: ["Quarry"], band: 5, tags: ["detail"],
              ev: "It's forty-two Quarry Lane.", why: "The street name is spelled out: Q-U-A-R-R-Y. 'Westfield' is the area, which is already given on the form." },
            { n: 3, q: "Postcode: ___", a: "BS7 4QD", accept: ["BS7 4QD", "BS74QD"], band: 5.5, tags: ["detail", "trap"],
              ev: "Oh no, sorry, it ends in Q, D, not Q, B.", why: "She first says QB at the end, then corrects herself to QD. In IELTS the corrected information is the answer." },
            { n: 4, q: "Best time to phone: after ___ p.m.", a: "6", accept: ["6", "six", "6.00", "6:00", "6pm", "6 pm", "6 p.m."], band: 6, tags: ["time", "trap"],
              ev: "I'm on the bus until about six, and it's really noisy, so could you say after six?", why: "Half past five is when she finishes work, but she changes her answer to after six because she is on a noisy bus until then." },
            { n: 5, pre: "Plot", q: "Size wanted: ___ plot", a: "half", accept: ["half", "half size", "half-size"], band: 5.5, tags: ["trap"],
              ev: "So I'd better go for the half.", why: "She first thought about a full plot (like her neighbour's) but chooses the half plot in the end." },
            { n: 6, q: "Reason for choice: lack of ___", a: "time", accept: ["time"], band: 6, tags: ["para"],
              ev: "I just don't have enough time to look after that much ground.", why: "'Lack of time' paraphrases 'I don't have enough time'." },
            { n: 7, q: "Plans to grow mainly: ___", a: "soft fruit", accept: ["soft fruit", "soft fruits", "fruit", "fruits"], band: 5.5, tags: ["detail"],
              ev: "Mainly soft fruit, I think.", why: "Herbs are mentioned, but only as an extra: 'fruit is the main thing'." },
            { n: 8, q: "Experience: worked at a ___ for two summers", a: "garden centre", accept: ["garden centre", "garden center"], band: 6, tags: ["detail"],
              ev: "But I worked at a garden centre for two summers when I was a student, so I know a bit about plants.", why: "Both British (centre) and American (center) spellings are accepted in IELTS, but the spelling must be correct." },
            { n: 9, pre: "Costs and next steps", q: "Annual fee: £___", a: "37", accept: ["37", "37.00", "£37", "thirty-seven", "thirty seven"], band: 6.5, tags: ["detail", "trap"],
              ev: "For a full plot it's sixty-four pounds a year, and a half plot is thirty-seven.", why: "She chose a half plot, so the fee is £37. £64 is the full plot, the £10 discount does not apply to her, and the £15 key deposit is paid separately." },
            { n: 10, q: "Bring to induction: a recent ___ as proof of address", a: "utility bill", accept: ["utility bill"], band: 6.5, tags: ["trap", "neg"],
              ev: "So a recent utility bill is best.", why: "A passport is not needed and bank statements are no longer accepted. Only a utility bill fits." }
          ]
        }]
      },

      /* ---------- PART 2 · multiple choice + matching ---------- */
      {
        n: 2, type: "abc", plays: 1, layout: "clips",
        intro: "Questions 11–20. You will hear a volunteer coordinator talking to new volunteers at a wetland nature reserve.",
        list: { title: "Questions 16–20 · Which task will volunteers do in each area? Choose FIVE answers from the box, A–G.",
          items: [["A", "counting birds"], ["B", "repairing fences"], ["C", "greeting school groups"], ["D", "clearing paths"], ["E", "recording visitor numbers"], ["F", "selling memberships"], ["G", "picking fruit"]] },
        clips: [{
          title: "Millbrook Wetland Centre: volunteer briefing",
          lines: [
            { s: "nar", t: "Part 2. You will hear a volunteer coordinator talking to a group of new volunteers at a wetland nature reserve. First, you have some time to look at questions 11 to 15.", pause: 20 },
            { s: "nar", t: "Now listen carefully and answer questions 11 to 15." },
            { s: "gareth", t: "Good morning, everyone, and welcome to Millbrook Wetland Centre. My name's Gareth Doyle, and I coordinate the volunteer programme here. Thank you all for giving up your Saturday morning. Before we go out on the reserve, I want to give you a bit of background and explain where you'll be working." },
            { s: "gareth", t: "As some of you know, the centre was closed for most of last year. People often assume that was because we'd run out of money, and it's true that funding is always tight, but that wasn't the reason. In February the river burst its banks twice in three weeks, and the water lifted whole sections of the wooden boardwalks off their supports. It simply wasn't safe for visitors until they'd been rebuilt. We'd also planned to build two new bird hides last year, but that's been postponed until we can raise the money. The good news is that the new boardwalks are raised half a metre higher, so we should be fine in future." },
            { s: "gareth", t: "Now, about your time commitment. In the past we asked volunteers to give us one weekend a month, but people forgot which weekend they were on, and we'd end up with ten people one Saturday and nobody the next. A few people suggested doing full days in the school holidays instead, but that left us short for the rest of the year. So what we ask now is a minimum of four hours a week, which you can split across any days that suit you. Most people come for one morning." },
            { s: "gareth", t: "Everyone has to do the training, even if you've volunteered at other reserves. It's two half-days, and you'll do the first one next week. In previous years the sessions were led by our longest-serving volunteers, and they'll still be around to help you. We did consider moving the training online, but we felt you learn far more out on the reserve itself. What's different this year is that the second session is a proper first-aid course, run by an outside trainer, and at the end you'll get a certificate that's valid for three years. A few people have told us that certificate actually helped them get paid jobs." },
            { s: "gareth", t: "We also ask volunteers to pass on any comments from visitors. You might expect the biggest complaint to be about the car park charges, but most people are happy to pay three pounds when they know it goes towards conservation. The café prices get the odd grumble too. What we hear again and again is that people can't find their way around. They set off for the heron hide and end up back at the car park. We're putting in new signposts this spring, but until then, please be ready to give directions." },
            { s: "gareth", t: "Quite a few of you asked about bringing your children along. For insurance reasons, children under twelve can't take part in volunteer work at all, I'm afraid, even with a parent. They also can't wait in the visitor centre while you work, because the staff there are far too busy to look after them. If your son or daughter is twelve or older, though, they're very welcome, as long as you're working alongside them. They don't need to register separately. Just tell the duty manager when you arrive." },
            { s: "nar", t: "Before you hear the rest of the talk, you have some time to look at questions 16 to 20.", pause: 20 },
            { s: "nar", t: "Now listen and answer questions 16 to 20." },
            { s: "gareth", t: "Right, let me tell you what you'll be doing in each part of the reserve. Let's start with the reed beds, which you'll see on your left as we go out. Reeds grow incredibly fast, and they keep spreading onto the footpaths, so most of your time there will be spent cutting them back to keep the paths clear. You won't need to count birds there. That's done by our specialist survey team." },
            { s: "gareth", t: "Then there's the visitor centre itself. You might think you'd be greeting school groups there, but schools actually arrive at the education barn round the back, and our education staff look after them. In the centre, the main job is talking to visitors about membership and signing them up. Every new member really does make a difference to us." },
            { s: "gareth", t: "Next to the visitor centre is the old orchard. We have about forty apple and pear trees. People often expect to be picking fruit in the autumn, and we'd love you to, but in fact the harvest is done by a local cider company in exchange for a donation. What we need from you there is help with the fences, because deer keep getting in and stripping the bark off the young trees, so there's always a fence that needs mending." },
            { s: "gareth", t: "Out on the lake there are four bird hides. These are the wooden shelters where visitors sit and watch the birds. If you're on hide duty, you'll be doing the weekly count of ducks and geese, using the record sheets we keep in each hide. It sounds simple, but you'll need some practice telling a few of the species apart." },
            { s: "gareth", t: "And finally, the main entrance by the car park. We used to have a volunteer there selling tickets, but entry is now free, so that's no longer needed. Instead, we'd like someone on the gate at busy times with a hand-held counter, keeping track of how many people come in. We need those figures for our funding applications, so it's more important than it sounds. Okay, that's the overview. Let's get our boots on and go and have a look." },
            { s: "nar", t: "That is the end of Part 2." }
          ],
          items: [
            { n: 11, pre: "Questions 11–15 · Choose the correct letter, A, B or C.", q: "Why was the centre closed last year?", o: { A: "Flooding damaged the walkways.", B: "Funding for the centre was withdrawn.", C: "New bird hides were being built." }, a: "A", band: 5.5, tags: ["trap", "para"],
              ev: "In February the river burst its banks twice in three weeks, and the water lifted whole sections of the wooden boardwalks off their supports.", why: "People assume it was money, 'but that wasn't the reason'. The new hides were postponed, not built. The river flooded and damaged the boardwalks (walkways)." },
            { n: 12, q: "What are volunteers now asked to give?", o: { A: "one weekend every month", B: "at least four hours every week", C: "one full day during school holidays" }, a: "B", band: 5.5, tags: ["change"],
              ev: "So what we ask now is a minimum of four hours a week, which you can split across any days that suit you.", why: "One weekend a month was the old system, and full days in the school holidays were rejected. 'Now' introduces the current rule: a minimum of four hours a week." },
            { n: 13, q: "What is new about the training this year?", o: { A: "It is delivered online.", B: "It leads to a first-aid qualification.", C: "It is led by experienced volunteers." }, a: "B", band: 6.5, tags: ["trap", "para"],
              ev: "What's different this year is that the second session is a proper first-aid course, run by an outside trainer, and at the end you'll get a certificate that's valid for three years.", why: "Online training was considered but rejected, and experienced volunteers led the sessions in previous years. The new element is the first-aid certificate." },
            { n: 14, q: "According to the speaker, visitors most often complain about", o: { A: "the cost of parking.", B: "the prices in the café.", C: "finding their way around." }, a: "C", band: 6, tags: ["trap", "para"],
              ev: "What we hear again and again is that people can't find their way around.", why: "Parking is what you might expect, but most people are happy to pay. Café prices get only 'the odd grumble'. 'Again and again' signals the most common complaint." },
            { n: 15, q: "Volunteers may bring their children if the children", o: { A: "are aged twelve or over.", B: "have registered in advance.", C: "stay in the visitor centre." }, a: "A", band: 6, tags: ["neg"],
              ev: "If your son or daughter is twelve or older, though, they're very welcome, as long as you're working alongside them.", why: "Children do not need to register separately, and they cannot wait in the visitor centre. Only the age condition is correct." },
            { n: 16, type: "list", q: "the reed beds", a: "D", band: 6, tags: ["trap", "para"],
              ev: "so most of your time there will be spent cutting them back to keep the paths clear", why: "Cutting back reeds to keep the paths clear = clearing paths. Counting birds there is done by the survey team, not volunteers." },
            { n: 17, type: "list", q: "the visitor centre", a: "F", band: 6.5, tags: ["trap"],
              ev: "In the centre, the main job is talking to visitors about membership and signing them up.", why: "School groups go to the education barn, not the visitor centre. Signing up members = selling memberships." },
            { n: 18, type: "list", q: "the orchard", a: "B", band: 6.5, tags: ["trap", "para"],
              ev: "What we need from you there is help with the fences, because deer keep getting in", why: "The fruit is picked by a cider company, not volunteers. Mending fences = repairing fences." },
            { n: 19, type: "list", q: "the bird hides", a: "A", band: 5.5, tags: ["para"],
              ev: "If you're on hide duty, you'll be doing the weekly count of ducks and geese", why: "A weekly count of ducks and geese = counting birds." },
            { n: 20, type: "list", q: "the main entrance", a: "E", band: 7, tags: ["trap", "para"],
              ev: "Instead, we'd like someone on the gate at busy times with a hand-held counter, keeping track of how many people come in.", why: "Selling tickets is no longer needed because entry is free. Keeping track of how many people come in = recording visitor numbers." }
          ]
        }]
      },

      /* ---------- PART 3 · multiple choice + matching ---------- */
      {
        n: 3, type: "abc", plays: 1, layout: "clips",
        intro: "Questions 21–30. You will hear two students, Maya and Josh, talking to their tutor about a research project on food waste.",
        list: { title: "Questions 26–30 · What do they decide to do with each section of the presentation? Choose FIVE answers from the box, A–F.",
          items: [["A", "shorten it"], ["B", "add a chart"], ["C", "move it to the end"], ["D", "remove it"], ["E", "let Maya present it"], ["F", "keep it unchanged"]] },
        clips: [{
          title: "Tutorial: food waste project",
          lines: [
            { s: "nar", t: "Part 3. You will hear two students, Maya and Josh, talking to their tutor, Dr Pearce, about a research project on food waste. First, you have some time to look at questions 21 to 25.", pause: 20 },
            { s: "nar", t: "Now listen carefully and answer questions 21 to 25." },
            { s: "pearce", t: "Come in, both of you. So, you're presenting your food waste project to the seminar group next Thursday. How's it going?" },
            { s: "maya", t: "Pretty well, I think. We've finished collecting the data, and we've got a first draft of the slides." },
            { s: "pearce", t: "Good. Remind me what you actually did." },
            { s: "josh", t: "We looked at the main canteen on campus. For five days we weighed the food that came back on plates at lunch and in the evening, and we also ran a survey and interviewed some of the kitchen staff." },
            { s: "pearce", t: "And what came out of it? Anything unexpected?" },
            { s: "maya", t: "Well, the reasons people gave in the survey were pretty much what we'd predicted. Mostly that the portions were too big. And we thought the evening meal would be the worst, because there's less choice then. But it was lunchtime that was the problem. The amount left on plates at lunch was nearly double the evening figure. We really didn't see that coming." },
            { s: "josh", t: "And it's not that people are avoiding the canteen. It's busier than ever." },
            { s: "pearce", t: "Interesting. Now, your survey. I remember you were going to hand out paper questionnaires in the canteen." },
            { s: "josh", t: "That was the plan, but hardly anyone filled them in. After two days we had about twenty, out of hundreds of people. Students just didn't want to stop while they were eating. And it wasn't the questions. There were only six of them." },
            { s: "maya", t: "The canteen manager was actually really helpful. She let us put a link on the screens by the tills, so we switched to an online version, and we got nearly three hundred responses." },
            { s: "pearce", t: "That's a much more respectable number. And you interviewed the head chef, I think?" },
            { s: "maya", t: "Yes, and in a way that was the most useful part. We'd assumed the portions were just big to keep students happy. But she explained that portion sizes are fixed by the catering company's contract, so the kitchen can't change them even if they want to. She's very aware of the waste. It really frustrates her." },
            { s: "pearce", t: "That's exactly the kind of thing that makes a project stand out. Your measurements tell you how much is wasted, but that interview tells you why it happens. Don't lose that in the presentation." },
            { s: "pearce", t: "Now, every project has weaknesses, and the seminar group will spot them, so it's better if you mention them yourselves. What would you say is the biggest one?" },
            { s: "maya", t: "Someone might say the chef interview wasn't anonymous, but she was happy to be quoted by name, so I don't think that's an issue." },
            { s: "josh", t: "Then probably that most of our survey respondents were first-years. First-years eat in the canteen much more than older students." },
            { s: "maya", t: "But that actually reflects who uses the canteen, doesn't it? I don't think that's a real problem. What worries me is that we only measured for one week, and it was the week before exams. People's eating habits might be completely different then." },
            { s: "josh", t: "Hmm, yes, that's fair. Okay, the time period, then." },
            { s: "pearce", t: "I'd agree. Say that clearly, and suggest repeating the study over a full term." },
            { s: "josh", t: "For the recommendations, we were thinking of suggesting fewer dishes on the menu." },
            { s: "pearce", t: "Possibly, but there isn't much evidence that the size of a menu makes a difference. Have you come across pay-by-weight canteens?" },
            { s: "maya", t: "Where you pay according to how much food you take? I think I've heard of it." },
            { s: "pearce", t: "Several universities in Scandinavia use it, and the early results on waste look promising. I'd like you to look into how it works in practice before Thursday. Even a few lines would strengthen your recommendations. Composting is worth a mention too, but it only deals with waste after it's been created, so it's less relevant to your argument." },
            { s: "nar", t: "Before you hear the rest of the discussion, you have some time to look at questions 26 to 30.", pause: 20 },
            { s: "nar", t: "Now listen and answer questions 26 to 30." },
            { s: "pearce", t: "Now let's go through the structure of the presentation. You've got five sections, haven't you?" },
            { s: "maya", t: "Yes. The introduction, the survey method, the interview findings, a comparison with other universities, and the recommendations." },
            { s: "pearce", t: "How long is the introduction at the moment?" },
            { s: "josh", t: "About four minutes. We explain the global figures on food waste and then narrow it down to universities." },
            { s: "pearce", t: "That's far too long for a fifteen-minute slot. The global figures are interesting, but the group has heard them before. Keep the introduction, but cut it down to a minute at most." },
            { s: "maya", t: "Okay. What about the survey method? We thought we might need to explain the switch from paper to online in more detail, maybe with a chart of the response rates." },
            { s: "pearce", t: "No, I think that section is fine as it is. It's clear and it's short. Leave it alone." },
            { s: "josh", t: "The interview findings. At the moment I present that part, but Maya did the interview, so..." },
            { s: "maya", t: "I don't mind either way." },
            { s: "pearce", t: "I'd let Maya do it. When you describe a conversation you had yourself, it comes across much more naturally." },
            { s: "josh", t: "Then there's the comparison with other universities. We were going to move it to the end, after the recommendations." },
            { s: "pearce", t: "Where did those figures come from?" },
            { s: "maya", t: "Mostly from university websites and a couple of news articles. They don't all measure waste in the same way." },
            { s: "pearce", t: "Then I'd take that section out completely. You can't compare figures that were collected in different ways, and someone in the group will point that out." },
            { s: "josh", t: "And the recommendations?" },
            { s: "pearce", t: "They're good, but at the moment they're just a list of bullet points. You mentioned what the wasted food costs the catering company. Show that visually. A simple chart of how much money the waste represents over a year would make a strong ending." },
            { s: "maya", t: "Great, thank you. We'll make those changes and send you the slides by Tuesday." },
            { s: "nar", t: "That is the end of Part 3." }
          ],
          items: [
            { n: 21, pre: "Questions 21–25 · Choose the correct letter, A, B or C.", q: "What surprised the students about their results?", o: { A: "how few students used the canteen", B: "how much more food was wasted at lunch than in the evening", C: "the reasons students gave for leaving food" }, a: "B", band: 6, tags: ["trap"],
              ev: "The amount left on plates at lunch was nearly double the evening figure. We really didn't see that coming.", why: "The survey reasons were 'pretty much what we'd predicted', and the canteen is 'busier than ever'. 'We really didn't see that coming' refers to the lunchtime figure." },
            { n: 22, q: "Why did the students change their survey method?", o: { A: "The canteen manager would not allow paper forms.", B: "Too few people completed the paper version.", C: "Their questions took too long to answer." }, a: "B", band: 6, tags: ["trap", "para"],
              ev: "That was the plan, but hardly anyone filled them in.", why: "The manager was helpful, and the questionnaire had only six questions. The problem was the low response: about twenty forms out of hundreds of people." },
            { n: 23, q: "Dr Pearce thinks the interview with the chef was valuable because it", o: { A: "provided more accurate figures.", B: "showed the kitchen would accept changes.", C: "explained a cause of the problem." }, a: "C", band: 7, tags: ["opinion", "para"],
              ev: "Your measurements tell you how much is wasted, but that interview tells you why it happens.", why: "'Tells you why it happens' = explains a cause. The figures came from the measurements, and the chef said the kitchen cannot change portion sizes." },
            { n: 24, q: "What do the students agree is the main weakness of their data?", o: { A: "It was collected over a short period.", B: "Most survey responses came from first-year students.", C: "The kitchen staff were not interviewed anonymously." }, a: "A", band: 7, tags: ["opinion", "change"],
              ev: "Hmm, yes, that's fair. Okay, the time period, then.", why: "Maya says the chef being named is not an issue, and that the first-year sample reflects who uses the canteen. Josh agrees: the main weakness is the one-week period." },
            { n: 25, q: "Dr Pearce asks the students to find out more about", o: { A: "composting food waste.", B: "reducing the number of dishes on the menu.", C: "a system where customers pay by weight." }, a: "C", band: 6.5, tags: ["trap"],
              ev: "I'd like you to look into how it works in practice before Thursday.", why: "'It' refers to pay-by-weight canteens. He doubts the menu idea and says composting is less relevant to their argument." },
            { n: 26, type: "list", q: "Introduction", a: "A", band: 6.5, tags: ["para"],
              ev: "Keep the introduction, but cut it down to a minute at most.", why: "The introduction stays but goes from four minutes to one: it is shortened." },
            { n: 27, type: "list", q: "Survey method", a: "F", band: 7, tags: ["trap", "change"],
              ev: "No, I think that section is fine as it is. It's clear and it's short. Leave it alone.", why: "Maya suggests adding a chart, but Dr Pearce rejects the idea. The section stays as it is." },
            { n: 28, type: "list", q: "Interview findings", a: "E", band: 6.5, tags: ["who"],
              ev: "I'd let Maya do it.", why: "Josh presents this part at the moment, but Maya did the interview, so she will present it." },
            { n: 29, type: "list", q: "Comparison with other universities", a: "D", band: 7.5, tags: ["trap", "change"],
              ev: "Then I'd take that section out completely.", why: "Moving it to the end was the students' original plan. Because the figures were collected in different ways, Dr Pearce says to remove the section." },
            { n: 30, type: "list", q: "Recommendations", a: "B", band: 7, tags: ["para"],
              ev: "A simple chart of how much money the waste represents over a year would make a strong ending.", why: "The recommendations are 'just a list of bullet points', so they will add a chart showing the cost of the waste." }
          ]
        }]
      },

      /* ---------- PART 4 · note completion ---------- */
      {
        n: 4, type: "gap", plays: 1, layout: "clips",
        intro: "Questions 31–40. Complete the notes below. Write ONE WORD ONLY for each answer.",
        clips: [{
          title: "Lecture: storing ice before refrigeration",
          lines: [
            { s: "nar", t: "Part 4. You will hear part of a lecture about the history of storing ice. You now have some time to look at questions 31 to 40.", pause: 30 },
            { s: "nar", t: "Now listen carefully and answer questions 31 to 40." },
            { s: "lec", t: "Good afternoon. Today, in our series on everyday technologies, I want to look at something we take entirely for granted, and that's cold. Before refrigeration, how did people keep things cold, or have ice for their drinks in the middle of summer? The answer, for the wealthy at least, was the ice house." },
            { s: "lec", t: "Ice houses have a long history. There are records of ice pits in China and Persia going back thousands of years. But I'm going to focus on Britain in the eighteenth and nineteenth centuries, when they were at their most popular. At that time, ice houses were found almost exclusively on large country estates. They were expensive to build and expensive to fill, so they were really a symbol of wealth, a bit like a private swimming pool today. You wouldn't find one on an ordinary farm, and even in the cities they were rare until commercial ice stores appeared later in the period." },
            { s: "lec", t: "So what did a typical ice house look like? From the outside, often not very much. Sometimes it was just a grassy mound with a door in one side. People tend to imagine a cellar under the main house, but most were built some distance away, close to the lake or pond the ice came from. Inside, the storage chamber was usually shaped like an egg, with the narrow end at the bottom. This shape was very effective. As the ice melted, the remaining ice slid downwards and stayed tightly packed together, so less of its surface was exposed to the warmer air." },
            { s: "lec", t: "The chamber was built mostly underground, because the temperature a few metres below the surface stays fairly constant all year round, whatever the weather is doing above. And one feature was absolutely essential, and that was a drain at the very bottom. If meltwater collected around the ice, it would speed up the melting dramatically, so it had to be carried away." },
            { s: "lec", t: "Filling the ice house was a winter job. On the coldest days, estate workers would break the ice on the lake, drag it out and carry it to the ice house, where it was crushed and pressed down hard. To insulate it, the ice was packed in layers of straw. You will sometimes read that sawdust was used, and it was, but mainly in the ice trade, as we'll see. On the estates, straw was cheap and close at hand. With careful packing, a full ice house could keep ice for up to two years." },
            { s: "lec", t: "And what was all this ice for? Not mainly for preserving food, which is what people tend to assume. Meat and fish were usually salted or smoked. The ice was a luxury. It was used to chill wine, and above all, to make frozen desserts, which were extremely fashionable at dinner parties. Serving guests something frozen in the middle of July was a way of showing off." },
            { s: "lec", t: "Now, the second part of the story is the ice trade, which turned ice from a luxury into something much more widely available. The key figure here is an American, Frederic Tudor, from Boston. In eighteen oh five he had the idea of cutting ice from the frozen ponds of New England and shipping it to the Caribbean, and in eighteen oh six he sent his first cargo, to the island of Martinique. His friends thought he was mad, and that first voyage was not a success. The ice did arrive, but most of it melted before he could sell it, partly because there was no storage for it anywhere on the island." },
            { s: "lec", t: "Tudor learned from this. He built storage houses at the ports he sold to, and he experimented with ways of insulating the ships. The material that finally made the trade work was sawdust. It kept the ice cold surprisingly well, and it cost almost nothing, because it was a waste product from the timber mills of Maine. The mills were glad to get rid of it. With sawdust, Tudor's ships could go as far as India, and by the eighteen thirties he was sending ice to Calcutta, a voyage of about four months." },
            { s: "lec", t: "Britain joined the trade later in the nineteenth century, but it didn't buy ice from America for long. Most of the ice sold in British cities came from Norway, where it was cut from lakes and shipped across the North Sea. By the eighteen nineties, hundreds of thousands of tonnes were arriving at British ports every year." },
            { s: "lec", t: "Of course, the whole industry was eventually wiped out by mechanical refrigeration in the early twentieth century, and most ice houses were simply abandoned. But many survive, and a few have been restored, so if you visit an old country house, look out for that strange grassy mound near the lake. Next week, we'll look at how the first refrigerators actually worked." },
            { s: "nar", t: "That is the end of the Listening test." }
          ],
          items: [
            { n: 31, pre: "Ice houses in Britain, 18th–19th centuries", q: "Found mainly on large country ___", a: "estates", accept: ["estates"], band: 6, tags: ["detail"],
              ev: "At that time, ice houses were found almost exclusively on large country estates.", why: "'Almost exclusively' = mainly. The noun must be plural to fit 'found mainly on large country ___'." },
            { n: 32, q: "Shape of the storage chamber: ___", a: "egg", accept: ["egg", "egg-shaped"], band: 6, tags: ["detail"],
              ev: "Inside, the storage chamber was usually shaped like an egg, with the narrow end at the bottom.", why: "'Shaped like an egg' gives the shape. 'Egg-shaped' is also accepted as one word." },
            { n: 33, q: "Built mostly ___, where the temperature stays constant", a: "underground", accept: ["underground"], band: 6.5, tags: ["para"],
              ev: "The chamber was built mostly underground, because the temperature a few metres below the surface stays fairly constant all year round", why: "'Underground' is followed by the reason for it, which the note paraphrases as 'the temperature stays constant'." },
            { n: 34, q: "A ___ at the bottom removed meltwater", a: "drain", accept: ["drain"], band: 6.5, tags: ["para"],
              ev: "And one feature was absolutely essential, and that was a drain at the very bottom.", why: "Meltwater 'had to be carried away' = removed. The feature that did this was a drain." },
            { n: 35, pre: "Filling and use", q: "Ice was packed in layers of ___", a: "straw", accept: ["straw"], band: 7, tags: ["trap"],
              ev: "To insulate it, the ice was packed in layers of straw.", why: "Sawdust is mentioned straight afterwards as a trap: it was used mainly in the ice trade, not in estate ice houses." },
            { n: 36, q: "Used mainly to make frozen ___ for dinner parties", a: "desserts", accept: ["desserts", "dessert"], band: 7, tags: ["trap", "neg"],
              ev: "It was used to chill wine, and above all, to make frozen desserts, which were extremely fashionable at dinner parties.", why: "It was 'not mainly for preserving food'. 'Above all' marks the main use: frozen desserts. Wine fits the first use, not 'frozen ___'." },
            { n: 37, pre: "The ice trade", q: "Tudor's first cargo, 1806: most of the ice melted, partly because there was no ___ on the island", a: "storage", accept: ["storage"], band: 7, tags: ["para"],
              ev: "partly because there was no storage for it anywhere on the island", why: "The note gives the result (the ice melted); you need the reason: there was no storage for it on the island." },
            { n: 38, q: "Ships were insulated with ___", a: "sawdust", accept: ["sawdust"], band: 6.5, tags: ["detail"],
              ev: "The material that finally made the trade work was sawdust.", why: "Sawdust was the insulation for ships; straw was used in estate ice houses." },
            { n: 39, q: "By the 1830s, ice was being shipped to the city of ___", a: "Calcutta", accept: ["Calcutta", "Kolkata"], band: 7.5, tags: ["detail", "place"],
              ev: "by the eighteen thirties he was sending ice to Calcutta", why: "India is mentioned first, but the note asks for a city: Calcutta (today Kolkata)." },
            { n: 40, q: "Most ice sold in British cities came from ___", a: "Norway", accept: ["Norway"], band: 7, tags: ["trap", "neg"],
              ev: "Most of the ice sold in British cities came from Norway, where it was cut from lakes and shipped across the North Sea.", why: "Britain 'didn't buy ice from America for long', so America is a trap. Most of it came from Norway." }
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
        list: { title: "Questions 1–6 · Which course, A–E, matches each statement? NB You may use any letter more than once.",
          items: [["A", "Watercolour for Beginners"], ["B", "Portuguese for Travellers"], ["C", "Bicycle Maintenance"], ["D", "Bread at Home"], ["E", "Smartphone Photography"]] },
        texts: [
          {
            title: "Harbourside Adult Learning Centre · Spring evening and weekend courses",
            forItems: [1, 2, 3, 4, 5, 6],
            body: [
              "A  Watercolour for Beginners. Tuesdays, 7–9 p.m., eight weeks, £96. Learn how to mix colours, paint skies and water, and build up a picture in layers. No previous experience is needed. Paints, brushes and paper are provided for the first session only; after that, you will need your own materials, which cost about £25 from the centre shop. At the end of the course, a selection of students' paintings will be hung in the centre's café for a month, where they can be seen by anyone who visits.",
              "B  Portuguese for Travellers. Thursdays, 6.30–8 p.m., ten weeks, £110. Planning a trip to Portugal or Brazil? This lively course concentrates on the language you will need in hotels, restaurants, shops and on public transport. Please note that this is not a course for complete beginners: you should already be able to greet people, count to a hundred and ask simple questions. If you are not sure whether your level is right, our tutor can give you a short assessment by telephone. The course book (£18) is not included in the fee.",
              "C  Bicycle Maintenance. Saturdays, 10 a.m.–12.30 p.m., four weeks, £48. Stop paying for simple repairs. You will learn how to fix a puncture, adjust your brakes and gears, and look after your chain. Sessions take place in our ground-floor workshop, so the course goes ahead whatever the weather. You must bring your own bicycle to every session, as we are not able to provide bikes for practice. Tools are provided, but you will need to buy any spare parts you use, such as inner tubes and brake pads. There are no reductions on this course.",
              "D  Bread at Home. Mondays, 6–9 p.m., five weeks, £85. From a simple white loaf to sourdough and flatbreads, discover how easy it is to bake good bread in an ordinary kitchen. Complete beginners are welcome. The fee covers all the flour and other ingredients you will use, and you take home everything you bake. Aprons are provided. Unfortunately, this course is not suitable for anyone who needs to avoid gluten.",
              "E  Smartphone Photography. Wednesdays, 7–8.30 p.m., six weeks, £60 (£50 for members of the Harbourside Camera Club). Your phone can take far better pictures than you think. Learn about light, composition and simple editing. Three of the six sessions are held outdoors around the harbour and the old town, so dress for the weather. Any smartphone with a camera is fine; if you don't have one, the centre can lend you one for the course. In the final session, a professional photographer will give each student individual feedback on five of their pictures."
            ]
          },
          {
            title: "Kenmore Leisure Centre · Swimming pool: information for new members",
            forItems: [7, 8, 9, 10, 11, 12, 13, 14],
            body: [
              "Opening times. The main pool is open from 6.30 a.m. to 9.30 p.m. on weekdays and from 8 a.m. to 6 p.m. at weekends and on public holidays. From Monday to Friday, the pool is divided into lanes between 6.30 and 9 a.m. During this time, please use the slow, medium or fast lane according to the speed at which you swim. The learner pool is used for swimming lessons until 4 p.m. every day and is open to families after that.",
              "Booking. Members do not need to book a swim, except on Saturday and Sunday mornings, when numbers are limited. Places for these sessions must be reserved through the members' app, no more than 48 hours in advance. If you cannot attend a session you have booked, please cancel it so that another member can use the place. Members who fail to turn up for a booked session three times in one month will not be able to book weekend sessions during the following month.",
              "Children. Children under eight must be accompanied in the water by an adult aged 16 or over, and each adult may take a maximum of two children under eight into the water. Children aged eight and over may swim without an adult in the water, as long as a responsible adult stays in the spectators' gallery throughout the session.",
              "What to bring. Swimming caps are not compulsory, but anyone with long hair is asked to tie it back. Lockers in the changing rooms take a £1 coin, which you get back when you open the locker again. If you forget your towel, you can hire one from reception for £2.",
              "Lost property. Items left at the centre are kept at reception for 14 days. After that, clothing is given to a local charity shop, and valuables such as phones and jewellery are handed in to the police."
            ]
          }
        ],
        items: [
          { n: 1, type: "list", q: "requires participants to have some knowledge of the subject before they start", a: "B", band: 5, tags: ["para", "neg"],
            ev: "Please note that this is not a course for complete beginners: you should already be able to greet people, count to a hundred and ask simple questions.", why: "Course A says 'No previous experience is needed' and D welcomes complete beginners. Only B asks for some knowledge in advance." },
          { n: 2, type: "list", q: "holds some of its sessions outside", a: "E", band: 5, tags: ["para"],
            ev: "Three of the six sessions are held outdoors around the harbour and the old town, so dress for the weather.", why: "'Held outdoors' = outside. The bicycle course runs 'whatever the weather', but in a ground-floor workshop, i.e. indoors." },
          { n: 3, type: "list", q: "includes the cost of materials in the price", a: "D", band: 5.5, tags: ["trap", "para"],
            ev: "The fee covers all the flour and other ingredients you will use, and you take home everything you bake.", why: "Course A provides materials for the first session only, and on course C you buy your own spare parts. On D the fee covers all ingredients." },
          { n: 4, type: "list", q: "ends with participants' work being displayed in a public place", a: "A", band: 6, tags: ["trap", "para"],
            ev: "At the end of the course, a selection of students' paintings will be hung in the centre's café for a month, where they can be seen by anyone who visits.", why: "On course E a photographer gives individual feedback, which is private. The paintings from A are hung in the café for anyone to see." },
          { n: 5, type: "list", q: "requires participants to bring their own item to every session, including the first", a: "C", band: 5.5, tags: ["trap"],
            ev: "You must bring your own bicycle to every session, as we are not able to provide bikes for practice.", why: "For E you need a phone, but the centre can lend you one. On C you must bring your bicycle every time." },
          { n: 6, type: "list", q: "charges less to people who belong to a particular organisation", a: "E", band: 6, tags: ["para", "neg"],
            ev: "Wednesdays, 7–8.30 p.m., six weeks, £60 (£50 for members of the Harbourside Camera Club).", why: "Members of the camera club pay £10 less. Course C states 'There are no reductions on this course'." },
          { n: 7, pre: "Questions 7–11 · Do the following statements agree with the information in the text? Choose TRUE, FALSE or NOT GIVEN.", q: "Members can use the main pool at 7 a.m. on Sundays.", a: "F", band: 5.5, tags: ["time", "detail"],
            ev: "The main pool is open from 6.30 a.m. to 9.30 p.m. on weekdays and from 8 a.m. to 6 p.m. at weekends and on public holidays.", why: "6.30 a.m. is the weekday opening time. At weekends the pool opens at 8 a.m., so 7 a.m. on a Sunday is not possible." },
          { n: 8, q: "On weekday mornings, swimmers should choose a lane based on how fast they swim.", a: "T", band: 5, tags: ["para"],
            ev: "During this time, please use the slow, medium or fast lane according to the speed at which you swim.", why: "'According to the speed at which you swim' = based on how fast they swim. 'This time' refers to 6.30–9 a.m., Monday to Friday." },
          { n: 9, q: "Swimming lessons in the learner pool are only for children.", a: "NG", band: 6.5, tags: ["trap"],
            ev: "The learner pool is used for swimming lessons until 4 p.m. every day and is open to families after that.", why: "The text says when the lessons take place, but not who they are for. The word 'families' refers to use after 4 p.m., not to the lessons." },
          { n: 10, q: "Weekend morning sessions can be booked up to a week in advance.", a: "F", band: 6, tags: ["detail", "neg"],
            ev: "Places for these sessions must be reserved through the members' app, no more than 48 hours in advance.", why: "'No more than 48 hours in advance' means a week ahead is too early. The text contradicts the statement." },
          { n: 11, q: "Members who repeatedly miss booked sessions may lose the right to book at weekends for a time.", a: "T", band: 6, tags: ["para"],
            ev: "Members who fail to turn up for a booked session three times in one month will not be able to book weekend sessions during the following month.", why: "Missing three sessions in a month = repeatedly missing sessions. The ban lasts one month = for a time." },
          { n: 12, type: "gap", pre: "Questions 12–14 · Answer the questions below. Write NO MORE THAN TWO WORDS AND/OR A NUMBER for each answer.", q: "What is the largest number of children under eight that one adult may take into the water?", a: "two", accept: ["two", "2"], band: 5.5, tags: ["detail"],
            ev: "Children under eight must be accompanied in the water by an adult aged 16 or over, and each adult may take a maximum of two children under eight into the water.", why: "'A maximum of two' answers 'the largest number'. 16 is the adult's minimum age, not a number of children." },
          { n: 13, type: "gap", q: "Where must an adult stay while a child aged eight or over swims without an adult in the water?", a: "spectators' gallery", accept: ["spectators' gallery", "spectators’ gallery", "spectators gallery", "spectator gallery", "spectator's gallery", "gallery"], band: 6, tags: ["place", "detail"],
            ev: "Children aged eight and over may swim without an adult in the water, as long as a responsible adult stays in the spectators' gallery throughout the session.", why: "The adult does not need to be in the water, but must stay in the spectators' gallery during the whole session." },
          { n: 14, type: "gap", q: "For how long does the centre keep lost items at reception?", a: "14 days", accept: ["14 days", "fourteen days"], band: 6, tags: ["time", "detail"],
            ev: "Items left at the centre are kept at reception for 14 days.", why: "After 14 days, clothes go to a charity shop and valuables go to the police. The unit 'days' is needed: '14' alone is incomplete." }
        ]
      },

      /* ---------- SECTION 2 · work-related texts ---------- */
      {
        n: 2, minutes: 20, type: "gap", layout: "perText",
        intro: "Questions 15–27. Read the two texts below and answer the questions that follow each one.",
        list: { title: "List of headings",
          items: [["i", "Ask questions while they are still welcome"], ["ii", "Learn the unwritten rules"], ["iii", "Keep a record of what you achieve"], ["iv", "Don't try to change everything at once"], ["v", "Find out how your performance will be judged"], ["vi", "Build relationships beyond your own team"], ["vii", "Look after your health from the first day"], ["viii", "Prepare before your first day"], ["ix", "How to negotiate a higher salary"], ["x", "Agree how often you will meet your manager"]] },
        texts: [
          {
            title: "Ardmore Insurance · Staff guide: applying for flexible working",
            forItems: [15, 16, 17, 18, 19, 20],
            body: [
              "Who can apply. All employees can apply to change their working pattern from their first day with the company. Flexible working can mean different start and finish times, working fewer hours, compressed hours (working full-time hours over four days instead of five), or working from home for part of the week.",
              "How to apply. Applications must be made in writing using form FW1. Paper copies are no longer kept at reception; you can download the form from the staff intranet. Send the completed form to your line manager. You do not need to send it to the Human Resources department as well, because a copy of every application goes to HR automatically. On the form, explain the change you would like and the date you would like it to start.",
              "What happens next. Your manager will arrange a meeting with you to discuss your application, and you will normally receive a decision within two months. You may bring a colleague to this meeting if you wish. Your manager will then write to you with a decision. In some cases, managers may agree to a trial period, usually of three months, before a change is made permanent.",
              "If your request is refused. A request can be refused only for a business reason, such as the extra cost of covering your work or a negative effect on customer service. If you disagree with the decision, you can appeal to the head of your department within 14 days.",
              "Please note: an agreed change is normally permanent, so think carefully about how it will affect your pay and holiday entitlement before you apply. You can make up to two applications in any twelve-month period."
            ]
          },
          {
            title: "Your first three months: making a good start in a new job",
            forItems: [21, 22, 23, 24, 25, 26, 27],
            body: [
              "A  Much of the stress of a first day can be avoided with a little effort beforehand. Read the organisation's website again, paying attention to any recent news, and look up the people you know you will be working with. Travel the route to work at least once at the same time of day as you will be making the journey, so that you know exactly how long it takes. And get a good night's sleep: nobody makes a strong first impression after lying awake until three in the morning.",
              "B  In your first few weeks, nobody expects you to know how everything works, and most colleagues are happy to explain. Questions at this stage show that you are interested and want to get things right. The same questions asked three months later, however, may give the impression that you were not paying attention the first time. So make the most of this period, and write down the answers so that you don't need to ask twice.",
              "C  Every workplace has customs that are not mentioned in any handbook. In some offices, people eat lunch together; in others, everyone eats at their desk. Some teams expect replies to emails sent late in the evening, while others would think it strange to send one at all. Nobody will tell you these things directly, so watch how experienced colleagues behave and follow their example until you understand the reasons behind it.",
              "D  It is surprisingly common for new employees to work hard for months without really knowing what they will be assessed on. Early on, ask your manager what success in your role looks like: which targets matter most, how they will be measured and when your first formal review will take place. Don't assume that the job description tells you everything; priorities often change after a post has been advertised.",
              "E  It is natural to spend most of your time with the people in your own team, but the colleagues who can help you most are often elsewhere in the organisation. Someone in the finance department who can explain how to submit an expense claim, or a person in IT who will look at your laptop quickly, can save you hours. Introduce yourself at social events, and say yes when people from other departments invite you to join them for coffee.",
              "F  Coming from outside, you will probably notice things that could be done more efficiently, and you may be tempted to point them out straight away. Be patient. Systems that look strange often exist for reasons you are not yet aware of, and suggesting major changes in your first weeks can make colleagues feel that their work is being criticised. Make a note of your ideas and raise them, one at a time, once you have earned people's trust.",
              "G  Finally, keep a simple record of what you do: tasks you have completed, problems you have solved and any positive comments you receive from colleagues or customers. It is easy to forget these details after a few months. When your first review arrives, you will have clear evidence of what you have achieved, and the same information will be useful later if you decide to ask for a pay rise."
            ]
          }
        ],
        items: [
          { n: 15, pre: "Questions 15–20 · Complete the sentences below. Write NO MORE THAN TWO WORDS AND/OR A NUMBER for each answer.", q: "Employees can apply for flexible working from their ___ at Ardmore.", a: "first day", accept: ["first day"], band: 5.5, tags: ["detail"],
            ev: "All employees can apply to change their working pattern from their first day with the company.", why: "There is no minimum length of service: staff can apply from their first day." },
          { n: 16, q: "Doing a full-time job in four days rather than five is known as ___.", a: "compressed hours", accept: ["compressed hours"], band: 5.5, tags: ["para"],
            ev: "Flexible working can mean different start and finish times, working fewer hours, compressed hours (working full-time hours over four days instead of five), or working from home for part of the week.", why: "The explanation in brackets defines compressed hours. 'Fewer hours' is a different option: the total time is shorter." },
          { n: 17, q: "The application form can be obtained from the staff ___.", a: "intranet", accept: ["intranet"], band: 6.5, tags: ["trap", "neg", "place"],
            ev: "Paper copies are no longer kept at reception; you can download the form from the staff intranet.", why: "Reception is a trap: paper copies are 'no longer' kept there. 'Download' = obtain." },
          { n: 18, q: "After the line manager, a copy of each application is sent automatically to ___.", a: "Human Resources", accept: ["Human Resources", "HR"], band: 6.5, tags: ["para", "trap"],
            ev: "You do not need to send it to the Human Resources department as well, because a copy of every application goes to HR automatically.", why: "The employee sends the form only to the line manager. 'Goes to HR automatically' = is sent automatically to Human Resources (HR)." },
          { n: 19, q: "Before a change becomes permanent, a manager may agree to a ___, which normally lasts three months.", a: "trial period", accept: ["trial period", "trial"], band: 6, tags: ["para"],
            ev: "In some cases, managers may agree to a trial period, usually of three months, before a change is made permanent.", why: "'Usually of three months' = normally lasts three months. 'Two months' is the time for a decision, not a trial." },
          { n: 20, q: "Each employee may submit a maximum of ___ applications in a twelve-month period.", a: "two", accept: ["two", "2"], band: 6.5, tags: ["detail", "para"],
            ev: "You can make up to two applications in any twelve-month period.", why: "'Up to two' = a maximum of two. 14 days is the time limit for an appeal, not a number of applications." },
          { n: 21, type: "list", pre: "Questions 21–27 · The text 'Your first three months' has seven paragraphs, A–G. Choose the correct heading for each paragraph from the list of headings.", q: "Paragraph A", a: "viii", band: 6, tags: ["gist", "trap"],
            ev: "Much of the stress of a first day can be avoided with a little effort beforehand.", why: "The whole paragraph is about what to do before starting: reading, checking the route, sleeping well. Sleep is one detail, so heading vii (health) is too narrow." },
          { n: 22, type: "list", q: "Paragraph B", a: "i", band: 6, tags: ["gist", "time"],
            ev: "The same questions asked three months later, however, may give the impression that you were not paying attention the first time.", why: "Questions are welcome in the first weeks but not later, so ask them while you can: heading i." },
          { n: 23, type: "list", q: "Paragraph C", a: "ii", band: 6, tags: ["gist", "para"],
            ev: "Every workplace has customs that are not mentioned in any handbook.", why: "Customs that are not in any handbook and that nobody tells you directly = unwritten rules." },
          { n: 24, type: "list", q: "Paragraph D", a: "v", band: 7, tags: ["gist", "trap"],
            ev: "Early on, ask your manager what success in your role looks like: which targets matter most, how they will be measured and when your first formal review will take place.", why: "The paragraph is about how you will be assessed. It mentions the manager, but not how often you will meet, so heading x does not fit." },
          { n: 25, type: "list", q: "Paragraph E", a: "vi", band: 6, tags: ["gist", "para"],
            ev: "It is natural to spend most of your time with the people in your own team, but the colleagues who can help you most are often elsewhere in the organisation.", why: "Colleagues in finance, IT and other departments = beyond your own team." },
          { n: 26, type: "list", q: "Paragraph F", a: "iv", band: 7, tags: ["gist"],
            ev: "Make a note of your ideas and raise them, one at a time, once you have earned people's trust.", why: "Be patient, don't suggest major changes in the first weeks, raise ideas one at a time = don't try to change everything at once." },
          { n: 27, type: "list", q: "Paragraph G", a: "iii", band: 6.5, tags: ["gist", "trap"],
            ev: "Finally, keep a simple record of what you do: tasks you have completed, problems you have solved and any positive comments you receive from colleagues or customers.", why: "A pay rise is mentioned only in the last sentence as an extra use of the record. The main idea is keeping a record of achievements, not negotiating salary (ix)." }
        ]
      },

      /* ---------- SECTION 3 · general-interest text ---------- */
      {
        n: 3, minutes: 20, type: "abc", layout: "split",
        intro: "Questions 28–40. Read the text below and answer Questions 28–40.",
        texts: [{
          title: "The fixers",
          body: [
            "On the first Saturday of every month, a church hall in a small English market town fills up with broken things: toasters, lamps, torn coats, a child's scooter with a wobbling wheel. Their owners queue at tables labelled 'Electrical', 'Textiles', 'Bikes' and 'Everything else', where volunteers – retired engineers, a dressmaker, a teenager who is good with phones – try to bring them back to life. There is no charge, although a donation box sits by the door. There is, however, one firm rule: nobody may simply leave an item and collect it later. Owners must sit beside the volunteer while the repair is attempted. 'That's the whole point,' says Helen Marsh, who started the group four years ago. 'People leave knowing how their kettle works. Next time, they might fix it themselves.'",
            "Events like this are known as repair cafés, and the idea is usually traced back to Amsterdam, where the Dutch journalist Martine Postma organised the first one in 2009. It attracted so many visitors that a foundation was later set up to help people in other places start their own. Today there are thousands of repair cafés around the world, most of them run by volunteers with little more than a borrowed room and a box of tools.",
            "Not every repair succeeds. The volunteers estimate that about six items in ten leave the hall in working order, and the failures are revealing. Many products, they say, now seem to be designed in ways that make repair difficult: cases are held together with glue rather than screws, batteries are sealed inside, and spare parts are either impossible to find or cost almost as much as a new product. 'Twenty years ago you could open almost anything with an ordinary screwdriver,' says Derek Allen, a retired television engineer. 'Now I often need a special tool just to get inside, and then I find that everything is on a single circuit board that can't be replaced on its own.'",
            "Manufacturers reject the claim that they deliberately shorten the lives of their products. Sealed designs, they argue, make devices thinner, lighter and better at keeping out water, which is what customers want, and some repairs, particularly those involving batteries, can be dangerous if attempted by untrained people. There is some truth in this. But the same companies often earn more from selling replacements than from supporting repairs, and in many cases, as far as I can see, a small change in design – a standard screw instead of glue, say – would make repair possible without any loss of performance.",
            "In recent years, lawmakers have begun to take an interest. In a number of countries, campaigners for what is often called the 'right to repair' have pushed for rules requiring manufacturers to make spare parts and repair manuals available for several years after a product goes on sale. Supporters argue that such rules would reduce waste and save households money. Some economists are more cautious. If repair becomes cheaper, they point out, people may simply spend the money they save on other new goods, so the overall benefit to the environment could be smaller than expected. This is a fair point, but it is hardly a reason to keep repair difficult.",
            "For many of the volunteers, though, the environmental argument is only part of the story. Helen Marsh admits she was surprised by what she calls 'the social side' of the café. Regular visitors stay long after their item has been fixed, chatting over cups of tea, and several older residents who live alone now come every month whether or not they have anything to repair. 'We thought we were running a repair service,' she says. 'It turns out we're also running a kind of community centre.' Younger volunteers, meanwhile, say they value the chance to learn practical skills from people who spent their working lives using them – knowledge which, they fear, might otherwise be lost.",
            "Whether repair cafés can make a real difference to the huge quantities of electronic waste produced every year is doubtful. A monthly event in a church hall might fix a few hundred items a year, a tiny fraction of what is thrown away in the same town. Yet that may be the wrong way to judge them. By showing people what is inside the objects they own, and how simple many faults are to fix, repair cafés encourage a different attitude – one in which throwing something away is the last option rather than the first. To my mind, that change is worth far more than any number of mended toasters."
          ]
        }],
        items: [
          { n: 28, pre: "Questions 28–31 · Choose the correct letter, A, B or C.", q: "What rule does the repair café described in the first paragraph have?", o: { A: "Visitors must pay a small fee for each repair.", B: "Owners have to stay with their item while it is being repaired.", C: "Owners may leave their items and collect them later." }, a: "B", band: 5.5, tags: ["para", "neg"],
            ev: "Owners must sit beside the volunteer while the repair is attempted.", why: "There is no charge (a donation is optional). C is the opposite of the rule: nobody may leave an item and collect it later. Sitting beside the volunteer = staying with the item." },
          { n: 29, q: "What does the writer say about most repair cafés today?", o: { A: "They usually meet in church halls.", B: "They are run by unpaid people with very limited resources.", C: "They are managed by the foundation that began in Amsterdam." }, a: "B", band: 6.5, tags: ["para", "trap"],
            ev: "Today there are thousands of repair cafés around the world, most of them run by volunteers with little more than a borrowed room and a box of tools.", why: "Volunteers = unpaid people; 'little more than a borrowed room and a box of tools' = very limited resources. The church hall belongs to one café only, and the foundation helps people start cafés but does not manage them." },
          { n: 30, q: "According to Derek Allen, one problem with many modern products is that", o: { A: "they cannot be opened with ordinary tools.", B: "they contain more circuit boards than older products.", C: "spare parts for them are no longer made." }, a: "A", band: 6.5, tags: ["who", "trap"],
            ev: "Now I often need a special tool just to get inside, and then I find that everything is on a single circuit board that can't be replaced on its own.", why: "Allen contrasts the past ('an ordinary screwdriver') with today ('a special tool'). He mentions a single circuit board, not more boards. Spare parts are mentioned by the volunteers in general, and they say parts are hard to find or expensive, not that they are no longer made." },
          { n: 31, q: "What surprised Helen Marsh about the repair café?", o: { A: "how many items could not be repaired", B: "how many young people wanted to volunteer", C: "the part it plays in people's social lives" }, a: "C", band: 6, tags: ["para", "trap"],
            ev: "Helen Marsh admits she was surprised by what she calls 'the social side' of the café.", why: "Failed repairs and young volunteers are both mentioned, but not as things that surprised her. 'The social side' = the part it plays in people's social lives." },
          { n: 32, type: "yng", pre: "Questions 32–36 · Do the following statements agree with the views of the writer? Choose YES, NO or NOT GIVEN.", q: "The reasons manufacturers give for sealed designs have no basis at all.", a: "N", band: 7, tags: ["opinion", "neg"],
            ev: "There is some truth in this.", why: "The writer accepts that the manufacturers' arguments are partly right ('some truth'), so 'no basis at all' contradicts the writer's view." },
          { n: 33, type: "yng", q: "Many products could be made easier to repair without making them work less well.", a: "Y", band: 7, tags: ["opinion", "para"],
            ev: "But the same companies often earn more from selling replacements than from supporting repairs, and in many cases, as far as I can see, a small change in design – a standard screw instead of glue, say – would make repair possible without any loss of performance.", why: "'As far as I can see' marks the writer's own view. 'Without any loss of performance' = without making them work less well." },
          { n: 34, type: "yng", q: "The economists' concern is a good reason to oppose right-to-repair rules.", a: "N", band: 7.5, tags: ["opinion", "trap"],
            ev: "This is a fair point, but it is hardly a reason to keep repair difficult.", why: "The writer calls the economists' point fair, which is a trap, but then says it is 'hardly a reason to keep repair difficult'. So the writer disagrees." },
          { n: 35, type: "yng", q: "Governments should pay for more repair cafés to be opened.", a: "NG", band: 7.5, tags: ["opinion"],
            ev: "In recent years, lawmakers have begun to take an interest.", why: "Lawmakers are mentioned only in connection with rules for manufacturers. The writer says nothing about governments funding repair cafés." },
          { n: 36, type: "yng", q: "The main value of repair cafés lies in changing how people think about their possessions.", a: "Y", band: 7, tags: ["opinion", "para"],
            ev: "To my mind, that change is worth far more than any number of mended toasters.", why: "The writer doubts their effect on waste, but says the change in attitude is 'worth far more' than the repairs themselves." },
          { n: 37, type: "gap", pre: "Questions 37–40 · Complete the summary below. Choose ONE WORD ONLY from the text for each answer. — Why many repairs fail: In the volunteers' experience, a lot of modern goods are hard to repair because of the way they are made.", q: "Instead of being screwed together, the outer cases are often fixed with ___,", a: "glue", accept: ["glue"], band: 6, tags: ["para"],
            ev: "Many products, they say, now seem to be designed in ways that make repair difficult: cases are held together with glue rather than screws, batteries are sealed inside, and spare parts are either impossible to find or cost almost as much as a new product.", why: "'Held together with glue rather than screws' = fixed with glue instead of being screwed together." },
          { n: 38, type: "gap", q: "and the ___ cannot be removed because they are sealed inside.", a: "batteries", accept: ["batteries"], band: 6.5, tags: ["para"],
            ev: "Many products, they say, now seem to be designed in ways that make repair difficult: cases are held together with glue rather than screws, batteries are sealed inside, and spare parts are either impossible to find or cost almost as much as a new product.", why: "'Batteries are sealed inside' = they cannot be removed. The plural 'they are' tells you the answer is plural." },
          { n: 39, type: "gap", q: "Replacement components are often unavailable, or so expensive that buying a whole new ___ costs little more.", a: "product", accept: ["product"], band: 7, tags: ["para"],
            ev: "Many products, they say, now seem to be designed in ways that make repair difficult: cases are held together with glue rather than screws, batteries are sealed inside, and spare parts are either impossible to find or cost almost as much as a new product.", why: "'Spare parts … cost almost as much as a new product' is paraphrased: replacement components are so expensive that a new product costs little more." },
          { n: 40, type: "gap", q: "A volunteer who used to work as a ___ engineer adds that the electronics are now often combined on one board that cannot be replaced separately.", a: "television", accept: ["television", "TV"], band: 7, tags: ["who", "para"],
            ev: "'Twenty years ago you could open almost anything with an ordinary screwdriver,' says Derek Allen, a retired television engineer.", why: "'Used to work as' = retired. The word from the text is television." }
        ]
      }
    ]
  },

  /* ======================= WRITING (General Training) ======================= */
  schreiben: {
    minutes: 60,
    examinerNote: "Use the public IELTS Writing band descriptors and be strict, not generous. Task 1 is a General Training letter: judge Task Achievement on whether all three bullet points are covered and extended, whether the purpose is clear and whether the tone suits the reader. Task 2 is an essay: judge Task Response on whether the question is answered fully, with a clear position throughout and well-supported main ideas. A Task 1 text under 150 words or a Task 2 text under 250 words loses marks in TA/TR. Memorised phrases that are not linked to the task, and content that is off-topic, are penalised. Repeated errors in grammar, word choice or spelling limit LR and GRA even when the meaning is clear. Give whole bands only.",
    tasks: [
      { n: 1, kind: "text", minutes: 20, words: 150, register: "formal",
        rubric: [
          { k: "ta", name: "Task Achievement", tr: _("Görev: üç madde de var ve geliştirilmiş mi, amaç net mi, ton okura uygun mu"), steps: [9, 8, 7, 6, 5, 4, 3, 2, 1, 0] },
          { k: "cc", name: "Coherence and Cohesion", tr: _("Düzen: paragraflar, mantıklı sıra, bağlaçların doğru ve doğal kullanımı"), steps: [9, 8, 7, 6, 5, 4, 3, 2, 1, 0] },
          { k: "lr", name: "Lexical Resource", tr: _("Kelime: çeşitlilik, doğru kelime seçimi, yazım"), steps: [9, 8, 7, 6, 5, 4, 3, 2, 1, 0] },
          { k: "gra", name: "Grammatical Range and Accuracy", tr: _("Gramer: cümle yapılarının çeşitliliği ve hatasızlığı, noktalama"), steps: [9, 8, 7, 6, 5, 4, 3, 2, 1, 0] }
        ],
        situation: "You recently spent a week in a holiday apartment that you booked online. After you got home, you realised that you had left something valuable in the apartment.",
        prompt: "Write a letter to the owner of the apartment. In your letter:",
        points_list: ["give details of your stay", "describe the item you left behind and say where you think it is", "explain how you would like the item to be returned to you"],
        hint: "Write at least 150 words. You do NOT need to write any addresses. Begin your letter as follows: Dear Sir or Madam,",
        checks: [
          { re: "^\\s*dear\\b", t: _("Hitap (Dear Sir or Madam,)") },
          { re: "yours (faithfully|sincerely)", t: _("Resmî kapanış (Yours faithfully)") },
          { re: "\\b(stayed|stay|booked|booking)\\b", t: _("Madde 1: konaklamanın ayrıntıları") },
          { re: "\\b(post|send|courier|deliver|parcel|collect|return)", t: _("Madde 3: eşyanın nasıl geri gönderileceği") }
        ] },
      { n: 2, kind: "text", minutes: 40, words: 250, weight: 2, register: "essay",
        rubric: [
          { k: "tr", name: "Task Response", tr: _("Görev: soruya tam cevap, baştan sona net bir görüş, desteklenmiş fikirler"), steps: [9, 8, 7, 6, 5, 4, 3, 2, 1, 0] },
          { k: "cc", name: "Coherence and Cohesion", tr: _("Düzen: paragraflar, mantıklı sıra, bağlaçların doğru ve doğal kullanımı"), steps: [9, 8, 7, 6, 5, 4, 3, 2, 1, 0] },
          { k: "lr", name: "Lexical Resource", tr: _("Kelime: çeşitlilik, doğru kelime seçimi, yazım"), steps: [9, 8, 7, 6, 5, 4, 3, 2, 1, 0] },
          { k: "gra", name: "Grammatical Range and Accuracy", tr: _("Gramer: cümle yapılarının çeşitliliği ve hatasızlığı, noktalama"), steps: [9, 8, 7, 6, 5, 4, 3, 2, 1, 0] }
        ],
        situation: "Write about the following topic:",
        prompt: "In many towns, local shops are closing because more and more people buy what they need online. Do the advantages of this development outweigh the disadvantages? Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
        points_list: [],
        hint: "Write at least 250 words.",
        checks: [
          { re: "\\b(in my (view|opinion)|i (believe|think|would argue)|i am convinced)\\b", t: _("Net görüş ifadesi (In my view / I believe)") },
          { re: "\\b(however|on the other hand|although|whereas|nevertheless)\\b", t: _("Karşıtlık bağlacı (However / On the other hand)") },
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
        situation: "The examiner asks you questions about yourself and two familiar topics: the weather, and sending messages.",
        task: "Answer each question in two or three sentences. Give a reason or an example; don't answer with one word.",
        hint: "Well, … Actually, … The main reason is that … For example, …",
        partnerPrompt: "You are an IELTS Speaking examiner conducting Part 1 of the test. Speak only English. Ask exactly ONE question per turn and nothing else: no feedback, no praise, no corrections, no comments on the answer (a brief 'Thank you.' or 'And …' is allowed). Follow this order: first say 'Good morning. My name is Claude. Can you tell me your full name, please?' Then ask whether they work or study, followed by two questions about their work or studies. Then say 'Now let's talk about the weather.' and ask 4 questions on that topic, e.g. what the weather is usually like where they live, what kind of weather they like best, whether the weather affects their mood, and whether they check the weather forecast. Then say 'Let's move on to sending messages.' and ask 4 questions, e.g. how often they send text messages, whether they prefer messages or phone calls, who they send the most messages to, and whether people send too many messages nowadays. Do not repeat a question that has already been asked. If the candidate goes off topic or gives a very long answer, simply move on to the next question. After all the questions, say exactly: 'Thank you. That is the end of Part 1.' and nothing else. Output only your turn, without names or quotation marks.",
        rubric: [
          { k: "fc", name: "Fluency and Coherence", tr: _("Akıcılık ve tutarlılık: cevabı uzatma, duraksamadan, mantıklı bağlantılarla konuşma"), steps: [9, 8, 7, 6, 5, 4, 3, 2, 1, 0] },
          { k: "lr", name: "Lexical Resource", tr: _("Kelime: çeşitlilik, doğru seçim, gerekince başka sözcükle anlatma"), steps: [9, 8, 7, 6, 5, 4, 3, 2, 1, 0] },
          { k: "gra", name: "Grammatical Range and Accuracy", tr: _("Gramer: yapı çeşitliliği ve hatasızlık"), steps: [9, 8, 7, 6, 5, 4, 3, 2, 1, 0] }
        ] },
      { n: 2, title: "Individual long turn", minutes: 4, mode: "solo",
        situation: "You will have one minute to prepare and make notes. Then talk about the topic for one to two minutes. The examiner will not interrupt you.",
        task: "Describe a time when you helped someone you did not know. You should say:",
        list: ["when and where this happened", "who the person was", "what you did to help them", "and explain how you felt about helping this person."],
        hint: "I'm going to talk about a time when … It happened … What I did was … Looking back, I felt …",
        words: _("1 dakika not al, sonra 2 dakika konuş. 2 dakikalık konuşma yaklaşık 250–300 kelimedir."),
        rubric: [
          { k: "fc", name: "Fluency and Coherence", tr: _("Akıcılık ve tutarlılık: 2 dakika boyunca kesintisiz, düzenli anlatım"), steps: [9, 8, 7, 6, 5, 4, 3, 2, 1, 0] },
          { k: "lr", name: "Lexical Resource", tr: _("Kelime: çeşitlilik, doğru seçim, gerekince başka sözcükle anlatma"), steps: [9, 8, 7, 6, 5, 4, 3, 2, 1, 0] },
          { k: "gra", name: "Grammatical Range and Accuracy", tr: _("Gramer: geçmiş zamanlar dahil yapı çeşitliliği ve hatasızlık"), steps: [9, 8, 7, 6, 5, 4, 3, 2, 1, 0] }
        ] },
      { n: 3, title: "Discussion", minutes: 5, mode: "chat",
        partnerName: "Examiner (Claude)",
        situation: "The examiner asks you more general and abstract questions connected to the topic of Part 2: helping people you don't know.",
        task: "Give your opinion, explain your reasons and compare situations. Longer, well-supported answers are expected here.",
        hint: "It depends on … One reason is that … On the other hand, … In my country, …",
        partnerPrompt: "You are an IELTS Speaking examiner conducting Part 3 of the test. The Part 2 topic was 'a time when you helped someone you did not know'. Speak only English. Ask exactly ONE question per turn and nothing else: no feedback, no praise, no corrections. You may ask a short follow-up such as 'Why do you think that is?' or 'Can you give an example?' when the answer is short or vague. Begin with: 'We've been talking about helping someone you didn't know. I'd like to discuss with you some more general questions related to this.' and then your first question. Cover two themes with about three questions each. Theme 1, helping strangers: why some people are more willing than others to help strangers; whether people in cities are less helpful than people in small towns; whether children should be taught to help strangers or to be careful of them. Theme 2, community and responsibility: whether it is the government's job or ordinary people's job to help those in need; how technology has changed the way people help each other; whether people will be more or less community-minded in the future. Make questions more abstract as you go. After about six main questions, say exactly: 'Thank you. That is the end of the speaking test.' and nothing else. Output only your turn, without names or quotation marks.",
        rubric: [
          { k: "fc", name: "Fluency and Coherence", tr: _("Akıcılık ve tutarlılık: fikri geliştirme, gerekçe ve örnekle bağlama"), steps: [9, 8, 7, 6, 5, 4, 3, 2, 1, 0] },
          { k: "lr", name: "Lexical Resource", tr: _("Kelime: soyut konularda çeşitli ve doğru kelime"), steps: [9, 8, 7, 6, 5, 4, 3, 2, 1, 0] },
          { k: "gra", name: "Grammatical Range and Accuracy", tr: _("Gramer: karmaşık cümleler (koşul, karşılaştırma) ve hatasızlık"), steps: [9, 8, 7, 6, 5, 4, 3, 2, 1, 0] }
        ] }
    ]
  }
});
