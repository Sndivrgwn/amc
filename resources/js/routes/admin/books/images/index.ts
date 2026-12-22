import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\Admin\CatalogController::store
 * @see app/Http/Controllers/Admin/CatalogController.php:214
 * @route '/admin/books/{book}/images'
 */
export const store = (args: { book: string | { id: string } } | [book: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/admin/books/{book}/images',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\CatalogController::store
 * @see app/Http/Controllers/Admin/CatalogController.php:214
 * @route '/admin/books/{book}/images'
 */
store.url = (args: { book: string | { id: string } } | [book: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { book: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { book: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    book: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        book: typeof args.book === 'object'
                ? args.book.id
                : args.book,
                }

    return store.definition.url
            .replace('{book}', parsedArgs.book.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\CatalogController::store
 * @see app/Http/Controllers/Admin/CatalogController.php:214
 * @route '/admin/books/{book}/images'
 */
store.post = (args: { book: string | { id: string } } | [book: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Admin\CatalogController::store
 * @see app/Http/Controllers/Admin/CatalogController.php:214
 * @route '/admin/books/{book}/images'
 */
    const storeForm = (args: { book: string | { id: string } } | [book: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\CatalogController::store
 * @see app/Http/Controllers/Admin/CatalogController.php:214
 * @route '/admin/books/{book}/images'
 */
        storeForm.post = (args: { book: string | { id: string } } | [book: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(args, options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Admin\CatalogController::destroy
 * @see app/Http/Controllers/Admin/CatalogController.php:241
 * @route '/admin/books/{book}/images/{image}'
 */
export const destroy = (args: { book: string | { id: string }, image: number | { id: number } } | [book: string | { id: string }, image: number | { id: number } ], options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/admin/books/{book}/images/{image}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Admin\CatalogController::destroy
 * @see app/Http/Controllers/Admin/CatalogController.php:241
 * @route '/admin/books/{book}/images/{image}'
 */
destroy.url = (args: { book: string | { id: string }, image: number | { id: number } } | [book: string | { id: string }, image: number | { id: number } ], options?: RouteQueryOptions) => {
    if (Array.isArray(args)) {
        args = {
                    book: args[0],
                    image: args[1],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        book: typeof args.book === 'object'
                ? args.book.id
                : args.book,
                                image: typeof args.image === 'object'
                ? args.image.id
                : args.image,
                }

    return destroy.definition.url
            .replace('{book}', parsedArgs.book.toString())
            .replace('{image}', parsedArgs.image.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\CatalogController::destroy
 * @see app/Http/Controllers/Admin/CatalogController.php:241
 * @route '/admin/books/{book}/images/{image}'
 */
destroy.delete = (args: { book: string | { id: string }, image: number | { id: number } } | [book: string | { id: string }, image: number | { id: number } ], options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Admin\CatalogController::destroy
 * @see app/Http/Controllers/Admin/CatalogController.php:241
 * @route '/admin/books/{book}/images/{image}'
 */
    const destroyForm = (args: { book: string | { id: string }, image: number | { id: number } } | [book: string | { id: string }, image: number | { id: number } ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
 * @see app/Http/Controllers/Admin/CatalogController.php:241
 * @route '/admin/books/{book}/images/{image}'
 */
        destroyForm.delete = (args: { book: string | { id: string }, image: number | { id: number } } | [book: string | { id: string }, image: number | { id: number } ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy.form = destroyForm
const images = {
    store: Object.assign(store, store),
destroy: Object.assign(destroy, destroy),
}

export default images