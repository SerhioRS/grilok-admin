import Home from "./pages/Home";
import Category from "./pages/Category";

export const routes = [
    {
        path: '/',
        exact: true,
        component: <Home />,
        text: 'Главная'
    },
    {
        path: '/categories',
        exact: true,
        component: <Category />,
        text: 'Категории'
    },

];