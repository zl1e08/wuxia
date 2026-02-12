import React from 'react';
import { LOCATIONS } from '../data/gameData';

function LocationDetail({ 
  currentLocation, 
  playerLevel, 
  party,
  onRest, 
  onStartBattle, 
  onStartDialogue 
}) {
  const loc = LOCATIONS[currentLocation];
  if (!loc) return null;

  const isLocked = loc.requiredLevel && playerLevel < loc.requiredLevel;

  return (
    <div className="location-detail">
      <div className="location-detail-icon">{loc.icon}</div>
      <h2>{loc.name}</h2>
      <p>{loc.description}</p>
      
      <div className="location-actions">
        {loc.type === 'safe' && (
          <button className="btn primary" onClick={onRest}>
            休息恢复
          </button>
        )}
        
        {loc.type === 'social' && (
          <button className="btn primary" onClick={() => onStartDialogue('xiaoYue')}>
            {party.some(m => m.id === 'xiaoYue') ? '与小月交谈' : '寻找同伴'}
          </button>
        )}
        
        {loc.type === 'combat' && (
          <button 
            className={`btn danger ${isLocked ? 'disabled' : ''}`}
            onClick={() => onStartBattle(loc.id)}
            disabled={isLocked}
          >
            {isLocked ? `需要 Lv.${loc.requiredLevel}` : '进入战斗'}
          </button>
        )}
      </div>
    </div>
  );
}

export default LocationDetail;
