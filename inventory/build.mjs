// Regenerate the journal views from the reviewed course snapshot. No network or npm packages.
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';

const path = name => new URL(name, import.meta.url);
const read = name => readFileSync(path(name), 'utf8');
const data = JSON.parse(read('course.json'));
const book = JSON.parse(read('book.json'));
const { source, layers, exercises, journalLesson } = data;
// Keep the complete TU Delft catalog as provenance. Only the Haskell chapters enter the journal and site.
const courseOrder = (a, b) => a.chapter - b.chapter || a.part - b.part;
const items = data.items.filter(x => x.kind === 'chapter').sort(courseOrder);
const chapters = items.filter(x => x.part === 1);
const notes = JSON.parse(read('../lessons.json'));
const journal = new Map(notes.map(x=>[x.lesson,x]));
// Keep the Boolean exercise tied to the exact equations tested in GHCi.
const practiceFor = note => {
  const practice = note?.practice;
  if (!practice?.booleanExamples) return practice;
  const lines = read('../'+note.exerciseCode).split(/\r?\n/);
  const equations = name => {
    const rows = lines.filter(line=>line.startsWith(name+' ')).map(line=>{
      const tokens = line.trim().split(/\s+/);
      const [,left,right,equals,result] = tokens;
      assert(tokens.length === 5 && equals === '=' &&
        ['True','False','_','a'].includes(left) && ['True','False','_','b'].includes(right) &&
        (['True','False'].includes(result) || (result==='a' && left==='a') || (result==='b' && right==='b')),
        'Unsupported Boolean equation in '+line);
      return {line,left,right,result};
    });
    assert(rows.length, 'No equations for '+name);
    return {name,rows};
  };
  return {...practice,booleanExamples:practice.booleanExamples.map(({title,and,or})=>({
    title,and:equations(and),or:equations(or)
  }))};
};
const published = { source, layers, exercises, book, journalLesson, items: items.map(x=>({
  ...x, concepts: journal.get(x.id)?.concepts ?? [],
  alternateTitle: journal.get(x.id)?.alternateTitle,
  practice: practiceFor(journal.get(x.id)),
  worksheet: journal.get(x.id)?.practice ? journal.get(x.id).exerciseCode : undefined,
  companion: journal.get(x.id)?.companionCode,
  followUps: journal.get(x.id)?.followUps,
  comparison: journal.get(x.id)?.comparison,
  operatorInventory: journal.get(x.id)?.operatorInventory,
  workedExercises: journal.get(x.id)?.checksCode ? journal.get(x.id).exercise : undefined,
  guide: journal.get(x.id)?.transcript
})) };
const homework = [...new Set(exercises.map(x => x.group))];
const subtitles = items.filter(x => x.transcript);
const isDone = status => status === 'done' || status === 'linked';
const complete = x => Object.values(x.progress).every(s => isDone(s) || s === 'na');
const started = x => layers.slice(1).some(({ id }) => ['done','partial'].includes(x.progress[id]));
// The current lesson is an editorial choice. Progress gaps and personal marks never change the sequence.
const position = items.findIndex(x => x.id === journalLesson);
assert(position >= 0 && journal.has(journalLesson), 'Select a lesson with notes for journalLesson');
const current = items[position];
const next = items[position + 1];
const variants = items.flatMap(x => Object.values(x.video));
const blob = 'https://github.com/' + source.repository + '/blob/' + source.commit + '/';
const unique = arr => assert.equal(new Set(arr).size, arr.length, 'Duplicate ID or resource');
const link = (text, url) => '[' + text + '](' + url + ')';
const table = (head, rows) => [head, head.map(() => '---'), ...rows]
  .map(row => '| ' + row.join(' | ') + ' |').join('\n');
const join = xs => xs.filter(Boolean).join(' · ');
const pages = parts => parts.filter(Boolean).join('\n\n') + '\n';
const chapterName = x => x.title.replace(/^\d+\. /, '').replace(/ Part \d+$/, '');
const section = x => 'chapter-' + x.chapter;
const hw = n => 'HW' + String(n).padStart(2, '0');
const stamp = ms => {
  const seconds = Math.round(ms / 1000);
  return Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2,'0');
};
const local = location => {
  const [file, hash] = location.split('#');
  assert(file && !file.startsWith('/') && !file.split('/').includes('..'), location);
  const text = read('../' + file);
  if (hash) assert(text.split('\n').some(line => /^#+ /.test(line) &&
    line.replace(/^#+ /,'').toLowerCase().replace(/[^\p{L}\p{N}_ -]/gu,'').replaceAll(' ','-') === hash),
    'Missing evidence heading ' + location);
};

// Counts describe the pinned 2015 archive. Review these checks alongside any new source revision.
assert.deepEqual(layers.map(x => x.id), Array.from({length:8}, (_,i) => 'L' + (i+1)));
assert.deepEqual([data.items.length, data.items.filter(x=>x.transcript).length,
  data.items.flatMap(x=>Object.values(x.video)).length], [37,34,109]);
assert.deepEqual([items.length, chapters.length, subtitles.length, variants.length,
  exercises.length, homework.length], [29,12,29,87,84,11]);
unique(items.map(x => x.id));
unique(items.map(x => x.chapter + '/' + x.part));
assert.deepEqual(chapters.map(x=>x.chapter), Array.from({length:12}, (_,i)=>i));
for (const {chapter} of chapters) {
  const parts = items.filter(x=>x.chapter === chapter).map(x=>x.part);
  assert.deepEqual(parts, parts.map((_,i)=>i+1), 'Missing part in Chapter '+chapter);
}
unique(notes.map(x => x.lesson));
assert.deepEqual(notes, [...notes].sort(courseOrder), 'Keep lessons.json in numeric chapter and part order');
const videoIndex = read('../README.md').split('## Video index')[1].split('\n## ')[0];
const indexedLessons = [...videoIndex.matchAll(/^\| \[(\d{3}) · /gm)].map(match=>match[1]);
assert.deepEqual(indexedLessons, notes.map(x=>x.lesson), 'List every journal entry in chapter and part order');
for (const note of notes) {
  const item = items.find(x=>x.id === note.lesson);
  assert(item && item.chapter === note.chapter && item.part === note.part, note.lesson);
  for (const field of ['notes','transcript','questions','exercise','exerciseCode','companionCode','checksCode','independentExperiment','followUps','comparison','operatorInventory']) {
    if (note[field]) local(note[field]);
  }
  if (!note.practice) continue;
  const {setup,checks,verifiedWith} = note.practice;
  assert(note.exerciseCode.endsWith('.hs') && setup.length && checks.length && verifiedWith, note.lesson);
  unique(checks.map(x=>x.expression));
  for (const x of checks) assert(x.expression.trim() && x.answer.trim() && x.reason.trim(),note.lesson);
  if (note.practice.reload) {
    const {firstCount,initial,added} = note.practice.reload;
    const code = read('../'+note.exerciseCode).split(/\r?\n/).filter(line=>line.trim() && !line.startsWith('--'));
    assert.deepEqual(setup,code,'Keep the browser replay in sync with '+note.exerciseCode);
    assert(Number.isInteger(firstCount) && firstCount > 0 && firstCount < setup.length);
    for (const expression of [initial,added]) assert(checks.some(c=>c.expression===expression), expression);
    assert(setup.slice(0,firstCount).some(line=>line.startsWith(initial.split(' ')[0]+' ')));
    assert(setup.slice(firstCount).some(line=>line.startsWith(added.split(' ')[0]+' ')));
  }
  assert.equal(note.sources.subtitles,item.transcript);
  assert.equal(note.sources.slides,item.slides.pdf);
}
unique(subtitles.map(x => x.transcript));
unique(variants);
unique(exercises.map(x => x.file));
// The 2015 course and Hutton's second edition use different chapter orders.
const bookChapter = ref => ref.split('.')[0];
const primaryChapters = [1,2,3,4,5,6,7,13,10,8,9,15];
assert.equal(book.edition, 2);
assert.deepEqual(Object.keys(book.lessons).sort(), items.map(x=>x.id).sort(), 'Book map must cover each lesson');
const used = new Set();
for (const {id,chapter} of items) {
  const entry = book.lessons[id];
  assert(entry.sections.length && entry.note.trim(), 'Missing reading for '+id);
  const refs = [...entry.sections, ...entry.related];
  unique(refs);
  for (const ref of refs) {
    assert(book.sections[ref] && book.chapters[bookChapter(ref)], 'Unknown book section '+ref+' for '+id);
    used.add(ref);
  }
  assert(entry.sections.every(ref=>Number(bookChapter(ref)) === primaryChapters[chapter]), 'Check main chapter for '+id);
  for (const [ref,detail] of Object.entries(entry.detail ?? {})) assert(refs.includes(ref) && detail.trim(), id);
}
assert.equal(used.size, Object.keys(book.sections).length, 'Unused book section');
let lastPage = 1;
for (const [ref,{title,pdfPage}] of Object.entries(book.sections)) {
  assert(/^\d+\.\d+$/.test(ref) && title.trim() && Number.isInteger(pdfPage) &&
    pdfPage >= lastPage && pdfPage <= book.pdfPages, 'Check title or PDF page for '+ref);
  lastPage = pdfPage;
}
for (const [i,x] of items.entries()) {
  assert(!i || x.sourceLine > items[i-1].sourceLine, 'Unexpected course sequence');
  assert.equal(Object.keys(x.progress).length, layers.length, x.id);
  assert.equal(x.progress.L1, x.transcript ? 'linked' : 'gap', x.id);
  assert(Object.values(x.video).every(href => /^https?:\/\/.+\.mp4$/.test(href)), x.id);
  if (x.transcript) assert(x.transcript.startsWith(blob + 'transcripts/') && x.subtitleEndMs > 0, x.id);
  if (x.kind === 'chapter') {
    for (const ext of ['pdf','pptx']) assert.equal(x.slides[ext], blob + 'slides/Chapter' + x.chapter + '.' + ext);
    assert(x.transcript.includes('Chapter%20'+x.chapter+'%20') && x.transcript.endsWith('Part%20'+x.part+'.srt'), x.id);
  }
  for (const {id} of layers.slice(1)) {
    const s = x.progress[id];
    assert(['todo','partial','done','na'].includes(s), x.id + ' ' + id);
    if (s === 'na') assert(x.note?.trim(), 'Explain the exemption for ' + x.id);
    if (s === 'done' || s === 'partial') {
      assert(x.evidence[id], 'Missing evidence for ' + x.id + ' ' + id);
      local(x.evidence[id]);
    }
  }
}
for (const x of exercises) {
  assert.equal(x.url, blob + x.file);
  assert.equal(x.group, x.file.split('/')[1]);
  assert(['todo','partial','done'].includes(x.status), x.file);
  if (x.status !== 'todo') {
    assert(x.evidence, 'Link work for ' + x.file);
    local(x.evidence);
  }
}

const nav = '[Study journal](../README.md) · [Recordings](README.md) · [Book map](BOOK.md) · [Eight layers](PROGRESS.md) · [Exercises](EXERCISES.md) · [Browser inventory](https://netxpert.ch/functional-programming-101-erik-meijer/) · [Source archive](course.json)';
const sourceRef = link('TU Delft’s course repository',source.readme) + ' at ' + link(source.commit.slice(0,8),
  'https://github.com/' + source.repository + '/commit/' + source.commit);
const summary = '**Lesson progress** · ' + items.filter(complete).length + ' complete · ' +
  items.filter(x => started(x) && !complete(x)).length + ' in progress · ' +
  items.filter(x => !started(x)).length + ' awaiting study notes';
const courseLink = x => link('Chapter '+x.chapter+' · '+chapterName(x)+', Part '+x.part,
  'https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/'+x.id);
const sequence = join(['**Current lesson**', courseLink(current), next && '**Next**', next && courseLink(next)]);
const overview = pages([
  '**' + chapters.length + ' chapters** · ' + items.length + ' Haskell lessons · ' +
  subtitles.length + ' transcripts · ' + chapters.length +
  ' slide decks · ' + exercises.length + ' exercise files',
  summary,
  sequence
]).trimEnd();

const refsLabel = refs => refs.map(s=>'§'+s).join(', ');
const recordingTable = group => table(['ID','TU Delft title','Study focus','Hutton · 2nd ed.','Video','SRT end'],group.map(x => [
  x.evidence.L2 ? link(x.id, '../'+x.evidence.L2) : x.id,
  join([x.title, journal.get(x.id)?.alternateTitle]), x.focus,
  link(refsLabel(book.lessons[x.id].sections), 'BOOK.md#'+section(x)),
  join([x.youtube && link('YouTube',x.youtube), ...Object.entries(x.video).map(([label,url]) =>
    link(label === 'video' ? 'edX' : label,url))]),
  x.transcript ? link(stamp(x.subtitleEndMs), x.transcript) : 'No SRT'
]));
const sections = items.flatMap(x => {
  if (x.part !== 1) return [];
  const group = hw(x.chapter);
  return ['## Chapter ' + x.chapter,
    join(['**' + chapterName(x) + '**',link('PDF', x.slides.pdf),link('PowerPoint',x.slides.pptx),
      homework.includes(group) && link(group,'EXERCISES.md#'+group.toLowerCase()),
      x.chapter === 0 && link('Related quicksort exercise','EXERCISES.md#hw01')]),
    recordingTable(items.filter(y => y.chapter === x.chapter))];
});
const recordings = pages([
  '# FP101x · Functional programming through Haskell', nav,
  'The **' + items.length + ' Haskell lessons** follow ' + sourceRef + '. The original chapter and part numbers are preserved. The separate source archive retains the book presentation and jam sessions for reference. They do not enter the study plan or progress totals.',
  sequence,
  '**Chapters** · ' + join(chapters.map(x => link(String(x.chapter),'#chapter-'+x.chapter))),
  'Choose a resolution for the original MP4. The **SRT end** link opens the official subtitles and shows the last cue rounded to the nearest second, a guide to study time. Linked IDs open our notes. Slide decks cover a whole chapter.',
  'The ' + variants.length + ' media links reproduce the original chapter listings. Playback on these older hosts is unverified. The guide uses our own topic labels. Homework links are based on subject matter.',
  ...sections,
  '## Source notes',
  'All ' + items.length + ' chapter parts have subtitles. Chapter 7 uses the shorter title “Functional Parser” in the subtitle filenames.',
  'The archive also contains the ' + link('homework instructions',source.exerciseGuide) + ' and a ' +
    link('historical Mac installer',source.legacyInstaller) + '. The installer is outside the lesson and exercise counts.'
]);

const liveBook = 'https://netxpert.ch/functional-programming-101-erik-meijer/#book';
const bookRefs = (entry,refs) => refs.map(ref=>{
  const s = book.sections[ref];
  return join(['**§'+ref+'** '+s.title,'p. '+s.pdfPage,entry.detail?.[ref]]);
}).join('<br>') || '—';
const bookPage = pages([
  '# FP101x · Reading guide', nav,
  book.author + ', ' + link('*'+book.title+'*','https://doi.org/'+book.doi) + ', second edition ('+book.year+'). '+
    link('Search the interactive book map',liveBook)+' · '+link('Mapping data','book.json'),
  'We matched each part in '+sourceRef+' to the second edition by topic and example. The 2015 course predates this edition. The matches and study questions are our own. Related sections offer practice or background.',
  'Pages count from the cover of the '+book.pdfPages+'-page PDF in `'+book.pdfFile+'`. The first page listed is where the section begins. Use section numbers with other copies. Select a lesson ID to open that reading in the browser.',
  table(['TU Delft chapter','Lessons','Hutton chapter'],chapters.map(x=>{
    const group = items.filter(y=>y.chapter===x.chapter);
    const n = bookChapter(book.lessons[x.id].sections[0]);
    return [link(x.chapter+' · '+chapterName(x),'#'+section(x)),x.id+'–'+group.at(-1).id,n+' · '+book.chapters[n]];
  })),
  ...chapters.flatMap(x=>[
    '## Chapter '+x.chapter,
    link(chapterName(x),'README.md#'+section(x)),
    table(['Lesson','Main sections','Related reading','Study question'],items.filter(y=>y.chapter===x.chapter).map(y=>{
      const entry = book.lessons[y.id];
      return [link(y.id,liveBook+'/'+y.id)+' · Part '+y.part,bookRefs(entry,entry.sections),
        bookRefs(entry,entry.related),entry.note];
    }))
  ]),
  '## Maintaining the map',
  'Update [book.json](book.json) by lesson ID. Keep the section titles and page numbers in book order. Then run the [inventory checks](PROGRESS.md#update-the-tracker).'
]);

const statusLabel = {linked:'Linked', gap:'Gap', done:'✓', partial:'Partial',todo:'·',na:'N/A'};
const cell = (x,id) => {
  const label = statusLabel[x.progress[id]];
  if(id === 'L1') return link(label,'README.md#'+section(x));
  return x.evidence[id] ? link(label,'../'+x.evidence[id]) : label;
};
const breakdown = table(['Layer','Work to record','Done or linked','Partial or gap','To do','N/A'],layers.map(l=>{
  const values = items.map(x => x.progress[l.id]);
  const count = (...states) => values.filter(x => states.includes(x)).length;
  return ['**'+l.id+' · '+l.name+'**',l.description,count('done','linked'),count('partial','gap'),count('todo'),count('na')];
}));
const matrix = table(['ID','Recording',...layers.map(l=>l.id)],items.map(x=>[
  x.id, link(x.title.replace('Jam Session - ','').replace('Functional Programming in ', ''), 'README.md#'+section(x)),
  ...layers.map(l=>cell(x,l.id))]));
const progress = pages([
  '# Progress across eight layers',nav,summary,sequence,
  '## Layer totals',
  'These counts cover the ' + items.length + ' Haskell lectures. L1 measures catalog coverage. L2–L8 track our contributions. Viewing and homework completion are independent of these counts.',
  breakdown,
  '## Evidence by recording',
  '**Linked** means that the original media links, transcript and any chapter deck are indexed. **Gap** flags a missing transcript. Click a **✓** or **Partial** to open the completed or partial work. A dot marks work still to do. **N/A** requires an explanation.',
  matrix,
  '## Review notes',
  ...items.filter(x=>x.note).map(x=>'**'+x.id+'** · '+x.note),
  '## Update the tracker',
  'For personal study, open [My progress](https://netxpert.ch/functional-programming-101-erik-meijer/#personal). Select a layer or exercise to cycle through To do, Partial and Done. Each browser stores its own marks. To update the shared journal, follow these steps.',

  '1. Set `journalLesson` in [course.json](course.json) to the ID of the lesson being studied. The next lesson follows in numeric chapter and part order, even when earlier lessons have open work. Each recording has eight entries in `progress`. Keep L1 aligned with the source inventory. For L2–L8 choose `todo`, `partial`, `done` or `na`.\n' +
  '2. For partial or completed work, add a matching entry in `evidence`, such as `"L3": "lessons/003/questions.md"`. Paths start at the repository root. Explain any `na` entry in `note`.\n' +
  '3. For an exercise, change its own `status` from `todo` to `partial` or `done` and add an `evidence` path. Register new notes in [lessons.json](../lessons.json) and the [journal](../README.md#video-index).',
  'From the project root, regenerate the tables, journal summary and browser view with Node.js. The second command checks the snapshot, evidence links and rendered files without writing changes.',
  '```bash\nnode inventory/build.mjs\nnode inventory/build.mjs --check\n```',
  'Commit the data and regenerated views together. The [portfolio workflow](https://github.com/hansschenker/hansschenker.github.io/actions/workflows/pages.yml) publishes the latest main branch on its next deployment. Source links stay pinned to the reviewed revision until a new comparison with TU Delft.'
]);

const bySet = group => exercises.filter(e => e.group === group);
const topic = group => {
  const n = Number(group.slice(2));
  const row = chapters.find(x => x.chapter === n);
  return row ? link(n+' · '+chapterName(row),'README.md#chapter-'+n) : 'No matching chapter';
};
const homeworkPage = pages([
  '# Exercise inventory', nav,
  '**' + exercises.length + ' Haskell files in ' + homework.length + ' homework sets.** ' +
    exercises.filter(e=>e.status==='done').length + ' checked · ' +
    exercises.filter(e=>e.status==='partial').length + ' in progress · ' +
    exercises.filter(e=>e.status==='todo').length + ' open.',
  'Each filename opens the original code. The topics and chapter links are our reading guide. Some files contain possible answers or partial definitions. '+link('TU Delft’s guidance',source.exerciseGuide)+' warns of typos and recommends checking the MOOC question.',
  table(['Set','Files','Related chapter','Checked'],homework.map(group=>[
    link(group,'#'+group.toLowerCase()),bySet(group).length,topic(group),bySet(group).filter(e=>e.status==='done').length])),
  'There is no HW00 or HW02 directory in this snapshot. HW01 also revisits [quicksort from Chapter 0](../lessons/002/README.md#the-missing-equals-sign). HW12 has no corresponding recording or deck. File numbers follow the originals, including gaps.',
  ...homework.flatMap(group=>['## '+group,
    group === 'HW12' && 'Exercises 4 and 5 have identical source content. Each retains its own link and progress.',
    table(['Source file','Topic','Progress'],bySet(group).map(x=>[
      link(x.file.split('/').pop(),x.url),x.topic,x.evidence ? link(statusLabel[x.status],'../'+x.evidence) : 'To do'
    ]))])
]);

const replace = (file, pattern, value) => {
  const text = read(file);
  assert(pattern.test(text), 'Missing generated block in '+file);
  return text.replace(pattern, (_, start, end) => start + value + end);
};
const generated = {
  'README.md': recordings, 'BOOK.md': bookPage, 'PROGRESS.md': progress, 'EXERCISES.md': homeworkPage,
  '../README.md': replace('../README.md', /(<!-- course-summary -->)[\s\S]*?(<!-- \/course-summary -->)/, '\n\n'+overview+'\n\n'),
  'index.html': replace('index.html', /(<script id="inventory-data" type="application\/json">)[\s\S]*?(<\/script>)/,
    JSON.stringify(published).replaceAll('<','\\u003c'))
};
const check = process.argv.includes('--check');
for(const [file, text] of Object.entries(generated)){
  if(check) assert(read(file) === text, 'Stale view: ' + file + '. Run node inventory/build.mjs');
  else writeFileSync(path(file),text);
}
console.log((check?'Verified':'Updated')+' '+items.length+' recordings, '+used.size+' book sections, '+layers.length+' layers and '+exercises.length+' homework files.');
