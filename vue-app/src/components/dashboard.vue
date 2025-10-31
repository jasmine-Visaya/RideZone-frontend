<template>
  <div :class="['dashboard', { dark: isDark }]">
    <header class="dashboard-header">
      <button class="dark-toggle" @click="toggleDarkMode">
        {{ isDark ? '☀️ Light Mode' : '🌙 Dark Mode' }}
      </button>
      <h1>RideZone Admin Dashboard</h1>
      <p>Welcome back — here's a quick overview.</p>
    </header>

    <main class="dashboard-content">
      <!-- Featured Car -->
      <section class="model-section">
        <h2>{{ featuredCar.name }}</h2>
        <p>{{ featuredCar.desc }}</p>
        <div class="btn-group">
          <button @click="prevCar">◀ Prev</button>
          <button @click="nextCar">Next ▶</button>
          <button @click="pauseCarousel">⏸ Pause</button>
        </div>
      </section>

      <!-- Stats -->
      <section class="stats-grid">
        <div class="card" v-for="stat in stats" :key="stat.label">
          <h3>{{ stat.label }}</h3>
          <p>{{ stat.value }}</p>
        </div>
      </section>

      <!-- Charts -->
      <section class="charts-grid">
        <div class="chart-card">
          <h3>Car Types Distribution</h3>
          <div class="chart-container">
            <canvas id="carChart"></canvas>
          </div>
        </div>
        <div class="chart-card">
          <h3>Monthly Sales</h3>
          <div class="chart-container">
            <canvas id="salesChart"></canvas>
          </div>
        </div>
      </section>

      <!-- Activities & Quick Actions -->
      <section class="bottom-grid">
        <div class="activities">
          <h3>Recent Activities</h3>
          <ul>
            <li v-for="(act, i) in activities" :key="i">{{ act }}</li>
          </ul>
        </div>

        <div class="quick-actions">
          <h3>Quick Actions</h3>
          <router-link to="/cars">
            <button>Cars</button>
          </router-link>
          <button>Dealers</button>
          <button>Appointments</button>
        </div>
      </section>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import Chart from "chart.js/auto";

const isDark = ref(true);
const toggleDarkMode = () => (isDark.value = !isDark.value);

const cars = [
  { name: "Tesla Model S", desc: "Electric performance with luxury." },
  { name: "BMW i8", desc: "Hybrid innovation and sporty design." },
  { name: "Audi e-tron", desc: "Premium electric SUV experience." },
];
const currentCar = ref(0);
const featuredCar = ref(cars[currentCar.value]);
let carouselInterval;

const nextCar = () => {
  currentCar.value = (currentCar.value + 1) % cars.length;
  featuredCar.value = cars[currentCar.value];
};
const prevCar = () => {
  currentCar.value = (currentCar.value - 1 + cars.length) % cars.length;
  featuredCar.value = cars[currentCar.value];
};
const pauseCarousel = () => clearInterval(carouselInterval);

const stats = [
  { label: "Total Cars", value: 72 },
  { label: "Dealers", value: 15 },
  { label: "Appointments", value: 7 },
  { label: "Users", value: 407 },
];

const activities = [
  "User John purchased a Tesla.",
  "New dealer 'MichaelFord' registered.",
  "Appointment scheduled for 3PM.",
];

onMounted(() => {
  const carCtx = document.getElementById("carChart");
  new Chart(carCtx, {
    type: "doughnut",
    data: {
      labels: ["SUV", "Sedan", "Truck", "Sports", "Electric"],
      datasets: [
        {
          data: [12, 19, 3, 5, 7],
          backgroundColor: ["#e74c3c", "#3498db", "#f1c40f", "#9b59b6", "#2ecc71"],
        },
      ],
    },
    options: { 
      plugins: { legend: { labels: { color: "#fff" } } },
      maintainAspectRatio: false
    },
  });

  const salesCtx = document.getElementById("salesChart");
  new Chart(salesCtx, {
    type: "bar",
    data: {
      labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug"],
      datasets: [
        {
          label: "Sales",
          data: [45, 60, 70, 80, 55, 95, 110, 130],
          backgroundColor: "#e74c3c",
        },
      ],
    },
    options: {
      scales: {
        x: { ticks: { color: "#fff" } },
        y: { ticks: { color: "#fff" } },
      },
      maintainAspectRatio: false
    },
  });

  carouselInterval = setInterval(nextCar, 5000);
});
</script>

<style scoped>
/* Reset and base styles */
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

.quick-actions a {
  text-decoration: none;
  display: block;
}

.quick-actions button {
  width: 100%;
  margin-bottom: 0.5rem;
}

html, body {
  margin: 0;
  padding: 0;
  width: 100%;
  height: 100%;
}

.dashboard {
  font-family: "Poppins", sans-serif;
  min-height: 100vh;
  width: 100%;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  background: #f8f9fa;
  color: #000;
  transition: background 0.4s, color 0.4s;
  overflow-x: hidden;
  position: relative;
}

/* FIXED: Background now covers entire screen */
.dashboard::before {
  content: '';
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: #f8f9fa;
  transition: background 0.4s;
  z-index: -1;
}

.dashboard.dark::before {
  background: radial-gradient(circle at top left, #000000, #1a0000, #2b0000);
}

/* Remove the old background from dashboard.dark */
.dashboard.dark {
  background: transparent;
}

.dashboard-content {
  width: 100%;
  max-width: 1200px;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  position: relative;
  z-index: 1;
}

.dashboard-header {
  text-align: center;
  margin-bottom: 0.5rem;
  width: 100%;
}

/* Toggle Button */
.dark-toggle {
  background: red;
  border: none;
  color: #fff;
  padding: 0.6rem 1.2rem;
  border-radius: 30px;
  cursor: pointer;
  margin-bottom: 1rem;
  transition: transform 0.2s, background 0.3s;
  z-index: 2;
  position: relative;
}
.dark-toggle:hover {
  transform: scale(1.05);
  background: #ff4d4d;
}

/* Featured Car Section */
.model-section {
  text-align: center;
  background: rgba(0, 0, 0, 0.1);
  border-radius: 12px;
  padding: 1.5rem;
  transition: all 0.3s;
  width: 100%;
  backdrop-filter: blur(10px);
}
.dashboard.dark .model-section {
  background: rgba(17, 17, 17, 0.9);
  box-shadow: 0 0 15px rgba(255, 0, 0, 0.4);
}

.btn-group button {
  background: red;
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 0.5rem 1rem;
  margin: 0.3rem;
  cursor: pointer;
  transition: 0.2s;
}
.btn-group button:hover {
  background: #ff4d4d;
  transform: translateY(-2px);
}

/* Stats */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  width: 100%;
}
.card {
  background: rgba(255, 255, 255, 0.9);
  border-radius: 10px;
  text-align: center;
  padding: 1.5rem 1rem;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s, box-shadow 0.3s;
  backdrop-filter: blur(5px);
}
.dashboard.dark .card {
  background: rgba(17, 17, 17, 0.9);
  box-shadow: 0 0 10px rgba(255, 0, 0, 0.2);
}
.card:hover {
  transform: scale(1.05);
  box-shadow: 0 0 20px rgba(255, 0, 0, 0.5);
}

/* Charts */
.charts-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  width: 100%;
}
.chart-card {
  background: rgba(255, 255, 255, 0.9);
  border-radius: 10px;
  padding: 1.5rem;
  text-align: center;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s, box-shadow 0.3s;
  display: flex;
  flex-direction: column;
  height: 300px;
  backdrop-filter: blur(5px);
}
.dashboard.dark .chart-card {
  background: rgba(17, 17, 17, 0.9);
  box-shadow: 0 0 10px rgba(255, 0, 0, 0.3);
}
.chart-card:hover {
  transform: scale(1.03);
  box-shadow: 0 0 25px rgba(255, 0, 0, 0.5);
}

.chart-container {
  flex: 1;
  position: relative;
  min-height: 200px;
}

/* Bottom Grid - Activities & Quick Actions */
.bottom-grid {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 1.5rem;
  width: 100%;
}

.activities {
  background: rgba(255, 255, 255, 0.9);
  border-radius: 10px;
  padding: 1.5rem;
  backdrop-filter: blur(5px);
}
.dashboard.dark .activities {
  background: rgba(17, 17, 17, 0.9);
  box-shadow: 0 0 8px rgba(255, 0, 0, 0.2);
}

.activities ul {
  list-style: none;
}

.activities li {
  padding: 0.5rem 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.activities li:last-child {
  border-bottom: none;
}

/* Quick Actions */
.quick-actions {
  background: rgba(255, 255, 255, 0.9);
  border-radius: 10px;
  padding: 1.5rem;
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  backdrop-filter: blur(5px);
}
.dashboard.dark .quick-actions {
  background: rgba(17, 17, 17, 0.9);
  box-shadow: 0 0 10px rgba(255, 0, 0, 0.2);
}
.quick-actions button {
  background: red;
  border: none;
  color: #fff;
  padding: 0.8rem 1.2rem;
  border-radius: 8px;
  cursor: pointer;
  transition: transform 0.2s, background 0.2s;
  width: 100%;
}
.quick-actions button:hover {
  transform: scale(1.05);
  background: #ff4d4d;
}

/* Responsive */
@media (max-width: 900px) {
  .dashboard {
    padding: 0.5rem;
  }
  
  .charts-grid {
    grid-template-columns: 1fr;
  }
  
  .chart-card {
    height: 250px;
  }
  
  .bottom-grid {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
  
  .stats-grid {
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  }
}

@media (max-width: 600px) {
  .dashboard-header h1 {
    font-size: 1.5rem;
  }
  
  .dashboard-header p {
    font-size: 0.9rem;
  }
  
  .model-section {
    padding: 1rem;
  }
  
  .btn-group {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
  }
  
  .btn-group button {
    flex: 1;
    min-width: 100px;
  }
  
  .stats-grid {
    grid-template-columns: 1fr 1fr;
  }
}

.dashboard.dark,
.dashboard.dark h1,
.dashboard.dark h2,
.dashboard.dark h3,
.dashboard.dark h4,
.dashboard.dark h5,
.dashboard.dark h6,
.dashboard.dark p,
.dashboard.dark li,
.dashboard.dark span {
  color: #fff !important;}
</style>