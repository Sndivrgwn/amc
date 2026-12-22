import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Admin\CatalogController::index
 * @see app/Http/Controllers/Admin/CatalogController.php:388
 * @route '/admin/publishers'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/admin/publishers',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\CatalogController::index
 * @see app/Http/Controllers/Admin/CatalogController.php:388
 * @route '/admin/publishers'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\CatalogController::index
 * @see app/Http/Controllers/Admin/CatalogController.php:388
 * @route '/admin/publishers'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Admin\CatalogController::index
 * @see app/Http/Controllers/Admin/CatalogController.php:388
 * @route '/admin/publishers'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Admin\CatalogController::index
 * @see app/Http/Controllers/Admin/CatalogController.php:388
 * @route '/admin/publishers'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Admin\CatalogController::index
 * @see app/Http/Controllers/Admin/CatalogController.php:388
 * @route '/admin/publishers'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Admin\CatalogController::index
 * @see app/Http/Controllers/Admin/CatalogController.php:388
 * @route '/admin/publishers'
 */
        indexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    index.form = indexForm
/**
* @see \App\Http\Controllers\Admin\CatalogController::store
 * @see app/Http/Controllers/Admin/CatalogController.php:408
 * @route '/admin/publishers'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/admin/publishers',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\CatalogController::store
 * @see app/Http/Controllers/Admin/CatalogController.php:408
 * @route '/admin/publishers'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\CatalogController::store
 * @see app/Http/Controllers/Admin/CatalogController.php:408
 * @route '/admin/publishers'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Admin\CatalogController::store
 * @see app/Http/Controllers/Admin/CatalogController.php:408
 * @route '/admin/publishers'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\CatalogController::store
 * @see app/Http/Controllers/Admin/CatalogController.php:408
 * @route '/admin/publishers'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Admin\CatalogController::update
 * @see app/Http/Controllers/Admin/CatalogController.php:417
 * @route '/admin/publishers/{publisher}'
 */
export const update = (args: { publisher: number | { id: number } } | [publisher: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put"],
    url: '/admin/publishers/{publisher}',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\Admin\CatalogController::update
 * @see app/Http/Controllers/Admin/CatalogController.php:417
 * @route '/admin/publishers/{publisher}'
 */
update.url = (args: { publisher: number | { id: number } } | [publisher: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { publisher: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { publisher: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    publisher: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        publisher: typeof args.publisher === 'object'
                ? args.publisher.id
                : args.publisher,
                }

    return update.definition.url
            .replace('{publisher}', parsedArgs.publisher.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\CatalogController::update
 * @see app/Http/Controllers/Admin/CatalogController.php:417
 * @route '/admin/publishers/{publisher}'
 */
update.put = (args: { publisher: number | { id: number } } | [publisher: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

    /**
* @see \App\Http\Controllers\Admin\CatalogController::update
 * @see app/Http/Controllers/Admin/CatalogController.php:417
 * @route '/admin/publishers/{publisher}'
 */
    const updateForm = (args: { publisher: number | { id: number } } | [publisher: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\CatalogController::update
 * @see app/Http/Controllers/Admin/CatalogController.php:417
 * @route '/admin/publishers/{publisher}'
 */
        updateForm.put = (args: { publisher: number | { id: number } } | [publisher: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    update.form = updateForm
/**
* @see \App\Http\Controllers\Admin\CatalogController::destroy
 * @see app/Http/Controllers/Admin/CatalogController.php:426
 * @route '/admin/publishers/{publisher}'
 */
export const destroy = (args: { publisher: number | { id: number } } | [publisher: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/admin/publishers/{publisher}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Admin\CatalogController::destroy
 * @see app/Http/Controllers/Admin/CatalogController.php:426
 * @route '/admin/publishers/{publisher}'
 */
destroy.url = (args: { publisher: number | { id: number } } | [publisher: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { publisher: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { publisher: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    publisher: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        publisher: typeof args.publisher === 'object'
                ? args.publisher.id
                : args.publisher,
                }

    return destroy.definition.url
            .replace('{publisher}', parsedArgs.publisher.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\CatalogController::destroy
 * @see app/Http/Controllers/Admin/CatalogController.php:426
 * @route '/admin/publishers/{publisher}'
 */
destroy.delete = (args: { publisher: number | { id: number } } | [publisher: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Admin\CatalogController::destroy
 * @see app/Http/Controllers/Admin/CatalogController.php:426
 * @route '/admin/publishers/{publisher}'
 */
    const destroyForm = (args: { publisher: number | { id: number } } | [publisher: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\CatalogController::destroy
 * @see app/Http/Controllers/Admin/CatalogController.php:426
 * @route '/admin/publishers/{publisher}'
 */
        destroyForm.delete = (args: { publisher: number | { id: number } } | [publisher: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy.form = destroyForm
const publishers = {
    index: Object.assign(index, index),
store: Object.assign(store, store),
update: Object.assign(update, update),
destroy: Object.assign(destroy, destroy),
}

export default publishers