import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Admin\InventoryController::index
 * @see app/Http/Controllers/Admin/InventoryController.php:19
 * @route '/admin/inventory'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/admin/inventory',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\InventoryController::index
 * @see app/Http/Controllers/Admin/InventoryController.php:19
 * @route '/admin/inventory'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\InventoryController::index
 * @see app/Http/Controllers/Admin/InventoryController.php:19
 * @route '/admin/inventory'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Admin\InventoryController::index
 * @see app/Http/Controllers/Admin/InventoryController.php:19
 * @route '/admin/inventory'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Admin\InventoryController::index
 * @see app/Http/Controllers/Admin/InventoryController.php:19
 * @route '/admin/inventory'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Admin\InventoryController::index
 * @see app/Http/Controllers/Admin/InventoryController.php:19
 * @route '/admin/inventory'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Admin\InventoryController::index
 * @see app/Http/Controllers/Admin/InventoryController.php:19
 * @route '/admin/inventory'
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
* @see \App\Http\Controllers\Admin\InventoryController::adjust
 * @see app/Http/Controllers/Admin/InventoryController.php:103
 * @route '/admin/inventory/{book}/adjust'
 */
export const adjust = (args: { book: string | { id: string } } | [book: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: adjust.url(args, options),
    method: 'post',
})

adjust.definition = {
    methods: ["post"],
    url: '/admin/inventory/{book}/adjust',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\InventoryController::adjust
 * @see app/Http/Controllers/Admin/InventoryController.php:103
 * @route '/admin/inventory/{book}/adjust'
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
* @see \App\Http\Controllers\Admin\InventoryController::adjust
 * @see app/Http/Controllers/Admin/InventoryController.php:103
 * @route '/admin/inventory/{book}/adjust'
 */
adjust.post = (args: { book: string | { id: string } } | [book: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: adjust.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Admin\InventoryController::adjust
 * @see app/Http/Controllers/Admin/InventoryController.php:103
 * @route '/admin/inventory/{book}/adjust'
 */
    const adjustForm = (args: { book: string | { id: string } } | [book: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: adjust.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\InventoryController::adjust
 * @see app/Http/Controllers/Admin/InventoryController.php:103
 * @route '/admin/inventory/{book}/adjust'
 */
        adjustForm.post = (args: { book: string | { id: string } } | [book: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: adjust.url(args, options),
            method: 'post',
        })
    
    adjust.form = adjustForm
/**
* @see \App\Http\Controllers\Admin\InventoryController::updateMinimum
 * @see app/Http/Controllers/Admin/InventoryController.php:152
 * @route '/admin/inventory/{book}/minimum'
 */
export const updateMinimum = (args: { book: string | { id: string } } | [book: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: updateMinimum.url(args, options),
    method: 'patch',
})

updateMinimum.definition = {
    methods: ["patch"],
    url: '/admin/inventory/{book}/minimum',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Admin\InventoryController::updateMinimum
 * @see app/Http/Controllers/Admin/InventoryController.php:152
 * @route '/admin/inventory/{book}/minimum'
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
* @see \App\Http\Controllers\Admin\InventoryController::updateMinimum
 * @see app/Http/Controllers/Admin/InventoryController.php:152
 * @route '/admin/inventory/{book}/minimum'
 */
updateMinimum.patch = (args: { book: string | { id: string } } | [book: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: updateMinimum.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Admin\InventoryController::updateMinimum
 * @see app/Http/Controllers/Admin/InventoryController.php:152
 * @route '/admin/inventory/{book}/minimum'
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
* @see \App\Http\Controllers\Admin\InventoryController::updateMinimum
 * @see app/Http/Controllers/Admin/InventoryController.php:152
 * @route '/admin/inventory/{book}/minimum'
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
const InventoryController = { index, adjust, updateMinimum }

export default InventoryController