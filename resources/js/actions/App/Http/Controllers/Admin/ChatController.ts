import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Admin\ChatController::index
 * @see app/Http/Controllers/Admin/ChatController.php:35
 * @route '/admin/chat'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/admin/chat',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\ChatController::index
 * @see app/Http/Controllers/Admin/ChatController.php:35
 * @route '/admin/chat'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\ChatController::index
 * @see app/Http/Controllers/Admin/ChatController.php:35
 * @route '/admin/chat'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Admin\ChatController::index
 * @see app/Http/Controllers/Admin/ChatController.php:35
 * @route '/admin/chat'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Admin\ChatController::index
 * @see app/Http/Controllers/Admin/ChatController.php:35
 * @route '/admin/chat'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Admin\ChatController::index
 * @see app/Http/Controllers/Admin/ChatController.php:35
 * @route '/admin/chat'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Admin\ChatController::index
 * @see app/Http/Controllers/Admin/ChatController.php:35
 * @route '/admin/chat'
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
* @see \App\Http\Controllers\Admin\ChatController::storeSession
 * @see app/Http/Controllers/Admin/ChatController.php:82
 * @route '/admin/chat/sessions'
 */
export const storeSession = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeSession.url(options),
    method: 'post',
})

storeSession.definition = {
    methods: ["post"],
    url: '/admin/chat/sessions',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\ChatController::storeSession
 * @see app/Http/Controllers/Admin/ChatController.php:82
 * @route '/admin/chat/sessions'
 */
storeSession.url = (options?: RouteQueryOptions) => {
    return storeSession.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\ChatController::storeSession
 * @see app/Http/Controllers/Admin/ChatController.php:82
 * @route '/admin/chat/sessions'
 */
storeSession.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeSession.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Admin\ChatController::storeSession
 * @see app/Http/Controllers/Admin/ChatController.php:82
 * @route '/admin/chat/sessions'
 */
    const storeSessionForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: storeSession.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\ChatController::storeSession
 * @see app/Http/Controllers/Admin/ChatController.php:82
 * @route '/admin/chat/sessions'
 */
        storeSessionForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: storeSession.url(options),
            method: 'post',
        })
    
    storeSession.form = storeSessionForm
/**
* @see \App\Http\Controllers\Admin\ChatController::storeMessage
 * @see app/Http/Controllers/Admin/ChatController.php:137
 * @route '/admin/chat/sessions/{session}/messages'
 */
export const storeMessage = (args: { session: string | { id: string } } | [session: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeMessage.url(args, options),
    method: 'post',
})

storeMessage.definition = {
    methods: ["post"],
    url: '/admin/chat/sessions/{session}/messages',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\ChatController::storeMessage
 * @see app/Http/Controllers/Admin/ChatController.php:137
 * @route '/admin/chat/sessions/{session}/messages'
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
* @see \App\Http\Controllers\Admin\ChatController::storeMessage
 * @see app/Http/Controllers/Admin/ChatController.php:137
 * @route '/admin/chat/sessions/{session}/messages'
 */
storeMessage.post = (args: { session: string | { id: string } } | [session: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeMessage.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Admin\ChatController::storeMessage
 * @see app/Http/Controllers/Admin/ChatController.php:137
 * @route '/admin/chat/sessions/{session}/messages'
 */
    const storeMessageForm = (args: { session: string | { id: string } } | [session: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: storeMessage.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\ChatController::storeMessage
 * @see app/Http/Controllers/Admin/ChatController.php:137
 * @route '/admin/chat/sessions/{session}/messages'
 */
        storeMessageForm.post = (args: { session: string | { id: string } } | [session: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: storeMessage.url(args, options),
            method: 'post',
        })
    
    storeMessage.form = storeMessageForm
/**
* @see \App\Http\Controllers\Admin\ChatController::sendQuote
 * @see app/Http/Controllers/Admin/ChatController.php:216
 * @route '/admin/chat/sessions/{session}/quote'
 */
export const sendQuote = (args: { session: string | { id: string } } | [session: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: sendQuote.url(args, options),
    method: 'post',
})

sendQuote.definition = {
    methods: ["post"],
    url: '/admin/chat/sessions/{session}/quote',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\ChatController::sendQuote
 * @see app/Http/Controllers/Admin/ChatController.php:216
 * @route '/admin/chat/sessions/{session}/quote'
 */
sendQuote.url = (args: { session: string | { id: string } } | [session: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions) => {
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

    return sendQuote.definition.url
            .replace('{session}', parsedArgs.session.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\ChatController::sendQuote
 * @see app/Http/Controllers/Admin/ChatController.php:216
 * @route '/admin/chat/sessions/{session}/quote'
 */
sendQuote.post = (args: { session: string | { id: string } } | [session: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: sendQuote.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Admin\ChatController::sendQuote
 * @see app/Http/Controllers/Admin/ChatController.php:216
 * @route '/admin/chat/sessions/{session}/quote'
 */
    const sendQuoteForm = (args: { session: string | { id: string } } | [session: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: sendQuote.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\ChatController::sendQuote
 * @see app/Http/Controllers/Admin/ChatController.php:216
 * @route '/admin/chat/sessions/{session}/quote'
 */
        sendQuoteForm.post = (args: { session: string | { id: string } } | [session: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: sendQuote.url(args, options),
            method: 'post',
        })
    
    sendQuote.form = sendQuoteForm
/**
* @see \App\Http\Controllers\Admin\ChatController::createOrderFromChat
 * @see app/Http/Controllers/Admin/ChatController.php:331
 * @route '/admin/chat/sessions/{session}/create-order'
 */
export const createOrderFromChat = (args: { session: string | { id: string } } | [session: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: createOrderFromChat.url(args, options),
    method: 'post',
})

createOrderFromChat.definition = {
    methods: ["post"],
    url: '/admin/chat/sessions/{session}/create-order',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\ChatController::createOrderFromChat
 * @see app/Http/Controllers/Admin/ChatController.php:331
 * @route '/admin/chat/sessions/{session}/create-order'
 */
createOrderFromChat.url = (args: { session: string | { id: string } } | [session: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions) => {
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

    return createOrderFromChat.definition.url
            .replace('{session}', parsedArgs.session.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\ChatController::createOrderFromChat
 * @see app/Http/Controllers/Admin/ChatController.php:331
 * @route '/admin/chat/sessions/{session}/create-order'
 */
createOrderFromChat.post = (args: { session: string | { id: string } } | [session: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: createOrderFromChat.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Admin\ChatController::createOrderFromChat
 * @see app/Http/Controllers/Admin/ChatController.php:331
 * @route '/admin/chat/sessions/{session}/create-order'
 */
    const createOrderFromChatForm = (args: { session: string | { id: string } } | [session: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: createOrderFromChat.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\ChatController::createOrderFromChat
 * @see app/Http/Controllers/Admin/ChatController.php:331
 * @route '/admin/chat/sessions/{session}/create-order'
 */
        createOrderFromChatForm.post = (args: { session: string | { id: string } } | [session: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: createOrderFromChat.url(args, options),
            method: 'post',
        })
    
    createOrderFromChat.form = createOrderFromChatForm
/**
* @see \App\Http\Controllers\Admin\ChatController::close
 * @see app/Http/Controllers/Admin/ChatController.php:617
 * @route '/admin/chat/sessions/{session}/close'
 */
export const close = (args: { session: string | { id: string } } | [session: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: close.url(args, options),
    method: 'patch',
})

close.definition = {
    methods: ["patch"],
    url: '/admin/chat/sessions/{session}/close',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Admin\ChatController::close
 * @see app/Http/Controllers/Admin/ChatController.php:617
 * @route '/admin/chat/sessions/{session}/close'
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
* @see \App\Http\Controllers\Admin\ChatController::close
 * @see app/Http/Controllers/Admin/ChatController.php:617
 * @route '/admin/chat/sessions/{session}/close'
 */
close.patch = (args: { session: string | { id: string } } | [session: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: close.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Admin\ChatController::close
 * @see app/Http/Controllers/Admin/ChatController.php:617
 * @route '/admin/chat/sessions/{session}/close'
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
* @see \App\Http\Controllers\Admin\ChatController::close
 * @see app/Http/Controllers/Admin/ChatController.php:617
 * @route '/admin/chat/sessions/{session}/close'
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
* @see \App\Http\Controllers\Admin\ChatController::markRead
 * @see app/Http/Controllers/Admin/ChatController.php:657
 * @route '/admin/chat/sessions/{session}/read'
 */
export const markRead = (args: { session: string | { id: string } } | [session: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: markRead.url(args, options),
    method: 'post',
})

markRead.definition = {
    methods: ["post"],
    url: '/admin/chat/sessions/{session}/read',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\ChatController::markRead
 * @see app/Http/Controllers/Admin/ChatController.php:657
 * @route '/admin/chat/sessions/{session}/read'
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
* @see \App\Http\Controllers\Admin\ChatController::markRead
 * @see app/Http/Controllers/Admin/ChatController.php:657
 * @route '/admin/chat/sessions/{session}/read'
 */
markRead.post = (args: { session: string | { id: string } } | [session: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: markRead.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Admin\ChatController::markRead
 * @see app/Http/Controllers/Admin/ChatController.php:657
 * @route '/admin/chat/sessions/{session}/read'
 */
    const markReadForm = (args: { session: string | { id: string } } | [session: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: markRead.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\ChatController::markRead
 * @see app/Http/Controllers/Admin/ChatController.php:657
 * @route '/admin/chat/sessions/{session}/read'
 */
        markReadForm.post = (args: { session: string | { id: string } } | [session: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: markRead.url(args, options),
            method: 'post',
        })
    
    markRead.form = markReadForm
/**
* @see \App\Http\Controllers\Admin\ChatController::markAllRead
 * @see app/Http/Controllers/Admin/ChatController.php:679
 * @route '/admin/chat/read-all'
 */
export const markAllRead = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: markAllRead.url(options),
    method: 'post',
})

markAllRead.definition = {
    methods: ["post"],
    url: '/admin/chat/read-all',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\ChatController::markAllRead
 * @see app/Http/Controllers/Admin/ChatController.php:679
 * @route '/admin/chat/read-all'
 */
markAllRead.url = (options?: RouteQueryOptions) => {
    return markAllRead.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\ChatController::markAllRead
 * @see app/Http/Controllers/Admin/ChatController.php:679
 * @route '/admin/chat/read-all'
 */
markAllRead.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: markAllRead.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Admin\ChatController::markAllRead
 * @see app/Http/Controllers/Admin/ChatController.php:679
 * @route '/admin/chat/read-all'
 */
    const markAllReadForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: markAllRead.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\ChatController::markAllRead
 * @see app/Http/Controllers/Admin/ChatController.php:679
 * @route '/admin/chat/read-all'
 */
        markAllReadForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: markAllRead.url(options),
            method: 'post',
        })
    
    markAllRead.form = markAllReadForm
const ChatController = { index, storeSession, storeMessage, sendQuote, createOrderFromChat, close, markRead, markAllRead }

export default ChatController