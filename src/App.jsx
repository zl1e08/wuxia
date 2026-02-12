import React, { useState, useCallback } from 'react';
import CharacterPanel from './components/CharacterPanel';
import WorldMap from './components/WorldMap';
import LocationDetail from './components/LocationDetail';
import BattleGrid from './components/BattleGrid';
import DialogBox from './components/DialogBox';
import LogPanel from './components/LogPanel';
import {
  SKILLS,
  CHARACTER_TEMPLATES,
  ENEMY_TEMPLATES,
  LOCATIONS,
  DIALOGUES,
  calculateExpToLevel,
  generateEnemyPosition,
} from './data/gameData';
import './styles/index.css';

function App() {
  // 游戏状态
  const [gameMode, setGameMode] = useState('map'); // map, battle, dialogue
  const [currentLocation, setCurrentLocation] = useState('village');
  
  // 玩家数据
  const [player, setPlayer] = useState({
    ...CHARACTER_TEMPLATES.player,
    hp: 100,
    qi: 50,
    level: 1,
    exp: 0,
    gold: 50,
  });
  
  // 队伍
  const [party, setParty] = useState([]);
  
  // 战斗状态
  const [battleState, setBattleState] = useState(null);
  
  // 对话状态
  const [dialogState, setDialogState] = useState(null);
  
  // 日志
  const [logs, setLogs] = useState([
    { type: 'system', text: '欢迎来到江湖！你的冒险从青云村开始...' }
  ]);

  // 添加日志
  const addLog = useCallback((text, type = 'system') => {
    setLogs(prev => [...prev.slice(-50), { text, type, time: Date.now() }]);
  }, []);

  // 检查升级
  const checkLevelUp = useCallback((currentPlayer) => {
    const expNeeded = calculateExpToLevel(currentPlayer.level);
    if (currentPlayer.exp >= expNeeded) {
      const newLevel = currentPlayer.level + 1;
      const newPlayer = {
        ...currentPlayer,
        level: newLevel,
        exp: currentPlayer.exp - expNeeded,
        maxHp: currentPlayer.maxHp + 20,
        maxQi: currentPlayer.maxQi + 10,
        hp: currentPlayer.maxHp + 20,
        qi: currentPlayer.maxQi + 10,
        attack: currentPlayer.attack + 3,
        defense: currentPlayer.defense + 2,
      };
      addLog(`🎉 恭喜！你升到了 ${newLevel} 级！`, 'reward');
      return newPlayer;
    }
    return currentPlayer;
  }, [addLog]);

  // 休息恢复
  const handleRest = () => {
    setPlayer(prev => ({
      ...prev,
      hp: prev.maxHp,
      qi: prev.maxQi,
    }));
    setParty(prev => prev.map(member => ({
      ...member,
      hp: member.maxHp,
      qi: member.maxQi,
    })));
    addLog('你在村中休息，恢复了全部生命和内力。', 'heal');
  };

  // 选择地点
  const handleSelectLocation = (locationId) => {
    setCurrentLocation(locationId);
  };

  // 开始战斗
  const startBattle = (locationId) => {
    const location = LOCATIONS[locationId];
    if (!location || location.type !== 'combat') return;
    
    if (player.level < location.requiredLevel) {
      addLog(`你的等级不足，需要达到 ${location.requiredLevel} 级才能挑战此处。`, 'system');
      return;
    }

    // 初始化战斗单位
    const allies = [
      { 
        ...player, 
        unitId: 'player', 
        isAlly: true, 
        x: 0, 
        y: 2, 
        hasActed: false,
        hasMoved: false,
      },
      ...party.map((member, idx) => ({
        ...member,
        unitId: member.id,
        isAlly: true,
        x: 0,
        y: idx === 0 ? 1 : 3,
        hasActed: false,
        hasMoved: false,
      })),
    ];

    // 生成敌人位置
    const occupiedPositions = new Set(allies.map(a => `${a.x},${a.y}`));
    const enemies = location.enemies.map((enemyType, idx) => {
      const template = ENEMY_TEMPLATES[enemyType];
      const pos = generateEnemyPosition(occupiedPositions);
      occupiedPositions.add(`${pos.x},${pos.y}`);
      return {
        ...template,
        unitId: `enemy_${idx}`,
        isAlly: false,
        hp: template.maxHp,
        x: pos.x,
        y: pos.y,
        hasActed: false,
      };
    });

    setBattleState({
      allies,
      enemies,
      turn: 'player',
      selectedUnit: null,
      selectedSkill: null,
      phase: 'select',
      moveRange: [],
      attackRange: [],
      locationId,
    });

    setGameMode('battle');
    addLog(`进入战斗！遭遇了 ${enemies.map(e => e.name).join('、')}！`, 'combat');
  };

  // 开始对话
  const startDialogue = (npcId) => {
    const dialogue = DIALOGUES[npcId];
    if (!dialogue) return;
    
    if (npcId === 'xiaoYue' && party.some(m => m.id === 'xiaoYue')) {
      addLog('小月：有什么需要帮忙的吗？', 'system');
      return;
    }

    setDialogState({
      npcId,
      currentNode: 'initial',
      dialogue: dialogue.initial,
    });
    setGameMode('dialogue');
  };

  // 处理对话选择
  const handleDialogChoice = (choice) => {
    if (choice.action === 'recruit_xiaoyue') {
      const xiaoYue = {
        ...CHARACTER_TEMPLATES.xiaoYue,
        hp: CHARACTER_TEMPLATES.xiaoYue.maxHp,
        qi: CHARACTER_TEMPLATES.xiaoYue.maxQi,
      };
      setParty(prev => [...prev, xiaoYue]);
      addLog('🎉 小月加入了你的队伍！', 'reward');
    }

    if (!choice.next) {
      setDialogState(null);
      setGameMode('map');
      return;
    }

    const nextDialogue = DIALOGUES[dialogState.npcId][choice.next];
    setDialogState(prev => ({
      ...prev,
      currentNode: choice.next,
      dialogue: nextDialogue,
    }));
  };

  // ==================== 战斗系统 ====================
  
  // 计算移动范围
  const calculateMoveRange = (unit) => {
    const range = [];
    const moveRange = unit.moveRange || 3;
    for (let dx = -moveRange; dx <= moveRange; dx++) {
      for (let dy = -moveRange; dy <= moveRange; dy++) {
        if (Math.abs(dx) + Math.abs(dy) <= moveRange && (dx !== 0 || dy !== 0)) {
          const nx = unit.x + dx;
          const ny = unit.y + dy;
          if (nx >= 0 && nx < 6 && ny >= 0 && ny < 6) {
            const occupied = [...battleState.allies, ...battleState.enemies]
              .some(u => u.hp > 0 && u.x === nx && u.y === ny);
            if (!occupied) {
              range.push({ x: nx, y: ny });
            }
          }
        }
      }
    }
    return range;
  };

  // 计算技能范围
  const calculateSkillRange = (unit, skill) => {
    const range = [];
    const skillRange = skill.range;
    
    if (skill.type === 'heal' && skill.range === 0) {
      return [{ x: unit.x, y: unit.y }];
    }

    for (let dx = -skillRange; dx <= skillRange; dx++) {
      for (let dy = -skillRange; dy <= skillRange; dy++) {
        const dist = Math.abs(dx) + Math.abs(dy);
        if (dist <= skillRange && dist > 0) {
          const nx = unit.x + dx;
          const ny = unit.y + dy;
          if (nx >= 0 && nx < 6 && ny >= 0 && ny < 6) {
            range.push({ x: nx, y: ny });
          }
        }
      }
    }
    return range;
  };

  // 选择单位
  const selectUnit = (unit) => {
    if (!unit.isAlly || unit.hasActed || battleState.turn !== 'player') return;
    
    const moveRange = unit.hasMoved ? [] : calculateMoveRange(unit);
    
    setBattleState(prev => ({
      ...prev,
      selectedUnit: unit,
      selectedSkill: null,
      phase: 'select',
      moveRange,
      attackRange: [],
    }));
  };

  // 选择技能
  const selectSkill = (skillId) => {
    const unit = battleState.selectedUnit;
    if (!unit) return;

    const skill = SKILLS[skillId];
    if (skill.cost > (unit.qi || 0) && skill.cost > 0) {
      addLog(`内力不足，无法使用 ${skill.name}`, 'system');
      return;
    }

    const attackRange = calculateSkillRange(unit, skill);

    setBattleState(prev => ({
      ...prev,
      selectedSkill: skill,
      phase: 'action',
      attackRange,
      moveRange: [],
    }));
  };

  // 点击格子
  const handleCellClick = (x, y) => {
    if (battleState.turn !== 'player' || !battleState.selectedUnit) return;

    const unit = battleState.selectedUnit;

    // 移动
    if (battleState.phase === 'select' && !unit.hasMoved) {
      const inMoveRange = battleState.moveRange.some(p => p.x === x && p.y === y);
      if (inMoveRange) {
        const updateUnits = (units) => units.map(u => 
          u.unitId === unit.unitId ? { ...u, x, y, hasMoved: true } : u
        );

        setBattleState(prev => ({
          ...prev,
          allies: updateUnits(prev.allies),
          selectedUnit: { ...unit, x, y, hasMoved: true },
          moveRange: [],
        }));
        addLog(`${unit.name} 移动到了 (${x}, ${y})`, 'system');
        return;
      }
    }

    // 使用技能
    if (battleState.phase === 'action' && battleState.selectedSkill) {
      const inRange = battleState.attackRange.some(p => p.x === x && p.y === y);
      if (!inRange) return;

      const skill = battleState.selectedSkill;

      // 治疗技能
      if (skill.type === 'heal') {
        let target = null;
        if (skill.range === 0) {
          target = unit;
        } else if (skill.targetAlly) {
          target = battleState.allies.find(a => a.x === x && a.y === y && a.hp > 0);
        }

        if (target) {
          const healAmount = skill.heal;
          const newHp = Math.min(target.maxHp, target.hp + healAmount);
          
          const updateUnits = (units) => units.map(u => {
            if (u.unitId === unit.unitId) {
              return { ...u, qi: (u.qi || 0) - skill.cost, hasActed: true };
            }
            if (u.unitId === target.unitId) {
              return { ...u, hp: newHp };
            }
            return u;
          });

          setBattleState(prev => ({
            ...prev,
            allies: updateUnits(prev.allies),
            selectedUnit: null,
            selectedSkill: null,
            phase: 'select',
            attackRange: [],
          }));

          addLog(`${unit.name} 使用 ${skill.name}，${target.name} 恢复了 ${healAmount} 点生命！`, 'heal');
          return;
        }
      }

      // 攻击技能
      if (skill.type === 'attack') {
        const target = battleState.enemies.find(e => e.x === x && e.y === y && e.hp > 0);
        if (target) {
          const damage = Math.max(1, skill.damage + (unit.attack || 0) - (target.defense || 0));
          const newHp = Math.max(0, target.hp - damage);

          const newEnemies = battleState.enemies.map(e =>
            e.unitId === target.unitId ? { ...e, hp: newHp } : e
          );

          const newAllies = battleState.allies.map(u =>
            u.unitId === unit.unitId ? { ...u, qi: (u.qi || 0) - skill.cost, hasActed: true } : u
          );

          setBattleState(prev => ({
            ...prev,
            allies: newAllies,
            enemies: newEnemies,
            selectedUnit: null,
            selectedSkill: null,
            phase: 'select',
            attackRange: [],
          }));

          addLog(`${unit.name} 使用 ${skill.name} 对 ${target.name} 造成 ${damage} 点伤害！`, 'combat');

          if (newHp <= 0) {
            addLog(`${target.name} 被击败了！`, 'combat');
          }

          setTimeout(() => checkBattleEnd(newEnemies), 100);
        }
      }
    }
  };

  // 结束回合
  const endTurn = () => {
    setBattleState(prev => ({
      ...prev,
      selectedUnit: null,
      selectedSkill: null,
      phase: 'select',
      moveRange: [],
      attackRange: [],
      turn: 'enemy',
    }));

    setTimeout(enemyTurn, 500);
  };

  // 敌人回合
  const enemyTurn = () => {
    setBattleState(prev => {
      if (!prev) return prev;

      let newAllies = [...prev.allies];
      let newLogs = [];

      prev.enemies.forEach(enemy => {
        if (enemy.hp <= 0) return;

        let nearestAlly = null;
        let nearestDist = Infinity;

        newAllies.forEach(ally => {
          if (ally.hp > 0) {
            const dist = Math.abs(enemy.x - ally.x) + Math.abs(enemy.y - ally.y);
            if (dist < nearestDist) {
              nearestDist = dist;
              nearestAlly = ally;
            }
          }
        });

        if (nearestAlly && nearestDist <= 1) {
          const damage = Math.max(1, enemy.attack - (nearestAlly.defense || 0));
          newAllies = newAllies.map(a =>
            a.unitId === nearestAlly.unitId ? { ...a, hp: Math.max(0, a.hp - damage) } : a
          );
          newLogs.push({ text: `${enemy.name} 攻击 ${nearestAlly.name}，造成 ${damage} 点伤害！`, type: 'combat' });
        }
      });

      newLogs.forEach(log => addLog(log.text, log.type));

      const allDefeated = newAllies.every(a => a.hp <= 0);
      if (allDefeated) {
        setTimeout(() => handleBattleDefeat(), 100);
      }

      return {
        ...prev,
        allies: newAllies.map(a => ({ ...a, hasActed: false, hasMoved: false })),
        turn: 'player',
      };
    });
  };

  // 检查战斗结束
  const checkBattleEnd = (enemies) => {
    const allDefeated = enemies.every(e => e.hp <= 0);
    if (allDefeated) {
      handleBattleVictory();
    }
  };

  // 战斗胜利
  const handleBattleVictory = () => {
    const location = LOCATIONS[battleState.locationId];
    const totalExp = location.enemies.reduce((sum, e) => sum + ENEMY_TEMPLATES[e].expReward, 0);
    const totalGold = location.enemies.reduce((sum, e) => sum + ENEMY_TEMPLATES[e].goldReward, 0);

    addLog(`🎉 战斗胜利！获得 ${totalExp} 经验，${totalGold} 金币`, 'reward');

    let newPlayer = {
      ...player,
      exp: player.exp + totalExp,
      gold: player.gold + totalGold,
      hp: battleState.allies.find(a => a.unitId === 'player')?.hp || player.hp,
      qi: battleState.allies.find(a => a.unitId === 'player')?.qi || player.qi,
    };
    newPlayer = checkLevelUp(newPlayer);
    setPlayer(newPlayer);

    setParty(prev => prev.map(member => {
      const battleMember = battleState.allies.find(a => a.unitId === member.id);
      return battleMember ? { ...member, hp: battleMember.hp, qi: battleMember.qi } : member;
    }));

    setBattleState(null);
    setGameMode('map');
  };

  // 战斗失败
  const handleBattleDefeat = () => {
    addLog('💀 战斗失败...你回到了村庄休养。', 'combat');
    
    setPlayer(prev => ({
      ...prev,
      hp: Math.floor(prev.maxHp / 2),
      qi: Math.floor(prev.maxQi / 2),
    }));

    setParty(prev => prev.map(member => ({
      ...member,
      hp: Math.floor(member.maxHp / 2),
      qi: Math.floor(member.maxQi / 2),
    })));

    setBattleState(null);
    setCurrentLocation('village');
    setGameMode('map');
  };

  // 逃跑
  const handleFlee = () => {
    addLog('你选择了撤退...', 'system');
    setBattleState(null);
    setGameMode('map');
  };

  return (
    <div className="game-container">
      <div className="game-title">江湖行</div>
      
      <div className="main-layout">
        <CharacterPanel player={player} party={party} />
        
        <div className="panel center-panel">
          <div className="panel-title">
            {gameMode === 'map' ? '🗺️ 江湖地图' : '⚔️ 战斗'}
          </div>
          <div className="panel-content">
            {gameMode === 'map' && (
              <>
                <WorldMap 
                  currentLocation={currentLocation}
                  playerLevel={player.level}
                  onSelectLocation={handleSelectLocation}
                />
                <LocationDetail 
                  currentLocation={currentLocation}
                  playerLevel={player.level}
                  party={party}
                  onRest={handleRest}
                  onStartBattle={startBattle}
                  onStartDialogue={startDialogue}
                />
              </>
            )}
            {gameMode === 'battle' && (
              <BattleGrid 
                battleState={battleState}
                onSelectUnit={selectUnit}
                onCellClick={handleCellClick}
                onSelectSkill={selectSkill}
                onEndTurn={endTurn}
                onFlee={handleFlee}
              />
            )}
          </div>
        </div>
        
        <LogPanel logs={logs} />
      </div>

      {gameMode === 'dialogue' && (
        <DialogBox 
          dialogState={dialogState}
          onChoice={handleDialogChoice}
        />
      )}
    </div>
  );
}

export default App;
