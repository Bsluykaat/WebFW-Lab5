import { ComponentCustomProperties } from 'vue'
import { ColorMap } from '@/plugins/colors'

declare module '@vue/runtime-core' {
  interface ComponentCustomProperties {
    $color: (key: string) => string | undefined
  }
}