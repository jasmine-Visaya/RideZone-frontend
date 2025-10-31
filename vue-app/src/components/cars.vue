<template>
  <div :class="['cars-management', { dark: isDark }]">
    <!-- Background Layer -->
    <div class="background-layer"></div>

    <!-- Main Content -->
    <main class="main-content">
      <header class="header">
        <button class="dark-toggle" @click="toggleDarkMode">
          {{ isDark ? '☀️ Light Mode' : '🌙 Dark Mode' }}
        </button>
        <h1>🚘 Manage Cars</h1>
        <p>Manage your car inventory efficiently</p>
      </header>

      <!-- Rest of your template remains the same -->
      <!-- Search + Add -->
      <section class="controls-section">
        <input 
          v-model="searchQuery" 
          type="text" 
          placeholder="Search cars..."
          class="search-input"
        />
        <button @click="openAddModal" class="add-button">
          + Add New Car
        </button>
      </section>

      <!-- Cars Table -->
      <section class="table-section">
        <div class="glass table-container">
          <table class="cars-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Image</th>
                <th>Make</th>
                <th>Model</th>
                <th>Year</th>
                <th>Price</th>
                <th>Type</th>
                <th class="text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(car, index) in filteredCars" :key="car.id" class="table-row">
                <td>{{ index + 1 }}</td>
                <td>
                  <img 
                    :src="getImageUrl(car.image)" 
                    :alt="`${car.make} ${car.model}`"
                    class="car-image"
                  />
                </td>
                <td>{{ car.make }}</td>
                <td>{{ car.model }}</td>
                <td>{{ car.year }}</td>
                <td class="price">${{ formatPrice(car.price) }}</td>
                <td>{{ car.type }}</td>
                <td class="actions">
                  <button @click="openEditModal(car)" class="edit-button">
                    Edit
                  </button>
                  <button @click="confirmDelete(car.id)" class="delete-button">
                    Delete
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </main>

    <!-- Your modals remain the same -->
    <!-- Add/Edit Modal -->
    <div v-if="showModal" class="modal-overlay" @click="closeModal">
      <div class="modal-content" @click.stop>
        <h2 class="modal-title">{{ isEditing ? 'Edit Car' : 'Add New Car' }}</h2>
        <form @submit.prevent="handleSubmit" class="car-form" enctype="multipart/form-data">
          <input type="hidden" name="id" v-model="formData.id">
          <input type="hidden" name="action" :value="isEditing ? 'edit' : 'add'">

          <input 
            v-model="formData.make"
            type="text" 
            placeholder="Car Make" 
            required
            class="form-input"
          />
          <input 
            v-model="formData.model"
            type="text" 
            placeholder="Car Model" 
            required
            class="form-input"
          />
          <input 
            v-model="formData.year"
            type="number" 
            placeholder="Year" 
            required
            class="form-input"
          />
          <input 
            v-model="formData.price"
            type="number" 
            placeholder="Price" 
            required
            class="form-input"
          />
          <input 
            v-model="formData.type"
            type="text" 
            placeholder="Type (SUV, Sedan, etc.)" 
            required
            class="form-input"
          />

          <div class="image-upload">
            <input 
              type="file" 
              @change="handleImageUpload"
              accept="image/*"
              class="file-input"
            />
            <img 
              v-if="imagePreview" 
              :src="imagePreview" 
              alt="Preview"
              class="image-preview"
            />
          </div>

          <div class="form-actions">
            <button type="button" @click="closeModal" class="cancel-button">
              Cancel
            </button>
            <button type="submit" class="submit-button">
              {{ isEditing ? 'Update' : 'Save' }}
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- Confirmation Modal -->
    <div v-if="showConfirmModal" class="modal-overlay" @click="closeConfirmModal">
      <div class="confirm-modal" @click.stop>
        <h3>Are you sure?</h3>
        <p>This will permanently delete the car.</p>
        <div class="confirm-actions">
          <button @click="closeConfirmModal" class="cancel-button">
            Cancel
          </button>
          <button @click="handleDelete" class="delete-confirm-button">
            Yes, delete it!
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'

// Dark Mode - with localStorage persistence
const isDark = ref(true)

// Load theme from localStorage on component mount
onMounted(() => {
  const savedTheme = localStorage.getItem('ridezone-theme')
  if (savedTheme) {
    isDark.value = savedTheme === 'dark'
  }
  loadCars()
})

const toggleDarkMode = () => {
  isDark.value = !isDark.value
  // Save to localStorage
  localStorage.setItem('ridezone-theme', isDark.value ? 'dark' : 'light')
}

// ... rest of your script remains the same ...
// Data
const cars = ref([])
const searchQuery = ref('')
const showModal = ref(false)
const showConfirmModal = ref(false)
const isEditing = ref(false)
const imagePreview = ref('')
const carToDelete = ref(null)

// Form Data
const formData = ref({
  id: '',
  make: '',
  model: '',
  year: '',
  price: '',
  type: '',
  image: null
})

// Computed
const filteredCars = computed(() => {
  if (!searchQuery.value) return cars.value
  const query = searchQuery.value.toLowerCase()
  return cars.value.filter(car => 
    car.make.toLowerCase().includes(query) ||
    car.model.toLowerCase().includes(query) ||
    car.type.toLowerCase().includes(query) ||
    car.year.toString().includes(query)
  )
})

// Methods
const getImageUrl = (imageName) => {
  return `/assets/cars/${imageName}`
}

const formatPrice = (price) => {
  return new Intl.NumberFormat().format(price)
}

const openAddModal = () => {
  isEditing.value = false
  formData.value = {
    id: '',
    make: '',
    model: '',
    year: '',
    price: '',
    type: '',
    image: null
  }
  imagePreview.value = ''
  showModal.value = true
}

const openEditModal = (car) => {
  isEditing.value = true
  formData.value = { ...car }
  imagePreview.value = getImageUrl(car.image)
  showModal.value = true
}

const closeModal = () => {
  showModal.value = false
}

const handleImageUpload = (event) => {
  const file = event.target.files[0]
  if (file) {
    formData.value.image = file
    const reader = new FileReader()
    reader.onload = (e) => {
      imagePreview.value = e.target.result
    }
    reader.readAsDataURL(file)
  }
}

const handleSubmit = async () => {
  try {
    if (isEditing.value) {
      const index = cars.value.findIndex(car => car.id === formData.value.id)
      if (index !== -1) {
        cars.value[index] = { ...formData.value }
      }
      alert('Car updated successfully!')
    } else {
      const newCar = {
        ...formData.value,
        id: Date.now(),
        image: 'default-car.jpg'
      }
      cars.value.unshift(newCar)
      alert('Car added successfully!')
    }
    
    showModal.value = false
    closeModal()
  } catch (error) {
    console.error('Error saving car:', error)
    alert('Error saving car. Please try again.')
  }
}

const confirmDelete = (carId) => {
  carToDelete.value = carId
  showConfirmModal.value = true
}

const closeConfirmModal = () => {
  showConfirmModal.value = false
  carToDelete.value = null
}

const handleDelete = async () => {
  try {
    cars.value = cars.value.filter(car => car.id !== carToDelete.value)
    showConfirmModal.value = false
    alert('Car deleted successfully!')
  } catch (error) {
    console.error('Error deleting car:', error)
    alert('Error deleting car. Please try again.')
  }
}

const loadCars = async () => {
  try {
    const response = await fetch('/api/cars')
    cars.value = await response.json()
  } catch (error) {
    console.error('Error loading cars:', error)
    cars.value = [
      {
        id: 1,
        make: 'Tesla',
        model: 'Model S',
        year: 2023,
        price: 89990,
        type: 'Electric',
        image: 'tesla-model-s.jpg'
      },
      {
        id: 2,
        make: 'BMW',
        model: 'i8',
        year: 2022,
        price: 147500,
        type: 'Hybrid',
        image: 'bmw-i8.jpg'
      }
    ]
  }
}
</script>

<style scoped>
/* Background and Base Styles */
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

.cars-management {
  font-family: 'Poppins', sans-serif;
  min-height: 100vh;
  width: 100%;
  padding: 1rem;
  position: relative;
  overflow-x: hidden;
  color: white;
  transition: all 0.4s ease;
}

/* Dark Mode Styles */
.cars-management:not(.dark) {
  color: #1f2937;
}

.cars-management:not(.dark) .background-layer {
  background: #f8f9fa;
}

.cars-management:not(.dark) .header h1 {
  color: #f34242;
  text-shadow: none;
}

.cars-management:not(.dark) .header p {
  color: #29292b;
}

.cars-management:not(.dark) .search-input {
  background: white;
  color: #18191a;
  border: 1px solid #d1d5db;
}

.cars-management:not(.dark) .search-input::placeholder {
  color: #b9bfca;
}

.cars-management:not(.dark) .glass {
  background: rgba(255, 255, 255, 0.8);
  border: 1px solid rgba(209, 213, 219, 0.5);
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
}

.cars-management:not(.dark) .cars-table thead {
  background: rgba(230, 59, 59, 0.774);
}

.cars-management:not(.dark) .cars-table th {
  color: #232425;
  border-bottom: 1px solid #e5e7eb;
}

.cars-management:not(.dark) .cars-table td {
  color: #2b2b2c;
  border-bottom: 1px solid #f3f4f6;
}

.cars-management:not(.dark) .table-row:hover {
  background: rgba(99, 102, 241, 0.05);
}

.cars-management:not(.dark) .modal-content,
.cars-management:not(.dark) .confirm-modal {
  background: rgba(255, 255, 255, 0.95);
  border: 1px solid #e5e7eb;
  color: #252627;
}

.cars-management:not(.dark) .form-input {
  background: white;
  color: #262627;
  border: 1px solid #d1d5db;
}

.cars-management:not(.dark) .file-input {
  background: white;
  color: #1b1c1d;
  border: 1px solid #d1d5db;
}

/* Dark Mode Background */
.background-layer {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: radial-gradient(circle at top left, #000000, #1a0000, #2b0000);
  z-index: -1;
  transition: background 0.4s ease;
}

/* Toggle Button */
.dark-toggle {
  background: #ff4444;
  border: none;
  color: #fff;
  padding: 0.6rem 1.2rem;
  border-radius: 30px;
  cursor: pointer;
  margin-bottom: 1rem;
  transition: all 0.3s ease;
  font-weight: 600;
}

.dark-toggle:hover {
  transform: scale(1.05);
  background: #ff3333;
  box-shadow: 0 4px 12px rgba(255, 68, 68, 0.3);
}

.cars-management:not(.dark) .dark-toggle {
  background: #ec4141;
}

.cars-management:not(.dark) .dark-toggle:hover {
  background: #f13f3f;
}

/* Main Content */
.main-content {
  width: 100%;
  max-width: 1400px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
}

/* Header */
.header {
  text-align: center;
  margin-bottom: 2rem;
}

.header h1 {
  font-size: 2.5rem;
  font-weight: bold;
  color: #ff4444;
  margin-bottom: 0.5rem;
  text-shadow: 0 0 10px rgba(255, 0, 0, 0.5);
  transition: all 0.4s ease;
}

.header p {
  color: #ccc;
  font-size: 1.1rem;
  transition: all 0.4s ease;
}

/* Controls Section */
.controls-section {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
  margin-bottom: 2rem;
}

.search-input {
  padding: 0.75rem 1rem;
  border-radius: 0.5rem;
  border: none;
  background: rgba(255, 255, 255, 0.1);
  color: white;
  width: 100%;
  max-width: 400px;
  font-size: 1rem;
  border: 1px solid rgba(255, 68, 68, 0.3);
  transition: all 0.4s ease;
}

.search-input:focus {
  outline: none;
  border: 1px solid #ff4444;
  box-shadow: 0 0 10px rgba(255, 68, 68, 0.3);
}

.search-input::placeholder {
  color: #999;
}

.add-button {
  background: #ff4444;
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 0.5rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  border: 1px solid rgba(255, 68, 68, 0.3);
}

.add-button:hover {
  background: #ff3333;
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(255, 68, 68, 0.4);
}

.cars-management:not(.dark) .add-button {
  background: #f14545;
  border: 1px solid rgba(240, 93, 93, 0.3);
}

.cars-management:not(.dark) .add-button:hover {
  background: #ee3d3d;
  box-shadow: 0 5px 15px rgba(247, 98, 98, 0.4);
}

/* Rest of your existing styles remain the same */
/* Glass Effect */
.glass {
  background: rgba(0, 0, 0, 0.3);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 68, 68, 0.2);
  box-shadow: 0 0 20px rgba(255, 0, 0, 0.1);
  transition: all 0.4s ease;
}

/* Table Styles */
.table-section {
  width: 100%;
}

.table-container {
  border-radius: 0.5rem;
  overflow: hidden;
}

.cars-table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
}

.cars-table thead {
  background: rgba(255, 68, 68, 0.3);
  backdrop-filter: blur(10px);
  transition: all 0.4s ease;
}

.cars-table th {
  padding: 1rem;
  font-weight: 600;
  color: white;
  border-bottom: 1px solid rgba(255, 68, 68, 0.3);
}

.cars-table td {
  padding: 1rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  color: #ccc;
  transition: all 0.4s ease;
}

.table-row {
  transition: all 0.3s;
}

.table-row:hover {
  background: rgba(255, 68, 68, 0.1);
  transform: translateY(-1px);
}

.text-center {
  text-align: center;
}

/* Car Image */
.car-image {
  width: 100px;
  height: 70px;
  object-fit: cover;
  border-radius: 10px;
  border: 1px solid rgba(255, 68, 68, 0.3);
}

/* Price */
.price {
  color: #00ff88;
  font-weight: 600;
}

/* Action Buttons */
.actions {
  display: flex;
  justify-content: center;
  gap: 0.75rem;
}

.edit-button {
  background: rgba(255, 193, 7, 0.2);
  color: #ffc107;
  border: 1px solid rgba(255, 193, 7, 0.3);
  padding: 0.5rem 1rem;
  border-radius: 0.375rem;
  cursor: pointer;
  transition: all 0.3s;
  backdrop-filter: blur(10px);
}

.edit-button:hover {
  background: rgba(255, 193, 7, 0.3);
  transform: translateY(-1px);
  box-shadow: 0 3px 10px rgba(255, 193, 7, 0.2);
}

.delete-button {
  background: rgba(255, 68, 68, 0.2);
  color: #ff4444;
  border: 1px solid rgba(255, 68, 68, 0.3);
  padding: 0.5rem 1rem;
  border-radius: 0.375rem;
  cursor: pointer;
  transition: all 0.3s;
  backdrop-filter: blur(10px);
}

.delete-button:hover {
  background: rgba(255, 68, 68, 0.3);
  transform: translateY(-1px);
  box-shadow: 0 3px 10px rgba(255, 68, 68, 0.2);
}

/* Modal Styles */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  backdrop-filter: blur(5px);
}

.modal-content {
  background: rgba(0, 0, 0, 0.9);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 68, 68, 0.3);
  border-radius: 0.5rem;
  padding: 1.5rem;
  width: 90%;
  max-width: 500px;
  box-shadow: 0 0 30px rgba(255, 0, 0, 0.2);
  transition: all 0.4s ease;
}

.confirm-modal {
  background: rgba(0, 0, 0, 0.9);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 68, 68, 0.3);
  border-radius: 0.5rem;
  padding: 2rem;
  width: 90%;
  max-width: 400px;
  text-align: center;
  box-shadow: 0 0 30px rgba(255, 0, 0, 0.2);
  transition: all 0.4s ease;
}

.modal-title {
  font-size: 1.5rem;
  font-weight: bold;
  color: #ff4444;
  margin-bottom: 1rem;
  text-align: center;
}

/* Form Styles */
.car-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.form-input {
  width: 100%;
  padding: 0.75rem;
  border-radius: 0.375rem;
  border: 1px solid rgba(255, 68, 68, 0.3);
  background: rgba(255, 255, 255, 0.1);
  color: white;
  backdrop-filter: blur(10px);
  transition: all 0.4s ease;
}

.form-input:focus {
  outline: none;
  border: 1px solid #ff4444;
  box-shadow: 0 0 10px rgba(255, 68, 68, 0.3);
}

.form-input::placeholder {
  color: #999;
}

.image-upload {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.file-input {
  width: 100%;
  padding: 0.75rem;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 68, 68, 0.3);
  border-radius: 0.375rem;
  color: white;
  backdrop-filter: blur(10px);
  transition: all 0.4s ease;
}

.image-preview {
  width: 96px;
  height: 80px;
  object-fit: cover;
  border-radius: 0.5rem;
  margin-top: 0.5rem;
  border: 1px solid rgba(255, 68, 68, 0.3);
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 0.75rem;
  margin-top: 1rem;
}

.cancel-button {
  background: rgba(107, 114, 128, 0.3);
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.2);
  padding: 0.75rem 1.5rem;
  border-radius: 0.375rem;
  cursor: pointer;
  transition: all 0.3s;
  backdrop-filter: blur(10px);
}

.cancel-button:hover {
  background: rgba(107, 114, 128, 0.5);
  transform: translateY(-1px);
}

.submit-button {
  background: rgba(255, 68, 68, 0.3);
  color: white;
  border: 1px solid rgba(255, 68, 68, 0.5);
  padding: 0.75rem 1.5rem;
  border-radius: 0.375rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  backdrop-filter: blur(10px);
}

.submit-button:hover {
  background: rgba(255, 68, 68, 0.5);
  transform: translateY(-1px);
  box-shadow: 0 5px 15px rgba(255, 68, 68, 0.3);
}

.delete-confirm-button {
  background: rgba(255, 68, 68, 0.3);
  color: white;
  border: 1px solid rgba(255, 68, 68, 0.5);
  padding: 0.75rem 1.5rem;
  border-radius: 0.375rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  backdrop-filter: blur(10px);
}

.delete-confirm-button:hover {
  background: rgba(255, 68, 68, 0.5);
  transform: translateY(-1px);
  box-shadow: 0 5px 15px rgba(255, 68, 68, 0.3);
}

.confirm-actions {
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-top: 1.5rem;
}

/* Responsive Design */
@media (max-width: 768px) {
  .controls-section {
    flex-direction: column;
    align-items: stretch;
  }
  
  .search-input {
    max-width: none;
  }
  
  .cars-table {
    font-size: 0.875rem;
  }
  
  .cars-table th,
  .cars-table td {
    padding: 0.5rem;
  }
  
  .actions {
    flex-direction: column;
    gap: 0.5rem;
  }
  
  .car-image {
    width: 80px;
    height: 60px;
  }
}

@media (max-width: 480px) {
  .main-content {
    padding: 0.5rem;
  }
  
  .header h1 {
    font-size: 2rem;
  }
  
  .modal-content {
    margin: 1rem;
    padding: 1rem;
  }
}
</style>