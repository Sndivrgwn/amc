import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Admin\PartnerController::index
 * @see app/Http/Controllers/Admin/PartnerController.php:22
 * @route '/admin/partners'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/admin/partners',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\PartnerController::index
 * @see app/Http/Controllers/Admin/PartnerController.php:22
 * @route '/admin/partners'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\PartnerController::index
 * @see app/Http/Controllers/Admin/PartnerController.php:22
 * @route '/admin/partners'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Admin\PartnerController::index
 * @see app/Http/Controllers/Admin/PartnerController.php:22
 * @route '/admin/partners'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Admin\PartnerController::index
 * @see app/Http/Controllers/Admin/PartnerController.php:22
 * @route '/admin/partners'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Admin\PartnerController::index
 * @see app/Http/Controllers/Admin/PartnerController.php:22
 * @route '/admin/partners'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Admin\PartnerController::index
 * @see app/Http/Controllers/Admin/PartnerController.php:22
 * @route '/admin/partners'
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
* @see \App\Http\Controllers\Admin\PartnerController::store
 * @see app/Http/Controllers/Admin/PartnerController.php:88
 * @route '/admin/partners'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/admin/partners',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\PartnerController::store
 * @see app/Http/Controllers/Admin/PartnerController.php:88
 * @route '/admin/partners'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\PartnerController::store
 * @see app/Http/Controllers/Admin/PartnerController.php:88
 * @route '/admin/partners'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Admin\PartnerController::store
 * @see app/Http/Controllers/Admin/PartnerController.php:88
 * @route '/admin/partners'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\PartnerController::store
 * @see app/Http/Controllers/Admin/PartnerController.php:88
 * @route '/admin/partners'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Admin\PartnerController::update
 * @see app/Http/Controllers/Admin/PartnerController.php:150
 * @route '/admin/partners/{partner}'
 */
export const update = (args: { partner: string | { id: string } } | [partner: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

update.definition = {
    methods: ["patch"],
    url: '/admin/partners/{partner}',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Admin\PartnerController::update
 * @see app/Http/Controllers/Admin/PartnerController.php:150
 * @route '/admin/partners/{partner}'
 */
update.url = (args: { partner: string | { id: string } } | [partner: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { partner: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { partner: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    partner: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        partner: typeof args.partner === 'object'
                ? args.partner.id
                : args.partner,
                }

    return update.definition.url
            .replace('{partner}', parsedArgs.partner.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\PartnerController::update
 * @see app/Http/Controllers/Admin/PartnerController.php:150
 * @route '/admin/partners/{partner}'
 */
update.patch = (args: { partner: string | { id: string } } | [partner: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Admin\PartnerController::update
 * @see app/Http/Controllers/Admin/PartnerController.php:150
 * @route '/admin/partners/{partner}'
 */
    const updateForm = (args: { partner: string | { id: string } } | [partner: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PATCH',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\PartnerController::update
 * @see app/Http/Controllers/Admin/PartnerController.php:150
 * @route '/admin/partners/{partner}'
 */
        updateForm.patch = (args: { partner: string | { id: string } } | [partner: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Admin\PartnerController::approve
 * @see app/Http/Controllers/Admin/PartnerController.php:196
 * @route '/admin/partners/{partner}/approve'
 */
export const approve = (args: { partner: string | { id: string } } | [partner: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: approve.url(args, options),
    method: 'post',
})

approve.definition = {
    methods: ["post"],
    url: '/admin/partners/{partner}/approve',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\PartnerController::approve
 * @see app/Http/Controllers/Admin/PartnerController.php:196
 * @route '/admin/partners/{partner}/approve'
 */
approve.url = (args: { partner: string | { id: string } } | [partner: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { partner: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { partner: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    partner: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        partner: typeof args.partner === 'object'
                ? args.partner.id
                : args.partner,
                }

    return approve.definition.url
            .replace('{partner}', parsedArgs.partner.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\PartnerController::approve
 * @see app/Http/Controllers/Admin/PartnerController.php:196
 * @route '/admin/partners/{partner}/approve'
 */
approve.post = (args: { partner: string | { id: string } } | [partner: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: approve.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Admin\PartnerController::approve
 * @see app/Http/Controllers/Admin/PartnerController.php:196
 * @route '/admin/partners/{partner}/approve'
 */
    const approveForm = (args: { partner: string | { id: string } } | [partner: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: approve.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\PartnerController::approve
 * @see app/Http/Controllers/Admin/PartnerController.php:196
 * @route '/admin/partners/{partner}/approve'
 */
        approveForm.post = (args: { partner: string | { id: string } } | [partner: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: approve.url(args, options),
            method: 'post',
        })
    
    approve.form = approveForm
const partners = {
    index: Object.assign(index, index),
store: Object.assign(store, store),
update: Object.assign(update, update),
approve: Object.assign(approve, approve),
}

export default partners