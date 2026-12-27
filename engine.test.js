const test = require('node:test');
const assert = require('node:assert/strict');
const E = require('./engine.js');
const {artwork} = require('./art.js');

test('all three sample specifications validate and generate distinct art', () => {
  const arts = new Set();
  for (const theme of ['ocean','desert','orbit']) {
    const state=E.create(E.samples[theme]);
    assert.equal(state.theme,theme);
    const svg=artwork(theme,E.themes[theme],state.spec.title);
    assert.match(svg,/^<svg/); arts.add(svg);
  }
  assert.equal(arts.size,3);
});
test('an edit changes only its target and can be undone', () => {
  const start=E.create(E.samples.ocean);
  const changed=E.applyEdit(start,'把生命改为 72');
  assert.equal(changed.spec.stats[0].value,72);
  const restored=E.clone(changed); restored.spec.stats[0].value=84; restored.history=[];
  assert.deepEqual(restored,start);
  assert.deepEqual(E.undo(changed),start);
  assert.equal(start.spec.stats[0].value,84);
});
test('successive local edits and undo preserve unrelated content', () => {
  const start=E.create(E.samples.ocean);
  const a=E.applyEdit(start,'界面布局紧凑');
  const b=E.applyEdit(a,'隐藏背包');
  const c=E.applyEdit(b,'把电量设为 30');
  assert.equal(c.density,'compact'); assert.equal(c.hideInventory,true);
  assert.equal(c.spec.stats[1].value,30);
  const back=E.undo(E.undo(c));
  assert.equal(back.density,'compact'); assert.equal(back.hideInventory,undefined);
  assert.deepEqual(E.undo(back),start);
});
test('bad data and invalid edits fail without changing state', () => {
  const s=E.create(E.samples.ocean);
  assert.throws(() => E.applyEdit(s,'把生命改为 101'));
  assert.throws(() => E.applyEdit(s,'无效指令'));
  assert.throws(() => E.navigate(s,99));
  const spec=E.clone(s.spec); spec.scenes[0].choices[0].next=99;
  assert.throws(() => E.create(spec));
  assert.equal(s.spec.stats[0].value,84);
});
test('navigation and theme edits keep the scene data', () => {
  const s=E.navigate(E.create(E.samples.ocean),1);
  const t=E.applyEdit(s,'把主题改成星际');
  assert.equal(t.theme,'orbit'); assert.equal(t.scene,1);
  assert.deepEqual(t.spec,s.spec);
  assert.equal(E.undo(t).theme,'ocean');
});
test('eight consecutive targeted edits preserve unrelated data and undo twice', () => {
  const start=E.create(E.samples.ocean);
  const edits=['把侧栏放到左侧','把对话放到上方','状态栏改为紧凑',
    '对话字号改为 20','强调色改为 #ffcc88','把对白改为「灯亮了。」',
    '把场景标题改为「灯塔回声」','隐藏背包'];
  const states=[start];
  for(const edit of edits)states.push(E.applyEdit(states.at(-1),edit));
  const last=states.at(-1);
  assert.deepEqual(last.layout,{sidebar:'left',dialogue:'above',status:'compact',dialogueSize:20,accent:'#ffcc88'});
  assert.equal(last.spec.scenes[0].text,'灯亮了。');
  assert.deepEqual(last.spec.scenes[1],start.spec.scenes[1]);
  assert.deepEqual(last.spec.stats,start.spec.stats);
  assert.deepEqual(E.undo(E.undo(last)),states[6]);
});
