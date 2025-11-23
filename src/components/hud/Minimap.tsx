import React from 'react';
import { useSelector } from 'react-redux';
import type { RootState } from '../../store/store';

export const Minimap: React.FC = () => {
    const { heroPosition } = useSelector((state: RootState) => state.game);
    const mapSize = 50;
    const limit = mapSize / 2;
    const xPercent = ((heroPosition.x + limit) / mapSize) * 100;
    const zPercent = ((heroPosition.z + limit) / mapSize) * 100;

    return (
        <div className="minimap-container">
            <div className="minimap-bg"></div>
            <div
                id="minimap-hero"
                className="minimap-hero"
                style={{ left: `${xPercent}%`, top: `${zPercent}%` }}
            ></div>
        </div>
    );
};
