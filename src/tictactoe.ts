export type Player = "X" | "O"
export type Cell = Player | null
export type Board = Cell[][]
export type GameState = {
    board: Board,
    currentPlayer: Player
    winner: Player | null
    id: string,
}

export function createGame(): GameState {
    return {
        id: crypto.randomUUID(),
        board: [
            [null, null, null],
            [null, null, null],
            [null, null, null]],
        currentPlayer: "X",
        winner: null,
    }
}

export function makeMove(state: GameState, moveX: number, moveY: number): GameState {
    const stateCopy = structuredClone(state)
    if (stateCopy.board[moveX][moveY] !== null) {
        return stateCopy
    }
    stateCopy.board[moveX][moveY] = state.currentPlayer;
    stateCopy.currentPlayer = (state.currentPlayer === "X") ? "O" : "X"
    stateCopy.winner = findWinner(stateCopy)
    return stateCopy
}

function findWinner(state: GameState): Player | null {
    const board = state.board
    // 1. check rows
    for (let row = 0; row <= 2; row++) {
        if (board[row][0] !== null && board[row][0] == board[row][1] && board[row][1] == board[row][2]) {
            return board[row][0]
        }
    }
    // 2. check cols
    for (let col = 0; col <= 2; col++) {
        if (board[0][col] !== null && board[0][col] == board[1][col] && board[1][col] == board[2][col]) {
            return board[0][col]
        }
    }
    // 3. check diag
    if (board[0][0] != null && board[0][0] == board[1][1] && board[1][1] == board[2][2]) {
        return board[0][0]
    }
    if (board[0][2] != null && board[0][2] == board[1][1] && board[1][1] == board[2][0]) {
        return board[0][2]
    }
    return null
}