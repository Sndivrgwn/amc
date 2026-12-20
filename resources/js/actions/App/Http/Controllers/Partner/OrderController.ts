import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Partner\OrderController::checkout
 * @see app/Http/Controllers/Partner/OrderController.php:27
 * @route '/partner/buat-pesanan'
 */
export const checkout = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: checkout.url(options),
    method: 'get',
})

checkout.definition = {
    methods: ["get","head"],
    url: '/partner/buat-pesanan',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Partner\OrderController::checkout
 * @see app/Http/Controllers/Partner/OrderController.php:27
 * @route '/partner/buat-pesanan'
 */
checkout.url = (options?: RouteQueryOptions) => {
    return checkout.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Partner\OrderController::checkout
 * @see app/Http/Controllers/Partner/OrderController.php:27
 * @route '/partner/buat-pesanan'
 */
checkout.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: checkout.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Partner\OrderController::checkout
 * @see app/Http/Controllers/Partner/OrderController.php:27
 * @route '/partner/buat-pesanan'
 */
checkout.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: checkout.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Partner\OrderController::checkout
 * @see app/Http/Controllers/Partner/OrderController.php:27
 * @route '/partner/buat-pesanan'
 */
    const checkoutForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: checkout.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Partner\OrderController::checkout
 * @see app/Http/Controllers/Partner/OrderController.php:27
 * @route '/partner/buat-pesanan'
 */
        checkoutForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: checkout.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Partner\OrderController::checkout
 * @see app/Http/Controllers/Partner/OrderController.php:27
 * @route '/partner/buat-pesanan'
 */
        checkoutForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: checkout.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    checkout.form = checkoutForm
/**
* @see \App\Http\Controllers\Partner\OrderController::store
 * @see app/Http/Controllers/Partner/OrderController.php:62
 * @route '/partner/buat-pesanan'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/partner/buat-pesanan',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Partner\OrderController::store
 * @see app/Http/Controllers/Partner/OrderController.php:62
 * @route '/partner/buat-pesanan'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Partner\OrderController::store
 * @see app/Http/Controllers/Partner/OrderController.php:62
 * @route '/partner/buat-pesanan'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Partner\OrderController::store
 * @see app/Http/Controllers/Partner/OrderController.php:62
 * @route '/partner/buat-pesanan'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Partner\OrderController::store
 * @see app/Http/Controllers/Partner/OrderController.php:62
 * @route '/partner/buat-pesanan'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Partner\OrderController::index
 * @see app/Http/Controllers/Partner/OrderController.php:230
 * @route '/partner/pesanan'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/partner/pesanan',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Partner\OrderController::index
 * @see app/Http/Controllers/Partner/OrderController.php:230
 * @route '/partner/pesanan'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Partner\OrderController::index
 * @see app/Http/Controllers/Partner/OrderController.php:230
 * @route '/partner/pesanan'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Partner\OrderController::index
 * @see app/Http/Controllers/Partner/OrderController.php:230
 * @route '/partner/pesanan'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Partner\OrderController::index
 * @see app/Http/Controllers/Partner/OrderController.php:230
 * @route '/partner/pesanan'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Partner\OrderController::index
 * @see app/Http/Controllers/Partner/OrderController.php:230
 * @route '/partner/pesanan'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Partner\OrderController::index
 * @see app/Http/Controllers/Partner/OrderController.php:230
 * @route '/partner/pesanan'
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
* @see \App\Http\Controllers\Partner\OrderController::show
 * @see app/Http/Controllers/Partner/OrderController.php:250
 * @route '/partner/pesanan/{order}'
 */
export const show = (args: { order: string | { id: string } } | [order: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/partner/pesanan/{order}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Partner\OrderController::show
 * @see app/Http/Controllers/Partner/OrderController.php:250
 * @route '/partner/pesanan/{order}'
 */
show.url = (args: { order: string | { id: string } } | [order: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { order: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { order: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    order: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        order: typeof args.order === 'object'
                ? args.order.id
                : args.order,
                }

    return show.definition.url
            .replace('{order}', parsedArgs.order.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Partner\OrderController::show
 * @see app/Http/Controllers/Partner/OrderController.php:250
 * @route '/partner/pesanan/{order}'
 */
show.get = (args: { order: string | { id: string } } | [order: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Partner\OrderController::show
 * @see app/Http/Controllers/Partner/OrderController.php:250
 * @route '/partner/pesanan/{order}'
 */
show.head = (args: { order: string | { id: string } } | [order: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Partner\OrderController::show
 * @see app/Http/Controllers/Partner/OrderController.php:250
 * @route '/partner/pesanan/{order}'
 */
    const showForm = (args: { order: string | { id: string } } | [order: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: show.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Partner\OrderController::show
 * @see app/Http/Controllers/Partner/OrderController.php:250
 * @route '/partner/pesanan/{order}'
 */
        showForm.get = (args: { order: string | { id: string } } | [order: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Partner\OrderController::show
 * @see app/Http/Controllers/Partner/OrderController.php:250
 * @route '/partner/pesanan/{order}'
 */
        showForm.head = (args: { order: string | { id: string } } | [order: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    show.form = showForm
/**
* @see \App\Http\Controllers\Partner\OrderController::cancel
 * @see app/Http/Controllers/Partner/OrderController.php:282
 * @route '/partner/pesanan/{order}/cancel'
 */
export const cancel = (args: { order: string | { id: string } } | [order: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: cancel.url(args, options),
    method: 'post',
})

cancel.definition = {
    methods: ["post"],
    url: '/partner/pesanan/{order}/cancel',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Partner\OrderController::cancel
 * @see app/Http/Controllers/Partner/OrderController.php:282
 * @route '/partner/pesanan/{order}/cancel'
 */
cancel.url = (args: { order: string | { id: string } } | [order: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { order: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { order: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    order: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        order: typeof args.order === 'object'
                ? args.order.id
                : args.order,
                }

    return cancel.definition.url
            .replace('{order}', parsedArgs.order.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Partner\OrderController::cancel
 * @see app/Http/Controllers/Partner/OrderController.php:282
 * @route '/partner/pesanan/{order}/cancel'
 */
cancel.post = (args: { order: string | { id: string } } | [order: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: cancel.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Partner\OrderController::cancel
 * @see app/Http/Controllers/Partner/OrderController.php:282
 * @route '/partner/pesanan/{order}/cancel'
 */
    const cancelForm = (args: { order: string | { id: string } } | [order: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: cancel.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Partner\OrderController::cancel
 * @see app/Http/Controllers/Partner/OrderController.php:282
 * @route '/partner/pesanan/{order}/cancel'
 */
        cancelForm.post = (args: { order: string | { id: string } } | [order: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: cancel.url(args, options),
            method: 'post',
        })
    
    cancel.form = cancelForm
const OrderController = { checkout, store, index, show, cancel }

export default OrderController