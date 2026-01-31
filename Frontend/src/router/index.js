import { createRouter, createWebHashHistory } from 'vue-router';
import HomeView from '../views/HomeView.vue';
import AboutView from '../views/AboutView.vue';
import ItemTypeView from '../views/ItemTypeView.vue';
import ItemsView from '../views/ItemsView.vue';
import LoginView from '../views/LoginView.vue';

const routes = [
  { path: '/', name: 'home', component: HomeView },
  { path: '/about', name: 'about', component: AboutView },
  { path: '/item-type', name: 'item-type', component: ItemTypeView },
  { path: '/item', name: 'items', component: ItemsView },
  { path: "/login", name: "login", component: LoginView },
];

export default createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 };
  },
});
