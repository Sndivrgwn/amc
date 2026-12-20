import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Warehouse\StockController::index
 * @see app/Http/Controllers/Warehouse/StockController.php:18
 * @route '/warehouse/stok-buku'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/warehouse/stok-buku',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Warehouse\StockController::index
 * @see app/Http/Controllers/Warehouse/StockController.php:18
 * @route '/warehouse/stok-buku'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Warehouse\StockController::index
 * @see app/Http/Controllers/Warehouse/StockController.php:18
 * @route '/warehouse/stok-buku'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Warehouse\StockController::index
 * @see app/Http/Controllers/Warehouse/StockController.php:18
 * @route '/warehouse/stok-buku'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Warehouse\StockController::index
 * @see app/Http/Controllers/Warehouse/StockController.php:18
 * @route '/warehouse/stok-buku'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Warehouse\StockController::index
 * @see app/Http/Controllers/Warehouse/StockController.php:18
 * @route '/warehouse/stok-buku'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Warehouse\StockController::index
 * @see app/Http/Controllers/Warehouse/StockController.php:18
 * @route '/warehouse/stok-buku'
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
* @see \App\Http\Controllers\Warehouse\StockController::updateMinimum
 * @see app/Http/Controllers/Warehouse/StockController.php:160
 * @route '/warehouse/stok-buku/{book}/minimum'
 */
export const updateMinimum = (args: { book: string | { id: string } } | [book: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: updateMinimum.url(args, options),
    method: 'patch',
})

updateMinimum.definition = {
    methods: ["patch"],
    url: '/warehouse/stok-buku/{book}/minimum',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Warehouse\StockController::updateMinimum
 * @see app/Http/Controllers/Warehouse/StockController.php:160
 * @route '/warehouse/stok-buku/{book}/minimum'
 */
updateMinimum.url = (args: { book: string | { id: string } } | [book: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions) => {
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

    return updateMinimum.definition.url
            .replace('{book}', parsedArgs.book.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Warehouse\StockController::updateMinimum
 * @see app/Http/Controllers/Warehouse/StockController.php:160
 * @route '/warehouse/stok-buku/{book}/minimum'
 */
updateMinimum.patch = (args: { book: string | { id: string } } | [book: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: updateMinimum.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Warehouse\StockController::updateMinimum
 * @see app/Http/Controllers/Warehouse/StockController.php:160
 * @route '/warehouse/stok-buku/{book}/minimum'
 */
    const updateMinimumForm = (args: { book: string | { id: string } } | [book: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: updateMinimum.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PATCH',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Warehouse\StockController::updateMinimum
 * @see app/Http/Controllers/Warehouse/StockController.php:160
 * @route '/warehouse/stok-buku/{book}/minimum'
 */
        updateMinimumForm.patch = (args: { book: string | { id: string } } | [book: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: updateMinimum.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PATCH',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    updateMinimum.form = updateMinimumForm
const StockController = { index, adjust, updateMinimum }

export default StockController