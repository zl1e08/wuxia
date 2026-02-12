import React from 'react';
import { SKILLS } from '../data/gameData';

function BattleGrid({ 
  battleState, 
  onSelectUnit, 
  onCellClick, 
  onSelectSkill,
  onEndTurn,
  onFlee 
}) {
  if (!battleState) return null;

  const allUnits = [...battleState.allies, ...battleState.enemies];

  return (
    <div className="battle-container">
      <div className="battle-grid">
        {Array.from({ length: 36 }).map((_, idx) => {
          const x = idx % 6;
          const y = Math.floor(idx / 6);
          const unit = allUnits.find(u => u.x === x && u.y === y && u.hp > 0);
          const inMoveRange = battleState.moveRange.some(p => p.x === x && p.y === y);
          const inAttackRange = battleState.attackRange.some(p => p.x === x && p.y === y);
          const isSelected = battleState.selectedUnit && 
            battleState.selectedUnit.x === x && 
            battleState.selectedUnit.y === y;

          let cellClass = 'grid-cell';
          if (isSelected) cellClass += ' selected';
          else if (inAttackRange) cellClass += ' attack-range';
          else if (inMoveRange) cellClass += ' move-range';

          return (
            <div
              key={idx}
              className={cellClass}
              onClick={() => unit && unit.isAlly ? onSelectUnit(unit) : onCellClick(x, y)}
            >
              {unit && (
                <div className={`unit ${unit.isAlly ? 'ally' : 'enemy'}`}>
                  {unit.icon}
                  <div className="unit-health">
                    <div 
                      className="unit-health-fill" 
                      style={{ width: `${(unit.hp / unit.maxHp) * 100}%` }} 
                    />
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="battle-info">
        <div className="turn-indicator">
          {battleState.turn === 'player' ? '⚔️ 我方回合' : '👹 敌方回合'}
        </div>
        
        {battleState.selectedUnit && (
          <div style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>
            已选择: {battleState.selectedUnit.name} 
            (HP: {battleState.selectedUnit.hp}/{battleState.selectedUnit.maxHp}, 
            内力: {battleState.selectedUnit.qi || 0})
          </div>
        )}

        <div className="skill-buttons">
          {battleState.selectedUnit && battleState.selectedUnit.skills?.map(skillId => {
            const skill = SKILLS[skillId];
            const canUse = (battleState.selectedUnit.qi || 0) >= skill.cost || skill.cost === 0;
            const isActive = battleState.selectedSkill?.id === skillId;
            
            return (
              <button
                key={skillId}
                className={`btn small ${isActive ? 'active' : ''} ${!canUse ? 'disabled' : ''}`}
                onClick={() => onSelectSkill(skillId)}
                title={skill.description}
              >
                {skill.name} {skill.cost > 0 && `(${skill.cost})`}
              </button>
            );
          })}
        </div>

        <div className="skill-buttons" style={{ marginTop: '0.5rem' }}>
          <button className="btn" onClick={onEndTurn}>结束回合</button>
          <button className="btn danger" onClick={onFlee}>逃跑</button>
        </div>
      </div>
    </div>
  );
}

export default BattleGrid;
