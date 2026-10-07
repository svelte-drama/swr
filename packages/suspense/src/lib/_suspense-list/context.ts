import { createContext } from 'svelte'

type RegistrationFn = () => {
  siblings: Promise<void>,
  resolve(): void,
  showLoading(): boolean
}
const [get, set, has] = createContext<RegistrationFn>()

export function getSuspenseListContext() {
  if (!has()) {
    return {
      siblings: Promise.resolve(),
      resolve: () => {},
      showLoading: () => true
    }
  } 
  const register = get()
  return register()
}

export const setSuspenseListContext = set
