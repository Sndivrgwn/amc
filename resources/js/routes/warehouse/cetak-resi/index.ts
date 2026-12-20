import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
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
const cetakResi = {
    markPrinted: Object.assign(markPrinted, markPrinted),
}

export default cetakResi