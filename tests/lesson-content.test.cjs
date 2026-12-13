const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

function checkText(value, location) {
  assert.equal(typeof value, 'string', location);
  assert.ok(value.trim(), location);
}

function checkTextList(values, minimum, location) {
  assert.ok(Array.isArray(values), location);
  assert.ok(values.length >= minimum, location);
  values.forEach((value, index) => checkText(value, `${location}[${index}]`));
}

function checkWeeks(firstWeek, lastWeek) {
  const filename = path.join(__dirname, '..', 'lesson-copy.js');
  assert.ok(fs.existsSync(filename), 'lesson-copy.js must define the curriculum copy');
  const source = fs.readFileSync(filename, 'utf8');
  const lessons = vm.runInNewContext(`${source}\nlessonCopy`, {}, { filename });
  const priorRecords = lessons.slice(0, firstWeek - 1).flat();
  const uniqueRecords = new Set(priorRecords.map(record => JSON.stringify(record)));

  for (let week = firstWeek; week <= lastWeek; week += 1) {
    const records = lessons[week - 1];
    assert.ok(Array.isArray(records), `week ${week}`);
    assert.equal(records.length, 6, `week ${week} needs six lessons`);

    for (let index = 0; index < records.length; index += 1) {
      const location = `week ${week}, lesson ${index + 1}`;
      const record = records[index];
      assert.ok(record && typeof record === 'object', location);
      for (const field of ['goal', 'takeaway', 'check']) {
        checkText(record[field], `${location} ${field}`);
      }
      assert.ok(Array.isArray(record.sections) && record.sections.length, `${location} sections`);
      record.sections.forEach(({ heading, paragraphs }, section) => {
        checkText(heading, `${location} section ${section + 1} heading`);
        checkTextList(paragraphs, 1, `${location} section ${section + 1} paragraphs`);
      });
      checkText(record.example?.setup, `${location} example setup`);
      checkTextList(record.example?.steps, 2, `${location} example steps`);
      checkText(record.example?.result, `${location} example result`);
      for (const field of ['trace', 'debug', 'challenge', 'extension']) {
        checkText(record.lab?.[field], `${location} lab ${field}`);
      }
      const signature = JSON.stringify(record);
      assert.ok(!uniqueRecords.has(signature), `${location} duplicates another lesson`);
      uniqueRecords.add(signature);
    }
  }
}

test('weeks 1–12 contain six complete, distinct lessons per week', () => checkWeeks(1, 12));
test('weeks 13–24 contain six complete, distinct lessons per week', () => checkWeeks(13, 24));
test('weeks 25–36 contain six complete, distinct lessons per week', () => checkWeeks(25, 36));
test('weeks 37–48 contain six complete, distinct lessons per week', () => checkWeeks(37, 48));

const readAsset = name => fs.readFileSync(path.join(__dirname, '..', name), 'utf8');
const storageKey = 'atlas-academy-pages-study-v1';
const escapeHTML = value => value.replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[character]);
const displayedText = value => value.replace(/`([^`\n]+)`/g, '$1');
const lessonRecords = () => vm.runInNewContext(readAsset('lesson-copy.js') + '\nlessonCopy');

function loadApp(saved = {}) {
  const elements = new Map();
  const documentEvents = new Map();
  const windowEvents = new Map();
  const location = { hash: '' };
  const storage = new Map([[storageKey, JSON.stringify(saved)]]);
  const classList = { remove() {}, toggle() {} };
  function element(selector) {
    if (!elements.has(selector)) elements.set(selector, { classList, focus() {} });
    return elements.get(selector);
  }
  const context = vm.createContext({
    document: {
      body: { classList },
      querySelector: element,
      addEventListener: (type, handler) => documentEvents.set(type, handler),
    },
    localStorage: {
      getItem: key => storage.get(key),
      setItem: (key, value) => storage.set(key, value),
    },
    location,
    navigator: { onLine: true },
    window: {
      scrollTo() {},
      addEventListener: (type, handler) => windowEvents.set(type, handler),
    },
  });
  const scripts = [...readAsset('index.html').matchAll(/<script src="\.\/([^"]+)"><\/script>/g)];
  for (const [, filename] of scripts) vm.runInContext(readAsset(filename), context, { filename });

  return {
    navigate(hash) {
      location.hash = hash;
      windowEvents.get('hashchange')();
      return element('#view').innerHTML;
    },
    input(target) {
      documentEvents.get('input')({ target });
    },
    change(target) {
      return documentEvents.get('change')({ target: { dataset: {}, ...target } });
    },
    click(button) {
      documentEvents.get('click')({ target: { closest: () => ({ dataset: {}, hasAttribute: () => false, ...button }) } });
    },
    submit() {
      documentEvents.get('submit')({ target: { id: 'quizform' }, preventDefault() {} });
    },
    evaluate: source => vm.runInContext(source, context),
    element,
    saved: () => JSON.parse(storage.get(storageKey)),
  };
}

function verifyInOrder(html, fragments, route) {
  let position = 0;
  for (const fragment of fragments) {
    const start = html.indexOf(fragment, position);
    assert.ok(start >= 0, route + ' is missing or misplaces ' + fragment);
    position = start + fragment.length;
  }
}

test('all weeks have exact assignments shared across lesson routes and the Resources filter', () => {
  const app = loadApp();
  const catalogSize = app.evaluate('courses.length');
  const resourcesIn = html => html.match(/<a class="resource"[^>]*>[\s\S]*?<\/a>/g) || [];
  assert.equal(resourcesIn(app.navigate('#resources')).length, catalogSize);
  const allAssignments = app.evaluate('weeklyResources');
  assert.equal(allAssignments.length, 48);
  for (let week = 1; week <= 48; week += 1) {
    const assignments = allAssignments[week - 1];
    assert.ok(assignments.length, `week ${week}`);
    assert.equal(new Set(assignments.map(({ url }) => url)).size, assignments.length);
    app.navigate('#resources');
    app.change({ id: 'resourceweek', value: String(week) });
    const filtered = resourcesIn(app.element('#view').innerHTML);
    assert.equal(filtered.length, assignments.length);
    for (const { source, title, url } of assignments) {
      assert.ok(Number.isInteger(source) && source >= 0 && source < catalogSize);
      assert.ok(title.trim() && new URL(url).protocol === 'https:');
      assert.ok(filtered.some(link => link.includes(escapeHTML(title)) && link.includes(escapeHTML(url))));
    }
    for (let chapter = 1; chapter <= 6; chapter += 1) {
      assert.deepEqual(resourcesIn(app.navigate(`#lesson/${week}/${chapter}`)), filtered);
    }
  }
});

test('resource access filters apply to the selected week and can be reset from empty results', () => {
  const app = loadApp();
  app.navigate('#resources');
  app.change({ id: 'resourceweek', value: '3' });
  app.change({ id: 'resourcefilter', value: 'paid' });
  assert.match(app.element('#view').innerHTML, /No paid resources assigned for Week 3/);
  app.click({ id: 'reset-resource-access' });
  assert.match(app.element('#view').innerHTML, /Automatic Differentiation/);
  assert.match(app.element('#view').innerHTML, /value="3" selected/);
  app.change({ id: 'resourceweek', value: '8' });
  app.change({ id: 'resourcefilter', value: 'paid' });
  assert.match(app.element('#view').innerHTML, /Core Track/);
  assert.doesNotMatch(app.element('#view').innerHTML, /Supervised Fine-Tuning/);
  app.change({ id: 'resourcefilter', value: 'free' });
  assert.match(app.element('#view').innerHTML, /Supervised Fine-Tuning/);
  assert.doesNotMatch(app.element('#view').innerHTML, /Core Track/);
  app.change({ id: 'resourceweek', value: 'all' });
  assert.match(app.element('#view').innerHTML, /PyTorch tutorials/);
  assert.doesNotMatch(app.element('#view').innerHTML, /Core Track/);
});

test('weekly resource data is part of the offline app shell', () => {
  assert.ok(vm.runInNewContext(readAsset('sw.js') + '\nSHELL.includes("./weekly-resources.js")', {
    self: { addEventListener() {} },
  }));
});

test('all 288 lesson routes render their authored outline, code, output and lab controls', () => {
  const app = loadApp();
  const lessons = lessonRecords();
  for (const [weekIndex, records] of lessons.entries()) {
    for (const [chapterIndex, record] of records.entries()) {
      const week = weekIndex + 1;
      const chapter = chapterIndex + 1;
      const route = '#lesson/' + week + '/' + chapter;
      const html = app.navigate(route);
      const article = html.match(/<article\b[^>]*>([\s\S]+)<\/article>/)[1];
      const prose = article.replace(/<\/?code>/g, '');
      const escaped = value => escapeHTML(displayedText(value));
      const sectionFragments = sections => sections.flatMap(section => [
        '<h3>' + escaped(section.heading) + '</h3>',
        ...section.paragraphs.map(value => '<p>' + escaped(value) + '</p>'),
      ]);
      const deeperSections = record.sections.slice(2);
      verifyInOrder(prose, [
        '<h3>What you’ll learn</h3>', escaped(record.goal),
        ...sectionFragments(record.sections.slice(0, 2)),
        '<h3>Worked example</h3>', '<p>' + escaped(record.example.setup) + '</p>',
        '<ol class="example-steps">', ...record.example.steps.map(step => '<li>' + escaped(step) + '</li>'),
        '</ol>', '<p>' + escaped(record.example.result) + '</p>',
        ...(deeperSections.length ? ['<details', 'Taking it further</summary>', ...sectionFragments(deeperSections), '</details>'] : []),
        '<h3>Try it</h3>', ...Object.values(record.lab).map(escaped),
        'data-lab="' + week + '-' + chapterIndex + '"',
        '<h3>Takeaways</h3>', escaped(record.takeaway), escaped(record.check),
      ], route);
      const source = app.evaluate(`entry(weeks[${weekIndex}], ${chapterIndex})`);
      const file = 'atlas_w' + week + '_lab' + chapter + '.py';
      assert.ok(html.includes('href="' + route + '" aria-current="page"'), route);
      assert.ok(article.includes('data-file="' + file + '"'), route);
      assert.ok(article.includes('data-copy'), route);
      assert.ok(article.includes('<code>' + escapeHTML(source.code) + '</code>'), route);
      assert.ok(article.includes('<code>' + escapeHTML(source.output) + '</code>'), route);
      assert.ok(!prose.includes(escapeHTML(source.theory.split('\n')[0])), route + ' still displays the legacy theory');
      const displayed = [
        record.goal, ...record.sections.slice(0, 2).flatMap(section => [section.heading, ...section.paragraphs]),
        record.example.setup, ...record.example.steps, record.example.result,
        ...deeperSections.flatMap(section => [section.heading, ...section.paragraphs]),
        ...Object.values(record.lab), record.takeaway, record.check,
      ].map(displayedText);
      const readingMinutes = Math.ceil(displayed.join(' ').split(/\s+/).length / 175 + source.code.split('\n').length / 12);
      assert.deepEqual(Array.from(app.evaluate(`lessonText(lessonCopy[${weekIndex}][${chapterIndex}])`)), displayed, route);
      assert.ok(article.includes(' · ' + readingMinutes + ' min read'), route);
    }
  }
});

test('curriculum search links to visible and disclosed copy with escaped, literal highlights', () => {
  const app = loadApp();
  app.navigate('#curriculum');
  function search(query) {
    app.input({ id: 'search', value: query });
    return app.element('#matches').innerHTML;
  }
  for (const [query, route, highlight] of [
    ['fixed order and calculate', '#lesson/1/1', 'fixed order and calculate'],
    ['90 successes and 10 failures', '#lesson/1/1', '90 successes and 10 failures'],
    ['LITERAL <END>', '#lesson/4/5', 'literal &lt;end&gt;'],
    ['now < until', '#lesson/26/2', 'now &lt; until'],
    ['[5.0, 13.0, 12.0]', '#lesson/1/1', '[5.0, 13.0, 12.0]'],
    ['hypot(*(', '#lesson/1/1', 'hypot(*('],
  ]) {
    const html = search(query);
    const links = [...html.matchAll(/<a class="hit" href="([^"]+)">([\s\S]*?)<\/a>/g)];
    assert.ok(links.some(([, href, excerpt]) => href === route &&
      excerpt.includes('<mark>' + highlight + '</mark>')), query);
    assert.ok(!html.includes('<end>'), query + ' creates an unescaped element');
  }
  assert.match(search('Store an ordered schema alongside observations'), /No lessons match/);
  assert.match(search('<img src=x onerror=alert(1)>'), /No lessons match/);
});

test('all 48 assessment routes use the same 960 questions as the released version', () => {
  const app = loadApp();
  const banksJSON = app.evaluate('JSON.stringify(weeks.map(questions))');
  const banks = JSON.parse(banksJSON);
  assert.equal(banks.length, 48);
  assert.equal(banks.flat().length, 960);
  assert.equal(createHash('sha256').update(banksJSON).digest('hex'),
    'a9165feada9332d980d6d2c9857d440995557a16ed0612a5892f5e76c4441c84');
  for (const [index, bank] of banks.entries()) {
    const html = app.navigate('#quiz/' + (index + 1));
    assert.equal(bank.length, 20);
    assert.equal((html.match(/class="card question"/g) || []).length, 20);
    assert.ok(html.includes(escapeHTML(bank[0].q)));
  }
});

test('existing lab completion, quiz selections and week notes survive and can still be edited', async () => {
  const bank = JSON.parse(loadApp().evaluate('JSON.stringify(questions(weeks[0]))'));
  const firstAnswer = bank[0].a;
  const firstIndex = bank[0].opts.indexOf(firstAnswer);
  const app = loadApp({
    labs: { '1-1': true }, notes: { 1: 'Saved <note>' },
    place: { 1: 2 }, chapterAnswers: { 1: { 0: firstAnswer } },
  });

  const lesson = app.navigate('#lesson/1/2');
  assert.ok(lesson.includes('data-lab="1-1" checked'));
  assert.ok(lesson.includes('id="labmark1">✓</span>'));
  assert.ok(lesson.includes('>Saved &lt;note&gt;</textarea>'));
  app.input({ id: 'notes', value: 'Updated note' });
  await app.change({ dataset: { lab: '1-1' }, checked: false });
  assert.equal(app.element('#labmark1').textContent, 2);
  assert.equal(app.saved().labs['1-1'], false);
  assert.equal(app.saved().notes[1], 'Updated note');
  assert.equal(app.saved().place[1], 2);

  const quiz = app.navigate('#quiz/1');
  assert.ok(quiz.includes('name="q0" value="' + firstIndex + '" checked'));
  await app.change({ name: 'q1', value: String(bank[1].opts.indexOf(bank[1].a)) });
  app.submit();
  assert.equal(app.saved().chapterAnswers[1][0], firstAnswer);
  assert.equal(app.saved().chapterAnswers[1][1], bank[1].a);
  assert.equal(app.saved().scores[1], 2);
  assert.ok(app.element('#view').innerHTML.includes(escapeHTML(bank[0].why)));
});

test('service worker installs a complete offline shell and removes only previous Atlas caches', async () => {
  const origin = 'https://example.test';
  const base = origin + '/academy/';
  const workers = new Map();
  const caches = new Map([
    ['atlas-academy-pages-4.0', new Map()],
    ['other-app-cache', new Map()],
  ]);
  let activeCache, installRequests, skippedWaiting, claimedClients;
  function request(url, options = {}) {
    return { url: new URL(url, base).href, method: 'GET', ...options };
  }
  vm.runInNewContext(readAsset('sw.js'), {
    self: {
      addEventListener: (type, handler) => workers.set(type, handler),
      skipWaiting: async () => { skippedWaiting = true; },
      clients: { claim: async () => { claimedClients = true; } },
    },
    caches: {
      open: async name => {
        if (!caches.has(name)) caches.set(name, new Map());
        return {
          addAll: async requests => {
            activeCache = name;
            installRequests = requests;
            requests.forEach(item => caches.get(name).set(item.url, { url: item.url }));
          },
          match: async (value, options) => {
            const url = new URL(value.url || value, base);
            if (options?.ignoreSearch) url.search = '';
            return caches.get(name).get(url.href);
          },
        };
      },
      keys: async () => [...caches.keys()],
      delete: async name => caches.delete(name),
    },
    Request: function (url, options) { return request(url, options); },
    URL,
    location: { origin },
    fetch: async () => { throw new Error('Offline'); },
  }, { filename: 'sw.js' });
  function runEvent(type, fields = {}) {
    return new Promise(resolve => {
      workers.get(type)({ ...fields, waitUntil: resolve, respondWith: resolve });
    });
  }

  await runEvent('install');
  assert.notEqual(activeCache, 'atlas-academy-pages-4.0');
  assert.ok(skippedWaiting);
  for (const filename of ['', 'index.html', 'style.css', 'academy.js', 'lesson-copy.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png']) {
    assert.ok(installRequests.some(item => item.url === base + filename && item.cache === 'reload'), filename);
  }
  await runEvent('activate');
  assert.ok(claimedClients);
  assert.deepEqual([...caches.keys()], ['other-app-cache', activeCache]);
  const lessonCopyResponse = await runEvent('fetch', { request: request('./lesson-copy.js?offline=1') });
  assert.equal(lessonCopyResponse.url, base + 'lesson-copy.js');
  const navigationResponse = await runEvent('fetch', { request: request('./unlisted', { mode: 'navigate' }) });
  assert.equal(navigationResponse.url, base + 'index.html');
});
