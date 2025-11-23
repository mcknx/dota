import { useEffect } from 'react';
import { Provider, useDispatch } from 'react-redux';
import { store } from './store/store';
import { initializeGame, takeDamage } from './store/gameSlice';
import { mockService } from './store/mockService';
import GameWorld from './components/game/GameWorld';
import { HUD } from './components/hud/HUD';
import './index.css';

const GameInitializer = () => {
    const dispatch = useDispatch();

    useEffect(() => {
        // Load initial data
        mockService.fetchInitialGameState().then(data => {
            dispatch(initializeGame(data));
        });

        // Keyboard listeners (Spacebar damage)
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === ' ') {
                dispatch(takeDamage(300));
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [dispatch]);

    return (
        <div style={{ width: '100%', height: '100%', position: 'relative' }}>
            <div className="instructions">
                <h2><span style={{ color: '#00ff00' }}>RIGHT CLICK</span> ON THE GROUND TO MOVE</h2>
                <h3>PRESS SPACE TO TAKE DAMAGE</h3>
            </div>

            <GameWorld />
            <HUD />
        </div>
    );
};

function App() {
    return (
        <Provider store={store}>
            <GameInitializer />
        </Provider>
    );
}

export default App;
