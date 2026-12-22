import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Admin\QrisController::show
 * @see app/Http/Controllers/Admin/QrisController.php:15
 * @route '/admin/qris'
 */
export const show = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/admin/qris',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\QrisController::show
 * @see app/Http/Controllers/Admin/QrisController.php:15
 * @route '/admin/qris'
 */
show.url = (options?: RouteQueryOptions) => {
    return show.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\QrisController::show
 * @see app/Http/Controllers/Admin/QrisController.php:15
 * @route '/admin/qris'
 */
show.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Admin\QrisController::show
 * @see app/Http/Controllers/Admin/QrisController.php:15
 * @route '/admin/qris'
 */
show.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Admin\QrisController::show
 * @see app/Http/Controllers/Admin/QrisController.php:15
 * @route '/admin/qris'
 */
    const showForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: show.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Admin\QrisController::show
 * @see app/Http/Controllers/Admin/QrisController.php:15
 * @route '/admin/qris'
 */
        showForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Admin\QrisController::show
 * @see app/Http/Controllers/Admin/QrisController.php:15
 * @route '/admin/qris'
 */
        showForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    show.form = showForm
/**
* @see \App\Http\Controllers\Admin\QrisController::update
 * @see app/Http/Controllers/Admin/QrisController.php:29
 * @route '/admin/qris'
 */
export const update = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: update.url(options),
    method: 'post',
})

update.definition = {
    methods: ["post"],
    url: '/admin/qris',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\QrisController::update
 * @see app/Http/Controllers/Admin/QrisController.php:29
 * @route '/admin/qris'
 */
update.url = (options?: RouteQueryOptions) => {
    return update.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\QrisController::update
 * @see app/Http/Controllers/Admin/QrisController.php:29
 * @route '/admin/qris'
 */
update.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: update.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Admin\QrisController::update
 * @see app/Http/Controllers/Admin/QrisController.php:29
 * @route '/admin/qris'
 */
    const updateForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\QrisController::update
 * @see app/Http/Controllers/Admin/QrisController.php:29
 * @route '/admin/qris'
 */
        updateForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(options),
            method: 'post',
        })
    
    update.form = updateForm
const QrisController = { show, update }

export default QrisController