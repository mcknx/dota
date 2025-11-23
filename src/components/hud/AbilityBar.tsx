import React, { useEffect, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../../store/store';
import { useSkill } from '../../store/gameSlice';
import { mockService } from '../../store/mockService';

const Ability = ({ skillKey, skill }: { skillKey: string, skill: any }) => {
    const dispatch = useDispatch();
    const overlayRef = useRef<HTMLDivElement>(null);
    const abilityRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (skill.onCooldown) {
            const overlay = overlayRef.current;
            const abilityEl = abilityRef.current;
            if (!overlay || !abilityEl) return;

            let timeLeft = skill.cooldown;
            const step = 50;

            overlay.style.height = '100%';
            abilityEl.style.filter = 'grayscale(100%)';

            const interval = setInterval(() => {
                timeLeft -= step;
                const pct = (timeLeft / skill.cooldown) * 100;
                overlay.style.height = `${Math.max(0, pct)}%`;

                if (timeLeft <= 0) {
                    clearInterval(interval);
                    abilityEl.style.filter = 'grayscale(0%)';
                }
            }, step);

            return () => clearInterval(interval);
        } else {
            if (overlayRef.current) overlayRef.current.style.height = '0%';
            if (abilityRef.current) abilityRef.current.style.filter = 'grayscale(0%)';
        }
    }, [skill.onCooldown, skill.cooldown]);

    const isUltimate = skillKey === 'r';
    const isPassive = skillKey === 'e';

    const handleClick = async () => {
        if (!skill.onCooldown && !isPassive) {
            // Optimistic update
            dispatch(useSkill(skillKey));
            // Simulate backend call
            await mockService.sendAbilityCast(skillKey);
        }
    };

    return (
        <div
            ref={abilityRef}
            className={`ability ${isUltimate ? 'ultimate' : ''} ${isPassive ? 'passive' : ''}`}
            onClick={handleClick}
        >
            <span className="hotkey">{skillKey.toUpperCase()}</span>
            <div className="cooldown-overlay" ref={overlayRef}></div>
        </div>
    );
};

export const AbilityBar: React.FC = () => {
    const skills = useSelector((state: RootState) => state.game.skills);

    return (
        <div className="abilities-container">
            {Object.keys(skills).map(key => (
                <Ability key={key} skillKey={key} skill={skills[key]} />
            ))}
        </div>
    );
};
