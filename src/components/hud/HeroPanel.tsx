import React from 'react';
import { useSelector } from 'react-redux';
import type { RootState } from '../../store/store';
import { AbilityBar } from './AbilityBar';
import { Inventory } from './Inventory';

export const HeroPanel: React.FC = () => {
    const { hp, maxHp, mana, maxMana, level } = useSelector((state: RootState) => state.game);

    const hpPercent = (hp / maxHp) * 100;
    const manaPercent = (mana / maxMana) * 100;

    return (
        <div className="hero-panel">
            <div className="hero-portrait">
                <div className="portrait-img">?</div>
                <div className="hero-level">{level}</div>
                <div className="hero-name">Shadow Fiend</div>
            </div>

            <div className="center-stats">
                <div className="bars-container">
                    <div className="bar-row">
                        <div className="stat-text" id="hp-text">{Math.floor(hp)} / {maxHp}</div>
                        <div className="bar health-bar" style={{ width: `${hpPercent}%` }}></div>
                    </div>
                    <div className="bar-row">
                        <div className="stat-text" id="mana-text">{Math.floor(mana)} / {maxMana}</div>
                        <div className="bar mana-bar" style={{ width: `${manaPercent}%` }}></div>
                    </div>
                </div>
                <AbilityBar />
            </div>

            <Inventory />
        </div>
    );
};
