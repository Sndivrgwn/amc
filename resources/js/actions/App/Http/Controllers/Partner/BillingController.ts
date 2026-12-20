import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Partner\BillingController::tagihan
 * @see app/Http/Controllers/Partner/BillingController.php:20
 * @route '/partner/tagihan'
 */
export const tagihan = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: tagihan.url(options),
    method: 'get',
})

tagihan.definition = {
    methods: ["get","head"],
    url: '/partner/tagihan',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Partner\BillingController::tagihan
 * @see app/Http/Controllers/Partner/BillingController.php:20
 * @route '/partner/tagihan'
 */
tagihan.url = (options?: RouteQueryOptions) => {
    return tagihan.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Partner\BillingController::tagihan
 * @see app/Http/Controllers/Partner/BillingController.php:20
 * @route '/partner/tagihan'
 */
tagihan.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: tagihan.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Partner\BillingController::tagihan
 * @see app/Http/Controllers/Partner/BillingController.php:20
 * @route '/partner/tagihan'
 */
tagihan.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: tagihan.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Partner\BillingController::tagihan
 * @see app/Http/Controllers/Partner/BillingController.php:20
 * @route '/partner/tagihan'
 */
    const tagihanForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: tagihan.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Partner\BillingController::tagihan
 * @see app/Http/Controllers/Partner/BillingController.php:20
 * @route '/partner/tagihan'
 */
        tagihanForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: tagihan.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Partner\BillingController::tagihan
 * @see app/Http/Controllers/Partner/BillingController.php:20
 * @route '/partner/tagihan'
 */
        tagihanForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: tagihan.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    tagihan.form = tagihanForm
/**
* @see \App\Http\Controllers\Partner\BillingController::pengingat
 * @see app/Http/Controllers/Partner/BillingController.php:96
 * @route '/partner/pengingat'
 */
export const pengingat = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: pengingat.url(options),
    method: 'get',
})

pengingat.definition = {
    methods: ["get","head"],
    url: '/partner/pengingat',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Partner\BillingController::pengingat
 * @see app/Http/Controllers/Partner/BillingController.php:96
 * @route '/partner/pengingat'
 */
pengingat.url = (options?: RouteQueryOptions) => {
    return pengingat.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Partner\BillingController::pengingat
 * @see app/Http/Controllers/Partner/BillingController.php:96
 * @route '/partner/pengingat'
 */
pengingat.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: pengingat.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Partner\BillingController::pengingat
 * @see app/Http/Controllers/Partner/BillingController.php:96
 * @route '/partner/pengingat'
 */
pengingat.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: pengingat.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Partner\BillingController::pengingat
 * @see app/Http/Controllers/Partner/BillingController.php:96
 * @route '/partner/pengingat'
 */
    const pengingatForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: pengingat.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Partner\BillingController::pengingat
 * @see app/Http/Controllers/Partner/BillingController.php:96
 * @route '/partner/pengingat'
 */
        pengingatForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: pengingat.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Partner\BillingController::pengingat
 * @see app/Http/Controllers/Partner/BillingController.php:96
 * @route '/partner/pengingat'
 */
        pengingatForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: pengingat.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    pengingat.form = pengingatForm
/**
* @see \App\Http\Controllers\Partner\BillingController::laporan
 * @see app/Http/Controllers/Partner/BillingController.php:132
 * @route '/partner/laporan'
 */
export const laporan = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: laporan.url(options),
    method: 'get',
})

laporan.definition = {
    methods: ["get","head"],
    url: '/partner/laporan',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Partner\BillingController::laporan
 * @see app/Http/Controllers/Partner/BillingController.php:132
 * @route '/partner/laporan'
 */
laporan.url = (options?: RouteQueryOptions) => {
    return laporan.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Partner\BillingController::laporan
 * @see app/Http/Controllers/Partner/BillingController.php:132
 * @route '/partner/laporan'
 */
laporan.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: laporan.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Partner\BillingController::laporan
 * @see app/Http/Controllers/Partner/BillingController.php:132
 * @route '/partner/laporan'
 */
laporan.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: laporan.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Partner\BillingController::laporan
 * @see app/Http/Controllers/Partner/BillingController.php:132
 * @route '/partner/laporan'
 */
    const laporanForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: laporan.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Partner\BillingController::laporan
 * @see app/Http/Controllers/Partner/BillingController.php:132
 * @route '/partner/laporan'
 */
        laporanForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: laporan.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Partner\BillingController::laporan
 * @see app/Http/Controllers/Partner/BillingController.php:132
 * @route '/partner/laporan'
 */
        laporanForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: laporan.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    laporan.form = laporanForm
const BillingController = { tagihan, pengingat, laporan }

export default BillingController