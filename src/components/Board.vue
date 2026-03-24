<script setup>
import { useGameStore } from '../stores/game'
import Cell from './Cell.vue'
import { onMounted } from 'vue'

const gameStore = useGameStore()

// 组件挂载时初始化游戏
onMounted(() => {
  gameStore.initGame()
})
</script>

<template>
  <div class="board-container">
    <div class="board">
      <div v-for="(row, r) in gameStore.board" :key="r" class="row">
        <Cell v-for="(cell, c) in row" :key="c" :r="r" :c="c" :state="cell" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.board-container {
  display: flex;
  justify-content: center;
  margin-top: 1rem;
}
.board {
  border: 4px solid #333;
  background-color: #333;
  display: inline-block;
}
.row {
  display: flex;
}
</style>