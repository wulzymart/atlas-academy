const assert = require('node:assert/strict');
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
