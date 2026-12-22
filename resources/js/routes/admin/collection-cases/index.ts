import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Admin\FinanceController::update
 * @see app/Http/Controllers/Admin/FinanceController.php:382
 * @route '/admin/collection-cases/{collectionCase}'
 */
export const update = (args: { collectionCase: string | { id: string } } | [collectionCase: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

update.definition = {
    methods: ["patch"],
    url: '/admin/collection-cases/{collectionCase}',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Admin\FinanceController::update
 * @see app/Http/Controllers/Admin/FinanceController.php:382
 * @route '/admin/collection-cases/{collectionCase}'
 */
update.url = (args: { collectionCase: string | { id: string } } | [collectionCase: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { collectionCase: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { collectionCase: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    collectionCase: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        collectionCase: typeof args.collectionCase === 'object'
                ? args.collectionCase.id
                : args.collectionCase,
                }

    return update.definition.url
            .replace('{collectionCase}', parsedArgs.collectionCase.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\FinanceController::update
 * @see app/Http/Controllers/Admin/FinanceController.php:382
 * @route '/admin/collection-cases/{collectionCase}'
 */
update.patch = (args: { collectionCase: string | { id: string } } | [collectionCase: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Admin\FinanceController::update
 * @see app/Http/Controllers/Admin/FinanceController.php:382
 * @route '/admin/collection-cases/{collectionCase}'
 */
    const updateForm = (args: { collectionCase: string | { id: string } } | [collectionCase: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PATCH',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\FinanceController::update
 * @see app/Http/Controllers/Admin/FinanceController.php:382
 * @route '/admin/collection-cases/{collectionCase}'
 */
        updateForm.patch = (args: { collectionCase: string | { id: string } } | [collectionCase: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PATCH',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    update.form = updateForm
const collectionCases = {
    update: Object.assign(update, update),
}

export default collectionCases