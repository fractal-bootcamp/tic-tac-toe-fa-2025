import { drizzle } from 'drizzle-orm/postgres-js'
import { gamesTable } from './schema';
import type { Board, GameState, Player } from '../tictactoe';
import { eq, isNotNull, isNull, not } from 'drizzle-orm/sql';

if (!process.env.DATABASE_URL) {
    throw new Error("no database URL")
}
const db = drizzle(process.env.DATABASE_URL);

export async function insertGame(game: GameState): Promise<void> {
    const values: typeof gamesTable.$inferInsert = game
    await db.insert(gamesTable).values(values)
}

export async function updateGame(game: GameState): Promise<void> {
    const values: typeof gamesTable.$inferInsert = game
    await db.update(gamesTable).set(values).where(eq(gamesTable.id, game.id))
}

export async function getGame(gameId: string): Promise<GameState> {
    const results = await db.select().from(gamesTable).where(eq(gamesTable.id, gameId))
    if (results.length === 0) {
        throw new Error('Game not found')
    }
    const game = results[0]
    return {
        id: game.id,
        currentPlayer: game.currentPlayer as Player,
        board: game.board as Board,
        winner: game.winner as (Player | null),
    }
}

export async function listGames(): Promise<string[]> {
    const results = await db.select({ id: gamesTable.id }).from(gamesTable).where(isNull(gamesTable.winner))
    return results.map(res => res.id)
}