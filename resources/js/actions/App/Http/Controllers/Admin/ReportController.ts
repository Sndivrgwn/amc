import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Admin\ReportController::warehouseReports
 * @see app/Http/Controllers/Admin/ReportController.php:26
 * @route '/admin/warehouse-reports'
 */
export const warehouseReports = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: warehouseReports.url(options),
    method: 'get',
})

warehouseReports.definition = {
    methods: ["get","head"],
    url: '/admin/warehouse-reports',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\ReportController::warehouseReports
 * @see app/Http/Controllers/Admin/ReportController.php:26
 * @route '/admin/warehouse-reports'
 */
warehouseReports.url = (options?: RouteQueryOptions) => {
    return warehouseReports.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\ReportController::warehouseReports
 * @see app/Http/Controllers/Admin/ReportController.php:26
 * @route '/admin/warehouse-reports'
 */
warehouseReports.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: warehouseReports.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Admin\ReportController::warehouseReports
 * @see app/Http/Controllers/Admin/ReportController.php:26
 * @route '/admin/warehouse-reports'
 */
warehouseReports.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: warehouseReports.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Admin\ReportController::warehouseReports
 * @see app/Http/Controllers/Admin/ReportController.php:26
 * @route '/admin/warehouse-reports'
 */
    const warehouseReportsForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: warehouseReports.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Admin\ReportController::warehouseReports
 * @see app/Http/Controllers/Admin/ReportController.php:26
 * @route '/admin/warehouse-reports'
 */
        warehouseReportsForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: warehouseReports.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Admin\ReportController::warehouseReports
 * @see app/Http/Controllers/Admin/ReportController.php:26
 * @route '/admin/warehouse-reports'
 */
        warehouseReportsForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: warehouseReports.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    warehouseReports.form = warehouseReportsForm
/**
* @see \App\Http\Controllers\Admin\ReportController::businessReports
 * @see app/Http/Controllers/Admin/ReportController.php:79
 * @route '/admin/reports'
 */
export const businessReports = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: businessReports.url(options),
    method: 'get',
})

businessReports.definition = {
    methods: ["get","head"],
    url: '/admin/reports',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\ReportController::businessReports
 * @see app/Http/Controllers/Admin/ReportController.php:79
 * @route '/admin/reports'
 */
businessReports.url = (options?: RouteQueryOptions) => {
    return businessReports.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\ReportController::businessReports
 * @see app/Http/Controllers/Admin/ReportController.php:79
 * @route '/admin/reports'
 */
businessReports.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: businessReports.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Admin\ReportController::businessReports
 * @see app/Http/Controllers/Admin/ReportController.php:79
 * @route '/admin/reports'
 */
businessReports.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: businessReports.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Admin\ReportController::businessReports
 * @see app/Http/Controllers/Admin/ReportController.php:79
 * @route '/admin/reports'
 */
    const businessReportsForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: businessReports.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Admin\ReportController::businessReports
 * @see app/Http/Controllers/Admin/ReportController.php:79
 * @route '/admin/reports'
 */
        businessReportsForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: businessReports.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Admin\ReportController::businessReports
 * @see app/Http/Controllers/Admin/ReportController.php:79
 * @route '/admin/reports'
 */
        businessReportsForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: businessReports.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    businessReports.form = businessReportsForm
/**
* @see \App\Http\Controllers\Admin\ReportController::exportList
 * @see app/Http/Controllers/Admin/ReportController.php:189
 * @route '/admin/report-exports'
 */
export const exportList = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: exportList.url(options),
    method: 'get',
})

exportList.definition = {
    methods: ["get","head"],
    url: '/admin/report-exports',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\ReportController::exportList
 * @see app/Http/Controllers/Admin/ReportController.php:189
 * @route '/admin/report-exports'
 */
exportList.url = (options?: RouteQueryOptions) => {
    return exportList.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\ReportController::exportList
 * @see app/Http/Controllers/Admin/ReportController.php:189
 * @route '/admin/report-exports'
 */
exportList.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: exportList.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Admin\ReportController::exportList
 * @see app/Http/Controllers/Admin/ReportController.php:189
 * @route '/admin/report-exports'
 */
exportList.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: exportList.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Admin\ReportController::exportList
 * @see app/Http/Controllers/Admin/ReportController.php:189
 * @route '/admin/report-exports'
 */
    const exportListForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: exportList.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Admin\ReportController::exportList
 * @see app/Http/Controllers/Admin/ReportController.php:189
 * @route '/admin/report-exports'
 */
        exportListForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: exportList.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Admin\ReportController::exportList
 * @see app/Http/Controllers/Admin/ReportController.php:189
 * @route '/admin/report-exports'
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
* @see \App\Http\Controllers\Admin\ReportController::storeExport
 * @see app/Http/Controllers/Admin/ReportController.php:213
 * @route '/admin/report-exports'
 */
export const storeExport = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeExport.url(options),
    method: 'post',
})

storeExport.definition = {
    methods: ["post"],
    url: '/admin/report-exports',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\ReportController::storeExport
 * @see app/Http/Controllers/Admin/ReportController.php:213
 * @route '/admin/report-exports'
 */
storeExport.url = (options?: RouteQueryOptions) => {
    return storeExport.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\ReportController::storeExport
 * @see app/Http/Controllers/Admin/ReportController.php:213
 * @route '/admin/report-exports'
 */
storeExport.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeExport.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Admin\ReportController::storeExport
 * @see app/Http/Controllers/Admin/ReportController.php:213
 * @route '/admin/report-exports'
 */
    const storeExportForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: storeExport.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\ReportController::storeExport
 * @see app/Http/Controllers/Admin/ReportController.php:213
 * @route '/admin/report-exports'
 */
        storeExportForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: storeExport.url(options),
            method: 'post',
        })
    
    storeExport.form = storeExportForm
/**
* @see \App\Http\Controllers\Admin\ReportController::downloadExport
 * @see app/Http/Controllers/Admin/ReportController.php:238
 * @route '/admin/report-exports/{reportExport}/download'
 */
export const downloadExport = (args: { reportExport: string | { id: string } } | [reportExport: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: downloadExport.url(args, options),
    method: 'get',
})

downloadExport.definition = {
    methods: ["get","head"],
    url: '/admin/report-exports/{reportExport}/download',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\ReportController::downloadExport
 * @see app/Http/Controllers/Admin/ReportController.php:238
 * @route '/admin/report-exports/{reportExport}/download'
 */
downloadExport.url = (args: { reportExport: string | { id: string } } | [reportExport: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { reportExport: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { reportExport: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    reportExport: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        reportExport: typeof args.reportExport === 'object'
                ? args.reportExport.id
                : args.reportExport,
                }

    return downloadExport.definition.url
            .replace('{reportExport}', parsedArgs.reportExport.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\ReportController::downloadExport
 * @see app/Http/Controllers/Admin/ReportController.php:238
 * @route '/admin/report-exports/{reportExport}/download'
 */
downloadExport.get = (args: { reportExport: string | { id: string } } | [reportExport: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: downloadExport.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Admin\ReportController::downloadExport
 * @see app/Http/Controllers/Admin/ReportController.php:238
 * @route '/admin/report-exports/{reportExport}/download'
 */
downloadExport.head = (args: { reportExport: string | { id: string } } | [reportExport: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: downloadExport.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Admin\ReportController::downloadExport
 * @see app/Http/Controllers/Admin/ReportController.php:238
 * @route '/admin/report-exports/{reportExport}/download'
 */
    const downloadExportForm = (args: { reportExport: string | { id: string } } | [reportExport: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: downloadExport.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Admin\ReportController::downloadExport
 * @see app/Http/Controllers/Admin/ReportController.php:238
 * @route '/admin/report-exports/{reportExport}/download'
 */
        downloadExportForm.get = (args: { reportExport: string | { id: string } } | [reportExport: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: downloadExport.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Admin\ReportController::downloadExport
 * @see app/Http/Controllers/Admin/ReportController.php:238
 * @route '/admin/report-exports/{reportExport}/download'
 */
        downloadExportForm.head = (args: { reportExport: string | { id: string } } | [reportExport: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: downloadExport.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    downloadExport.form = downloadExportForm
const ReportController = { warehouseReports, businessReports, exportList, storeExport, downloadExport }

export default ReportController