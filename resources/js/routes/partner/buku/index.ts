import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Partner\BookController::index
 * @see app/Http/Controllers/Partner/BookController.php:15
 * @route '/partner/buku'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/partner/buku',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Partner\BookController::index
 * @see app/Http/Controllers/Partner/BookController.php:15
 * @route '/partner/buku'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Partner\BookController::index
 * @see app/Http/Controllers/Partner/BookController.php:15
 * @route '/partner/buku'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Partner\BookController::index
 * @see app/Http/Controllers/Partner/BookController.php:15
 * @route '/partner/buku'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Partner\BookController::index
 * @see app/Http/Controllers/Partner/BookController.php:15
 * @route '/partner/buku'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Partner\BookController::index
 * @see app/Http/Controllers/Partner/BookController.php:15
 * @route '/partner/buku'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Partner\BookController::index
 * @see app/Http/Controllers/Partner/BookController.php:15
 * @route '/partner/buku'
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
* @see \App\Http\Controllers\Partner\BookController::show
 * @see app/Http/Controllers/Partner/BookController.php:94
 * @route '/partner/buku/{book}'
 */
export const show = (args: { book: string | number } | [book: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/partner/buku/{book}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Partner\BookController::show
 * @see app/Http/Controllers/Partner/BookController.php:94
 * @route '/partner/buku/{book}'
 */
show.url = (args: { book: string | number } | [book: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { book: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    book: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        book: args.book,
                }

    return show.definition.url
            .replace('{book}', parsedArgs.book.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Partner\BookController::show
 * @see app/Http/Controllers/Partner/BookController.php:94
 * @route '/partner/buku/{book}'
 */
show.get = (args: { book: string | number } | [book: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Partner\BookController::show
 * @see app/Http/Controllers/Partner/BookController.php:94
 * @route '/partner/buku/{book}'
 */
show.head = (args: { book: string | number } | [book: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Partner\BookController::show
 * @see app/Http/Controllers/Partner/BookController.php:94
 * @route '/partner/buku/{book}'
 */
    const showForm = (args: { book: string | number } | [book: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: show.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Partner\BookController::show
 * @see app/Http/Controllers/Partner/BookController.php:94
 * @route '/partner/buku/{book}'
 */
        showForm.get = (args: { book: string | number } | [book: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Partner\BookController::show
 * @see app/Http/Controllers/Partner/BookController.php:94
 * @route '/partner/buku/{book}'
 */
        showForm.head = (args: { book: string | number } | [book: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    show.form = showForm
const buku = {
    index: Object.assign(index, index),
show: Object.assign(show, show),
}

export default buku