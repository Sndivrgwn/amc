import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Warehouse\PasswordController::edit
 * @see app/Http/Controllers/Warehouse/PasswordController.php:15
 * @route '/warehouse/ganti-password'
 */
export const edit = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/warehouse/ganti-password',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Warehouse\PasswordController::edit
 * @see app/Http/Controllers/Warehouse/PasswordController.php:15
 * @route '/warehouse/ganti-password'
 */
edit.url = (options?: RouteQueryOptions) => {
    return edit.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Warehouse\PasswordController::edit
 * @see app/Http/Controllers/Warehouse/PasswordController.php:15
 * @route '/warehouse/ganti-password'
 */
edit.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Warehouse\PasswordController::edit
 * @see app/Http/Controllers/Warehouse/PasswordController.php:15
 * @route '/warehouse/ganti-password'
 */
edit.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Warehouse\PasswordController::edit
 * @see app/Http/Controllers/Warehouse/PasswordController.php:15
 * @route '/warehouse/ganti-password'
 */
    const editForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: edit.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Warehouse\PasswordController::edit
 * @see app/Http/Controllers/Warehouse/PasswordController.php:15
 * @route '/warehouse/ganti-password'
 */
        editForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: edit.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Warehouse\PasswordController::edit
 * @see app/Http/Controllers/Warehouse/PasswordController.php:15
 * @route '/warehouse/ganti-password'
 */
        editForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: edit.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    edit.form = editForm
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
const PasswordController = { edit, update }

export default PasswordController