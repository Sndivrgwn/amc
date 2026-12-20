import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
import payments from './payments'
/**
* @see \App\Http\Controllers\Partner\InvoiceController::index
 * @see app/Http/Controllers/Partner/InvoiceController.php:17
 * @route '/partner/invoice'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/partner/invoice',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Partner\InvoiceController::index
 * @see app/Http/Controllers/Partner/InvoiceController.php:17
 * @route '/partner/invoice'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Partner\InvoiceController::index
 * @see app/Http/Controllers/Partner/InvoiceController.php:17
 * @route '/partner/invoice'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Partner\InvoiceController::index
 * @see app/Http/Controllers/Partner/InvoiceController.php:17
 * @route '/partner/invoice'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Partner\InvoiceController::index
 * @see app/Http/Controllers/Partner/InvoiceController.php:17
 * @route '/partner/invoice'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Partner\InvoiceController::index
 * @see app/Http/Controllers/Partner/InvoiceController.php:17
 * @route '/partner/invoice'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Partner\InvoiceController::index
 * @see app/Http/Controllers/Partner/InvoiceController.php:17
 * @route '/partner/invoice'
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
* @see \App\Http\Controllers\Partner\InvoiceController::show
 * @see app/Http/Controllers/Partner/InvoiceController.php:28
 * @route '/partner/invoice/{invoice}'
 */
export const show = (args: { invoice: string | { id: string } } | [invoice: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/partner/invoice/{invoice}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Partner\InvoiceController::show
 * @see app/Http/Controllers/Partner/InvoiceController.php:28
 * @route '/partner/invoice/{invoice}'
 */
show.url = (args: { invoice: string | { id: string } } | [invoice: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { invoice: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { invoice: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    invoice: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        invoice: typeof args.invoice === 'object'
                ? args.invoice.id
                : args.invoice,
                }

    return show.definition.url
            .replace('{invoice}', parsedArgs.invoice.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Partner\InvoiceController::show
 * @see app/Http/Controllers/Partner/InvoiceController.php:28
 * @route '/partner/invoice/{invoice}'
 */
show.get = (args: { invoice: string | { id: string } } | [invoice: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Partner\InvoiceController::show
 * @see app/Http/Controllers/Partner/InvoiceController.php:28
 * @route '/partner/invoice/{invoice}'
 */
show.head = (args: { invoice: string | { id: string } } | [invoice: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Partner\InvoiceController::show
 * @see app/Http/Controllers/Partner/InvoiceController.php:28
 * @route '/partner/invoice/{invoice}'
 */
    const showForm = (args: { invoice: string | { id: string } } | [invoice: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: show.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Partner\InvoiceController::show
 * @see app/Http/Controllers/Partner/InvoiceController.php:28
 * @route '/partner/invoice/{invoice}'
 */
        showForm.get = (args: { invoice: string | { id: string } } | [invoice: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Partner\InvoiceController::show
 * @see app/Http/Controllers/Partner/InvoiceController.php:28
 * @route '/partner/invoice/{invoice}'
 */
        showForm.head = (args: { invoice: string | { id: string } } | [invoice: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    show.form = showForm
const invoice = {
    index: Object.assign(index, index),
show: Object.assign(show, show),
payments: Object.assign(payments, payments),
}

export default invoice