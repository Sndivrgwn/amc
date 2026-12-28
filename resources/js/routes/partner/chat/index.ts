import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
import sessions from './sessions'
import messages from './messages'
import quotes from './quotes'
/**
* @see \App\Http\Controllers\Partner\ChatController::orderRequest
 * @see app/Http/Controllers/Partner/ChatController.php:329
 * @route '/partner/chat/sessions/{session}/order-request'
 */
export const orderRequest = (args: { session: string | { id: string } } | [session: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: orderRequest.url(args, options),
    method: 'post',
})

orderRequest.definition = {
    methods: ["post"],
    url: '/partner/chat/sessions/{session}/order-request',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Partner\ChatController::orderRequest
 * @see app/Http/Controllers/Partner/ChatController.php:329
 * @route '/partner/chat/sessions/{session}/order-request'
 */
orderRequest.url = (args: { session: string | { id: string } } | [session: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions) => {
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

    return orderRequest.definition.url
            .replace('{session}', parsedArgs.session.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Partner\ChatController::orderRequest
 * @see app/Http/Controllers/Partner/ChatController.php:329
 * @route '/partner/chat/sessions/{session}/order-request'
 */
orderRequest.post = (args: { session: string | { id: string } } | [session: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: orderRequest.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Partner\ChatController::orderRequest
 * @see app/Http/Controllers/Partner/ChatController.php:329
 * @route '/partner/chat/sessions/{session}/order-request'
 */
    const orderRequestForm = (args: { session: string | { id: string } } | [session: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: orderRequest.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Partner\ChatController::orderRequest
 * @see app/Http/Controllers/Partner/ChatController.php:329
 * @route '/partner/chat/sessions/{session}/order-request'
 */
        orderRequestForm.post = (args: { session: string | { id: string } } | [session: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: orderRequest.url(args, options),
            method: 'post',
        })
    
    orderRequest.form = orderRequestForm
const chat = {
    sessions: Object.assign(sessions, sessions),
messages: Object.assign(messages, messages),
orderRequest: Object.assign(orderRequest, orderRequest),
quotes: Object.assign(quotes, quotes),
}

export default chat