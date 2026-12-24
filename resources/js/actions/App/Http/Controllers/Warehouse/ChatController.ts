import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Warehouse\ChatController::index
 * @see app/Http/Controllers/Warehouse/ChatController.php:14
 * @route '/warehouse/chat'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/warehouse/chat',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Warehouse\ChatController::index
 * @see app/Http/Controllers/Warehouse/ChatController.php:14
 * @route '/warehouse/chat'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Warehouse\ChatController::index
 * @see app/Http/Controllers/Warehouse/ChatController.php:14
 * @route '/warehouse/chat'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Warehouse\ChatController::index
 * @see app/Http/Controllers/Warehouse/ChatController.php:14
 * @route '/warehouse/chat'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Warehouse\ChatController::index
 * @see app/Http/Controllers/Warehouse/ChatController.php:14
 * @route '/warehouse/chat'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Warehouse\ChatController::index
 * @see app/Http/Controllers/Warehouse/ChatController.php:14
 * @route '/warehouse/chat'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Warehouse\ChatController::index
 * @see app/Http/Controllers/Warehouse/ChatController.php:14
 * @route '/warehouse/chat'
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
const ChatController = { index }

export default ChatController