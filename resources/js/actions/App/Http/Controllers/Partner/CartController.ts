import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Partner\CartController::index
 * @see app/Http/Controllers/Partner/CartController.php:21
 * @route '/partner/keranjang'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/partner/keranjang',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Partner\CartController::index
 * @see app/Http/Controllers/Partner/CartController.php:21
 * @route '/partner/keranjang'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Partner\CartController::index
 * @see app/Http/Controllers/Partner/CartController.php:21
 * @route '/partner/keranjang'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Partner\CartController::index
 * @see app/Http/Controllers/Partner/CartController.php:21
 * @route '/partner/keranjang'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Partner\CartController::index
 * @see app/Http/Controllers/Partner/CartController.php:21
 * @route '/partner/keranjang'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Partner\CartController::index
 * @see app/Http/Controllers/Partner/CartController.php:21
 * @route '/partner/keranjang'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Partner\CartController::index
 * @see app/Http/Controllers/Partner/CartController.php:21
 * @route '/partner/keranjang'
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
* @see \App\Http\Controllers\Partner\CartController::addItem
 * @see app/Http/Controllers/Partner/CartController.php:85
 * @route '/partner/keranjang/items'
 */
export const addItem = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: addItem.url(options),
    method: 'post',
})

addItem.definition = {
    methods: ["post"],
    url: '/partner/keranjang/items',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Partner\CartController::addItem
 * @see app/Http/Controllers/Partner/CartController.php:85
 * @route '/partner/keranjang/items'
 */
addItem.url = (options?: RouteQueryOptions) => {
    return addItem.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Partner\CartController::addItem
 * @see app/Http/Controllers/Partner/CartController.php:85
 * @route '/partner/keranjang/items'
 */
addItem.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: addItem.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Partner\CartController::addItem
 * @see app/Http/Controllers/Partner/CartController.php:85
 * @route '/partner/keranjang/items'
 */
    const addItemForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: addItem.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Partner\CartController::addItem
 * @see app/Http/Controllers/Partner/CartController.php:85
 * @route '/partner/keranjang/items'
 */
        addItemForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: addItem.url(options),
            method: 'post',
        })
    
    addItem.form = addItemForm
/**
* @see \App\Http\Controllers\Partner\CartController::updateItem
 * @see app/Http/Controllers/Partner/CartController.php:130
 * @route '/partner/keranjang/items/{item}'
 */
export const updateItem = (args: { item: string | number } | [item: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: updateItem.url(args, options),
    method: 'patch',
})

updateItem.definition = {
    methods: ["patch"],
    url: '/partner/keranjang/items/{item}',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Partner\CartController::updateItem
 * @see app/Http/Controllers/Partner/CartController.php:130
 * @route '/partner/keranjang/items/{item}'
 */
updateItem.url = (args: { item: string | number } | [item: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { item: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    item: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        item: args.item,
                }

    return updateItem.definition.url
            .replace('{item}', parsedArgs.item.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Partner\CartController::updateItem
 * @see app/Http/Controllers/Partner/CartController.php:130
 * @route '/partner/keranjang/items/{item}'
 */
updateItem.patch = (args: { item: string | number } | [item: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: updateItem.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Partner\CartController::updateItem
 * @see app/Http/Controllers/Partner/CartController.php:130
 * @route '/partner/keranjang/items/{item}'
 */
    const updateItemForm = (args: { item: string | number } | [item: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: updateItem.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PATCH',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Partner\CartController::updateItem
 * @see app/Http/Controllers/Partner/CartController.php:130
 * @route '/partner/keranjang/items/{item}'
 */
        updateItemForm.patch = (args: { item: string | number } | [item: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: updateItem.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PATCH',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    updateItem.form = updateItemForm
/**
* @see \App\Http\Controllers\Partner\CartController::removeItem
 * @see app/Http/Controllers/Partner/CartController.php:157
 * @route '/partner/keranjang/items/{item}'
 */
export const removeItem = (args: { item: string | number } | [item: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: removeItem.url(args, options),
    method: 'delete',
})

removeItem.definition = {
    methods: ["delete"],
    url: '/partner/keranjang/items/{item}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Partner\CartController::removeItem
 * @see app/Http/Controllers/Partner/CartController.php:157
 * @route '/partner/keranjang/items/{item}'
 */
removeItem.url = (args: { item: string | number } | [item: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { item: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    item: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        item: args.item,
                }

    return removeItem.definition.url
            .replace('{item}', parsedArgs.item.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Partner\CartController::removeItem
 * @see app/Http/Controllers/Partner/CartController.php:157
 * @route '/partner/keranjang/items/{item}'
 */
removeItem.delete = (args: { item: string | number } | [item: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: removeItem.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Partner\CartController::removeItem
 * @see app/Http/Controllers/Partner/CartController.php:157
 * @route '/partner/keranjang/items/{item}'
 */
    const removeItemForm = (args: { item: string | number } | [item: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: removeItem.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Partner\CartController::removeItem
 * @see app/Http/Controllers/Partner/CartController.php:157
 * @route '/partner/keranjang/items/{item}'
 */
        removeItemForm.delete = (args: { item: string | number } | [item: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: removeItem.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    removeItem.form = removeItemForm
/**
* @see \App\Http\Controllers\Partner\CartController::clear
 * @see app/Http/Controllers/Partner/CartController.php:177
 * @route '/partner/keranjang'
 */
export const clear = (options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: clear.url(options),
    method: 'delete',
})

clear.definition = {
    methods: ["delete"],
    url: '/partner/keranjang',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Partner\CartController::clear
 * @see app/Http/Controllers/Partner/CartController.php:177
 * @route '/partner/keranjang'
 */
clear.url = (options?: RouteQueryOptions) => {
    return clear.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Partner\CartController::clear
 * @see app/Http/Controllers/Partner/CartController.php:177
 * @route '/partner/keranjang'
 */
clear.delete = (options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: clear.url(options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Partner\CartController::clear
 * @see app/Http/Controllers/Partner/CartController.php:177
 * @route '/partner/keranjang'
 */
    const clearForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: clear.url({
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Partner\CartController::clear
 * @see app/Http/Controllers/Partner/CartController.php:177
 * @route '/partner/keranjang'
 */
        clearForm.delete = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: clear.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    clear.form = clearForm
/**
* @see \App\Http\Controllers\Partner\CartController::check
 * @see app/Http/Controllers/Partner/CartController.php:197
 * @route '/partner/keranjang/check'
 */
export const check = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: check.url(options),
    method: 'post',
})

check.definition = {
    methods: ["post"],
    url: '/partner/keranjang/check',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Partner\CartController::check
 * @see app/Http/Controllers/Partner/CartController.php:197
 * @route '/partner/keranjang/check'
 */
check.url = (options?: RouteQueryOptions) => {
    return check.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Partner\CartController::check
 * @see app/Http/Controllers/Partner/CartController.php:197
 * @route '/partner/keranjang/check'
 */
check.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: check.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Partner\CartController::check
 * @see app/Http/Controllers/Partner/CartController.php:197
 * @route '/partner/keranjang/check'
 */
    const checkForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: check.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Partner\CartController::check
 * @see app/Http/Controllers/Partner/CartController.php:197
 * @route '/partner/keranjang/check'
 */
        checkForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: check.url(options),
            method: 'post',
        })
    
    check.form = checkForm
const CartController = { index, addItem, updateItem, removeItem, clear, check }

export default CartController