import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
import images from './images'
/**
* @see \App\Http\Controllers\Admin\CatalogController::index
 * @see app/Http/Controllers/Admin/CatalogController.php:23
 * @route '/admin/books'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/admin/books',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\CatalogController::index
 * @see app/Http/Controllers/Admin/CatalogController.php:23
 * @route '/admin/books'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\CatalogController::index
 * @see app/Http/Controllers/Admin/CatalogController.php:23
 * @route '/admin/books'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Admin\CatalogController::index
 * @see app/Http/Controllers/Admin/CatalogController.php:23
 * @route '/admin/books'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Admin\CatalogController::index
 * @see app/Http/Controllers/Admin/CatalogController.php:23
 * @route '/admin/books'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Admin\CatalogController::index
 * @see app/Http/Controllers/Admin/CatalogController.php:23
 * @route '/admin/books'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Admin\CatalogController::index
 * @see app/Http/Controllers/Admin/CatalogController.php:23
 * @route '/admin/books'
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
 * @see app/Http/Controllers/Admin/CatalogController.php:89
 * @route '/admin/books'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/admin/books',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\CatalogController::store
 * @see app/Http/Controllers/Admin/CatalogController.php:89
 * @route '/admin/books'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\CatalogController::store
 * @see app/Http/Controllers/Admin/CatalogController.php:89
 * @route '/admin/books'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Admin\CatalogController::store
 * @see app/Http/Controllers/Admin/CatalogController.php:89
 * @route '/admin/books'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\CatalogController::store
 * @see app/Http/Controllers/Admin/CatalogController.php:89
 * @route '/admin/books'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Admin\CatalogController::update
 * @see app/Http/Controllers/Admin/CatalogController.php:152
 * @route '/admin/books/{book}'
 */
export const update = (args: { book: string | { id: string } } | [book: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put"],
    url: '/admin/books/{book}',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\Admin\CatalogController::update
 * @see app/Http/Controllers/Admin/CatalogController.php:152
 * @route '/admin/books/{book}'
 */
update.url = (args: { book: string | { id: string } } | [book: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions) => {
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

    return update.definition.url
            .replace('{book}', parsedArgs.book.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\CatalogController::update
 * @see app/Http/Controllers/Admin/CatalogController.php:152
 * @route '/admin/books/{book}'
 */
update.put = (args: { book: string | { id: string } } | [book: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

    /**
* @see \App\Http\Controllers\Admin\CatalogController::update
 * @see app/Http/Controllers/Admin/CatalogController.php:152
 * @route '/admin/books/{book}'
 */
    const updateForm = (args: { book: string | { id: string } } | [book: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
 * @see app/Http/Controllers/Admin/CatalogController.php:152
 * @route '/admin/books/{book}'
 */
        updateForm.put = (args: { book: string | { id: string } } | [book: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
 * @see app/Http/Controllers/Admin/CatalogController.php:202
 * @route '/admin/books/{book}'
 */
export const destroy = (args: { book: string | { id: string } } | [book: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/admin/books/{book}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Admin\CatalogController::destroy
 * @see app/Http/Controllers/Admin/CatalogController.php:202
 * @route '/admin/books/{book}'
 */
destroy.url = (args: { book: string | { id: string } } | [book: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions) => {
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

    return destroy.definition.url
            .replace('{book}', parsedArgs.book.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\CatalogController::destroy
 * @see app/Http/Controllers/Admin/CatalogController.php:202
 * @route '/admin/books/{book}'
 */
destroy.delete = (args: { book: string | { id: string } } | [book: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Admin\CatalogController::destroy
 * @see app/Http/Controllers/Admin/CatalogController.php:202
 * @route '/admin/books/{book}'
 */
    const destroyForm = (args: { book: string | { id: string } } | [book: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
 * @see app/Http/Controllers/Admin/CatalogController.php:202
 * @route '/admin/books/{book}'
 */
        destroyForm.delete = (args: { book: string | { id: string } } | [book: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy.form = destroyForm
const books = {
    index: Object.assign(index, index),
store: Object.assign(store, store),
update: Object.assign(update, update),
destroy: Object.assign(destroy, destroy),
images: Object.assign(images, images),
}

export default books