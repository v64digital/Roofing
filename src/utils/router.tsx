

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

type RouteParams = Record<string, string>

type RouterContextValue = {
  path: string
  params: RouteParams
  navigate: (to: string, options?: { replace?: boolean }) => void
}

const RouterContext = createContext<RouterContextValue | null>(null)

function matchPath(pattern: string, pathname: string): RouteParams | null {
  const patternParts = pattern.split('/').filter(Boolean)
  const pathParts = pathname.split('/').filter(Boolean)

  if (patternParts.length !== pathParts.length) return null

  const params: RouteParams = {}
  for (let i = 0; i < patternParts.length; i++) {
    const pp = patternParts[i]
    const pathPart = pathParts[i]
    if (pp.startsWith(':')) {
      params[pp.slice(1)] = decodeURIComponent(pathPart)
    } else if (pp !== pathPart) {
      return null
    }
  }
  return params
}

export function Router({ children }: { children: ReactNode }) {
  const [path, setPath] = useState(() => window.location.pathname || '/')

  useEffect(() => {
    const onPop = () => setPath(window.location.pathname || '/')
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  const navigate = useCallback((to: string, options?: { replace?: boolean }) => {
    const url = to.startsWith('/') ? to : `/${to}`
    if (options?.replace) {
      window.history.replaceState(null, '', url)
    } else {
      window.history.pushState(null, '', url)
    }
    setPath(url)
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [])

  const value = useMemo(() => ({ path, params: {}, navigate }), [path, navigate])

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>
}

export function useRouter() {
  const ctx = useContext(RouterContext)
  if (!ctx) throw new Error('useRouter must be used within Router')
  return ctx
}

export function useNavigate() {
  return useRouter().navigate
}

export function usePath() {
  return useRouter().path
}

export function Link({
  to,
  children,
  className,
  onClick,
  ...rest
}: {
  to: string
  children: ReactNode
  className?: string
  onClick?: (e: React.MouseEvent) => void
} & React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  const navigate = useNavigate()
  const path = usePath()
  const isActive = path === to || (to !== '/' && path.startsWith(to))

  return (
    <a
      href={to}
      className={className}
      data-active={isActive || undefined}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
        e.preventDefault()
        onClick?.(e)
        navigate(to)
      }}
      {...rest}
    >
      {children}
    </a>
  )
}

type RouteDef = {
  path: string
  element: ReactNode
}

export function Routes({ routes, fallback }: { routes: RouteDef[]; fallback: ReactNode }) {
  const { path } = useRouter()

  for (const route of routes) {
    const params = matchPath(route.path, path)
    if (params !== null) {
      return <RouteParamsProvider params={params}>{route.element}</RouteParamsProvider>
    }
  }

  
  if (path === '/' || path === '') {
    const home = routes.find((r) => r.path === '/')
    if (home) return <>{home.element}</>
  }

  return <>{fallback}</>
}

const ParamsContext = createContext<RouteParams>({})

function RouteParamsProvider({
  params,
  children,
}: {
  params: RouteParams
  children: ReactNode
}) {
  return <ParamsContext.Provider value={params}>{children}</ParamsContext.Provider>
}

export function useParams() {
  return useContext(ParamsContext)
}


export function usePageMeta(title: string, description?: string) {
  useEffect(() => {
    document.title = title ? `${title} | Oceanic Roofing` : 'Oceanic Roofing'
    let meta = document.querySelector('meta[name="description"]') as HTMLMetaElement | null
    if (description) {
      if (!meta) {
        meta = document.createElement('meta')
        meta.name = 'description'
        document.head.appendChild(meta)
      }
      meta.content = description
    }
  }, [title, description])
}
