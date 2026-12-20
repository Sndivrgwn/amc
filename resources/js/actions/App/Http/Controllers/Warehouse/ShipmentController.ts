import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Warehouse\ShipmentController::index
 * @see app/Http/Controllers/Warehouse/ShipmentController.php:15
 * @route '/warehouse/cetak-resi'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/warehouse/cetak-resi',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Warehouse\ShipmentController::index
 * @see app/Http/Controllers/Warehouse/ShipmentController.php:15
 * @route '/warehouse/cetak-resi'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Warehouse\ShipmentController::index
 * @see app/Http/Controllers/Warehouse/ShipmentController.php:15
 * @route '/warehouse/cetak-resi'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Warehouse\ShipmentController::index
 * @see app/Http/Controllers/Warehouse/ShipmentController.php:15
 * @route '/warehouse/cetak-resi'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Warehouse\ShipmentController::index
 * @see app/Http/Controllers/Warehouse/ShipmentController.php:15
 * @route '/warehouse/cetak-resi'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Warehouse\ShipmentController::index
 * @see app/Http/Controllers/Warehouse/ShipmentController.php:15
 * @route '/warehouse/cetak-resi'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Warehouse\ShipmentController::index
 * @see app/Http/Controllers/Warehouse/ShipmentController.php:15
 * @route '/warehouse/cetak-resi'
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
* @see \App\Http\Controllers\Warehouse\ShipmentController::markPrinted
 * @see app/Http/Controllers/Warehouse/ShipmentController.php:51
 * @route '/warehouse/cetak-resi/{shipment}/mark-printed'
 */
export const markPrinted = (args: { shipment: string | { id: string } } | [shipment: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: markPrinted.url(args, options),
    method: 'post',
})

markPrinted.definition = {
    methods: ["post"],
    url: '/warehouse/cetak-resi/{shipment}/mark-printed',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Warehouse\ShipmentController::markPrinted
 * @see app/Http/Controllers/Warehouse/ShipmentController.php:51
 * @route '/warehouse/cetak-resi/{shipment}/mark-printed'
 */
markPrinted.url = (args: { shipment: string | { id: string } } | [shipment: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { shipment: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { shipment: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    shipment: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        shipment: typeof args.shipment === 'object'
                ? args.shipment.id
                : args.shipment,
                }

    return markPrinted.definition.url
            .replace('{shipment}', parsedArgs.shipment.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Warehouse\ShipmentController::markPrinted
 * @see app/Http/Controllers/Warehouse/ShipmentController.php:51
 * @route '/warehouse/cetak-resi/{shipment}/mark-printed'
 */
markPrinted.post = (args: { shipment: string | { id: string } } | [shipment: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: markPrinted.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Warehouse\ShipmentController::markPrinted
 * @see app/Http/Controllers/Warehouse/ShipmentController.php:51
 * @route '/warehouse/cetak-resi/{shipment}/mark-printed'
 */
    const markPrintedForm = (args: { shipment: string | { id: string } } | [shipment: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: markPrinted.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Warehouse\ShipmentController::markPrinted
 * @see app/Http/Controllers/Warehouse/ShipmentController.php:51
 * @route '/warehouse/cetak-resi/{shipment}/mark-printed'
 */
        markPrintedForm.post = (args: { shipment: string | { id: string } } | [shipment: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: markPrinted.url(args, options),
            method: 'post',
        })
    
    markPrinted.form = markPrintedForm
const ShipmentController = { index, markPrinted }

export default ShipmentController