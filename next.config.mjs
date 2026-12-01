import nextra from 'nextra'

const withNextra = nextra({
  theme: './lib/blog-theme.js',
  themeConfig: './theme.config.js'
})

export default withNextra()
