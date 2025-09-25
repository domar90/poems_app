import { type RouteConfig, index, route } from "@react-router/dev/routes";



export default [
    index("routes/home.tsx"),
    route("about", "routes/About.tsx"),
    route("author/:name", "routes/author.$name.tsx"),


] satisfies RouteConfig;
