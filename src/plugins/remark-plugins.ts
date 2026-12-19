import { existsSync } from 'node:fs'
import type { Root } from 'mdast'
import type { Plugin } from 'unified'
import { visit } from 'unist-util-visit'

// Cannot use '@/utils' for plugin absolute path
import mdastToString from '../utils/mdast-util-to-string'
import getReadingTime from '../utils/reading-time'

export const remarkAddZoomable: Plugin<[{ className?: string }], Root> = function ({
  className = 'zoomable'
}) {
  return function (tree) {
    visit(tree, 'image', (node) => {
      const props = { class: className, decoding: 'async', loading: 'lazy' }
      node.data = { hProperties: props }
      if (!/^\/images\/novels\/[\w-]+\.webp(?:\?|$)/.test(node.url)) return

      const previews = [720, 1320].map(width => ({
        width, url: node.url.replace('.webp', `-${width}.webp`)
      })).filter(({ url }) => existsSync(`public${url.split('?')[0]}`))
      if (previews.length) {
        Object.assign(props, {
          srcSet: previews.map(({ url, width }) => `${url} ${width}w`).join(', '),
          sizes: '(max-width: 656px) calc(100vw - 2rem), 660px',
          'data-zoom-src': node.url
        })
      }
    })
  }
}

export const remarkReadingTime: Plugin<[], Root> = function () {
  return function (tree, { data }) {
    const textOnPage = mdastToString(tree)
    const readingTime = getReadingTime(textOnPage)
    // readingTime.text will give us minutes read as a friendly string,
    // i.e. "3 min read"
    if (data.astro && data.astro.frontmatter) {
      data.astro.frontmatter.minutesRead = readingTime.text
      data.astro.frontmatter.words = readingTime.words
    }
  }
}
