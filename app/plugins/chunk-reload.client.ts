// After a new deploy, a tab opened earlier still runs the previous build and asks for
// JS chunks that no longer exist on GitHub Pages. Nuxt reloads on its own only when a
// route component fails; a chunk of the page content (e.g. a prose component) failing
// leaves the page without its body. Reload instead - at the page being navigated to,
// or the current one - so the browser picks up the new build. reloadNuxtApp skips a
// second reload of the same path within 10 s, so a chunk that is really missing cannot
// cause a reload loop.
export default defineNuxtPlugin((nuxtApp) => {
    const router = useRouter()
    let pending: string | null = null

    router.beforeEach((to) => {
        pending = to.fullPath
    })
    router.afterEach(() => {
        pending = null
    })

    nuxtApp.hook('app:chunkError', () => {
        reloadNuxtApp({ path: pending ?? router.currentRoute.value.fullPath })
    })
})
