# 江湖行 - 武侠RPG Demo

一个基于 React 的武侠题材战旗RPG游戏原型。

## 功能特性

### 🎮 核心系统
- 角色属性系统（生命、内力、攻击、防御、速度）
- 经验值和升级系统
- 金币系统

### ⚔️ 战旗战斗
- 6x6 网格战场
- 回合制战斗
- 移动/攻击范围显示
- 多种武功技能

### 🗺️ 大地图探索
- 5个地点：青云村、醉仙酒馆、落叶林、古寺遗迹、剑意峰
- 等级限制系统
- 休息恢复功能

### 👥 同伴系统
- 同伴招募（小月）
- 多阶段分支对话
- 队伍协同作战

## 快速开始

### 安装依赖
```bash
npm install
```

### 启动开发服务器
```bash
npm run dev
```

### 构建生产版本
```bash
npm run build
```

## 项目结构

```
wuxia-rpg-project/
├── src/
│   ├── components/          # React 组件
│   │   ├── CharacterPanel.jsx   # 角色面板
│   │   ├── WorldMap.jsx         # 大地图
│   │   ├── LocationDetail.jsx   # 地点详情
│   │   ├── BattleGrid.jsx       # 战斗网格
│   │   ├── DialogBox.jsx        # 对话框
│   │   └── LogPanel.jsx         # 日志面板
│   ├── data/
│   │   └── gameData.js      # 游戏数据配置
│   ├── styles/
│   │   └── index.css        # 样式文件
│   ├── App.jsx              # 主应用组件
│   └── main.jsx             # 入口文件
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 游玩指南

1. 从青云村开始，可以休息恢复
2. 去醉仙酒馆招募小月作为同伴
3. 去落叶林战斗升级
4. 达到 Lv.2 后挑战古寺遗迹
5. 达到 Lv.3 后挑战剑意峰Boss

## 技术栈

- React 18
- Vite
- CSS3

## 后续开发计划

- [ ] 更多武功技能
- [ ] 装备系统
- [ ] 更多同伴角色
- [ ] 存档/读档功能
- [ ] 音效系统
- [ ] 迁移到 Godot 引擎
