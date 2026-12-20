import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Partner\CartController::add
 * @see app/Http/Controllers/Partner/CartController.php:85
 * @route '/partner/keranjang/items'
 */
export const add = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: add.url(options),
    method: 'post',
})

add.definition = {
    methods: ["post"],
    url: '/partner/keranjang/items',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Partner\CartController::add
 * @see app/Http/Controllers/Partner/CartController.php:85
 * @route '/partner/keranjang/items'
 */
add.url = (options?: RouteQueryOptions) => {
    return add.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Partner\CartController::add
 * @see app/Http/Controllers/Partner/CartController.php:85
 * @route '/partner/keranjang/items'
 */
add.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: add.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Partner\CartController::add
 * @see app/Http/Controllers/Partner/CartController.php:85
 * @route '/partner/keranjang/items'
 */
    const addForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: add.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Partner\CartController::add
 * @see app/Http/Controllers/Partner/CartController.php:85
 * @route '/partner/keranjang/items'
 */
        addForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: add.url(options),
            method: 'post',
        })
    
    add.form = addForm
/**
* @see \App\Http\Controllers\Partner\CartController::update
 * @see app/Http/Controllers/Partner/CartController.php:130
 * @route '/partner/keranjang/items/{item}'
 */
export const update = (args: { item: string | number } | [item: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

update.definition = {
    methods: ["patch"],
    url: '/partner/keranjang/items/{item}',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Partner\CartController::update
 * @see app/Http/Controllers/Partner/CartController.php:130
 * @route '/partner/keranjang/items/{item}'
 */
update.url = (args: { item: string | number } | [item: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return update.definition.url
            .replace('{item}', parsedArgs.item.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Partner\CartController::update
 * @see app/Http/Controllers/Partner/CartController.php:130
 * @route '/partner/keranjang/items/{item}'
 */
update.patch = (args: { item: string | number } | [item: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Partner\CartController::update
 * @see app/Http/Controllers/Partner/CartController.php:130
 * @route '/partner/keranjang/items/{item}'
 */
    const updateForm = (args: { item: string | number } | [item: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PATCH',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Partner\CartController::update
 * @see app/Http/Controllers/Partner/CartController.php:130
 * @route '/partner/keranjang/items/{item}'
 */
        updateForm.patch = (args: { item: string | number } | [item: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PATCH',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    update.form = updateForm
/**
* @see \App\Http\Controllers\Partner\CartController::remove
 * @see app/Http/Controllers/Partner/CartController.php:157
 * @route '/partner/keranjang/items/{item}'
 */
export const remove = (args: { item: string | number } | [item: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: remove.url(args, options),
    method: 'delete',
})

remove.definition = {
    methods: ["delete"],
    url: '/partner/keranjang/items/{item}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Partner\CartController::remove
 * @see app/Http/Controllers/Partner/CartController.php:157
 * @route '/partner/keranjang/items/{item}'
 */
remove.url = (args: { item: string | number } | [item: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return remove.definition.url
            .replace('{item}', parsedArgs.item.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Partner\CartController::remove
 * @see app/Http/Controllers/Partner/CartController.php:157
 * @route '/partner/keranjang/items/{item}'
 */
remove.delete = (args: { item: string | number } | [item: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: remove.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Partner\CartController::remove
 * @see app/Http/Controllers/Partner/CartController.php:157
 * @route '/partner/keranjang/items/{item}'
 */
    const removeForm = (args: { item: string | number } | [item: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: remove.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Partner\CartController::remove
 * @see app/Http/Controllers/Partner/CartController.php:157
 * @route '/partner/keranjang/items/{item}'
 */
        removeForm.delete = (args: { item: string | number } | [item: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: remove.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    remove.form = removeForm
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
const keranjang = {
    add: Object.assign(add, add),
update: Object.assign(update, update),
remove: Object.assign(remove, remove),
clear: Object.assign(clear, clear),
check: Object.assign(check, check),
}

export default keranjang