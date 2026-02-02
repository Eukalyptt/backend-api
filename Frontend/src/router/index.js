import { createRouter, createWebHashHistory } from 'vue-router';
import HomeView from '../views/HomeView.vue';
import ItemTypeView from '../views/ItemTypeView.vue';
import ItemsView from '../views/ItemsView.vue';
import LoginView from '../views/LoginView.vue';
import RegisterView from '../views/RegisterView.vue';
import WishlistView from '../views/WishListView.vue';
import ItemDetailsView from '@/views/ItemDetailsView.vue';


const routes = [
  { path: '/', name: 'home', component: HomeView },
  { path: '/item-type', name: 'item-type', component: ItemTypeView },
  { path: '/item', name: 'items', component: ItemsView },
  { path: '/login', name: 'login', component: LoginView },
  { path: '/register', name: 'register', component: RegisterView},
  { path: '/wishlist', name: 'wishlist', component: WishlistView },
  { path: '/item/:itemID', name: 'item-details', component: ItemDetailsView, props: true },
];

export default createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 };
  },
});
