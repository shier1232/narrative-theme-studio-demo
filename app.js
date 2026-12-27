(function () {
  'use strict';
  const E = StoryEngine, byId = id => document.getElementById(id);
  let state = E.create(E.samples.ocean), lastArt = '';
  function icon(id) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg','svg');
    const use = document.createElementNS(svg.namespaceURI,'use');
    use.setAttribute('href','#i-' + id); svg.append(use); return svg;
  }
  function el(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
  }
  function write(id, value) { byId(id).textContent = value; }
  function message(text, bad = false) {
    write('feedback',text); byId('feedback').classList.toggle('bad',bad);
  }
  function render() {
    const {spec, theme, scene, density} = state, palette = E.themes[theme], current = spec.scenes[scene];
    document.documentElement.style.setProperty('--accent',state.layout.accent || palette.accent);
    document.documentElement.style.setProperty('--glow',palette.glow);
    document.body.classList.toggle('compact',density === 'compact');
    document.body.classList.toggle('sidebar-left',state.layout.sidebar === 'left');
    document.body.classList.toggle('dialogue-above',state.layout.dialogue === 'above');
    document.body.classList.toggle('status-compact',state.layout.status === 'compact');
    document.documentElement.style.setProperty('--dialogue-size',state.layout.dialogueSize+'px');
    const artKey = theme + ':' + spec.title;
    if (artKey !== lastArt) {
      byId('art').innerHTML = StoryArt.artwork(theme,palette,spec.title);
      lastArt = artKey;
    }
    write('genre',spec.genre); write('chapter',spec.chapter);
    write('scene-title',current.title); write('premise',spec.premise);
    write('scene-index',String(scene+1).padStart(2,'0') + ' / ' + String(spec.scenes.length).padStart(2,'0'));
    write('speaker',current.speaker); write('avatar',Array.from(current.speaker)[0]);
    write('dialogue-text',current.text);
    byId('choices').replaceChildren(...current.choices.map((choice,i) => {
      const button = el('button','choice'); button.type='button';
      button.append(el('b','',String(i+1).padStart(2,'0')),el('span','',choice.label));
      button.addEventListener('click',() => { state=E.navigate(state,choice.next); render(); });
      return button;
    }));
    byId('stats').replaceChildren(...spec.stats.map(stat => {
      const row=el('div','stat-row'), label=el('div','stat-label');
      label.append(el('span','',stat.name),el('span','stat-number',stat.value+' / '+stat.max));
      const track=el('div','track'), fill=el('div','fill');
      track.setAttribute('role','progressbar'); track.setAttribute('aria-label',stat.name);
      track.setAttribute('aria-valuemin','0'); track.setAttribute('aria-valuemax',stat.max);
      track.setAttribute('aria-valuenow',stat.value); fill.style.width=(100*stat.value/stat.max)+'%';
      track.append(fill); row.append(label,track); return row;
    }));
    byId('inventory-panel').hidden = !!state.hideInventory;
    byId('inventory-panel').style.display = state.hideInventory ? 'none' : '';
    write('item-count',spec.inventory.length+' 件');
    byId('inventory').replaceChildren(...spec.inventory.map(name => {
      const item=el('div','item'); item.append(icon('box'),el('span','',name)); return item;
    }));
    write('theme-name',palette.label); write('density',density === 'compact' ? '紧凑' : '标准');
    write('scene-count',spec.scenes.length+' 个'); byId('undo').disabled=!state.history.length;
  }
  byId('sample').addEventListener('change',event => {
    if (!E.samples[event.target.value]) return;
    state=E.create(E.samples[event.target.value]); render(); message('已载入示例作品。');
  });
  byId('edit-form').addEventListener('submit',event => {
    event.preventDefault();
    try {
      state=E.applyEdit(state,byId('instruction').value); render();
      byId('instruction').value=''; message('调整已应用，其他场景内容保持不变。');
    } catch (error) { message(error.message,true); }
  });
  byId('undo').addEventListener('click',() => { state=E.undo(state); render(); message('已撤销上一次调整。'); });
  const modal=byId('spec-dialog');
  const game=byId('game-dialog');
  function renderGame() {
    const {spec,theme,scene}=state, current=spec.scenes[scene], palette=E.themes[theme];
    const art=StoryArt.artwork(theme,palette,spec.title).replace(/id="([^"]+)"/g,'id="game-$1"').replace(/url\(#([^)]+)\)/g,'url(#game-$1)');
    byId('game-art').innerHTML=art;
    byId('game-portrait').innerHTML=StoryArt.portrait(theme,palette);
    write('game-title',spec.title); write('game-chapter',spec.chapter+' · '+current.title);
    write('game-speaker',current.speaker); write('game-text',current.text);
    byId('game-stats').replaceChildren(...spec.stats.map(s=>{
      const box=el('div','game-stat'); box.append(el('span','',s.name),el('b','',s.value+' / '+s.max)); return box;
    }));
    byId('game-choices').replaceChildren(...current.choices.map((c,i)=>{
      const button=el('button','choice'); button.type='button';
      button.append(el('b','',String(i+1).padStart(2,'0')),el('span','',c.label));
      button.addEventListener('click',()=>{state=E.navigate(state,c.next);render();renderGame();});
      return button;
    }));
  }
  byId('open-game').addEventListener('click',()=>{renderGame();game.showModal();});
  byId('close-game').addEventListener('click',()=>game.close());
  byId('open-spec').addEventListener('click',() => {
    byId('spec-input').value=JSON.stringify(state.spec,null,2); write('spec-error',''); modal.showModal();
  });
  byId('close-spec').addEventListener('click',() => modal.close());
  byId('reset-spec').addEventListener('click',() => {
    byId('spec-input').value=JSON.stringify(E.samples.ocean,null,2); write('spec-error','');
  });
  byId('spec-form').addEventListener('submit',event => {
    event.preventDefault();
    try {
      const next=E.create(JSON.parse(byId('spec-input').value));
      state=next; byId('sample').value='custom'; render(); modal.close(); message('自定义设定已生成预览。');
    } catch (error) { write('spec-error',error.message); }
  });
  render();
})();
