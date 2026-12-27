(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.StoryEngine = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const themes = {
    ocean: { label: '海洋', accent: '#70e1ce', glow: '#2a968e', sky: ['#091929','#164c57','#599b91'], ground: ['#164752','#10313f','#081d2c'], orb: '#c3f3da' },
    desert: { label: '荒漠', accent: '#ffbc78', glow: '#c76e48', sky: ['#25192e','#854d48','#e3a36b'], ground: ['#a25e45','#613b3f','#302439'], orb: '#ffe3a4' },
    orbit: { label: '星际', accent: '#b8a9ff', glow: '#7867cd', sky: ['#10152d','#363764','#7373ac'], ground: ['#454570','#282b50','#111832'], orb: '#dcd6ff' }
  };
  const samples = {
    ocean: {
      title: '潮汐档案', genre: '海洋科幻', premise: '海平面上升后，巡航员在废弃海岸寻找最后一座潮汐站。',
      chapter: '第一章 · 失联海岸', stats: [{name:'生命',value:84,max:100},{name:'电量',value:62,max:100},{name:'信号',value:38,max:100}],
      inventory: ['潮汐探针','旧站通行证','便携电池'],
      scenes: [
        {title:'退潮后的灯塔',speaker:'巡航员 · 林澈',text:'潮水退去以后，灯塔的基座露了出来。生锈的门上，仍有一盏微弱的绿灯在闪。',choices:[{label:'检查灯塔入口',next:1},{label:'先扫描周围信号',next:2}]},
        {title:'站点入口',speaker:'站点终端',text:'身份验证通过。站内主电源已离线，备用线路还在工作。你听见门后传来缓慢的机械声。',choices:[{label:'返回海岸',next:0}]},
        {title:'微弱回波',speaker:'潮汐探针',text:'探针捕捉到三次等间隔脉冲。信号源位于灯塔下方，距离约四十米。',choices:[{label:'返回海岸',next:0}]}
      ]
    },
    desert: {
      title: '沙海来信', genre: '荒漠冒险', premise: '旅人穿过失落的沙漠城邦，寻找一封没有寄出的信。',
      chapter: '第一章 · 赤色边境', stats:[{name:'生命',value:91,max:100},{name:'水量',value:57,max:100},{name:'耐力',value:76,max:100}],
      inventory:['折叠水壶','黄铜罗盘','封蜡信笺'],
      scenes:[
        {title:'风蚀驿站',speaker:'旅人 · 阿岚',text:'风把沙丘的边缘磨成细线。驿站的门廊下挂着一枚旧铃，铃声穿过热浪，像是在等人。',choices:[{label:'走进驿站',next:1},{label:'查看罗盘',next:2}]},
        {title:'驿站深处',speaker:'驿站守人',text:'你来得正好。那封信还在柜台后面，只是收信人的名字已经被风吹淡了。',choices:[{label:'返回驿站',next:0}]},
        {title:'罗盘指向',speaker:'旅人 · 阿岚',text:'罗盘的指针在北方偏移了几度。远处的石门从沙地里慢慢显露。',choices:[{label:'返回驿站',next:0}]}
      ]
    },
    orbit: {
      title:'轨道回声', genre:'星际悬疑', premise:'维修员在轨道空间站追查一段来自未来的广播。',
      chapter:'第一章 · 轨道阴影', stats:[{name:'生命',value:88,max:100},{name:'氧气',value:71,max:100},{name:'信号',value:46,max:100}],
      inventory:['维修终端','磁力靴','备用电芯'],
      scenes:[
        {title:'静默观测舱',speaker:'维修员 · 林澈',text:'舷窗外，行星的弧光缓慢移动。被标记为离线的观测舱里，忽然亮起一排指示灯。',choices:[{label:'检查观测舱',next:1},{label:'分析广播',next:2}]},
        {title:'舱门回执',speaker:'站点终端',text:'舱门已解锁。内部温度正常，通讯记录却比系统时钟快了整整一分钟。',choices:[{label:'返回舷窗',next:0}]},
        {title:'广播片段',speaker:'维修终端',text:'解析结果包含三段重复音频。最后一段呼叫了你的名字。',choices:[{label:'返回舷窗',next:0}]}
      ]
    }
  };
  function clone(x) { return JSON.parse(JSON.stringify(x)); }
  function themeFor(text) {
    if (/沙漠|荒漠|沙海|沙丘|荒原|desert|西部/i.test(text)) return 'desert';
    if (/星际|宇宙|太空|空间站|轨道|星舰|space|orbit/i.test(text)) return 'orbit';
    return 'ocean';
  }
  function validate(spec) {
    if (!spec || typeof spec !== 'object' || Array.isArray(spec)) throw Error('设定必须是 JSON 对象');
    for (const key of ['title','genre','premise','chapter']) if (typeof spec[key] !== 'string' || !spec[key].trim()) throw Error('缺少文本字段 ' + key);
    if (!Array.isArray(spec.stats) || !spec.stats.length || spec.stats.length > 6) throw Error('stats 需要 1 至 6 项');
    spec.stats.forEach(s => {
      if (!s || typeof s.name !== 'string' || !s.name.trim() || !Number.isFinite(s.value) || !Number.isFinite(s.max) || s.max <= 0 || s.value < 0 || s.value > s.max) throw Error('状态值必须在 0 和 max 之间');
    });
    if (!Array.isArray(spec.inventory) || spec.inventory.some(v => typeof v !== 'string')) throw Error('inventory 必须是文本数组');
    if (!Array.isArray(spec.scenes) || !spec.scenes.length) throw Error('scenes 至少需要一项');
    spec.scenes.forEach(s => {
      if (!s || !['title','speaker','text'].every(k => typeof s[k] === 'string' && s[k].trim())) throw Error('场景缺少标题、角色或对白');
      if (!Array.isArray(s.choices) || s.choices.some(c => !c || typeof c.label !== 'string' || !Number.isInteger(c.next) || c.next < 0 || c.next >= spec.scenes.length)) throw Error('选项必须指向有效场景');
    });
    return spec;
  }
  function create(spec) {
    validate(spec);
    return { spec: clone(spec), theme: themeFor([spec.genre,spec.premise,spec.chapter].join(' ')), scene: 0, density: 'standard',
      layout: {sidebar:'right', dialogue:'below', status:'standard', dialogueSize:16, accent:null}, history: [] };
  }
  function applyEdit(state, instruction) {
    const text = String(instruction || '').trim();
    const next = clone(state);
    const stat = next.spec.stats.find(s => text.includes(s.name));
    const number = text.match(/(?:改为|改成|设为|设置为|调整为|到|=)\s*(\d+(?:\.\d+)?)/);
    const hex = text.match(/#[0-9a-fA-F]{6}\b/);
    const quoted = text.match(/[「“"](.+?)[」”"]/);
    if (/侧栏|侧边栏/.test(text) && /左侧|右侧/.test(text)) next.layout.sidebar = /左侧/.test(text) ? 'left' : 'right';
    else if (/对话/.test(text) && /上方|下方/.test(text)) next.layout.dialogue = /上方/.test(text) ? 'above' : 'below';
    else if (/状态栏/.test(text) && /紧凑|标准/.test(text)) next.layout.status = /紧凑/.test(text) ? 'compact' : 'standard';
    else if (/对话字号/.test(text) && number) {
      const n=Number(number[1]);
      if(n<12 || n>28) throw Error('对话字号须在 12 至 28 之间');
      next.layout.dialogueSize=n;
    }
    else if (/强调色/.test(text) && hex) next.layout.accent=hex[0];
    else if (/对白/.test(text) && quoted) next.spec.scenes[next.scene].text=quoted[1];
    else if (/场景标题/.test(text) && quoted) next.spec.scenes[next.scene].title=quoted[1];
    else if (stat && number) {
      const n = Number(number[1]);
      if (n > stat.max) throw Error(stat.name + '不能超过 ' + stat.max);
      stat.value = n;
    } else if (/紧凑|简洁/.test(text) && /布局|间距|界面/.test(text)) next.density = 'compact';
    else if (/宽松|舒展|标准/.test(text) && /布局|间距|界面/.test(text)) next.density = 'standard';
    else if (/隐藏|显示/.test(text) && /背包|物品/.test(text)) next.hideInventory = /隐藏/.test(text);
    else if (/海洋|荒漠|沙漠|星际|太空/.test(text) && /主题|风格/.test(text)) next.theme = themeFor(text);
    else throw Error('支持状态值、侧栏位置、对话位置和字号、强调色、对白、标题、背包及主题调整。');
    const previous = clone(state);
    previous.history = [];
    next.history = [...state.history, previous].slice(-20);
    return next;
  }
  function undo(state) {
    if (!state.history.length) return state;
    const prev = clone(state.history[state.history.length - 1]);
    prev.history = state.history.slice(0, -1);
    return prev;
  }
  function navigate(state, n) {
    if (!Number.isInteger(n) || n < 0 || n >= state.spec.scenes.length) throw Error('场景不存在');
    return { ...state, scene: n };
  }
  return { themes, samples, clone, validate, create, applyEdit, undo, navigate, themeFor };
});
