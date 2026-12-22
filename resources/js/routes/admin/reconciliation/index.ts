import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Admin\FinanceController::sync
 * @see app/Http/Controllers/Admin/FinanceController.php:480
 * @route '/admin/reconciliation/sync'
 */
export const sync = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: sync.url(options),
    method: 'post',
})

sync.definition = {
    methods: ["post"],
    url: '/admin/reconciliation/sync',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\FinanceController::sync
 * @see app/Http/Controllers/Admin/FinanceController.php:480
 * @route '/admin/reconciliation/sync'
 */
sync.url = (options?: RouteQueryOptions) => {
    return sync.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\FinanceController::sync
 * @see app/Http/Controllers/Admin/FinanceController.php:480
 * @route '/admin/reconciliation/sync'
 */
sync.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: sync.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Admin\FinanceController::sync
 * @see app/Http/Controllers/Admin/FinanceController.php:480
 * @route '/admin/reconciliation/sync'
 */
    const syncForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: sync.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\FinanceController::sync
 * @see app/Http/Controllers/Admin/FinanceController.php:480
 * @route '/admin/reconciliation/sync'
 */
        syncForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: sync.url(options),
            method: 'post',
        })
    
    sync.form = syncForm
const reconciliation = {
    sync: Object.assign(sync, sync),
}

export default reconciliation