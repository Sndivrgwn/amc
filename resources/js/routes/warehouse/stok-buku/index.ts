import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Warehouse\StockController::adjust
 * @see app/Http/Controllers/Warehouse/StockController.php:114
 * @route '/warehouse/stok-buku/{book}/adjust'
 */
export const adjust = (args: { book: string | { id: string } } | [book: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: adjust.url(args, options),
    method: 'post',
})

adjust.definition = {
    methods: ["post"],
    url: '/warehouse/stok-buku/{book}/adjust',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Warehouse\StockController::adjust
 * @see app/Http/Controllers/Warehouse/StockController.php:114
 * @route '/warehouse/stok-buku/{book}/adjust'
 */
adjust.url = (args: { book: string | { id: string } } | [book: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions) => {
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

    return adjust.definition.url
            .replace('{book}', parsedArgs.book.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Warehouse\StockController::adjust
 * @see app/Http/Controllers/Warehouse/StockController.php:114
 * @route '/warehouse/stok-buku/{book}/adjust'
 */
adjust.post = (args: { book: string | { id: string } } | [book: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: adjust.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Warehouse\StockController::adjust
 * @see app/Http/Controllers/Warehouse/StockController.php:114
 * @route '/warehouse/stok-buku/{book}/adjust'
 */
    const adjustForm = (args: { book: string | { id: string } } | [book: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: adjust.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Warehouse\StockController::adjust
 * @see app/Http/Controllers/Warehouse/StockController.php:114
 * @route '/warehouse/stok-buku/{book}/adjust'
 */
        adjustForm.post = (args: { book: string | { id: string } } | [book: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: adjust.url(args, options),
            method: 'post',
        })
    
    adjust.form = adjustForm
/**
* @see \App\Http\Controllers\Warehouse\StockController::minimum
 * @see app/Http/Controllers/Warehouse/StockController.php:160
 * @route '/warehouse/stok-buku/{book}/minimum'
 */
export const minimum = (args: { book: string | { id: string } } | [book: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: minimum.url(args, options),
    method: 'patch',
})

minimum.definition = {
    methods: ["patch"],
    url: '/warehouse/stok-buku/{book}/minimum',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Warehouse\StockController::minimum
 * @see app/Http/Controllers/Warehouse/StockController.php:160
 * @route '/warehouse/stok-buku/{book}/minimum'
 */
minimum.url = (args: { book: string | { id: string } } | [book: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions) => {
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

    return minimum.definition.url
            .replace('{book}', parsedArgs.book.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Warehouse\StockController::minimum
 * @see app/Http/Controllers/Warehouse/StockController.php:160
 * @route '/warehouse/stok-buku/{book}/minimum'
 */
minimum.patch = (args: { book: string | { id: string } } | [book: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: minimum.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Warehouse\StockController::minimum
 * @see app/Http/Controllers/Warehouse/StockController.php:160
 * @route '/warehouse/stok-buku/{book}/minimum'
 */
    const minimumForm = (args: { book: string | { id: string } } | [book: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: minimum.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PATCH',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Warehouse\StockController::minimum
 * @see app/Http/Controllers/Warehouse/StockController.php:160
 * @route '/warehouse/stok-buku/{book}/minimum'
 */
        minimumForm.patch = (args: { book: string | { id: string } } | [book: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: minimum.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PATCH',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    minimum.form = minimumForm
const stokBuku = {
    adjust: Object.assign(adjust, adjust),
minimum: Object.assign(minimum, minimum),
}

export default stokBuku