<script setup>
const year = new Date().getFullYear();
</script>

<template>
  <footer class="footer">
    <div class="container">
      <div class="footer__inner">
        <div class="footer__side footer__side--left"></div>

        <div class="footer__center">
          <span class="muted">© CS2 Pood {{ year }}</span>
        </div>

        <div class="footer__side footer__side--right">
          <a class="link" href="#" @click.prevent>Social Link 1</a>
          <span class="dot">•</span>
          <a class="link" href="#" @click.prevent>Social Link 2</a>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.container {
  width: min(1100px, calc(100% - 32px));
  margin: 0 auto;
}

.footer{
  background: transparent;
}

.footer__inner{
  min-height: 56px;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 12px;

  background: var(--chrome);
  backdrop-filter: blur(var(--chromeBlur));
  -webkit-backdrop-filter: blur(var(--chromeBlur));

  border-radius: var(--radius);
  border: 1px solid var(--chromeBorder);
  overflow: hidden;

  box-shadow: var(--shadow);
  padding: 0 14px;
}

.footer__center{
  text-align: center;
}

.footer__side{
  display: flex;
  align-items: center;
  gap: 10px;
}

.footer__side--left{
  justify-content: flex-start;
}

.footer__side--right{
  justify-content: flex-end;
}

.muted { color: var(--muted); font-weight: 600; }

.link { color: var(--muted); font-weight: 650; }
.link:hover { color: var(--text); }
.dot { color: rgba(255,255,255,.25); }

@media (max-width: 520px) {
  .footer__inner{
    padding: 12px 14px;
    grid-template-columns: 1fr;
    justify-items: start;
  }

  .footer__center{
    text-align: left;
  }

  .footer__side--right{
    justify-content: flex-start;
  }
}
</style>
