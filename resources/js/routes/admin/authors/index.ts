import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Admin\CatalogController::index
 * @see app/Http/Controllers/Admin/CatalogController.php:340
 * @route '/admin/authors'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/admin/authors',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\CatalogController::index
 * @see app/Http/Controllers/Admin/CatalogController.php:340
 * @route '/admin/authors'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\CatalogController::index
 * @see app/Http/Controllers/Admin/CatalogController.php:340
 * @route '/admin/authors'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Admin\CatalogController::index
 * @see app/Http/Controllers/Admin/CatalogController.php:340
 * @route '/admin/authors'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Admin\CatalogController::index
 * @see app/Http/Controllers/Admin/CatalogController.php:340
 * @route '/admin/authors'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Admin\CatalogController::index
 * @see app/Http/Controllers/Admin/CatalogController.php:340
 * @route '/admin/authors'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Admin\CatalogController::index
 * @see app/Http/Controllers/Admin/CatalogController.php:340
 * @route '/admin/authors'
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
 * @see app/Http/Controllers/Admin/CatalogController.php:360
 * @route '/admin/authors'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/admin/authors',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\CatalogController::store
 * @see app/Http/Controllers/Admin/CatalogController.php:360
 * @route '/admin/authors'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\CatalogController::store
 * @see app/Http/Controllers/Admin/CatalogController.php:360
 * @route '/admin/authors'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Admin\CatalogController::store
 * @see app/Http/Controllers/Admin/CatalogController.php:360
 * @route '/admin/authors'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\CatalogController::store
 * @see app/Http/Controllers/Admin/CatalogController.php:360
 * @route '/admin/authors'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Admin\CatalogController::update
 * @see app/Http/Controllers/Admin/CatalogController.php:369
 * @route '/admin/authors/{author}'
 */
export const update = (args: { author: number | { id: number } } | [author: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put"],
    url: '/admin/authors/{author}',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\Admin\CatalogController::update
 * @see app/Http/Controllers/Admin/CatalogController.php:369
 * @route '/admin/authors/{author}'
 */
update.url = (args: { author: number | { id: number } } | [author: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { author: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { author: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    author: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        author: typeof args.author === 'object'
                ? args.author.id
                : args.author,
                }

    return update.definition.url
            .replace('{author}', parsedArgs.author.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\CatalogController::update
 * @see app/Http/Controllers/Admin/CatalogController.php:369
 * @route '/admin/authors/{author}'
 */
update.put = (args: { author: number | { id: number } } | [author: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

    /**
* @see \App\Http\Controllers\Admin\CatalogController::update
 * @see app/Http/Controllers/Admin/CatalogController.php:369
 * @route '/admin/authors/{author}'
 */
    const updateForm = (args: { author: number | { id: number } } | [author: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
 * @see app/Http/Controllers/Admin/CatalogController.php:369
 * @route '/admin/authors/{author}'
 */
        updateForm.put = (args: { author: number | { id: number } } | [author: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
 * @see app/Http/Controllers/Admin/CatalogController.php:378
 * @route '/admin/authors/{author}'
 */
export const destroy = (args: { author: number | { id: number } } | [author: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/admin/authors/{author}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Admin\CatalogController::destroy
 * @see app/Http/Controllers/Admin/CatalogController.php:378
 * @route '/admin/authors/{author}'
 */
destroy.url = (args: { author: number | { id: number } } | [author: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { author: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { author: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    author: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        author: typeof args.author === 'object'
                ? args.author.id
                : args.author,
                }

    return destroy.definition.url
            .replace('{author}', parsedArgs.author.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\CatalogController::destroy
 * @see app/Http/Controllers/Admin/CatalogController.php:378
 * @route '/admin/authors/{author}'
 */
destroy.delete = (args: { author: number | { id: number } } | [author: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Admin\CatalogController::destroy
 * @see app/Http/Controllers/Admin/CatalogController.php:378
 * @route '/admin/authors/{author}'
 */
    const destroyForm = (args: { author: number | { id: number } } | [author: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
 * @see app/Http/Controllers/Admin/CatalogController.php:378
 * @route '/admin/authors/{author}'
 */
        destroyForm.delete = (args: { author: number | { id: number } } | [author: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy.form = destroyForm
const authors = {
    index: Object.assign(index, index),
store: Object.assign(store, store),
update: Object.assign(update, update),
destroy: Object.assign(destroy, destroy),
}

export default authors