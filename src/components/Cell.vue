<script setup>
import { useGameStore } from '../stores/game'
import { computed } from 'vue'

const props = defineProps(['r', 'c', 'state'])
const gameStore = useGameStore()

const handleClick = () => {
  gameStore.placePiece(props.r, props.c)
}

// 提示当前玩家可以在哪里落子
const isHint = computed(() => {
  return gameStore.board[props.r][props.c] === 0 &&
         gameStore.getFlippablePieces(props.r, props.c, gameStore.currentPlayer).length > 0
})
</script>

<template>
  <div class="cell" @click="handleClick" :class="{ hint: isHint }">
    <div class="piece" :class="['empty', 'black', 'white'][state]"></div>
  </div>
</template>

<style scoped>
.cell {
  width: 50px;
  height: 50px;
  background-color: #0b5e2c; 
  border: 1px solid #14803d;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
}
.cell.hint:hover {
  background-color: #117236; 
}
/* 翻转动画 */
.piece {
  width: 85%;
  height: 85%;
  border-radius: 50%;
  transition: transform 0.5s ease-in-out, background-color 0.5s ease;
  transform-style: preserve-3d;
  box-shadow: 2px 2px 5px rgba(0,0,0,0.3);
}
.piece.empty { 
  background-color: transparent; 
  box-shadow: none; 
}
.piece.black { 
  background-color: #111; 
  transform: rotateY(0deg); 
}
.piece.white { 
  background-color: #eee; 
  transform: rotateY(180deg); 
}
</style>