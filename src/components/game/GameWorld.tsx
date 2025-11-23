import React, { useEffect, useRef } from 'react';
import { GameEngine } from './GameEngine';

function GameWorld() {
    const containerRef = useRef<HTMLDivElement>(null);
    const engineRef = useRef<GameEngine | null>(null);

    useEffect(() => {
        if (!containerRef.current) return;

        // Initialize Engine
        engineRef.current = new GameEngine(containerRef.current);

        return () => {
            if (engineRef.current) {
                engineRef.current.dispose();
            }
        };
    }, []);

    // Minimap Sync (React side)
    // We could move this to Redux subscription inside Minimap component too, 
    // but for now keeping it here or in a separate hook is fine.
    // Actually, let's decouple it completely. The Minimap should subscribe to Redux.
    // But since we have the ref passed down, we'll leave it for now or refactor Minimap to use Redux directly.
    // Let's refactor Minimap to use Redux directly in the next step, so we don't need this ref here.

    return <div id="game-world" ref={containerRef} />;
}

export default React.memo(GameWorld);
