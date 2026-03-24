<script setup>
import { useGameStore } from '../stores/game' 
const gameStore = useGameStore() 
</script>

<template>
  <div class="score-panel">
    <div class="mode-buttons">
      <button @click="gameStore.initGame(0)" :class="{ active: gameStore.aiLevel === 0 }">双人</button>
      <button @click="gameStore.initGame(1)" :class="{ active: gameStore.aiLevel === 1 }">初级AI</button>
      <button @click="gameStore.initGame(2)" :class="{ active: gameStore.aiLevel === 2 }">中级AI</button>
      <button @click="gameStore.initGame(3)" :class="{ active: gameStore.aiLevel === 3 }">高级AI</button>
    </div>
    
    <div class="info">
      <h3>当前玩家: {{ gameStore.currentPlayer === 1 ? '黑棋(你)' : '白棋(电脑)' }}</h3>
      <div class="scores">
        <span>黑: {{ gameStore.scores.black }}</span>
        <span>白: {{ gameStore.scores.white }}</span>
      </div>
    </div>
  </div>
</template>