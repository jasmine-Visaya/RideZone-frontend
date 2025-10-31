<template>
  <div :class="['app', { dark: isDark }]">
    <!-- Background Layer -->
    <div class="background-layer"></div>
    
    <!-- Sidebar Navigation
    <nav :class="['sidebar', { 'sidebar-collapsed': isSidebarCollapsed }]">
      <div class="sidebar-header">
        <h2>🚗 RideZone</h2>
        <button @click="toggleSidebar" class="sidebar-toggle">
          {{ isSidebarCollapsed ? '›' : '‹' }}
        </button>
      </div> -->
      
      <!-- <ul class="sidebar-menu">
        <li>
          <router-link to="/" class="sidebar-link" :class="{ active: $route.path === '/' }">
            <span class="icon">📊</span>
            <span class="text" v-if="!isSidebarCollapsed">Dashboard</span>
          </router-link>
        </li>
        <li>
          <router-link to="/cars" class="sidebar-link" :class="{ active: $route.path === '/cars' }">
            <span class="icon">🚘</span>
            <span class="text" v-if="!isSidebarCollapsed">Manage Cars</span>
          </router-link>
        </li>
      </ul>
      
      <div class="sidebar-footer">
        <button @click="toggleDarkMode" class="dark-mode-toggle">
          <span class="icon">{{ isDark ? '☀️' : '🌙' }}</span>
          <span class="text" v-if="!isSidebarCollapsed">
            {{ isDark ? 'Light Mode' : 'Dark Mode' }}
          </span>
        </button>
      </div>
    </nav> -->

    <!-- Main Content Area -->
    <main :class="['main-content', { 'expanded': isSidebarCollapsed }]">
      <router-view></router-view>
    </main>
  </div>
</template>

<script setup>
import { ref } from 'vue'

// Dark Mode State
const isDark = ref(true)

// Sidebar State
const isSidebarCollapsed = ref(false)

// Methods
const toggleDarkMode = () => {
  isDark.value = !isDark.value
}

const toggleSidebar = () => {
  isSidebarCollapsed.value = !isSidebarCollapsed.value
}
</script>

<style scoped>
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

.app {
  font-family: 'Poppins', sans-serif;
  min-height: 100vh;
  display: flex;
  position: relative;
}

/* FIXED: Background layer */
.background-layer {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: #f8f9fa;
  transition: background 0.4s;
  z-index: -2;
}

.app.dark .background-layer {
  background: radial-gradient(circle at top left, #000000, #1a0000, #2b0000);
}

/* Sidebar Styles
.sidebar {
  width: 260px;
  min-height: 100vh;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(12px);
  border-right: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  flex-direction: column;
  transition: all 0.3s ease;
  position: fixed;
  left: 0;
  top: 0;
  z-index: 1000;
}

.app.dark .sidebar {
  background: rgba(15, 23, 42, 0.95);
  border-right: 1px solid rgba(255, 255, 255, 0.1);
}

.sidebar-collapsed {
  width: 70px;
}

.sidebar-header {
  padding: 1.5rem 1rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.sidebar-header h2 {
  color: #6366f1;
  font-size: 1.25rem;
  font-weight: bold;
  white-space: nowrap;
  overflow: hidden;
}

.sidebar-toggle {
  background: none;
  border: none;
  color: #6366f1;
  font-size: 1.25rem;
  cursor: pointer;
  padding: 0.25rem;
  border-radius: 4px;
  transition: background 0.3s;
}

.sidebar-toggle:hover {
  background: rgba(99, 102, 241, 0.1);
}

.sidebar-menu {
  flex: 1;
  list-style: none;
  padding: 1rem 0;
}

.sidebar-menu li {
  margin-bottom: 0.5rem;
}

.sidebar-link {
  display: flex;
  align-items: center;
  padding: 0.75rem 1rem;
  color: #6b7280;
  text-decoration: none;
  transition: all 0.3s;
  border-radius: 8px;
  margin: 0 0.5rem;
  white-space: nowrap;
  overflow: hidden;
}

.app.dark .sidebar-link {
  color: #cbd5e1;
}

.sidebar-link:hover {
  background: rgba(99, 102, 241, 0.1);
  color: #6366f1;
}

.sidebar-link.active {
  background: rgba(99, 102, 241, 0.2);
  color: #6366f1;
  border-left: 3px solid #6366f1;
}

.icon {
  font-size: 1.25rem;
  margin-right: 0.75rem;
  min-width: 24px;
  text-align: center;
}

.sidebar-collapsed .icon {
  margin-right: 0;
}

.text {
  transition: opacity 0.3s;
}

.sidebar-collapsed .text {
  opacity: 0;
  width: 0;
}

.sidebar-footer {
  padding: 1rem;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
} */

.dark-mode-toggle {
  display: flex;
  align-items: center;
  width: 100%;
  padding: 0.75rem 1rem;
  background: rgba(99, 102, 241, 0.1);
  border: none;
  border-radius: 8px;
  color: #6366f1;
  cursor: pointer;
  transition: all 0.3s;
  white-space: nowrap;
  overflow: hidden;
}

.dark-mode-toggle:hover {
  background: rgba(99, 102, 241, 0.2);
  transform: translateY(-1px);
}

/* Main Content Area */
.main-content {
  flex: 1;
  margin-left: 260px;
  transition: margin-left 0.3s ease;
  min-height: 100vh;
  position: relative;
  z-index: 1;
}

.main-content.expanded {
  margin-left: 70px;
}

/* Responsive Design */
@media (max-width: 768px) {
  .sidebar {
    transform: translateX(-100%);
    width: 280px;
  }
  
  .sidebar-collapsed {
    transform: translateX(0);
  }
  
  .main-content {
    margin-left: 0 !important;
  }
}
</style>