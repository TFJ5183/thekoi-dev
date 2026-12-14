import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  isRouteErrorResponse,
  useRouteLoaderData,
} from "react-router"

import type { Route } from "./+types/root"
import "./app.css"
import {
  FlameColor,
  Theme,
  ThemeProvider,
} from "~/components/theme/theme-provider"

export async function loader({ request }: Route.LoaderArgs) {
  const cookie = request.headers.get("Cookie") || ""

  const themeMatch = cookie.match(/(?:^|;\s*)vite-ui-theme=([^;]+)/)
  const flameMatch = cookie.match(/(?:^|;\s*)flame-color=([^;]+)/)

  const theme =
    themeMatch && (Theme as readonly string[]).includes(themeMatch[1])
      ? (themeMatch[1] as Theme)
      : "dark"

  const flameColor =
    flameMatch && (FlameColor as readonly string[]).includes(flameMatch[1])
      ? (flameMatch[1] as FlameColor)
      : "fire"

  return { theme, flameColor }
}

const themeScript = `(function(){try{var k="vite-ui-theme";var s=null;try{s=localStorage.getItem(k)}catch(e){}var t=(s==="light"||s==="dark"||s==="system")?s:null;var root=document.documentElement;if(t){var isDark=t==="dark"||(t==="system"&&window.matchMedia("(prefers-color-scheme: dark)").matches);root.classList.remove("light","dark");root.classList.add(isDark?"dark":"light")}var c=null;try{c=localStorage.getItem("flame-color")}catch(e){}var colors=${JSON.stringify(FlameColor)};if(c&&colors.indexOf(c)!==-1){root.dataset.flameColor=c}}catch(e){}})();`

// Root layout
export function Layout({ children }: { children: React.ReactNode }) {
  const loaderData = useRouteLoaderData<typeof loader>("root")
  const theme = loaderData?.theme ?? "dark"
  const flameColor = loaderData?.flameColor ?? "fire"

  return (
    <html
      lang="en"
      className={theme === "light" ? "light" : "dark"}
      data-flame-color={flameColor}
      suppressHydrationWarning
    >
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <script
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: themeScript }}
        />
        <Meta />
        <Links />
      </head>
      <body>
        <ThemeProvider
          defaultTheme={theme}
          defaultFlameColor={flameColor}
          storageKey="vite-ui-theme"
        >
          {children}
          <ScrollRestoration />
          <Scripts />
        </ThemeProvider>
      </body>
    </html>
  )
}

// App
export default function App() {
  return <Outlet />
}

// Error page
export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = "Oops!"
  let details = "An unexpected error occurred."
  let stack: string | undefined

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404" : "Error"
    details =
      error.status === 404
        ? "The requested page could not be found."
        : error.statusText || details
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message
    stack = error.stack
  }

  return (
    <main className="container mx-auto p-4 pt-16">
      <h1>{message}</h1>
      <p>{details}</p>
      {stack && (
        <pre className="w-full overflow-x-auto p-4">
          <code>{stack}</code>
        </pre>
      )}
    </main>
  )
}
