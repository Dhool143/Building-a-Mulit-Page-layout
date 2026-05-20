import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/_index.jsx"),
  route("about", "routes/about.jsx"),
  route("post/:postId", "routes/posts.$postId.jsx"),
] satisfies RouteConfig;
