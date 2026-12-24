import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\Partner\ChatController::store
 * @see app/Http/Controllers/Partner/ChatController.php:86
 * @route '/partner/chat/sessions'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/partner/chat/sessions',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Partner\ChatController::store
 * @see app/Http/Controllers/Partner/ChatController.php:86
 * @route '/partner/chat/sessions'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Partner\ChatController::store
 * @see app/Http/Controllers/Partner/ChatController.php:86
 * @route '/partner/chat/sessions'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Partner\ChatController::store
 * @see app/Http/Controllers/Partner/ChatController.php:86
 * @route '/partner/chat/sessions'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Partner\ChatController::store
 * @see app/Http/Controllers/Partner/ChatController.php:86
 * @route '/partner/chat/sessions'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Partner\ChatController::handoff
 * @see app/Http/Controllers/Partner/ChatController.php:253
 * @route '/partner/chat/sessions/{session}/handoff'
 */
export const handoff = (args: { session: string | { id: string } } | [session: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: handoff.url(args, options),
    method: 'post',
})

handoff.definition = {
    methods: ["post"],
    url: '/partner/chat/sessions/{session}/handoff',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Partner\ChatController::handoff
 * @see app/Http/Controllers/Partner/ChatController.php:253
 * @route '/partner/chat/sessions/{session}/handoff'
 */
handoff.url = (args: { session: string | { id: string } } | [session: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { session: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { session: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    session: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        session: typeof args.session === 'object'
                ? args.session.id
                : args.session,
                }

    return handoff.definition.url
            .replace('{session}', parsedArgs.session.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Partner\ChatController::handoff
 * @see app/Http/Controllers/Partner/ChatController.php:253
 * @route '/partner/chat/sessions/{session}/handoff'
 */
handoff.post = (args: { session: string | { id: string } } | [session: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: handoff.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Partner\ChatController::handoff
 * @see app/Http/Controllers/Partner/ChatController.php:253
 * @route '/partner/chat/sessions/{session}/handoff'
 */
    const handoffForm = (args: { session: string | { id: string } } | [session: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: handoff.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Partner\ChatController::handoff
 * @see app/Http/Controllers/Partner/ChatController.php:253
 * @route '/partner/chat/sessions/{session}/handoff'
 */
        handoffForm.post = (args: { session: string | { id: string } } | [session: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: handoff.url(args, options),
            method: 'post',
        })
    
    handoff.form = handoffForm
/**
* @see \App\Http\Controllers\Partner\ChatController::close
 * @see app/Http/Controllers/Partner/ChatController.php:318
 * @route '/partner/chat/sessions/{session}/close'
 */
export const close = (args: { session: string | { id: string } } | [session: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: close.url(args, options),
    method: 'patch',
})

close.definition = {
    methods: ["patch"],
    url: '/partner/chat/sessions/{session}/close',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Partner\ChatController::close
 * @see app/Http/Controllers/Partner/ChatController.php:318
 * @route '/partner/chat/sessions/{session}/close'
 */
close.url = (args: { session: string | { id: string } } | [session: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { session: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { session: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    session: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        session: typeof args.session === 'object'
                ? args.session.id
                : args.session,
                }

    return close.definition.url
            .replace('{session}', parsedArgs.session.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Partner\ChatController::close
 * @see app/Http/Controllers/Partner/ChatController.php:318
 * @route '/partner/chat/sessions/{session}/close'
 */
close.patch = (args: { session: string | { id: string } } | [session: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: close.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Partner\ChatController::close
 * @see app/Http/Controllers/Partner/ChatController.php:318
 * @route '/partner/chat/sessions/{session}/close'
 */
    const closeForm = (args: { session: string | { id: string } } | [session: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: close.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PATCH',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Partner\ChatController::close
 * @see app/Http/Controllers/Partner/ChatController.php:318
 * @route '/partner/chat/sessions/{session}/close'
 */
        closeForm.patch = (args: { session: string | { id: string } } | [session: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: close.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PATCH',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    close.form = closeForm
/**
* @see \App\Http\Controllers\Partner\ChatController::read
 * @see app/Http/Controllers/Partner/ChatController.php:360
 * @route '/partner/chat/sessions/{session}/read'
 */
export const read = (args: { session: string | { id: string } } | [session: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: read.url(args, options),
    method: 'post',
})

read.definition = {
    methods: ["post"],
    url: '/partner/chat/sessions/{session}/read',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Partner\ChatController::read
 * @see app/Http/Controllers/Partner/ChatController.php:360
 * @route '/partner/chat/sessions/{session}/read'
 */
read.url = (args: { session: string | { id: string } } | [session: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { session: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { session: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    session: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        session: typeof args.session === 'object'
                ? args.session.id
                : args.session,
                }

    return read.definition.url
            .replace('{session}', parsedArgs.session.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Partner\ChatController::read
 * @see app/Http/Controllers/Partner/ChatController.php:360
 * @route '/partner/chat/sessions/{session}/read'
 */
read.post = (args: { session: string | { id: string } } | [session: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: read.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Partner\ChatController::read
 * @see app/Http/Controllers/Partner/ChatController.php:360
 * @route '/partner/chat/sessions/{session}/read'
 */
    const readForm = (args: { session: string | { id: string } } | [session: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: read.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Partner\ChatController::read
 * @see app/Http/Controllers/Partner/ChatController.php:360
 * @route '/partner/chat/sessions/{session}/read'
 */
        readForm.post = (args: { session: string | { id: string } } | [session: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: read.url(args, options),
            method: 'post',
        })
    
    read.form = readForm
const sessions = {
    store: Object.assign(store, store),
handoff: Object.assign(handoff, handoff),
close: Object.assign(close, close),
read: Object.assign(read, read),
}

export default sessions