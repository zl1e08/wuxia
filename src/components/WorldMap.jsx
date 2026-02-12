import React from 'react';
import { LOCATIONS } from '../data/gameData';

function WorldMap({ currentLocation, playerLevel, onSelectLocation }) {
  return (
    <div className="world-map">
      {Object.values(LOCATIONS).map(loc => {
        const isLocked = loc.requiredLevel && playerLevel < loc.requiredLevel;
        const isCurrent = currentLocation === loc.id;
        
        return (
          <div
            key={loc.id}
            className="map-location"
            style={{ left: loc.x, top: loc.y }}
            onClick={() => onSelectLocation(loc.id)}
          >
            <div className={`location-icon ${isCurrent ? 'current' : ''} ${isLocked ? 'locked' : ''}`}>
              {loc.icon}
            </div>
            <div className="location-name">
              {loc.name}
              {isLocked && ` (Lv.${loc.requiredLevel})`}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default WorldMap;
