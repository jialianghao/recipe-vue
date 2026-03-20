import { debounce } from 'lodash'

export const debounceSearch = (fn, delay = 300) => {
  return debounce(fn, delay)
}