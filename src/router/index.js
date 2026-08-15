import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '../views/HomeView.vue';

// Importamos DetailView
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/lugar/:id',
      name: 'detail',
      // Usamos import dinámico para cargar el componente cuando se necesite
      component: () => import('../views/DetailView.vue')
    }
  ]
});

export default router;