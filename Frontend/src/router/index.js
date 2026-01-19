import { createRouter, createWebHashHistory } from 'vue-router';
import HomeView from '../views/HomeView.vue';
import AboutView from '../views/AboutView.vue';
import ItemTypeView from '../views/ItemTypeView.vue';
import ItemsView from '../views/ItemsView.vue';

const routes = [
  { path: '/', name: 'home', component: HomeView },
  { path: '/about', name: 'about', component: AboutView },
  { path: '/item-type', name: 'item-type', component: ItemTypeView },
  { path: '/item', name: 'items', component: ItemsView },
];

export default createRouter({
  history: createWebHashHistory(),
  routes,
});
