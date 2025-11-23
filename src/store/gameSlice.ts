import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export interface Skill {
    cooldown: number;
    onCooldown: boolean;
    lastUsed?: number; // Timestamp
}

export interface GameState {
    hp: number;
    maxHp: number;
    mana: number;
    maxMana: number;
    gold: number;
    level: number;
    skills: { [key: string]: Skill };
    heroPosition: { x: number; z: number };
    targetPosition: { x: number; z: number } | null;
}

const initialState: GameState = {
    hp: 1250,
    maxHp: 2200,
    mana: 450,
    maxMana: 800,
    gold: 2450,
    level: 15,
    skills: {
        q: { cooldown: 3000, onCooldown: false },
        w: { cooldown: 5000, onCooldown: false },
        e: { cooldown: 0, onCooldown: false },
        r: { cooldown: 10000, onCooldown: false }
    },
    heroPosition: { x: 0, z: 0 },
    targetPosition: null,
};

const gameSlice = createSlice({
    name: 'game',
    initialState,
    reducers: {
        setHp(state, action: PayloadAction<number>) {
            state.hp = Math.min(Math.max(0, action.payload), state.maxHp);
        },
        setMana(state, action: PayloadAction<number>) {
            state.mana = Math.min(Math.max(0, action.payload), state.maxMana);
        },
        takeDamage(state, action: PayloadAction<number>) {
            state.hp = Math.max(0, state.hp - action.payload);
        },
        useSkill(state, action: PayloadAction<string>) {
            const key = action.payload;
            const skill = state.skills[key];
            if (skill && !skill.onCooldown) {
                skill.onCooldown = true;
                skill.lastUsed = Date.now();
            }
        },
        resetSkill(state, action: PayloadAction<string>) {
            const key = action.payload;
            if (state.skills[key]) {
                state.skills[key].onCooldown = false;
            }
        },
        setHeroPosition(state, action: PayloadAction<{ x: number; z: number }>) {
            state.heroPosition = action.payload;
        },
        setTargetPosition(state, action: PayloadAction<{ x: number; z: number } | null>) {
            state.targetPosition = action.payload;
        },
        // For mock data initialization
        initializeGame(state, action: PayloadAction<Partial<GameState>>) {
            return { ...state, ...action.payload };
        }
    },
});

export const {
    setHp, setMana, takeDamage, useSkill, resetSkill,
    setHeroPosition, setTargetPosition, initializeGame
} = gameSlice.actions;

export default gameSlice.reducer;
