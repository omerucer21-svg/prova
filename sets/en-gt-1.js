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
  partial: _("Şimdilik sadece Listening hazır. Reading, Writing ve Speaking eklenince tam sınav açılır."),
  ui: { part: "Part", tfng: [["T", "TRUE"], ["F", "FALSE"], ["NG", "NOT GIVEN"]], yng: [["Y", "YES"], ["N", "NO"], ["NG", "NOT GIVEN"]], exLabel: "Example" },
  order: ["hoeren"],
  voiceTest: "Hello. This is how the recording will sound. Good luck with your test.",
  scoring: {
    type: "band", target: 6.5,
    rule: _("Geçme ya da kalma yok: her bölüm 0–9 arası band alır, genel band dört bölümün ortalamasıdır. Gereken bandı başvurduğun kurum belirler; çoğu yer 6.0–7.0 ister."),
    tables: {
      hoeren: [[39, 9], [37, 8.5], [35, 8], [32, 7.5], [30, 7], [26, 6.5], [23, 6], [18, 5.5], [16, 5], [13, 4.5], [11, 4], [8, 3.5], [6, 3], [4, 2.5], [3, 2], [1, 1]]
    }
  },
  mods: {
    hoeren: { name: "Listening", tr: _("Dinleme"), kind: "obj", max: 9, info: _("Yaklaşık 30 dakika, 4 part, 40 soru. Her kayıt yalnızca bir kez çalınır. Sonda cevapları kontrol etmek için 2 dakika.") }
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
  }
});
