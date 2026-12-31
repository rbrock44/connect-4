// @vitest-environment jsdom
import { act } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createLocation, findRowToPlacePiece } from '../../constants';
import type { Game } from '../../objects';
import { getAIMove } from '../../services/game.service';
import Board from './board';

// The AI's moves are scripted so each game plays out the same way every time.
vi.mock('../../services/game.service', async importOriginal => ({
    ...await importOriginal<typeof import('../../services/game.service')>(),
    getAIMove: vi.fn(),
}));

declare global {
    var IS_REACT_ACT_ENVIRONMENT: boolean;
}

describe('Board', () => {
    let container: HTMLDivElement;
    let root: Root;

    const open = (player2: string) => {
        window.history.replaceState({}, '', `/?player2=${player2}`);
        container = document.createElement('div');
        document.body.appendChild(container);
        root = createRoot(container);
        act(() => root.render(<Board />));
    };
    const drop = (column: number) =>
        act(() => container.querySelector<HTMLElement>(`[data-col="${column}"][data-active-cell="true"][aria-label^="drop"]`)!.click());
    const press = (label: string) =>
        act(() => [...container.querySelectorAll('button')].find(button => button.textContent!.includes(label))!.click());
    const discs = () => container.querySelectorAll('[aria-label$="Red disc"], [aria-label$="Yellow disc"]').length;
    const savedGames = (): Game[] => JSON.parse(localStorage.getItem('connect4-game-history') ?? '[]');
    const aiPlays = (column: number) =>
        vi.mocked(getAIMove).mockImplementation((_type, _player1, _ai, board) => createLocation(findRowToPlacePiece(board, column), column));
    const winInColumn = (column: number) => [1, 2, 3, 4].forEach(() => drop(column));

    beforeEach(() => {
        globalThis.IS_REACT_ACT_ENVIRONMENT = true;
        localStorage.clear();
        vi.spyOn(console, 'log').mockImplementation(() => { });
        aiPlays(1);
    });
    afterEach(() => {
        act(() => root.unmount());
        container.remove();
        vi.restoreAllMocks();
    });

    it('should take turns between two players and announce the winner', () => {
        open('human');
        drop(0);
        expect(container.textContent).toContain(`Player 2's Turn`);
        [1, 0, 1, 0, 1, 0].forEach(drop);

        expect(container.textContent).toContain('Player 1 Wins!');
    });

    it('should answer each move when playing the AI', () => {
        open('medium');
        drop(0);

        expect(discs()).toBe(2);
        expect(container.querySelector('[role="status"]')!.textContent).toContain('AI dropped a piece in column 2.');
    });

    it('should save every move of a finished game, from the first turn on', () => {
        open('iterative');
        winInColumn(0);

        const [game] = savedGames();
        expect(game.winner).toBe('player1');
        expect(game.player2Type).toBe('iterative');
        expect(game.moves.map(move => move.playerMoveType)).toEqual(['player1', 'ai', 'player1', 'ai', 'player1', 'ai', 'player1']);
    });

    it('should record the AI in the column it played, not the one you clicked', () => {
        open('iterative');
        winInColumn(0);

        expect(savedGames()[0].moves.map(move => move.column)).toEqual([0, 1, 0, 1, 0, 1, 0]);
    });

    it('should keep the next game separate from the one before', () => {
        open('iterative');
        winInColumn(0);
        press('Play Again');
        expect(discs()).toBe(0);
        winInColumn(3);

        const games = savedGames();
        expect(games.map(game => game.moves.length)).toEqual([7, 7]);
        expect(games.map(game => game.moves[0].column)).toEqual([0, 3]);
    });

    it('should drop the undone moves when playing on from an earlier turn', () => {
        open('iterative');
        drop(0);
        drop(2);
        press('Back');
        press('Go Back');
        expect(discs()).toBe(2);
        [0, 0, 0].forEach(drop);

        expect(savedGames()[0].moves.filter(move => move.playerMoveType === 'player1').map(move => move.column)).toEqual([0, 0, 0, 0]);
    });
});
