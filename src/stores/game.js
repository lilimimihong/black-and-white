import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useGameStore = defineStore('game', () => {
  const board = ref([])
  const currentPlayer = ref(1) // 1: 黑子(玩家), 2: 白子(AI)
  const isGameOver = ref(false)
  const aiLevel = ref(0) 
  const isAiThinking = ref(false)

  const directions = [[-1,-1], [-1,0], [-1,1], [0,-1], [0,1], [1,-1], [1,0], [1,1]]

  function initGame(level = 0) {
    aiLevel.value = level
    // 确保初始化 8x8 矩阵
    board.value = Array(8).fill(0).map(() => Array(8).fill(0))
    board.value[3][3] = 2; board.value[3][4] = 1;
    board.value[4][3] = 1; board.value[4][4] = 2;
    currentPlayer.value = 1
    isGameOver.value = false
    isAiThinking.value = false
  }

  function getFlippablePieces(r, c, color) {
    // 防止索引越界安全检查
    if (r < 0 || r >= 8 || c < 0 || c >= 8 || board.value[r][c] !== 0) return []
    
    let allFlips = []
    const opponent = color === 1 ? 2 : 1

    for (let [dr, dc] of directions) {
      let temp = []
      let nr = r + dr
      let nc = c + dc

      while (nr >= 0 && nr < 8 && nc >= 0 && nc < 8 && board.value[nr][nc] === opponent) {
        temp.push([nr, nc])
        nr += dr
        nc += dc
      }

      if (nr >= 0 && nr < 8 && nc >= 0 && nc < 8 && board.value[nr][nc] === color && temp.length > 0) {
        allFlips = allFlips.concat(temp)
      }
    }
    return allFlips
  }

  async function placePiece(r, c) {
    if (isGameOver.value || isAiThinking.value) return
    // AI 模式下，如果是白棋回合禁止玩家手动点击
    if (aiLevel.value > 0 && currentPlayer.value === 2) return

    const flips = getFlippablePieces(r, c, currentPlayer.value)
    if (flips.length === 0) return

    executeMove(r, c, flips)

    // 玩家下完后，检查是否轮到 AI
    if (aiLevel.value > 0 && !isGameOver.value && currentPlayer.value === 2) {
      await runAiLogic()
    }
  }

  function executeMove(r, c, flips) {
    board.value[r][c] = currentPlayer.value
    flips.forEach(([fr, fc]) => {
      board.value[fr][fc] = currentPlayer.value
    })
    switchPlayer()
  }

  function switchPlayer() {
    const nextPlayer = currentPlayer.value === 1 ? 2 : 1
    if (hasValidMoves(nextPlayer)) {
      currentPlayer.value = nextPlayer
    } else if (hasValidMoves(currentPlayer.value)) {
      console.log("一方无子可落，跳过回合")
    } else {
      isGameOver.value = true
    }
  }

  function hasValidMoves(color) {
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        if (getFlippablePieces(r, c, color).length > 0) return true
      }
    }
    return false
  }

  async function runAiLogic() {
    isAiThinking.value = true
    await new Promise(resolve => setTimeout(resolve, 800)) // 模拟思考延迟

    const moves = []
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const flips = getFlippablePieces(r, c, 2)
        if (flips.length > 0) {
          moves.push({ r, c, flips })
        }
      }
    }

    if (moves.length > 0) {
      let selected
      if (aiLevel.value === 1) {
        // 初级：随机
        selected = moves[Math.floor(Math.random() * moves.length)]
      } else if (aiLevel.value === 2) {
        // 中级：权重矩阵
        const weights = [
          [100, -20, 10, 5, 5, 10, -20, 100],
          [-20, -50, -2, -2, -2, -2, -50, -20],
          [10, -2, 1, 1, 1, 1, -2, 10],
          [5, -2, 1, 2, 2, 1, -2, 5],
          [5, -2, 1, 2, 2, 1, -2, 5],
          [10, -2, 1, 1, 1, 1, -2, 10],
          [-20, -50, -2, -2, -2, -2, -50, -20],
          [100, -20, 10, 5, 5, 10, -20, 100]
        ]
        selected = moves.reduce((prev, curr) => 
          weights[curr.r][curr.c] > weights[prev.r][prev.c] ? curr : prev
        )
      } else {
        // 高级：强化学习（当前为贪婪吃子占位）
        selected = moves.reduce((prev, curr) => 
          curr.flips.length > prev.flips.length ? curr : prev
        )
      }
      executeMove(selected.r, selected.c, selected.flips)
    }

    isAiThinking.value = false
    
    // 如果 AI 下完后，玩家还是没棋走，AI 继续下
    if (!isGameOver.value && currentPlayer.value === 2) {
      await runAiLogic()
    }
  }

  const scores = computed(() => {
    let b = 0, w = 0
    board.value.forEach(row => row.forEach(cell => {
      if(cell === 1) b++; if(cell === 2) w++
    }))
    return { black: b, white: w }
  })

  return { 
    board, currentPlayer, isGameOver, aiLevel, isAiThinking, scores, 
    initGame, placePiece, getFlippablePieces 
  }
})