import React from 'react';
import { TopBar } from './TopBar';
import { Minimap } from './Minimap';
import { HeroPanel } from './HeroPanel';

export const HUD: React.FC = () => {
    return (
        <div id="hud-layer">
            <TopBar />
            <div className="bottom-dashboard">
                <Minimap />
                <HeroPanel />
                <div className="right-spacer"></div>
            </div>
        </div>
    );
};
