<template>
  <div class="login-page">
    <div class="login-container">
      <div class="login-card card">
        <div class="login-header">
          <h1 class="login-title">Recolour</h1>
          <p class="login-subtitle">Ticket Management System</p>
        </div>

        <form @submit.prevent="handleLogin" class="login-form">
          <div v-if="error" class="error-message">
            {{ error }}
          </div>

          <div class="input-group">
            <label for="username">Username</label>
            <input
              id="username"
              v-model="credentials.username"
              type="text"
              placeholder="Enter your username"
              required
            />
          </div>

          <div class="input-group">
            <label for="password">Password</label>
            <input
              id="password"
              v-model="credentials.password"
              type="password"
              placeholder="Enter your password"
              required
            />
          </div>

          <button type="submit" class="btn btn-primary btn-block" :disabled="loading">
            {{ loading ? 'Logging in...' : 'Login' }}
          </button>
        </form>

        <div class="demo-credentials">
          <p class="demo-title">Demo Credentials:</p>
          <div class="demo-users">
            <div class="demo-user">
              <strong>Manager:</strong> manager / manager123
            </div>
            <div class="demo-user">
              <strong>Operator:</strong> operator / operator123
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';

const router = useRouter();
const authStore = useAuthStore();

const credentials = ref({
  username: '',
  password: ''
});

const loading = ref(false);
const error = ref('');

const handleLogin = async () => {
  loading.value = true;
  error.value = '';

  const result = await authStore.login(credentials.value);

  if (result.success) {
    router.push('/');
  } else {
    error.value = result.message || 'Invalid credentials';
  }

  loading.value = false;
};
</script>

<style scoped>
.login-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 20px;
}

.login-container {
  width: 100%;
  max-width: 440px;
}

.login-card {
  animation: fadeIn 0.5s ease;
}

.login-header {
  text-align: center;
  margin-bottom: 32px;
}

.login-title {
  font-size: 36px;
  font-weight: 700;
  margin: 0 0 8px 0;
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.login-subtitle {
  color: var(--text-secondary);
  margin: 0;
  font-size: 16px;
}

.login-form {
  margin-bottom: 24px;
}

.error-message {
  background-color: #fee2e2;
  color: #991b1b;
  padding: 12px;
  border-radius: 8px;
  margin-bottom: 20px;
  font-size: 14px;
}

.btn-block {
  width: 100%;
  margin-top: 8px;
}

.demo-credentials {
  background-color: #f8fafc;
  border-radius: 8px;
  padding: 16px;
  border: 1px solid var(--border-color);
}

.demo-title {
  font-size: 14px;
  font-weight: 600;
  margin: 0 0 12px 0;
  color: var(--text-secondary);
}

.demo-users {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.demo-user {
  font-size: 13px;
  color: var(--text-primary);
  font-family: 'Courier New', monospace;
}

.demo-user strong {
  color: var(--primary-color);
}
</style>
