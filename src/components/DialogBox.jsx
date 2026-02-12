import React from 'react';

function DialogBox({ dialogState, onChoice }) {
  if (!dialogState) return null;

  return (
    <div className="dialog-overlay">
      <div className="dialog-box">
        <div className="dialog-header">
          <span>{dialogState.dialogue.icon}</span>
          <span>{dialogState.dialogue.speaker}</span>
        </div>
        <div className="dialog-content">
          {dialogState.dialogue.text}
        </div>
        <div className="dialog-actions">
          {dialogState.dialogue.choices.map((choice, idx) => (
            <div
              key={idx}
              className="dialog-choice"
              onClick={() => onChoice(choice)}
            >
              {choice.text}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default DialogBox;
