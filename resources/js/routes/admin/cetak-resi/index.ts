import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Admin\ShipmentController::markPrinted
 * @see app/Http/Controllers/Admin/ShipmentController.php:54
 * @route '/admin/cetak-resi/{shipment}/mark-printed'
 */
export const markPrinted = (args: { shipment: string | { id: string } } | [shipment: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: markPrinted.url(args, options),
    method: 'post',
})

markPrinted.definition = {
    methods: ["post"],
    url: '/admin/cetak-resi/{shipment}/mark-printed',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\ShipmentController::markPrinted
 * @see app/Http/Controllers/Admin/ShipmentController.php:54
 * @route '/admin/cetak-resi/{shipment}/mark-printed'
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
* @see \App\Http\Controllers\Admin\ShipmentController::markPrinted
 * @see app/Http/Controllers/Admin/ShipmentController.php:54
 * @route '/admin/cetak-resi/{shipment}/mark-printed'
 */
markPrinted.post = (args: { shipment: string | { id: string } } | [shipment: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: markPrinted.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Admin\ShipmentController::markPrinted
 * @see app/Http/Controllers/Admin/ShipmentController.php:54
 * @route '/admin/cetak-resi/{shipment}/mark-printed'
 */
    const markPrintedForm = (args: { shipment: string | { id: string } } | [shipment: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: markPrinted.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\ShipmentController::markPrinted
 * @see app/Http/Controllers/Admin/ShipmentController.php:54
 * @route '/admin/cetak-resi/{shipment}/mark-printed'
 */
        markPrintedForm.post = (args: { shipment: string | { id: string } } | [shipment: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: markPrinted.url(args, options),
            method: 'post',
        })
    
    markPrinted.form = markPrintedForm
/**
* @see \App\Http\Controllers\Admin\ShipmentController::markPrintedBatch
 * @see app/Http/Controllers/Admin/ShipmentController.php:68
 * @route '/admin/cetak-resi/mark-printed-batch'
 */
export const markPrintedBatch = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: markPrintedBatch.url(options),
    method: 'post',
})

markPrintedBatch.definition = {
    methods: ["post"],
    url: '/admin/cetak-resi/mark-printed-batch',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\ShipmentController::markPrintedBatch
 * @see app/Http/Controllers/Admin/ShipmentController.php:68
 * @route '/admin/cetak-resi/mark-printed-batch'
 */
markPrintedBatch.url = (options?: RouteQueryOptions) => {
    return markPrintedBatch.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\ShipmentController::markPrintedBatch
 * @see app/Http/Controllers/Admin/ShipmentController.php:68
 * @route '/admin/cetak-resi/mark-printed-batch'
 */
markPrintedBatch.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: markPrintedBatch.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Admin\ShipmentController::markPrintedBatch
 * @see app/Http/Controllers/Admin/ShipmentController.php:68
 * @route '/admin/cetak-resi/mark-printed-batch'
 */
    const markPrintedBatchForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: markPrintedBatch.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\ShipmentController::markPrintedBatch
 * @see app/Http/Controllers/Admin/ShipmentController.php:68
 * @route '/admin/cetak-resi/mark-printed-batch'
 */
        markPrintedBatchForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: markPrintedBatch.url(options),
            method: 'post',
        })
    
    markPrintedBatch.form = markPrintedBatchForm
const cetakResi = {
    markPrinted: Object.assign(markPrinted, markPrinted),
markPrintedBatch: Object.assign(markPrintedBatch, markPrintedBatch),
}

export default cetakResi