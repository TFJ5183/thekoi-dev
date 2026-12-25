import { type RouteConfig, index, route } from "@react-router/dev/routes"

export default [
  index("routes/home.tsx"),
  route("socials", "routes/socials.tsx"),
  route("about-me", "routes/about-me.tsx"),
  route("projects", "routes/projects.tsx"),
  route("setup", "routes/setup.tsx"),
] satisfies RouteConfig
