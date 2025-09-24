type Player = "X" | "O"
type Cell = Player | undefined
export type GameState = {
    board: Cell[][],
    currentPlayer: Player
    winner: Player | undefined
    id: string,
}

export function createGame(): GameState {
    return {
        id: crypto.randomUUID(),
        board: [
            [undefined, undefined, undefined],
            [undefined, undefined, undefined],
            [undefined, undefined, undefined]],
        currentPlayer: "X",
        winner: undefined,
    }
}

export function makeMove(state: GameState, moveX: number, moveY: number): GameState {
    const stateCopy = structuredClone(state)
    if (stateCopy.board[moveX][moveY] !== undefined) {
        return stateCopy
    }
    stateCopy.board[moveX][moveY] = state.currentPlayer;
    stateCopy.currentPlayer = (state.currentPlayer === "X") ? "O" : "X"
    stateCopy.winner = findWinner(stateCopy)
    return stateCopy
}

function findWinner(state: GameState): Player | undefined {
    const board = state.board
    // 1. check rows
    for (let row = 0; row <= 2; row++) {
        if (board[row][0] !== undefined && board[row][0] == board[row][1] && board[row][1] == board[row][2]) {
            return board[row][0]
        }
    }
    // 2. check cols
    for (let col = 0; col <= 2; col++) {
        if (board[0][col] !== undefined && board[0][col] == board[1][col] && board[1][col] == board[2][col]) {
            return board[0][col]
        }
    }
    // 3. check diag
    if (board[0][0] != undefined && board[0][0] == board[1][1] && board[1][1] == board[2][2]) {
        return board[0][0]
    }
    if (board[0][2] != undefined && board[0][2] == board[1][1] && board[1][1] == board[2][0]) {
        return board[0][2]
    }
    return undefined
}