import { createRouter, createWebHistory } from "vue-router";

import InicioPage from "../pages/InicioPage.vue";
import SolucionesPage from "../pages/SolucionesPage.vue";
import ProyectosPage from "../pages/ProyectosPage.vue";
import PaginaEnConstruccion from "../pages/PaginaEnConstruccion.vue";
import NosotrosPage from "../pages/NosotrosPage.vue";
import ContactoPage from "../pages/ContactoPage.vue";
import ProductoDetallePage from "../pages/ProductoDetallePage.vue";

const routes = [
	{
		path: "/",
		name: "Inicio",
		component: InicioPage,
	},
	{
		path: "/soluciones",
		name: "Soluciones",
		component: SolucionesPage,
	},
	{
		path: "/soluciones/:slug",
		name: "ProductoDetalle",
		component: ProductoDetallePage,
		props: true,
	},
	{
		path: "/proyectos",
		name: "Proyectos",
		component: ProyectosPage,
	},
	{
		path: "/nosotros",
		name: "Nosotros",
		component: NosotrosPage,
	},
	{
		path: "/contacto",
		name: "Contacto",
		component: ContactoPage,
	},
	{
		path: "/:pathMatch(.*)*",
		redirect: "/",
	},
];

const router = createRouter({
	history: createWebHistory(),
	routes,

	scrollBehavior() {
		return {
			top: 0,
			behavior: "smooth",
		};
	},
});

export default router;
