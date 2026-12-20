import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Partner\OrderController::store
 * @see app/Http/Controllers/Partner/OrderController.php:62
 * @route '/partner/buat-pesanan'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/partner/buat-pesanan',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Partner\OrderController::store
 * @see app/Http/Controllers/Partner/OrderController.php:62
 * @route '/partner/buat-pesanan'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Partner\OrderController::store
 * @see app/Http/Controllers/Partner/OrderController.php:62
 * @route '/partner/buat-pesanan'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Partner\OrderController::store
 * @see app/Http/Controllers/Partner/OrderController.php:62
 * @route '/partner/buat-pesanan'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Partner\OrderController::store
 * @see app/Http/Controllers/Partner/OrderController.php:62
 * @route '/partner/buat-pesanan'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
const buatPesanan = {
    store: Object.assign(store, store),
}

export default buatPesanan