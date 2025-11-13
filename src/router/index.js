// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router';
const routes = [
    { path: '/', component: () => import('../views/home.vue') },
    { path: '/home', redirect: '/' },
    { path: '/result', component: () => import('../views/result.vue') },
    { path: '/result-option', component: () => import('../views/result-option.vue') },
];
const router = createRouter({
    history: createWebHistory(),
    routes,
});
export default router;