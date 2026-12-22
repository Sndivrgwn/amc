import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Admin\FinanceController::store
 * @see app/Http/Controllers/Admin/FinanceController.php:357
 * @route '/admin/billing-reminders'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/admin/billing-reminders',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\FinanceController::store
 * @see app/Http/Controllers/Admin/FinanceController.php:357
 * @route '/admin/billing-reminders'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\FinanceController::store
 * @see app/Http/Controllers/Admin/FinanceController.php:357
 * @route '/admin/billing-reminders'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Admin\FinanceController::store
 * @see app/Http/Controllers/Admin/FinanceController.php:357
 * @route '/admin/billing-reminders'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\FinanceController::store
 * @see app/Http/Controllers/Admin/FinanceController.php:357
 * @route '/admin/billing-reminders'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
const billingReminders = {
    store: Object.assign(store, store),
}

export default billingReminders