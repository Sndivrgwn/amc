import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\Warehouse\ChatController::store
 * @see app/Http/Controllers/Warehouse/ChatController.php:331
 * @route '/warehouse/chat/sessions/{session}/create-order'
 */
export const store = (args: { session: string | { id: string } } | [session: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/warehouse/chat/sessions/{session}/create-order',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Warehouse\ChatController::store
 * @see app/Http/Controllers/Warehouse/ChatController.php:331
 * @route '/warehouse/chat/sessions/{session}/create-order'
 */
store.url = (args: { session: string | { id: string } } | [session: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions) => {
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

    return store.definition.url
            .replace('{session}', parsedArgs.session.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Warehouse\ChatController::store
 * @see app/Http/Controllers/Warehouse/ChatController.php:331
 * @route '/warehouse/chat/sessions/{session}/create-order'
 */
store.post = (args: { session: string | { id: string } } | [session: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Warehouse\ChatController::store
 * @see app/Http/Controllers/Warehouse/ChatController.php:331
 * @route '/warehouse/chat/sessions/{session}/create-order'
 */
    const storeForm = (args: { session: string | { id: string } } | [session: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Warehouse\ChatController::store
 * @see app/Http/Controllers/Warehouse/ChatController.php:331
 * @route '/warehouse/chat/sessions/{session}/create-order'
 */
        storeForm.post = (args: { session: string | { id: string } } | [session: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(args, options),
            method: 'post',
        })
    
    store.form = storeForm
const order = {
    store: Object.assign(store, store),
}

export default order