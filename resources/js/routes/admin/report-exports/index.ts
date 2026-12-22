import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Admin\ReportController::store
 * @see app/Http/Controllers/Admin/ReportController.php:213
 * @route '/admin/report-exports'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/admin/report-exports',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\ReportController::store
 * @see app/Http/Controllers/Admin/ReportController.php:213
 * @route '/admin/report-exports'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\ReportController::store
 * @see app/Http/Controllers/Admin/ReportController.php:213
 * @route '/admin/report-exports'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Admin\ReportController::store
 * @see app/Http/Controllers/Admin/ReportController.php:213
 * @route '/admin/report-exports'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\ReportController::store
 * @see app/Http/Controllers/Admin/ReportController.php:213
 * @route '/admin/report-exports'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Admin\ReportController::download
 * @see app/Http/Controllers/Admin/ReportController.php:238
 * @route '/admin/report-exports/{reportExport}/download'
 */
export const download = (args: { reportExport: string | { id: string } } | [reportExport: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: download.url(args, options),
    method: 'get',
})

download.definition = {
    methods: ["get","head"],
    url: '/admin/report-exports/{reportExport}/download',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\ReportController::download
 * @see app/Http/Controllers/Admin/ReportController.php:238
 * @route '/admin/report-exports/{reportExport}/download'
 */
download.url = (args: { reportExport: string | { id: string } } | [reportExport: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions) => {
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

    return download.definition.url
            .replace('{reportExport}', parsedArgs.reportExport.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\ReportController::download
 * @see app/Http/Controllers/Admin/ReportController.php:238
 * @route '/admin/report-exports/{reportExport}/download'
 */
download.get = (args: { reportExport: string | { id: string } } | [reportExport: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: download.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Admin\ReportController::download
 * @see app/Http/Controllers/Admin/ReportController.php:238
 * @route '/admin/report-exports/{reportExport}/download'
 */
download.head = (args: { reportExport: string | { id: string } } | [reportExport: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: download.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Admin\ReportController::download
 * @see app/Http/Controllers/Admin/ReportController.php:238
 * @route '/admin/report-exports/{reportExport}/download'
 */
    const downloadForm = (args: { reportExport: string | { id: string } } | [reportExport: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: download.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Admin\ReportController::download
 * @see app/Http/Controllers/Admin/ReportController.php:238
 * @route '/admin/report-exports/{reportExport}/download'
 */
        downloadForm.get = (args: { reportExport: string | { id: string } } | [reportExport: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: download.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Admin\ReportController::download
 * @see app/Http/Controllers/Admin/ReportController.php:238
 * @route '/admin/report-exports/{reportExport}/download'
 */
        downloadForm.head = (args: { reportExport: string | { id: string } } | [reportExport: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: download.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    download.form = downloadForm
const reportExports = {
    store: Object.assign(store, store),
download: Object.assign(download, download),
}

export default reportExports