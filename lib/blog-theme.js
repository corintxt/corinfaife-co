import NextraBlogLayout from 'nextra-theme-blog'
import { useRouter } from 'next/router'

export * from 'nextra-theme-blog'

function filterPageMap(pageMap, { routePrefix = null, excludeDrafts = true } = {}) {
  return pageMap.reduce((acc, item) => {
    if ('children' in item) {
      if (excludeDrafts && item.route === '/draft') {
        return acc
      }
      const children = filterPageMap(item.children, { routePrefix, excludeDrafts })
      acc.push({ ...item, children })
      return acc
    }

    if ('data' in item || item.name?.startsWith('_')) {
      acc.push(item)
      return acc
    }

    if (excludeDrafts && item.route?.startsWith('/draft/')) {
      return acc
    }

    const type = item.frontMatter?.type
    const isNavPage = type === 'page' || type === 'posts'
    if (isNavPage || !routePrefix || item.route?.startsWith(routePrefix)) {
      acc.push(item)
    }
    return acc
  }, [])
}

export default function BlogTheme({ pageOpts, ...props }) {
  const { route } = useRouter()
  const type = pageOpts?.frontMatter?.type

  if (type === 'posts' && route) {
    const routePrefix = route === '/' ? '/' : `${route}/`
    const filteredPageMap = filterPageMap(pageOpts.pageMap, { routePrefix })
    return (
      <NextraBlogLayout
        {...props}
        pageOpts={{ ...pageOpts, pageMap: filteredPageMap }}
      />
    )
  }

  if (type === 'tag') {
    const filteredPageMap = filterPageMap(pageOpts.pageMap)
    return (
      <NextraBlogLayout
        {...props}
        pageOpts={{ ...pageOpts, pageMap: filteredPageMap }}
      />
    )
  }

  return <NextraBlogLayout {...props} pageOpts={pageOpts} />
}
