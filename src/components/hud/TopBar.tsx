import React from 'react';
import { useSelector } from 'react-redux';
import type { RootState } from '../../store/store';

export const TopBar: React.FC = () => {
    const { gameTime, isDayTime } = useSelector((state: RootState) => state.ui);

    return (
        <div className="top-bar">
            <div className="team-score radiant">12</div>
            <div className="clock">
                <span id="game-time">{gameTime}</span>
                <div className="day-night-icon">{isDayTime ? '☀' : '☾'}</div>
            </div>
            <div className="team-score dire">15</div>
        </div>
    );
};
