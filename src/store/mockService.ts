import type { GameState } from './gameSlice';

// Simulating a backend delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const mockService = {
    async fetchInitialGameState(): Promise<Partial<GameState>> {
        await delay(800); // Simulate network latency
        return {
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
        };
    },

    async sendMoveCommand(x: number, z: number): Promise<{ success: boolean; x: number; z: number }> {
        await delay(50); // Fast socket-like response
        // In a real app, validation would happen here
        return { success: true, x, z };
    },

    async sendAbilityCast(key: string): Promise<{ success: boolean; cooldown: number }> {
        await delay(50);
        // Mock cooldowns based on key
        const cooldowns: { [key: string]: number } = { q: 3000, w: 5000, e: 0, r: 10000 };
        return { success: true, cooldown: cooldowns[key] || 0 };
    }
};
