import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Admin\QrisController::update
 * @see app/Http/Controllers/Admin/QrisController.php:29
 * @route '/admin/qris'
 */
export const update = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: update.url(options),
    method: 'post',
})

update.definition = {
    methods: ["post"],
    url: '/admin/qris',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\QrisController::update
 * @see app/Http/Controllers/Admin/QrisController.php:29
 * @route '/admin/qris'
 */
update.url = (options?: RouteQueryOptions) => {
    return update.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\QrisController::update
 * @see app/Http/Controllers/Admin/QrisController.php:29
 * @route '/admin/qris'
 */
update.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: update.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Admin\QrisController::update
 * @see app/Http/Controllers/Admin/QrisController.php:29
 * @route '/admin/qris'
 */
    const updateForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\QrisController::update
 * @see app/Http/Controllers/Admin/QrisController.php:29
 * @route '/admin/qris'
 */
        updateForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(options),
            method: 'post',
        })
    
    update.form = updateForm
const qris = {
    update: Object.assign(update, update),
}

export default qris