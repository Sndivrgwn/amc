import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Warehouse\PasswordController::update
 * @see app/Http/Controllers/Warehouse/PasswordController.php:20
 * @route '/warehouse/ganti-password'
 */
export const update = (options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(options),
    method: 'put',
})

update.definition = {
    methods: ["put"],
    url: '/warehouse/ganti-password',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\Warehouse\PasswordController::update
 * @see app/Http/Controllers/Warehouse/PasswordController.php:20
 * @route '/warehouse/ganti-password'
 */
update.url = (options?: RouteQueryOptions) => {
    return update.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Warehouse\PasswordController::update
 * @see app/Http/Controllers/Warehouse/PasswordController.php:20
 * @route '/warehouse/ganti-password'
 */
update.put = (options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(options),
    method: 'put',
})

    /**
* @see \App\Http\Controllers\Warehouse\PasswordController::update
 * @see app/Http/Controllers/Warehouse/PasswordController.php:20
 * @route '/warehouse/ganti-password'
 */
    const updateForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url({
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Warehouse\PasswordController::update
 * @see app/Http/Controllers/Warehouse/PasswordController.php:20
 * @route '/warehouse/ganti-password'
 */
        updateForm.put = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    update.form = updateForm
const gantiPassword = {
    update: Object.assign(update, update),
}

export default gantiPassword