import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../wayfinder'
import sessions from './sessions'
import messages from './messages'
import quote from './quote'
import order from './order'
/**
* @see \App\Http\Controllers\Warehouse\ChatController::readAll
 * @see app/Http/Controllers/Warehouse/ChatController.php:679
 * @route '/warehouse/chat/read-all'
 */
export const readAll = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: readAll.url(options),
    method: 'post',
})

readAll.definition = {
    methods: ["post"],
    url: '/warehouse/chat/read-all',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Warehouse\ChatController::readAll
 * @see app/Http/Controllers/Warehouse/ChatController.php:679
 * @route '/warehouse/chat/read-all'
 */
readAll.url = (options?: RouteQueryOptions) => {
    return readAll.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Warehouse\ChatController::readAll
 * @see app/Http/Controllers/Warehouse/ChatController.php:679
 * @route '/warehouse/chat/read-all'
 */
readAll.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: readAll.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Warehouse\ChatController::readAll
 * @see app/Http/Controllers/Warehouse/ChatController.php:679
 * @route '/warehouse/chat/read-all'
 */
    const readAllForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: readAll.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Warehouse\ChatController::readAll
 * @see app/Http/Controllers/Warehouse/ChatController.php:679
 * @route '/warehouse/chat/read-all'
 */
        readAllForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: readAll.url(options),
            method: 'post',
        })
    
    readAll.form = readAllForm
const chat = {
    sessions: Object.assign(sessions, sessions),
messages: Object.assign(messages, messages),
quote: Object.assign(quote, quote),
order: Object.assign(order, order),
readAll: Object.assign(readAll, readAll),
}

export default chat