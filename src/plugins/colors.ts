
import { type App } from 'vue'

export type ColorMap = {
  [key: string]: string | ColorMap
}

export interface ColorsPluginOptions extends ColorMap {}

export default {
  install(app: App, colors: ColorsPluginOptions) {
    app.config.globalProperties.$color = (key: string): string | undefined => {
      return key.split('.').reduce((obj: any, part: string) => {
        if (obj && typeof obj === 'object') {
          return obj[part]
        }
        return undefined
      }, colors)
    }
  }
}