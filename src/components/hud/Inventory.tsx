import React from 'react';
import { useSelector } from 'react-redux';
import type { RootState } from '../../store/store';

export const Inventory: React.FC = () => {
    const gold = useSelector((state: RootState) => state.game.gold);

    return (
        <div className="inventory-panel">
            <div className="inventory-grid">
                <div className="item-slot"><span style={{ color: '#d44', fontSize: '10px' }}>STR</span></div>
                <div className="item-slot"><span style={{ color: '#4d4', fontSize: '10px' }}>AGI</span></div>
                <div className="item-slot"></div>
                <div className="item-slot"></div>
                <div className="item-slot"></div>
                <div className="item-slot"></div>
            </div>
            <div className="backpack-row">
                <div className="item-slot backpack"></div>
                <div className="item-slot backpack"></div>
                <div className="item-slot backpack"></div>
            </div>
            <div className="gold-display"><span>⚱</span> {gold.toLocaleString()}</div>
        </div>
    );
};
