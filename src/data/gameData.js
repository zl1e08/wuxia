// 武功技能数据
export const SKILLS = {
  basicAttack: { 
    id: 'basicAttack', 
    name: '普通攻击', 
    damage: 10, 
    range: 1, 
    cost: 0, 
    type: 'attack', 
    description: '基础近战攻击' 
  },
  heavyStrike: { 
    id: 'heavyStrike', 
    name: '重击', 
    damage: 18, 
    range: 1, 
    cost: 15, 
    type: 'attack', 
    description: '蓄力重击，伤害更高' 
  },
  swiftBlade: { 
    id: 'swiftBlade', 
    name: '疾风剑', 
    damage: 12, 
    range: 2, 
    cost: 10, 
    type: 'attack', 
    description: '快速突刺，可攻击两格外的敌人' 
  },
  heal: { 
    id: 'heal', 
    name: '疗伤', 
    heal: 25, 
    range: 0, 
    cost: 20, 
    type: 'heal', 
    description: '运功疗伤，恢复生命' 
  },
  arrowShot: { 
    id: 'arrowShot', 
    name: '射箭', 
    damage: 14, 
    range: 3, 
    cost: 8, 
    type: 'attack', 
    description: '远程射击' 
  },
  healingArts: { 
    id: 'healingArts', 
    name: '医术', 
    heal: 30, 
    range: 2, 
    cost: 15, 
    type: 'heal', 
    targetAlly: true, 
    description: '治疗友方单位' 
  },
};

// 角色模板
export const CHARACTER_TEMPLATES = {
  player: {
    id: 'player',
    name: '无名侠客',
    icon: '🥷',
    maxHp: 100,
    maxQi: 50,
    attack: 15,
    defense: 8,
    speed: 10,
    moveRange: 3,
    skills: ['basicAttack', 'heavyStrike', 'swiftBlade', 'heal'],
  },
  xiaoYue: {
    id: 'xiaoYue',
    name: '小月',
    icon: '🏹',
    maxHp: 70,
    maxQi: 60,
    attack: 12,
    defense: 5,
    speed: 12,
    moveRange: 3,
    skills: ['basicAttack', 'arrowShot', 'healingArts'],
  },
};

// 敌人模板
export const ENEMY_TEMPLATES = {
  bandit: { 
    name: '山贼', 
    icon: '👤', 
    maxHp: 40, 
    attack: 8, 
    defense: 3, 
    expReward: 15, 
    goldReward: 10 
  },
  banditLeader: { 
    name: '山贼头目', 
    icon: '🥷', 
    maxHp: 60, 
    attack: 12, 
    defense: 5, 
    expReward: 30, 
    goldReward: 25 
  },
  wolf: { 
    name: '野狼', 
    icon: '🐺', 
    maxHp: 35, 
    attack: 10, 
    defense: 2, 
    expReward: 12, 
    goldReward: 5 
  },
  ghost: { 
    name: '怨灵', 
    icon: '👻', 
    maxHp: 50, 
    attack: 14, 
    defense: 4, 
    expReward: 25, 
    goldReward: 15 
  },
  templeBoss: { 
    name: '邪修', 
    icon: '😈', 
    maxHp: 120, 
    attack: 18, 
    defense: 8, 
    expReward: 80, 
    goldReward: 100 
  },
  swordMaster: { 
    name: '剑意化身', 
    icon: '⚔️', 
    maxHp: 200, 
    attack: 25, 
    defense: 12, 
    expReward: 200, 
    goldReward: 300 
  },
};

// 地点配置
export const LOCATIONS = {
  village: {
    id: 'village',
    name: '青云村',
    icon: '🏘️',
    description: '一个宁静的小村庄，可以在此休息恢复。',
    x: 30, y: 100,
    type: 'safe',
    actions: ['rest', 'shop'],
  },
  tavern: {
    id: 'tavern',
    name: '醉仙酒馆',
    icon: '🍺',
    description: '江湖人士聚集之地，或许能遇到志同道合之人。',
    x: 130, y: 40,
    type: 'social',
    actions: ['talk', 'recruit'],
  },
  forest: {
    id: 'forest',
    name: '落叶林',
    icon: '🌲',
    description: '村外的树林，时常有山贼出没。适合初出茅庐的侠客历练。',
    x: 250, y: 160,
    type: 'combat',
    enemies: ['bandit', 'bandit', 'wolf'],
    requiredLevel: 1,
  },
  temple: {
    id: 'temple',
    name: '古寺遗迹',
    icon: '🏛️',
    description: '荒废已久的古寺，据说有邪修在此作乱。',
    x: 400, y: 80,
    type: 'combat',
    enemies: ['ghost', 'ghost', 'templeBoss'],
    requiredLevel: 2,
  },
  peak: {
    id: 'peak',
    name: '剑意峰',
    icon: '⛰️',
    description: '传说中的剑道圣地，只有真正的高手才能登顶。',
    x: 550, y: 30,
    type: 'combat',
    enemies: ['swordMaster'],
    requiredLevel: 3,
  },
};

// 对话数据
export const DIALOGUES = {
  xiaoYue: {
    initial: {
      speaker: '小月',
      icon: '🏹',
      text: '客官，我观你气宇不凡，想必也是江湖中人吧？我叫小月，自幼习得些箭术和医术。',
      choices: [
        { text: '你好，我是一名游侠，正在闯荡江湖。', next: 'interested' },
        { text: '你一个人在这里？', next: 'alone' },
        { text: '（离开）', next: null },
      ],
    },
    interested: {
      speaker: '小月',
      icon: '🏹',
      text: '游侠？那可真是巧了！我正想找个同伴一起行走江湖。一个人总是有些寂寞，而且...也不太安全。',
      choices: [
        { text: '你愿意加入我吗？', next: 'invite' },
        { text: '为什么想要离开这里？', next: 'reason' },
      ],
    },
    alone: {
      speaker: '小月',
      icon: '🏹',
      text: '是啊，家人早已不在了。这些年就靠着这点本事，在江湖上讨生活。虽然自由，但有时也会想有个同伴。',
      choices: [
        { text: '要不要和我一起闯荡？', next: 'invite' },
        { text: '保重。（离开）', next: null },
      ],
    },
    reason: {
      speaker: '小月',
      icon: '🏹',
      text: '这个小村子太平静了，我想去看看外面的世界，见识真正的江湖。而且，我的箭术和医术，或许能帮上忙。',
      choices: [
        { text: '那就一起走吧！', next: 'join' },
        { text: '让我再考虑考虑。', next: null },
      ],
    },
    invite: {
      speaker: '小月',
      icon: '🏹',
      text: '你...你是认真的吗？太好了！我一定不会拖后腿的，我的箭术可以远程支援，医术也能帮大家疗伤！',
      choices: [
        { text: '欢迎加入！', next: 'join' },
      ],
    },
    join: {
      speaker: '小月',
      icon: '🏹',
      text: '太好了！从今以后，我们就是同伴了。有什么需要尽管吩咐，小月定当全力以赴！',
      choices: [
        { text: '（小月加入了队伍）', next: null, action: 'recruit_xiaoyue' },
      ],
    },
  },
};

// 工具函数
export const calculateExpToLevel = (level) => level * 50;

export const getRandomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

export const generateEnemyPosition = (existingPositions, gridSize = 6) => {
  let attempts = 0;
  while (attempts < 50) {
    const x = getRandomInt(3, gridSize - 1);
    const y = getRandomInt(0, gridSize - 1);
    const posKey = `${x},${y}`;
    if (!existingPositions.has(posKey)) {
      return { x, y };
    }
    attempts++;
  }
  return { x: 5, y: Math.floor(Math.random() * gridSize) };
};
