import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Partner\ChatController::index
 * @see app/Http/Controllers/Partner/ChatController.php:24
 * @route '/partner/chat'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/partner/chat',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Partner\ChatController::index
 * @see app/Http/Controllers/Partner/ChatController.php:24
 * @route '/partner/chat'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Partner\ChatController::index
 * @see app/Http/Controllers/Partner/ChatController.php:24
 * @route '/partner/chat'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Partner\ChatController::index
 * @see app/Http/Controllers/Partner/ChatController.php:24
 * @route '/partner/chat'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Partner\ChatController::index
 * @see app/Http/Controllers/Partner/ChatController.php:24
 * @route '/partner/chat'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Partner\ChatController::index
 * @see app/Http/Controllers/Partner/ChatController.php:24
 * @route '/partner/chat'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Partner\ChatController::index
 * @see app/Http/Controllers/Partner/ChatController.php:24
 * @route '/partner/chat'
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
* @see \App\Http\Controllers\Partner\ChatController::storeSession
 * @see app/Http/Controllers/Partner/ChatController.php:90
 * @route '/partner/chat/sessions'
 */
export const storeSession = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeSession.url(options),
    method: 'post',
})

storeSession.definition = {
    methods: ["post"],
    url: '/partner/chat/sessions',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Partner\ChatController::storeSession
 * @see app/Http/Controllers/Partner/ChatController.php:90
 * @route '/partner/chat/sessions'
 */
storeSession.url = (options?: RouteQueryOptions) => {
    return storeSession.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Partner\ChatController::storeSession
 * @see app/Http/Controllers/Partner/ChatController.php:90
 * @route '/partner/chat/sessions'
 */
storeSession.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeSession.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Partner\ChatController::storeSession
 * @see app/Http/Controllers/Partner/ChatController.php:90
 * @route '/partner/chat/sessions'
 */
    const storeSessionForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: storeSession.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Partner\ChatController::storeSession
 * @see app/Http/Controllers/Partner/ChatController.php:90
 * @route '/partner/chat/sessions'
 */
        storeSessionForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: storeSession.url(options),
            method: 'post',
        })
    
    storeSession.form = storeSessionForm
/**
* @see \App\Http\Controllers\Partner\ChatController::storeMessage
 * @see app/Http/Controllers/Partner/ChatController.php:152
 * @route '/partner/chat/sessions/{session}/messages'
 */
export const storeMessage = (args: { session: string | { id: string } } | [session: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeMessage.url(args, options),
    method: 'post',
})

storeMessage.definition = {
    methods: ["post"],
    url: '/partner/chat/sessions/{session}/messages',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Partner\ChatController::storeMessage
 * @see app/Http/Controllers/Partner/ChatController.php:152
 * @route '/partner/chat/sessions/{session}/messages'
 */
storeMessage.url = (args: { session: string | { id: string } } | [session: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions) => {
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

    return storeMessage.definition.url
            .replace('{session}', parsedArgs.session.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Partner\ChatController::storeMessage
 * @see app/Http/Controllers/Partner/ChatController.php:152
 * @route '/partner/chat/sessions/{session}/messages'
 */
storeMessage.post = (args: { session: string | { id: string } } | [session: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeMessage.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Partner\ChatController::storeMessage
 * @see app/Http/Controllers/Partner/ChatController.php:152
 * @route '/partner/chat/sessions/{session}/messages'
 */
    const storeMessageForm = (args: { session: string | { id: string } } | [session: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: storeMessage.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Partner\ChatController::storeMessage
 * @see app/Http/Controllers/Partner/ChatController.php:152
 * @route '/partner/chat/sessions/{session}/messages'
 */
        storeMessageForm.post = (args: { session: string | { id: string } } | [session: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: storeMessage.url(args, options),
            method: 'post',
        })
    
    storeMessage.form = storeMessageForm
/**
* @see \App\Http\Controllers\Partner\ChatController::submitOrderRequest
 * @see app/Http/Controllers/Partner/ChatController.php:329
 * @route '/partner/chat/sessions/{session}/order-request'
 */
export const submitOrderRequest = (args: { session: string | { id: string } } | [session: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: submitOrderRequest.url(args, options),
    method: 'post',
})

submitOrderRequest.definition = {
    methods: ["post"],
    url: '/partner/chat/sessions/{session}/order-request',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Partner\ChatController::submitOrderRequest
 * @see app/Http/Controllers/Partner/ChatController.php:329
 * @route '/partner/chat/sessions/{session}/order-request'
 */
submitOrderRequest.url = (args: { session: string | { id: string } } | [session: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions) => {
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

    return submitOrderRequest.definition.url
            .replace('{session}', parsedArgs.session.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Partner\ChatController::submitOrderRequest
 * @see app/Http/Controllers/Partner/ChatController.php:329
 * @route '/partner/chat/sessions/{session}/order-request'
 */
submitOrderRequest.post = (args: { session: string | { id: string } } | [session: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: submitOrderRequest.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Partner\ChatController::submitOrderRequest
 * @see app/Http/Controllers/Partner/ChatController.php:329
 * @route '/partner/chat/sessions/{session}/order-request'
 */
    const submitOrderRequestForm = (args: { session: string | { id: string } } | [session: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: submitOrderRequest.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Partner\ChatController::submitOrderRequest
 * @see app/Http/Controllers/Partner/ChatController.php:329
 * @route '/partner/chat/sessions/{session}/order-request'
 */
        submitOrderRequestForm.post = (args: { session: string | { id: string } } | [session: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: submitOrderRequest.url(args, options),
            method: 'post',
        })
    
    submitOrderRequest.form = submitOrderRequestForm
/**
* @see \App\Http\Controllers\Partner\ChatController::approveQuote
 * @see app/Http/Controllers/Partner/ChatController.php:556
 * @route '/partner/chat/sessions/{session}/quotes/{quoteId}/approve'
 */
export const approveQuote = (args: { session: string | { id: string }, quoteId: string | number } | [session: string | { id: string }, quoteId: string | number ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: approveQuote.url(args, options),
    method: 'post',
})

approveQuote.definition = {
    methods: ["post"],
    url: '/partner/chat/sessions/{session}/quotes/{quoteId}/approve',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Partner\ChatController::approveQuote
 * @see app/Http/Controllers/Partner/ChatController.php:556
 * @route '/partner/chat/sessions/{session}/quotes/{quoteId}/approve'
 */
approveQuote.url = (args: { session: string | { id: string }, quoteId: string | number } | [session: string | { id: string }, quoteId: string | number ], options?: RouteQueryOptions) => {
    if (Array.isArray(args)) {
        args = {
                    session: args[0],
                    quoteId: args[1],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        session: typeof args.session === 'object'
                ? args.session.id
                : args.session,
                                quoteId: args.quoteId,
                }

    return approveQuote.definition.url
            .replace('{session}', parsedArgs.session.toString())
            .replace('{quoteId}', parsedArgs.quoteId.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Partner\ChatController::approveQuote
 * @see app/Http/Controllers/Partner/ChatController.php:556
 * @route '/partner/chat/sessions/{session}/quotes/{quoteId}/approve'
 */
approveQuote.post = (args: { session: string | { id: string }, quoteId: string | number } | [session: string | { id: string }, quoteId: string | number ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: approveQuote.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Partner\ChatController::approveQuote
 * @see app/Http/Controllers/Partner/ChatController.php:556
 * @route '/partner/chat/sessions/{session}/quotes/{quoteId}/approve'
 */
    const approveQuoteForm = (args: { session: string | { id: string }, quoteId: string | number } | [session: string | { id: string }, quoteId: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: approveQuote.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Partner\ChatController::approveQuote
 * @see app/Http/Controllers/Partner/ChatController.php:556
 * @route '/partner/chat/sessions/{session}/quotes/{quoteId}/approve'
 */
        approveQuoteForm.post = (args: { session: string | { id: string }, quoteId: string | number } | [session: string | { id: string }, quoteId: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: approveQuote.url(args, options),
            method: 'post',
        })
    
    approveQuote.form = approveQuoteForm
/**
* @see \App\Http\Controllers\Partner\ChatController::handoff
 * @see app/Http/Controllers/Partner/ChatController.php:642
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
 * @see app/Http/Controllers/Partner/ChatController.php:642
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
 * @see app/Http/Controllers/Partner/ChatController.php:642
 * @route '/partner/chat/sessions/{session}/handoff'
 */
handoff.post = (args: { session: string | { id: string } } | [session: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: handoff.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Partner\ChatController::handoff
 * @see app/Http/Controllers/Partner/ChatController.php:642
 * @route '/partner/chat/sessions/{session}/handoff'
 */
    const handoffForm = (args: { session: string | { id: string } } | [session: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: handoff.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Partner\ChatController::handoff
 * @see app/Http/Controllers/Partner/ChatController.php:642
 * @route '/partner/chat/sessions/{session}/handoff'
 */
        handoffForm.post = (args: { session: string | { id: string } } | [session: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: handoff.url(args, options),
            method: 'post',
        })
    
    handoff.form = handoffForm
/**
* @see \App\Http\Controllers\Partner\ChatController::close
 * @see app/Http/Controllers/Partner/ChatController.php:707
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
 * @see app/Http/Controllers/Partner/ChatController.php:707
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
 * @see app/Http/Controllers/Partner/ChatController.php:707
 * @route '/partner/chat/sessions/{session}/close'
 */
close.patch = (args: { session: string | { id: string } } | [session: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: close.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Partner\ChatController::close
 * @see app/Http/Controllers/Partner/ChatController.php:707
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
 * @see app/Http/Controllers/Partner/ChatController.php:707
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
* @see \App\Http\Controllers\Partner\ChatController::markRead
 * @see app/Http/Controllers/Partner/ChatController.php:714
 * @route '/partner/chat/sessions/{session}/read'
 */
export const markRead = (args: { session: string | { id: string } } | [session: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: markRead.url(args, options),
    method: 'post',
})

markRead.definition = {
    methods: ["post"],
    url: '/partner/chat/sessions/{session}/read',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Partner\ChatController::markRead
 * @see app/Http/Controllers/Partner/ChatController.php:714
 * @route '/partner/chat/sessions/{session}/read'
 */
markRead.url = (args: { session: string | { id: string } } | [session: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions) => {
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

    return markRead.definition.url
            .replace('{session}', parsedArgs.session.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Partner\ChatController::markRead
 * @see app/Http/Controllers/Partner/ChatController.php:714
 * @route '/partner/chat/sessions/{session}/read'
 */
markRead.post = (args: { session: string | { id: string } } | [session: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: markRead.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Partner\ChatController::markRead
 * @see app/Http/Controllers/Partner/ChatController.php:714
 * @route '/partner/chat/sessions/{session}/read'
 */
    const markReadForm = (args: { session: string | { id: string } } | [session: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: markRead.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Partner\ChatController::markRead
 * @see app/Http/Controllers/Partner/ChatController.php:714
 * @route '/partner/chat/sessions/{session}/read'
 */
        markReadForm.post = (args: { session: string | { id: string } } | [session: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: markRead.url(args, options),
            method: 'post',
        })
    
    markRead.form = markReadForm
const ChatController = { index, storeSession, storeMessage, submitOrderRequest, approveQuote, handoff, close, markRead }

export default ChatController