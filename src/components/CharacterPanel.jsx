import React from 'react';
import { calculateExpToLevel } from '../data/gameData';

function CharacterPanel({ player, party }) {
  return (
    <div className="panel">
      <div className="panel-title">👤 角色状态</div>
      <div className="panel-content">
        <div className="character-avatar">{player.icon}</div>
        <div className="character-name">{player.name}</div>
        <div className="character-level">Lv.{player.level} · 💰{player.gold}</div>
        
        <div className="stat-bar">
          <div className="stat-label">
            <span>生命</span>
            <span>{player.hp}/{player.maxHp}</span>
          </div>
          <div className="stat-track">
            <div 
              className="stat-fill health" 
              style={{ width: `${(player.hp / player.maxHp) * 100}%` }} 
            />
          </div>
        </div>
        
        <div className="stat-bar">
          <div className="stat-label">
            <span>内力</span>
            <span>{player.qi}/{player.maxQi}</span>
          </div>
          <div className="stat-track">
            <div 
              className="stat-fill qi" 
              style={{ width: `${(player.qi / player.maxQi) * 100}%` }} 
            />
          </div>
        </div>
        
        <div className="stat-bar">
          <div className="stat-label">
            <span>经验</span>
            <span>{player.exp}/{calculateExpToLevel(player.level)}</span>
          </div>
          <div className="stat-track">
            <div 
              className="stat-fill exp" 
              style={{ width: `${(player.exp / calculateExpToLevel(player.level)) * 100}%` }} 
            />
          </div>
        </div>

        <div className="attributes">
          <div className="attribute">
            <span>攻击</span>
            <span className="attribute-value">{player.attack}</span>
          </div>
          <div className="attribute">
            <span>防御</span>
            <span className="attribute-value">{player.defense}</span>
          </div>
          <div className="attribute">
            <span>速度</span>
            <span className="attribute-value">{player.speed}</span>
          </div>
          <div className="attribute">
            <span>移动</span>
            <span className="attribute-value">{player.moveRange}</span>
          </div>
        </div>

        {party.length > 0 && (
          <>
            <div className="panel-title" style={{ margin: '1rem -1rem 0', padding: '0.5rem 1rem' }}>
              👥 队伍成员
            </div>
            {party.map(member => (
              <div key={member.id} className="party-member">
                <div className="party-member-icon">{member.icon}</div>
                <div className="party-member-info">
                  <div className="party-member-name">{member.name}</div>
                  <div className="party-member-hp">HP: {member.hp}/{member.maxHp}</div>
                </div>
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  );
}

export default CharacterPanel;
