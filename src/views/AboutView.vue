<template>
  <div class="about">
    <h1>黑白棋 (Reversi) 规则</h1>
    <ul>
      <li><strong>落子规则：</strong>在空格落子，必须与已有的同色棋子夹住对方的棋子。</li>
      <li><strong>翻转规则：</strong>被夹住的对方棋子会翻转成你的颜色（支持横、竖、斜八个方向）。</li>
      <li><strong>弃权：</strong>如果一方没有任何合法位置可以落子，必须弃权跳过回合。</li>
      <li><strong>胜负：</strong>棋盘下满或双方都无法落子时游戏结束，棋子多的一方获胜。</li>
    </ul>
  </div>
</template>

<style scoped>
.about {
  max-width: 600px;
  margin: 0 auto;
  padding: 2rem;
  line-height: 1.8;
}
</style>