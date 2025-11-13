<template>
  <div id="app">
    <template v-if="!authStore.isAuthenticated">
      <router-view />
    </template>
    <template v-else>
      <div class="app-layout">
        <Sidebar />
        <div class="main-content">
          <Header />
          <div class="content-wrapper">
            <router-view />
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup>
import { useAuthStore } from './stores/auth';
import Sidebar from './components/Sidebar.vue';
import Header from './components/Header.vue';

const authStore = useAuthStore();
</script>

<style scoped>
.app-layout {
  display: flex;
  min-height: 100vh;
}

.main-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  margin-left: 260px;
}

.content-wrapper {
  flex: 1;
  padding: 24px;
  overflow-y: auto;
}

@media (max-width: 768px) {
  .main-content {
    margin-left: 0;
  }

  .content-wrapper {
    padding: 16px;
  }
}
</style>
