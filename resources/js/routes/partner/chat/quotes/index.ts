import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\Partner\ChatController::approve
 * @see app/Http/Controllers/Partner/ChatController.php:556
 * @route '/partner/chat/sessions/{session}/quotes/{quoteId}/approve'
 */
export const approve = (args: { session: string | { id: string }, quoteId: string | number } | [session: string | { id: string }, quoteId: string | number ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: approve.url(args, options),
    method: 'post',
})

approve.definition = {
    methods: ["post"],
    url: '/partner/chat/sessions/{session}/quotes/{quoteId}/approve',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Partner\ChatController::approve
 * @see app/Http/Controllers/Partner/ChatController.php:556
 * @route '/partner/chat/sessions/{session}/quotes/{quoteId}/approve'
 */
approve.url = (args: { session: string | { id: string }, quoteId: string | number } | [session: string | { id: string }, quoteId: string | number ], options?: RouteQueryOptions) => {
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

    return approve.definition.url
            .replace('{session}', parsedArgs.session.toString())
            .replace('{quoteId}', parsedArgs.quoteId.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Partner\ChatController::approve
 * @see app/Http/Controllers/Partner/ChatController.php:556
 * @route '/partner/chat/sessions/{session}/quotes/{quoteId}/approve'
 */
approve.post = (args: { session: string | { id: string }, quoteId: string | number } | [session: string | { id: string }, quoteId: string | number ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: approve.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Partner\ChatController::approve
 * @see app/Http/Controllers/Partner/ChatController.php:556
 * @route '/partner/chat/sessions/{session}/quotes/{quoteId}/approve'
 */
    const approveForm = (args: { session: string | { id: string }, quoteId: string | number } | [session: string | { id: string }, quoteId: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: approve.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Partner\ChatController::approve
 * @see app/Http/Controllers/Partner/ChatController.php:556
 * @route '/partner/chat/sessions/{session}/quotes/{quoteId}/approve'
 */
        approveForm.post = (args: { session: string | { id: string }, quoteId: string | number } | [session: string | { id: string }, quoteId: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: approve.url(args, options),
            method: 'post',
        })
    
    approve.form = approveForm
const quotes = {
    approve: Object.assign(approve, approve),
}

export default quotes