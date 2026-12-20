import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Warehouse\ReportController::warehouseStock
 * @see app/Http/Controllers/Warehouse/ReportController.php:18
 * @route '/warehouse/laporan-gudang'
 */
export const warehouseStock = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: warehouseStock.url(options),
    method: 'get',
})

warehouseStock.definition = {
    methods: ["get","head"],
    url: '/warehouse/laporan-gudang',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Warehouse\ReportController::warehouseStock
 * @see app/Http/Controllers/Warehouse/ReportController.php:18
 * @route '/warehouse/laporan-gudang'
 */
warehouseStock.url = (options?: RouteQueryOptions) => {
    return warehouseStock.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Warehouse\ReportController::warehouseStock
 * @see app/Http/Controllers/Warehouse/ReportController.php:18
 * @route '/warehouse/laporan-gudang'
 */
warehouseStock.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: warehouseStock.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Warehouse\ReportController::warehouseStock
 * @see app/Http/Controllers/Warehouse/ReportController.php:18
 * @route '/warehouse/laporan-gudang'
 */
warehouseStock.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: warehouseStock.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Warehouse\ReportController::warehouseStock
 * @see app/Http/Controllers/Warehouse/ReportController.php:18
 * @route '/warehouse/laporan-gudang'
 */
    const warehouseStockForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: warehouseStock.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Warehouse\ReportController::warehouseStock
 * @see app/Http/Controllers/Warehouse/ReportController.php:18
 * @route '/warehouse/laporan-gudang'
 */
        warehouseStockForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: warehouseStock.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Warehouse\ReportController::warehouseStock
 * @see app/Http/Controllers/Warehouse/ReportController.php:18
 * @route '/warehouse/laporan-gudang'
 */
        warehouseStockForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: warehouseStock.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    warehouseStock.form = warehouseStockForm
/**
* @see \App\Http\Controllers\Warehouse\ReportController::business
 * @see app/Http/Controllers/Warehouse/ReportController.php:42
 * @route '/warehouse/laporan'
 */
export const business = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: business.url(options),
    method: 'get',
})

business.definition = {
    methods: ["get","head"],
    url: '/warehouse/laporan',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Warehouse\ReportController::business
 * @see app/Http/Controllers/Warehouse/ReportController.php:42
 * @route '/warehouse/laporan'
 */
business.url = (options?: RouteQueryOptions) => {
    return business.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Warehouse\ReportController::business
 * @see app/Http/Controllers/Warehouse/ReportController.php:42
 * @route '/warehouse/laporan'
 */
business.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: business.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Warehouse\ReportController::business
 * @see app/Http/Controllers/Warehouse/ReportController.php:42
 * @route '/warehouse/laporan'
 */
business.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: business.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Warehouse\ReportController::business
 * @see app/Http/Controllers/Warehouse/ReportController.php:42
 * @route '/warehouse/laporan'
 */
    const businessForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: business.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Warehouse\ReportController::business
 * @see app/Http/Controllers/Warehouse/ReportController.php:42
 * @route '/warehouse/laporan'
 */
        businessForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: business.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Warehouse\ReportController::business
 * @see app/Http/Controllers/Warehouse/ReportController.php:42
 * @route '/warehouse/laporan'
 */
        businessForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: business.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    business.form = businessForm
/**
* @see \App\Http\Controllers\Warehouse\ReportController::exportList
 * @see app/Http/Controllers/Warehouse/ReportController.php:80
 * @route '/warehouse/unduh-laporan'
 */
export const exportList = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: exportList.url(options),
    method: 'get',
})

exportList.definition = {
    methods: ["get","head"],
    url: '/warehouse/unduh-laporan',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Warehouse\ReportController::exportList
 * @see app/Http/Controllers/Warehouse/ReportController.php:80
 * @route '/warehouse/unduh-laporan'
 */
exportList.url = (options?: RouteQueryOptions) => {
    return exportList.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Warehouse\ReportController::exportList
 * @see app/Http/Controllers/Warehouse/ReportController.php:80
 * @route '/warehouse/unduh-laporan'
 */
exportList.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: exportList.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Warehouse\ReportController::exportList
 * @see app/Http/Controllers/Warehouse/ReportController.php:80
 * @route '/warehouse/unduh-laporan'
 */
exportList.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: exportList.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Warehouse\ReportController::exportList
 * @see app/Http/Controllers/Warehouse/ReportController.php:80
 * @route '/warehouse/unduh-laporan'
 */
    const exportListForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: exportList.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Warehouse\ReportController::exportList
 * @see app/Http/Controllers/Warehouse/ReportController.php:80
 * @route '/warehouse/unduh-laporan'
 */
        exportListForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: exportList.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Warehouse\ReportController::exportList
 * @see app/Http/Controllers/Warehouse/ReportController.php:80
 * @route '/warehouse/unduh-laporan'
 */
        exportListForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: exportList.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    exportList.form = exportListForm
/**
* @see \App\Http\Controllers\Warehouse\ReportController::storeExport
 * @see app/Http/Controllers/Warehouse/ReportController.php:100
 * @route '/warehouse/unduh-laporan'
 */
export const storeExport = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeExport.url(options),
    method: 'post',
})

storeExport.definition = {
    methods: ["post"],
    url: '/warehouse/unduh-laporan',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Warehouse\ReportController::storeExport
 * @see app/Http/Controllers/Warehouse/ReportController.php:100
 * @route '/warehouse/unduh-laporan'
 */
storeExport.url = (options?: RouteQueryOptions) => {
    return storeExport.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Warehouse\ReportController::storeExport
 * @see app/Http/Controllers/Warehouse/ReportController.php:100
 * @route '/warehouse/unduh-laporan'
 */
storeExport.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeExport.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Warehouse\ReportController::storeExport
 * @see app/Http/Controllers/Warehouse/ReportController.php:100
 * @route '/warehouse/unduh-laporan'
 */
    const storeExportForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: storeExport.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Warehouse\ReportController::storeExport
 * @see app/Http/Controllers/Warehouse/ReportController.php:100
 * @route '/warehouse/unduh-laporan'
 */
        storeExportForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: storeExport.url(options),
            method: 'post',
        })
    
    storeExport.form = storeExportForm
const ReportController = { warehouseStock, business, exportList, storeExport }

export default ReportController