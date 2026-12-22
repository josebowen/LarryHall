// All teaching text, sources and answer data. In every option list the first entry is the reference answer; main.js shuffles before display.
export const SRC = {
  op96: { t: 'United States v. Hall, 93 F.3d 1337 (7th Cir. 1996)', s: '1996 opinion', u: 'https://openjurist.org/93/f3d/1337', k: 'court' },
  op97: { t: 'United States v. Hall, 974 F. Supp. 1198 (C.D. Ill. 1997)', s: '1997 trial court ruling', u: 'https://law.justia.com/cases/federal/district-courts/FSupp/974/1198/1451228/', k: 'court' },
  op99: { t: 'United States v. Hall, 165 F.3d 1095 (7th Cir. 1999)', s: '1999 opinion', u: 'https://openjurist.org/165/f3d/1095', k: 'court' },
  s1201: { t: 'Kidnapping, 18 U.S.C. § 1201', s: 'kidnapping statute', u: 'https://www.law.cornell.edu/uscode/text/18/1201', k: 'court' },
  r404: { t: 'Federal Rule of Evidence 404', s: 'Rule 404', u: 'https://www.law.cornell.edu/rules/fre/rule_404', k: 'court' },
  r702: { t: 'Federal Rule of Evidence 702', s: 'Rule 702', u: 'https://www.law.cornell.edu/rules/fre/rule_702', k: 'court' },
  perkins: { t: 'Illinois v. Perkins, 496 U.S. 292 (1990)', s: 'Illinois v. Perkins', u: 'https://www.law.cornell.edu/supremecourt/text/496/292', k: 'court' },
  cobb: { t: 'Texas v. Cobb, 532 U.S. 162 (2001), at Oyez', s: 'Texas v. Cobb', u: 'https://www.oyez.org/cases/2000/99-1702', k: 'court' },
  connelly: { t: 'Colorado v. Connelly, 479 U.S. 157 (1986), at Oyez', s: 'Colorado v. Connelly', u: 'https://www.oyez.org/cases/1986/85-660', k: 'court' },
  daubert: { t: 'Daubert v. Merrell Dow, 509 U.S. 579 (1993), at Oyez', s: 'Daubert v. Merrell Dow', u: 'https://www.oyez.org/cases/1992/92-102', k: 'court' },
  perry: { t: 'Perry v. New Hampshire, 565 U.S. 228 (2012), at Oyez', s: 'Perry v. New Hampshire', u: 'https://www.oyez.org/cases/2011/10-8974', k: 'court' },
  dateline: { t: 'Dateline NBC, The Inside Man (aired 2012, podcast 2020)', s: 'Dateline NBC', u: 'https://podcasts.apple.com/us/podcast/the-inside-man/id1464919521?i=1000489198431', k: 'news' },
  datelineTx: { t: 'Dateline NBC, The Inside Man, machine transcript', s: 'Dateline transcript', u: 'https://podcasts.happyscribe.com/dateline-nbc/the-inside-man-ad329b09-93eb-4e3f-977a-8c70d205a2aa', k: 'news' },
  cnn: { t: 'CNN, To Catch a Serial Killer, full film on the CNN channel', s: 'CNN film', u: 'https://www.youtube.com/watch?v=ampU7wr_z9Y', k: 'news' },
  cnnTx: { t: 'CNN, To Catch a Serial Killer, transcript', s: 'CNN transcript', u: 'https://transcripts.cnn.com/show/csr/date/2015-02-28/segment/04', k: 'news' },
  nbc26: { t: 'NBC News, Cold Case Spotlight, the Eulalia Chavez case', s: 'NBC News, 2026', u: 'https://www.nbcnews.com/dateline/cold-case-spotlight/eulalia-chavez-illinois-cornfield-murder-unsolved-rcna256579', k: 'news' },
  wthr: { t: 'WTHR Indianapolis, on Hall and unsolved Indiana cases', s: 'WTHR', u: 'https://www.wthr.com/article/news/crime/recanted-confessions-of-larry-hall-cast-shadow-over-unsolved-indiana-cases-pflum-jennifer-lee-schmidt-felton/531-0950f9a7-2587-4343-baba-efce6cd06220', k: 'news' },
  ap11: { t: 'Associated Press, phone interview with Hall, May 2011', s: 'AP, 2011', u: 'https://dailyherald.com/article/20110527/news/110529672', k: 'news' },
  abc11: { t: 'ABC News on the Laurie Depies case, May 2011', s: 'ABC News, 2011', u: 'https://abcnews.go.com/US/wisconsin-cold-case-cracked-inmate-confesses-laurie-depies/story?id=13622809', k: 'news' },
  wsbt: { t: 'WSBT, Cold Case Files, Linda Weldy', s: 'WSBT', u: 'https://wsbt.com/news/local/cold-case-files-the-kidnapping-and-murder-of-10-year-old-linda-weldy', k: 'news' },
  tibbs: { t: 'Trial report, Rayna Rison case, ABC7 Chicago', s: 'ABC7 Chicago', u: 'https://abc7chicago.com/archive/9216618', k: 'news' },
  bowman: { t: 'AP on the sentence in the Aundria Bowman case, 2022', s: 'AP, 2022', u: 'https://www.cbsnews.com/detroit/news/dennis-bowman-sentenced-in-michigan-for-daughters-1989-killing', k: 'news' },
  beck: { t: 'AP on the plea in the Berit Beck case, 2018', s: 'AP, 2018', u: 'https://m.washingtontimes.com/news/2018/feb/2/man-charged-in-1990-slaying-enters-plea/', k: 'news' },
  newsweek: { t: 'Newsweek on the Reitler family and Black Bird, 2022', s: 'Newsweek, 2022', u: 'https://www.newsweek.com/black-bird-apple-tv-plus-why-james-keene-angered-family-larry-hall-alleged-victim-tricia-reitler-1724931', k: 'news' },
  gazette: { t: 'Jim Dey, The News-Gazette (Champaign), 2022', s: 'News-Gazette', u: 'https://www.news-gazette.com/opinion/jim-dey-local-serial-killer-case-the-subject-of-tv-series/article_b3365c0b-e71d-5499-92fb-48e8dfd0af2f.html', k: 'news' },
  wiki: { t: 'Wikipedia, Larry Hall (criminal), read December 2026', s: 'Wikipedia', u: 'https://en.wikipedia.org/wiki/Larry_Hall_(criminal)', k: 'open' },
  radford: { t: 'Student timeline, Radford University psychology class (PDF)', s: 'student timeline', u: 'https://maamodt.asp.radford.edu/psyc%20405/serial%20killers/Hall,%20Larry%20DeWayne.pdf', k: 'open' },
  kassin: { t: 'Kassin and colleagues, Police induced confessions, 2.0, Law and Human Behavior 49(1), 2025', s: 'Kassin et al., 2025', u: 'https://saulkassin.org/wp-content/uploads/2025/03/Kassin-et-al.-2025-SRP2.0-Confessions.pdf', k: 'research' },
  apa: { t: 'American Psychological Association, summary of the 2025 confession paper', s: 'APA summary', u: 'https://www.apa.org/pubs/highlights/spotlight/police-induced-confessions', k: 'research' },
  nre: { t: 'National Registry of Exonerations, Government Misconduct and Convicting the Innocent, 2020', s: 'National Registry of Exonerations', u: 'https://www.scribd.com/document/489568010/Government-Misconduct-and-Convicting-the-Innocent', k: 'research' },
  trailer: { t: 'Black Bird, official trailer, Apple TV', s: 'Apple TV trailer', u: 'https://www.youtube.com/watch?v=aH1FOkJys3Y', k: 'open' },
  inside: { t: 'Black Bird, An Inside Look, Apple TV', s: 'Apple TV, Inside Look', u: 'https://www.youtube.com/watch?v=ib0nJD4kcCc', k: 'open' },
};
export const c = (...ids) => ids.map((i) => { if (!SRC[i]) throw Error('source ' + i); return `<a class="cite" href="${SRC[i].u}" target="_blank" rel="noopener">${SRC[i].s}</a>`; }).join(' ');

export const PARTS = ['The room', 'The trial', 'The cellmate', 'The list', 'The record'];

export const GUESS = {
  q: 'What was Larry Hall convicted of?',
  opts: [['kidnap', 'One kidnapping'], ['one', 'One murder'], ['many', 'Several murders'], ['none', 'Kidnapping and murder']],
};

// ---------- Part one ----------
export const NIGHTS = [
  { d: 'November 2, 1994', h: 'About two and a half hours', x: ['Vermilion County investigator Gary Miller questions Hall in Wabash.', 'There is some evidence that Miller grew upset, moved closer and suggested the “right” answers. The government did not directly dispute it. It said no one physically abused him.', 'Hall cried. In a break he asked a local detective what was expected of him.', 'He went home.'] },
  { d: 'November 15, 1994', h: '10:00 a.m. to about 3:20 a.m.', x: ['Hall refused a lie detector test.', 'An FBI agent questioned him alone for about two hours. Hall began to talk about Jessica Roach. Admissions followed 20 or 30 minutes later.', 'The agent wrote a statement and Hall signed it.', 'The court: “There were no notes, tape recordings, or video recordings of the session.”'] },
];
export const KCATS = [['inside', 'Only the person who did it'], ['else', 'He could get it another way'], ['blank', 'No one could check it'], ['fail', 'Checked, and it failed']];
export const KNOW = [
  { id: 'strangled', t: 'He said Jessica Roach was strangled.', a: 'blank', fb: `Her body had been damaged by a farm harvester. Forensic experts could not confirm strangulation or any other cause of death. ${c('op96')}` },
  { id: 'pin', t: 'He put a pin on a state map near the place she was found.', a: 'else', fb: `Hall knew that was the area Miller came from. He had met Miller two weeks earlier and knew which case Miller was working on. ${c('op96')}` },
  { id: 'bike', t: 'He said she was walking her bike, not riding it. Miller testified that this fact had not been made public.', a: 'inside', fb: `If Miller is right, this is the strongest detail in the file. It reaches us through Dateline’s account of Miller’s testimony. The 1996 opinion lists what Hall is said to have known, and this is not on the list. ${c('datelineTx', 'op96')}` },
  { id: 'facts', t: 'He gave details of the Tricia Reitler case, which filled the Marion newspapers.', a: 'else', fb: `The court said the facts “could have been gleaned entirely from news reports.” ${c('op96')}` },
  { id: 'search', t: 'He led searchers to the place where he said Tricia Reitler was buried.', a: 'fail', fb: `Nothing was found there. She is still missing. ${c('wthr', 'datelineTx')}` },
];

// Rulings. opts[0] is what the court of appeals approved. Reason kinds: court = the court’s own ground, arg = a real legal argument, off = not a ground the law accepts.
export const RULES = {
  vol: {
    part: 0, title: 'Can the jury hear the confession?', short: 'The confession',
    law: 'A confession must be voluntary. The judge looks at everything that happened. If officers know a suspect has a mental impairment, they must take special care.',
    gov: 'The officers testified that they made no threats, did not try to deceive him and had no special knowledge of his condition. He signed the statement.',
    def: 'A Wabash detective had steered Hall into therapy and told other police agencies. The court says “many” of the officers knew. The last session ran past 17 hours. No one recorded it.',
    clip: 'connelly', cite: ['op96'],
    opts: [['in', 'Yes. The jury hears the confession.'], ['out', 'No. The confession is kept out.']],
    why: [
      ['court', 'The trial judge heard the officers and believed them.', 'This is the ground the court used. An appeals court rarely second guesses a trial judge on whether a witness is telling the truth.'],
      ['arg', 'More than 17 hours is too long for a man who is ill.', 'This is a real argument. Length and mental state both count when a judge looks at everything that happened.'],
      ['arg', 'Whether it is true is a question for the jury to weigh.', 'This is a real argument. Voluntary and true are two separate questions. The defense can still tell the jury how the statement was made.'],
      ['off', 'He most likely did it, so the jury ought to hear this.', 'The law does not accept this one. A judge may not let a confession in because it seems true. The test is how it was obtained.'],
    ],
    trial: 'The jury heard it.', appeal: 'Agreed. The jury may hear it.',
    quote: 'nothing in the record to cast doubt on this conclusion', qs: 'op96',
    after: `With no recording, the judge had to choose between two accounts of the room. The 2025 review by Saul Kassin and colleagues, written for the American Psychology-Law Society, recommends recording interrogations in full. ${c('kassin', 'apa')}`,
  },
  ofshe: {
    part: 0, title: 'Can an expert on false confessions testify?', short: 'The confession expert',
    law: 'An expert may testify if the knowledge is reliable and will help the jury. The judge is the gatekeeper.',
    gov: 'Jurors know people sometimes lie, even about themselves. They can decide whether to believe a confession.',
    def: 'Dr. Richard Ofshe, a social psychologist at Berkeley, will say that false confessions exist, when they are likely, and what signs to look for.',
    clip: 'daubert', cite: ['op96', 'r702'],
    opts: [['in', 'Yes, if the judge finds the science is reliable.'], ['out', 'No. The jury can judge a confession for itself.']],
    why: [
      ['court', 'What jurors believe about confessions may be wrong.', 'This is the ground the court used. The question is whether common beliefs about confessions are correct.'],
      ['arg', 'Weighing a confession takes only common experience.', 'This is a real argument. The first trial judge gave it as a reason to keep the expert out.'],
      ['arg', 'He would be grading the officers who testified here.', 'This is a real argument. The first trial judge gave it too. Deciding who is truthful belongs to the jury.'],
      ['off', 'A paid defense expert is only there to help his side.', 'The law does not accept this one. Both sides pay experts. The other lawyer can raise it in cross examination.'],
    ],
    trial: '1995: kept out completely.', appeal: '1996: that was an error. Conviction thrown out, new trial ordered.',
    quote: 'commonly held beliefs are in error', qs: 'op96',
    after: `The case went back. After a hearing, the trial judge let Ofshe testify about false confessions in general. ${c('op97')} In the National Registry of Exonerations, 103 of 147 exonerees with a mental illness or intellectual disability had falsely confessed. Of the other 2,253, 189 had. These are people already cleared, not all people who confess. ${c('nre')}`,
  },
  other: {
    part: 1, title: 'What can the jury hear about other girls?', short: 'The other girls',
    law: 'Rule 404(b): other acts cannot be used to show that a person has bad character and acted on it. They can come in for another purpose, such as plan or intent, if the jury could find that he did them and the harm to a fair trial does not outweigh their value.',
    gov: 'His signed statement also says he killed Tricia Reitler and two unnamed girls. And police have reports of a man in his van following girls in several towns.',
    def: 'Nothing but the statement ties him to Reitler. The Marion police chief and the county sheriff’s office said he was not a suspect, and named someone else.',
    cite: ['op96', 'r404'],
    opts: [['stalk', 'Only the reports that he followed girls.'], ['both', 'The statement and the reports, both of them.'], ['conf', 'Only the part of the statement on killings.'], ['none', 'Neither one. This trial is about one case.']],
    why: [
      ['court', 'Nothing in the statement was known only to the killer.', 'This is one of the grounds the court used. The facts had been in the newspapers.'],
      ['court', 'Three more killings would overwhelm everything else.', 'This is one of the grounds the court used. It wrote of the “massive prejudice” of three similar murders.'],
      ['arg', 'Similar acts close in time can show there was a plan.', 'This is a real argument. The court accepted it for the reports of following girls.'],
      ['off', 'If he did it to others, he most likely did it to her.', 'The law does not accept this one. It is the reasoning that Rule 404(b) bars.'],
    ],
    trial: '1995: the jury heard all of it.', appeal: '1996: the reports may come in. The statement about the other killings should have stayed out.',
    quote: 'It offered nothing that could have been known only to the guilty party', qs: 'op96',
    after: `The opinion ends by saying that a jury with all the evidence “might have convicted.” It also says the jury might have found that “the true kidnapper/murderer is still at large.” ${c('op96')}`,
  },
  wells: {
    part: 1, title: 'Can an expert on eyewitness memory testify?', short: 'The memory expert',
    law: 'The same rule as the confession expert: reliable knowledge that will help the jury.',
    gov: 'Three people put Hall in the area the day before. A fourth saw him leaving the cornfield where the body was later found. Jurors know that people can be mistaken.',
    def: 'Dr. Gary Wells will say that a witness who is sure is not much more likely to be right, that stress hurts memory, and that seeing one photo can change a later lineup.',
    clip: 'perry', cite: ['op99', 'r702'],
    opts: [['out', 'No. The jury does without the memory expert.'], ['in', 'Yes. The jury hears about eyewitness memory.']],
    why: [
      ['court', 'The confession was the case, not the eyewitnesses.', 'This is one of the grounds the court used. It called the identifications “of secondary importance.”'],
      ['court', 'Tough questions and a warning can do the same job.', 'This is one of the grounds the court used. The witnesses were cross examined and the judge gave the jury a cautionary instruction.'],
      ['arg', 'Jurors may trust a confident witness far too much.', 'This is a real argument. It is close to what the 1996 court said about confessions.'],
      ['off', 'The witnesses seem honest, so they must be correct.', 'The law does not accept this one. An honest witness can still be wrong.'],
    ],
    trial: '1997: kept out.', appeal: '1999: agreed. Conviction upheld.',
    quote: 'of secondary importance', qs: 'op99',
    after: `Judge Easterbrook agreed with the result and wrote separately: “Jurors who think they understand how memory works may be mistaken.” He preferred that judges put the science into their instructions rather than hear from experts at each trial. ${c('op99')}`,
  },
  men: {
    part: 1, title: 'Two other men are linked to the case. Can the jury hear about them?', short: 'Two other men',
    law: 'Statements made outside court are hearsay. They can come in when there are good signs they can be trusted.',
    gov: 'Neither statement can be trusted. The first man denied his and passed a lie detector test. The second confessed to any crime police asked him about.',
    def: 'The first man told people he had to leave town, and said she would be found at harvest time. His van was gone for three days. The second told police he did it.',
    cite: ['op99'],
    opts: [['none', 'Neither man. The jury hears about Hall only.'], ['both', 'Both men. The jury can weigh all of it.'], ['a', 'Only the first man, who spoke of a cornfield.'], ['b', 'Only the second man, who told the police.']],
    why: [
      ['court', 'Nothing else backed up what either of them had said.', 'This is the ground the court used. It found no physical evidence and no witness for either man.'],
      ['arg', 'A defendant must be able to point to someone else.', 'This is a real argument. The Supreme Court accepted a version of it in Chambers v. Mississippi (1973), which the opinion discusses.'],
      ['arg', 'All three confessions should meet the same standard.', 'This is a real argument. The table below sets the three side by side.'],
      ['off', 'Police have settled on Hall, so others only confuse.', 'The law does not accept this one. What police concluded is what the trial is testing.'],
    ],
    trial: '1997: kept out.', appeal: '1999: agreed.',
    quote: 'a corresponding lack of physical evidence tying Hall to the crime', qs: 'op99',
    after: `The opinion names both men. This page does not. Neither was charged in this case.`,
    table: [['', 'First man', 'Second man', 'Larry Hall'], ['What he said', 'Remarks to people he knew', 'Confessed to police', 'Signed a statement'], ['Took it back?', 'Denied saying it', 'Not stated in the opinion', 'Yes, the next day'], ['Details only the killer would know?', 'None, the court said', 'None, the court said', 'Disputed by the two sides'], ['Physical evidence?', 'None offered', 'None found in his vehicle', 'None'], ['Eyewitnesses?', 'None', 'None', 'Four']],
  },
  inmate: {
    part: 2, title: 'Suppose prosecutors took the cellmate’s story to court. What could they use?', short: 'The cellmate',
    law: 'Police must give Miranda warnings before questioning a prisoner. The Supreme Court says an undercover agent posing as an inmate need not. But once a person is charged with a crime, the government may not use a secret agent to question him about that crime without his lawyer.',
    gov: 'No one forced Hall to talk. He thought he was talking to a friend.',
    def: 'Hall had a lawyer and an appeal pending. The friend was working for the government, and was paid with his freedom.',
    clip: 'perkins', clip2: 'cobb', cite: ['perkins', 'cobb'],
    opts: [['reit', 'What he said about Tricia Reitler.'], ['roach', 'What he said about Jessica Roach.'], ['both', 'What he said about either of them.'], ['neither', 'Nothing at all from the cellmate.']],
    why: [
      ['court', 'The right to a lawyer goes charge by charge.', 'This is how the Supreme Court cases line up. Hall was charged in the Roach case. He has never been charged in the Reitler case.'],
      ['arg', 'Boasting to a cellmate is not being forced.', 'This is a real argument. It is the heart of Illinois v. Perkins, in which no charge had been filed yet.'],
      ['arg', 'A man paid with his freedom may invent it.', 'This is a real argument. Courts usually leave it to the jury, after the other lawyer has questioned the witness.'],
      ['off', 'Secret agents do not have to follow rules.', 'The law does not accept this one. Agents are bound by the right to a lawyer once charges are filed.'],
    ],
    trial: 'Never asked. No charge was brought from this evidence.', appeal: 'Never asked.',
    quote: 'no charges had been filed on the subject of the interrogation', qs: 'perkins',
    after: `No court has ruled on Keene’s evidence. The answer marked as a match is this page’s reading of the cases, not a ruling. Texas v. Cobb came in 2001, three years after Keene. How the right to a lawyer works while an appeal is pending is open to argument.`,
    open: true,
  },
};

export const KEENE = [
  ['The offer', 'Jimmy Keene was serving ten years on a drug charge. Prosecutor Lawrence Beaumont offered him his freedom to befriend Hall and learn where Tricia Reitler was.'],
  ['August 3, 1998', 'By his account, Keene entered the federal prison hospital in Springfield, Missouri. Few people there knew why he had come.'],
  ['The map', 'Keene says Hall described killing Jessica Roach and Tricia Reitler. He says he then saw Hall in the workshop with a map marked with red dots, and a row of carved wooden falcons.'],
  ['The end', 'Keene told Hall what he thought of him and was locked in isolation. When the FBI reached him about two weeks later, the map and falcons were gone. The map was never recovered.'],
  ['Afterward', 'Keene passed a lie detector test and was released. Tricia Reitler was not found. Her parents learned of the plan in 2008, from Playboy.'],
];

export const MYTH = {
  q: 'How many times does the 1999 appeal opinion mention Keene, an informant or another inmate?',
  opts: [['0', 'Not once'], ['1', 'One to five times'], ['2', 'Six to twenty times'], ['3', 'A full section']],
  cards: [
    ['An encyclopedia', 'Tells the Keene story, then says Hall’s eventual appeal was denied and Keene was released.', 'wiki'],
    ['An entertainment site', 'Says the prison operation was set up to make sure Hall never had the chance to appeal his life sentence.', null, 'https://screenrant.com/larry-hall-black-bird-true-story-show-leaves-out-serial-killer/', 'ScreenRant'],
    ['The dates', 'Second trial: August 1997. Keene arrives: August 3, 1998. Appeal argued: September 10, 1998. Appeal decided: January 19, 1999.', 'op99'],
  ],
  fb: `A search of the full text finds no Keene, no informant, no inmate and no cellmate. An appeal looks at the record of the trial. The trial ended before Keene arrived. ${c('op99')}`,
};

// ---------- Part four ----------
export const KINDS = { claim: ['Suspicion with no reason given', '#7f8aa3'], place: ['He was near, or might have been', '#6fa3b8'], none: ['No link stated at all', '#4d566b'], like: ['Looks like another case', '#9a86b8'], said: ['Something Hall said or wrote', '#e8b45a'], item: ['Something reported among his things', '#e07a4f'], other: ['Other people were charged', '#8fae7a'], proved: ['Convicted in court', '#f3ead6'] };

export const WHYS = [['rules', 'People made it who can be held to account'], ['test', 'It rests on a test that others can repeat'], ['trace', 'The rest lead back to Hall or to a guess'], ['detail', 'It gives more detail than the others do'], ['known', 'It is the source that most people know']];
export const WHYFB = { rules: 'Judges and juries work from sworn evidence, in the open, with the other side present.', test: 'A fingerprint can be compared again by someone else.', trace: 'If every source starts from the same place, more sources do not add up to more evidence.', detail: 'Detail can come from a newspaper, a guess or an invention.', known: 'Well known sources repeat errors too.' };
export const NONE = 'None of these settles it';
export const CLAIMS = [
  { id: 'date', q: 'On what day did Jessica Roach disappear?', best: 0, why: 'rules',
    docs: [['Court of appeals, 1996', 'Says she was “last seen in the afternoon of Monday, September 20, 1993.”', 'op96'], ['Wikipedia, 2026', 'Says she was last seen on September 23, 1993.', 'wiki'], ['Student timeline', 'Says September 20, 1993. Lists one book as its reference.', 'radford']],
    fb: `September 20, 1993. That day was a Monday, as the court says. The encyclopedia has a different date. The student timeline is right here, and has a wrong date for the 1999 decision: it gives the day the appeal was argued.` },
  { id: 'chavez', q: 'Did Hall kill Eulalia Chavez, found in Illinois in 1986?', best: 0, why: 'test',
    docs: [['Detective to NBC News, 2026', 'A partial print from the tape used in the crime does not match Hall. DNA was inconclusive. He is not considered a suspect.', 'nbc26'], ['Hall’s letter to a TV reporter', 'Said that he killed her.', 'wiki'], ['Student timeline', 'Says her injuries resemble other cases in which Hall is a suspect.', 'radford']],
    fb: `The sheriff’s department does not consider Hall a suspect. NBC reports that when he was shown her photo he said she was “too old for me.” The case is unsolved. A print that does not match one person does not say who did it.` },
  { id: 'rison', q: 'How does the law stand on the death of Rayna Rison?', best: 0, why: 'rules',
    docs: [['Jury verdict, Indiana, 2014', 'Another man was found guilty of her murder. He says he is innocent. His appeal was denied.', 'tibbs'], ['TV station report', 'Says police found pills with her name among Hall’s things. Her family said she did not take them.', 'wthr'], ['Student timeline', 'Says Hall’s belongings were searched in 1994 and birth control with her name was found.', 'radford']],
    fb: `The question is how the law stands, and a verdict answers that. It does not end the argument. Hillel Levin, who wrote the book with Keene, has argued that the wrong man was convicted.` },
  { id: 'count', q: 'How many people did Larry Hall kill?', best: 3, why: 'trace',
    docs: [['Hall to the AP, 2011', 'Said he “picked up” 39 women from 1980 to 1994, and that some ended up dead.', 'ap11'], ['TV station report', 'Says the FBI suspects at least 50, and that Hall confessed to 35 or more and took it back.', 'wthr'], ['Wikipedia, 2026', 'Says some authorities believe 40 to 50. Its fact box has said two confirmed, and 35 to 99 or more.', 'wiki']],
    fb: `He has never been charged with a killing. The numbers come from Hall, who has withdrawn his confessions, and from what investigators suspect.` },
];

// Every case found with its own reporting. st: status colour key.
export const CASES = [
  ['Jessica Roach', 15, 'Georgetown, Illinois, 1993', 'proved', 'Convicted of kidnapping', 'Two juries convicted Hall of kidnapping, in 1995 and 1997. He was not charged with murder.', ['op96', 'op99']],
  ['Tricia Reitler', 19, 'Marion, Indiana, 1993', 'open', 'Missing. No charge.', 'Hall signed a statement and withdrew it. The 1996 court said it held nothing only the killer would know. A TV station reports maps, photos and articles about her in his van. The court lists a flyer.', ['op96', 'wthr']],
  ['Laurie Depies', 20, 'Menasha, Wisconsin, 1992', 'open', 'Missing. No charge.', 'Hall told a Wisconsin agent in 2010 that he did it, in an interview of almost two hours with no lawyer. A search found nothing.', ['abc11', 'wiki']],
  ['Eulalia Chavez', 27, 'Summerfield, Illinois, 1986', 'away', 'Unsolved. Police do not consider him a suspect.', 'Hall claimed it in a letter. The DNA test was inconclusive. A partial print did not match him.', ['nbc26']],
  ['Rayna Rison', 16, 'La Porte, Indiana, 1993', 'away', 'Another man convicted, 2014', 'The convicted man says he is innocent. Pills with her name were reported among Hall’s things.', ['tibbs', 'wthr']],
  ['Denise Pflum', 18, 'Connersville, Indiana, 1986', 'away', 'Missing. Another man was charged and died.', 'Hall is said to have named her. In 2018 he denied it, though he was offered immunity. Another man confessed in 2020 and died before trial.', ['wthr']],
  ['Michelle Dewey', 20, 'Indianapolis, Indiana, 1991', 'open', 'Unsolved. No charge.', 'Hall’s twin brother says Hall told him he did it.', ['wthr']],
  ['Wendy Felton', 16, 'Marion, Indiana, 1987', 'open', 'Missing. No charge.', 'No evidence links Hall. An officer says he never saw Hall admit to it. Police say they cannot rule him out.', ['wthr']],
  ['Jennifer Schmidt', 19, 'Purdue University, Indiana, 1985', 'away', 'Missing. Considered, not pursued.', 'A detective said the reenactment theory did not fit the dates.', ['wthr']],
  ['Linda Weldy', 10, 'La Porte, Indiana, 1987', 'away', 'Unsolved. Police doubt it.', 'Her family believes it was Hall. Investigators told WSBT that others were more likely.', ['wsbt']],
  ['Paulette Webster', 19, 'Chester, Illinois, 1988', 'open', 'Missing. No charge.', 'Rests on a 2011 letter from Hall to an author. Wikipedia quotes it: “If I did it.”', ['wiki']],
  ['Naomi Kidder', 19, 'Wyoming, 1982', 'open', 'Unsolved. No charge.', 'Wikipedia says a document with her name was found in Hall’s possession.', ['wiki']],
  ['Aundria Bowman', 14, 'Hamilton, Michigan, 1989', 'away', 'Another man convicted, 2022', 'Her adoptive father pleaded no contest to second degree murder. The student timeline has her on Hall’s list.', ['bowman', 'radford']],
  ['Berit Beck', 18, 'Fond du Lac, Wisconsin, 1990', 'away', 'Another man convicted, 2018', 'He entered an Alford plea: he agreed the evidence was enough and said he was innocent. The student timeline has her on Hall’s list.', ['beck', 'radford']],
];
export const STAT = { proved: 'Convicted', open: 'Open, no charge', away: 'Points away from Hall' };

export const TRANSFER = {
  x: 'A woman vanished in 1990 and the case was in the news for months. Now an inmate three states away writes to a reporter and says he killed her. He gives her name, the month and the town.',
  q: 'What do you ask for first?',
  opts: [['new', 'One true fact that was never made public', 'This tests knowledge that he could not have read about. The 1996 court looked for it in what Hall said about Tricia Reitler, and did not find it.'], ['long', 'A longer letter with a good deal more in it', 'More detail helps only if it can be checked and was not in the news.'], ['list', 'A full list of other women he says he killed', 'A longer list gives more claims. It does not test this one.'], ['poly', 'A lie detector test, before you do more work', 'In this case one man passed after denying remarks, and Keene passed on his own story. Neither result settled what happened.']],
};

export const HARD = {
  Law: { p: ['The body crossed a state line and the cause of death could not be found. The charge was federal kidnapping, not murder.', 'No physical evidence tied Hall to the crime. The government’s main evidence was his own statement.', 'The confession could be heard by a jury and still be doubted by one. Those are two different questions.', 'The same court treated two kinds of psychology expert in two different ways, three years apart.'], q: ['Read Rule 702 as it stands now. Would Wells be allowed to testify today?', 'Should the test that kept out the second man’s confession also apply to a defendant’s own confession?'], r: ['op96', 'op99', 'op97', 'r702', 'r404', 's1201', 'perkins', 'cobb'] },
  Psychology: { p: ['Doctors for the defense described a man who seeks attention and is easily led. That can explain a false confession. It does not rule out a true one.', 'The government answered with an expert who said the same traits are often found in sex offenders.', 'Hall said he had told police about dreams. Miller said Hall had never called them dreams.', 'With no recording, no one can study what was said to him, or in what order.'], q: ['Which parts of the November 15 session would you need on tape to judge what Hall knew?', 'What would you need to see to tell a false confessor from a guilty man who takes it back?'], r: ['kassin', 'apa', 'nre', 'op96', 'cnnTx'] },
  Criminology: { p: ['One man, many towns and many years. Cases sat with different police departments in several states.', 'Travel to reenactments puts Hall near a great many unsolved cases. It would do the same for anyone who made those trips.', 'At least two names on a list of his alleged victims later ended in another man’s conviction.', 'Some Indiana police thought he was a “wannabe” who confessed for attention. The investigator from Illinois thought he was a killer.'], q: ['How would you work out how many unsolved cases fall near any traveler’s route by chance?', 'What does a suspect list lose when no one records why each name is on it?'], r: ['radford', 'wthr', 'nbc26', 'wsbt', 'bowman', 'beck'] },
};

// ---------- Case file ----------
export const TIMELINE = [
  [0, 'March 29, 1993', 'Tricia Reitler, 19, disappears near Indiana Wesleyan University in Marion.', ['op96']],
  [0, 'September 20, 1993', 'Jessica Roach, 15, is last seen with her bicycle near Georgetown, Illinois. A Revolutionary War reenactment had been held nearby that weekend.', ['op96', 'radford']],
  [0, 'November 8, 1993', 'Her body is found in a cornfield near Perrysville, Indiana, across the state line.', ['op96']],
  [0, 'March 1994', 'Gas City police stop Hall. In the van: a knife, starter fluid, a mask, rope and a flyer about Tricia Reitler. Marion police question him and let him go.', ['op96']],
  [0, 'May to October 1994', 'Girls in several towns report a man in a van following them. A plate number leads to Hall. He admits some of it and disputes the rest.', ['op96']],
  [0, 'November 2, 1994', 'First interview, in Wabash.', ['op96']],
  [0, 'November 15, 1994', 'Second interview. Hall signs a statement. The next day he says he was describing dreams.', ['op96', 'cnnTx']],
  [0, 'December 21, 1994', 'Charged with one count of kidnapping.', ['op96']],
  [0, 'June 1995', 'First trial, eight days. Convicted. Life in prison.', ['op96', 'radford']],
  [1, 'August 27, 1996', 'The court of appeals throws out the conviction and orders a new trial.', ['op96']],
  [1, 'August 13, 1997', 'The trial judge rules on the confession expert.', ['op97']],
  [2, 'August 1997', 'Second trial. Convicted again. Sentenced to life that December.', ['op99', 'radford']],
  [3, 'August 3, 1998', 'Jimmy Keene enters the prison in Springfield, Missouri.', ['datelineTx']],
  [3, 'September 10, 1998', 'The second appeal is argued.', ['op99']],
  [2, 'January 19, 1999', 'The second conviction is upheld.', ['op99']],
  [4, 'November 2010', 'Hall tells a Wisconsin agent that he abducted Laurie Depies. Police announce it in May 2011.', ['abc11']],
  [4, 'May 2011', 'Hall tells the Associated Press by phone that he “picked up” 39 women.', ['ap11']],
  [4, 'November 2014', 'An Indiana jury convicts another man of the murder of Rayna Rison.', ['tibbs']],
  [4, 'July 2022', 'Black Bird, six episodes, starts on Apple TV+.', ['gazette']],
  [4, '2026', 'NBC News reports that a print in the Chavez case does not match Hall.', ['nbc26']],
];
export const PEOPLE = [
  ['Jessica Roach', '15, of Georgetown, Illinois. The only case that ended in a conviction.'],
  ['Tricia Reitler', '19, a first year student at Indiana Wesleyan University. Still missing. Her parents have searched since 1993.'],
  ['Larry Hall', 'A janitor from Wabash, Indiana, born in 1962. He traveled to Civil War and Revolutionary War reenactments. In federal prison for life.'],
  ['Gary Hall', 'His identical twin. He first supported an alibi. He later said he believes his brother is guilty.'],
  ['Gary Miller', 'Investigator, Vermilion County, Illinois. He traced the van to Wabash.'],
  ['Lawrence Beaumont', 'Federal prosecutor. He tried the case twice and made the offer to Keene.'],
  ['Jimmy Keene', 'Convicted in a drug case. Author, with Hillel Levin, of In With the Devil (2010), the source of Black Bird.'],
  ['Richard Ofshe', 'Social psychologist, Berkeley. Studies false confessions.'],
  ['Arthur Traugott', 'Psychiatrist who examined Hall for the defense.'],
  ['Gary Wells', 'Psychologist. Studies eyewitness memory.'],
  ['Diane Wood', 'Appeals judge. Wrote the 1996 opinion.'],
  ['Frank Easterbrook', 'Appeals judge. Sat on both appeals and wrote separately in 1999.'],
];

const OZ = 'https://s3.amazonaws.com/oyez.case-media.mp3/case_data/';
export const CLIPS = {
  connelly: { name: 'Colorado v. Connelly', when: 'Supreme Court, October 8, 1986', note: 'A man walked up to an officer and confessed to a killing. He was hearing voices.', u: OZ + '1986/85-660/19861008a_85-660.delivery.mp3', a: 2289.7, b: 2326.5, src: 'connelly', lines: [[2289.7, 'William Rehnquist', 'So you would be given an opportunity to challenge the truthfulness. What more does due process require under these circumstances?'], [2296.3, 'Thomas Van Cleave', 'It is our contention, Your Honor, that due process requires that the person’s mind not be so diseased so that all of his volitional capacities are gone.'], [2306.2, 'William Rehnquist', 'Why?'], [2306.7, 'Thomas Van Cleave', '… If you have a person running around who is hearing voices who tells him to do this, to do that, I think that person’s … the reliability of that person’s statement …']] },
  daubert: { name: 'Daubert v. Merrell Dow', when: 'Supreme Court, March 30, 1993', note: 'The case that made trial judges gatekeepers for expert evidence.', u: OZ + '1992/92-102/19930330a_92-102.delivery.mp3', a: 951.7, b: 994.6, src: 'daubert', lines: [[951.7, 'Sandra Day O’Connor', '… something that isn’t tested can’t be said to be reliable, and if it isn’t reliable, it can’t assist the trier of fact. Now, doesn’t that suggest that there’s a role for the trial judge in determining at the outset what comes in?']] },
  perry: { name: 'Perry v. New Hampshire', when: 'Supreme Court, November 2, 2011', note: 'Must a judge screen an unreliable eyewitness when police did nothing wrong?', u: OZ + '2011/10-8974/20111102a_10-8974.delivery.mp3', a: 1072.6, b: 1127.3, src: 'perry', lines: [[1072.6, 'Stephen Breyer', '… The judge may exclude evidence if its relevance is outweighed by its prejudice or misleading the jury. So why, in any instance where you think that this statement about to come in is unreliable for various reasons, you say: Judge, will you please look … at Rule 403; I have some experts over here … So since that is already the law and it does apply to every piece of evidence … what is it that you want to change?']] },
  perkins: { name: 'Illinois v. Perkins', when: 'Supreme Court, February 20, 1990', note: 'An officer posed as an inmate and got a confession to murder.', u: OZ + '1989/88-1972/19900220a_88-1972.delivery.mp3', a: 237.4, b: 284, src: 'perkins', lines: [[237.4, 'Sandra Day O’Connor', 'Well, Ms. Friedl, now, if the undercover agent had physically beaten the prisoner up in order to obtain the information, do you think the Fifth Amendment might preclude the use of that information?'], [255.2, 'Marcia Friedl', 'Clearly the due process clause test for that would be available in the …'], [259, 'Sandra Day O’Connor', 'Do you think the Fifth Amendment would preclude it?'], [260.3, 'Marcia Friedl', '… This Court has never specifically held the Fifth Amendment to apply in the undercover context. But the due process test is precisely the same as the Fifth Amendment. …']] },
  cobb: { name: 'Texas v. Cobb', when: 'Supreme Court, January 16, 2001', note: 'A man with a lawyer in a burglary case was questioned about two killings in the same house.', u: OZ + '2000/99-1702/20010116a_99-1702.delivery.mp3', a: 259.6, b: 288.6, src: 'cobb', lines: [[259.6, 'Sandra Day O’Connor', 'Well, a number of courts have come to the conclusion that where the two crimes arise out of the same conduct and are closely related, that you’re going to go ahead and apply the Sixth Amendment requirement to the related but yet uncharged crime. Is that the majority view of lower courts today?']] },
};
export const CNN = { id: 'ampU7wr_z9Y', title: 'To Catch a Serial Killer: Murder in the Midwest', by: 'CNN, 41 minutes', chapters: [[0, 'The missing girls'], [190, 'The suspicious van'], [297, 'The Roach investigation'], [437, 'Larry Hall'], [921, 'The confession'], [1208, 'The evidence'], [1421, 'The plan'], [1782, 'The map'], [2162, 'Lingering questions']] };
export const MORE = [
  ['Dateline NBC, The Inside Man, on the Internet Archive’s TV news collection', 'https://archive.org/details/KNTV_20130128_060000_Dateline_NBC'],
  ['CNN transcript, including Hall’s recorded interview', SRC.cnnTx.u], ['Dateline machine transcript (it has errors in names)', SRC.datelineTx.u],
  ['Apple press release for Black Bird, 2022', 'https://www.apple.com/tv-pr/news/2022/06/apple-releases-trailer-for-limited-drama-series-black-bird-from-executive-producer-dennis-lehane-ahead-of-july-8-2022-global-debut-on-apple-tv'],
];
