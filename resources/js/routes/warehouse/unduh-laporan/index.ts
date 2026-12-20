import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Warehouse\ReportController::store
 * @see app/Http/Controllers/Warehouse/ReportController.php:100
 * @route '/warehouse/unduh-laporan'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/warehouse/unduh-laporan',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Warehouse\ReportController::store
 * @see app/Http/Controllers/Warehouse/ReportController.php:100
 * @route '/warehouse/unduh-laporan'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Warehouse\ReportController::store
 * @see app/Http/Controllers/Warehouse/ReportController.php:100
 * @route '/warehouse/unduh-laporan'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Warehouse\ReportController::store
 * @see app/Http/Controllers/Warehouse/ReportController.php:100
 * @route '/warehouse/unduh-laporan'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Warehouse\ReportController::store
 * @see app/Http/Controllers/Warehouse/ReportController.php:100
 * @route '/warehouse/unduh-laporan'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
const unduhLaporan = {
    store: Object.assign(store, store),
}

export default unduhLaporan