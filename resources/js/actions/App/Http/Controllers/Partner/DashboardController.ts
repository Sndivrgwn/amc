import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Partner\DashboardController::index
 * @see app/Http/Controllers/Partner/DashboardController.php:14
 * @route '/partner'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/partner',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Partner\DashboardController::index
 * @see app/Http/Controllers/Partner/DashboardController.php:14
 * @route '/partner'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Partner\DashboardController::index
 * @see app/Http/Controllers/Partner/DashboardController.php:14
 * @route '/partner'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Partner\DashboardController::index
 * @see app/Http/Controllers/Partner/DashboardController.php:14
 * @route '/partner'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Partner\DashboardController::index
 * @see app/Http/Controllers/Partner/DashboardController.php:14
 * @route '/partner'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Partner\DashboardController::index
 * @see app/Http/Controllers/Partner/DashboardController.php:14
 * @route '/partner'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Partner\DashboardController::index
 * @see app/Http/Controllers/Partner/DashboardController.php:14
 * @route '/partner'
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
* @see \App\Http\Controllers\Partner\DashboardController::credit
 * @see app/Http/Controllers/Partner/DashboardController.php:63
 * @route '/partner/kredit'
 */
export const credit = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: credit.url(options),
    method: 'get',
})

credit.definition = {
    methods: ["get","head"],
    url: '/partner/kredit',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Partner\DashboardController::credit
 * @see app/Http/Controllers/Partner/DashboardController.php:63
 * @route '/partner/kredit'
 */
credit.url = (options?: RouteQueryOptions) => {
    return credit.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Partner\DashboardController::credit
 * @see app/Http/Controllers/Partner/DashboardController.php:63
 * @route '/partner/kredit'
 */
credit.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: credit.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Partner\DashboardController::credit
 * @see app/Http/Controllers/Partner/DashboardController.php:63
 * @route '/partner/kredit'
 */
credit.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: credit.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Partner\DashboardController::credit
 * @see app/Http/Controllers/Partner/DashboardController.php:63
 * @route '/partner/kredit'
 */
    const creditForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: credit.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Partner\DashboardController::credit
 * @see app/Http/Controllers/Partner/DashboardController.php:63
 * @route '/partner/kredit'
 */
        creditForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: credit.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Partner\DashboardController::credit
 * @see app/Http/Controllers/Partner/DashboardController.php:63
 * @route '/partner/kredit'
 */
        creditForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: credit.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    credit.form = creditForm
const DashboardController = { index, credit }

export default DashboardController