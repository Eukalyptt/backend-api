import { createRouter, createWebHashHistory } from 'vue-router';
import HomeView from '../views/HomeView.vue';
import AboutView from '../views/AboutView.vue';
import ItemTypeView from '../views/ItemTypeView.vue';

const routes = [
  { path: '/', name: 'home', component: HomeView },
  { path: '/about', name: 'about', component: AboutView },
  { path: '/item-type', name: 'item-type', component: ItemTypeView },

  // kui sul detailvaade on päriselt olemas, lisa ka:
  // { path: '/item-type/:seekID', name: 'item-type', component: () => import('../views/ItemTypeDetailView.vue') },
];

export default createRouter({
  history: createWebHashHistory(),
  routes,
});
