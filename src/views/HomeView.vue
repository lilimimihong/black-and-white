<script setup>
import ScoreBoard from '../components/ScoreBoard.vue'
import Board from '../components/Board.vue'
</script>

<template>
  <main class="game-container">
    <ScoreBoard />
    <Board />
  </main>
</template>

<style scoped>
.game-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 80vh;
}
</style>