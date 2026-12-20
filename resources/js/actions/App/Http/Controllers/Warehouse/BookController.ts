import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Warehouse\BookController::index
 * @see app/Http/Controllers/Warehouse/BookController.php:21
 * @route '/warehouse/daftar-buku'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/warehouse/daftar-buku',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Warehouse\BookController::index
 * @see app/Http/Controllers/Warehouse/BookController.php:21
 * @route '/warehouse/daftar-buku'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Warehouse\BookController::index
 * @see app/Http/Controllers/Warehouse/BookController.php:21
 * @route '/warehouse/daftar-buku'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Warehouse\BookController::index
 * @see app/Http/Controllers/Warehouse/BookController.php:21
 * @route '/warehouse/daftar-buku'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Warehouse\BookController::index
 * @see app/Http/Controllers/Warehouse/BookController.php:21
 * @route '/warehouse/daftar-buku'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Warehouse\BookController::index
 * @see app/Http/Controllers/Warehouse/BookController.php:21
 * @route '/warehouse/daftar-buku'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Warehouse\BookController::index
 * @see app/Http/Controllers/Warehouse/BookController.php:21
 * @route '/warehouse/daftar-buku'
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
* @see \App\Http\Controllers\Warehouse\BookController::store
 * @see app/Http/Controllers/Warehouse/BookController.php:86
 * @route '/warehouse/daftar-buku'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/warehouse/daftar-buku',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Warehouse\BookController::store
 * @see app/Http/Controllers/Warehouse/BookController.php:86
 * @route '/warehouse/daftar-buku'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Warehouse\BookController::store
 * @see app/Http/Controllers/Warehouse/BookController.php:86
 * @route '/warehouse/daftar-buku'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Warehouse\BookController::store
 * @see app/Http/Controllers/Warehouse/BookController.php:86
 * @route '/warehouse/daftar-buku'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Warehouse\BookController::store
 * @see app/Http/Controllers/Warehouse/BookController.php:86
 * @route '/warehouse/daftar-buku'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Warehouse\BookController::update
 * @see app/Http/Controllers/Warehouse/BookController.php:155
 * @route '/warehouse/daftar-buku/{book}'
 */
export const update = (args: { book: string | { id: string } } | [book: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put"],
    url: '/warehouse/daftar-buku/{book}',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\Warehouse\BookController::update
 * @see app/Http/Controllers/Warehouse/BookController.php:155
 * @route '/warehouse/daftar-buku/{book}'
 */
update.url = (args: { book: string | { id: string } } | [book: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { book: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { book: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    book: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        book: typeof args.book === 'object'
                ? args.book.id
                : args.book,
                }

    return update.definition.url
            .replace('{book}', parsedArgs.book.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Warehouse\BookController::update
 * @see app/Http/Controllers/Warehouse/BookController.php:155
 * @route '/warehouse/daftar-buku/{book}'
 */
update.put = (args: { book: string | { id: string } } | [book: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

    /**
* @see \App\Http\Controllers\Warehouse\BookController::update
 * @see app/Http/Controllers/Warehouse/BookController.php:155
 * @route '/warehouse/daftar-buku/{book}'
 */
    const updateForm = (args: { book: string | { id: string } } | [book: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Warehouse\BookController::update
 * @see app/Http/Controllers/Warehouse/BookController.php:155
 * @route '/warehouse/daftar-buku/{book}'
 */
        updateForm.put = (args: { book: string | { id: string } } | [book: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    update.form = updateForm
/**
* @see \App\Http\Controllers\Warehouse\BookController::storeImage
 * @see app/Http/Controllers/Warehouse/BookController.php:215
 * @route '/warehouse/daftar-buku/{book}/images'
 */
export const storeImage = (args: { book: string | { id: string } } | [book: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeImage.url(args, options),
    method: 'post',
})

storeImage.definition = {
    methods: ["post"],
    url: '/warehouse/daftar-buku/{book}/images',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Warehouse\BookController::storeImage
 * @see app/Http/Controllers/Warehouse/BookController.php:215
 * @route '/warehouse/daftar-buku/{book}/images'
 */
storeImage.url = (args: { book: string | { id: string } } | [book: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { book: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { book: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    book: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        book: typeof args.book === 'object'
                ? args.book.id
                : args.book,
                }

    return storeImage.definition.url
            .replace('{book}', parsedArgs.book.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Warehouse\BookController::storeImage
 * @see app/Http/Controllers/Warehouse/BookController.php:215
 * @route '/warehouse/daftar-buku/{book}/images'
 */
storeImage.post = (args: { book: string | { id: string } } | [book: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeImage.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Warehouse\BookController::storeImage
 * @see app/Http/Controllers/Warehouse/BookController.php:215
 * @route '/warehouse/daftar-buku/{book}/images'
 */
    const storeImageForm = (args: { book: string | { id: string } } | [book: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: storeImage.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Warehouse\BookController::storeImage
 * @see app/Http/Controllers/Warehouse/BookController.php:215
 * @route '/warehouse/daftar-buku/{book}/images'
 */
        storeImageForm.post = (args: { book: string | { id: string } } | [book: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: storeImage.url(args, options),
            method: 'post',
        })
    
    storeImage.form = storeImageForm
/**
* @see \App\Http\Controllers\Warehouse\BookController::destroyImage
 * @see app/Http/Controllers/Warehouse/BookController.php:240
 * @route '/warehouse/daftar-buku/{book}/images/{image}'
 */
export const destroyImage = (args: { book: string | { id: string }, image: number | { id: number } } | [book: string | { id: string }, image: number | { id: number } ], options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroyImage.url(args, options),
    method: 'delete',
})

destroyImage.definition = {
    methods: ["delete"],
    url: '/warehouse/daftar-buku/{book}/images/{image}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Warehouse\BookController::destroyImage
 * @see app/Http/Controllers/Warehouse/BookController.php:240
 * @route '/warehouse/daftar-buku/{book}/images/{image}'
 */
destroyImage.url = (args: { book: string | { id: string }, image: number | { id: number } } | [book: string | { id: string }, image: number | { id: number } ], options?: RouteQueryOptions) => {
    if (Array.isArray(args)) {
        args = {
                    book: args[0],
                    image: args[1],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        book: typeof args.book === 'object'
                ? args.book.id
                : args.book,
                                image: typeof args.image === 'object'
                ? args.image.id
                : args.image,
                }

    return destroyImage.definition.url
            .replace('{book}', parsedArgs.book.toString())
            .replace('{image}', parsedArgs.image.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Warehouse\BookController::destroyImage
 * @see app/Http/Controllers/Warehouse/BookController.php:240
 * @route '/warehouse/daftar-buku/{book}/images/{image}'
 */
destroyImage.delete = (args: { book: string | { id: string }, image: number | { id: number } } | [book: string | { id: string }, image: number | { id: number } ], options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroyImage.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Warehouse\BookController::destroyImage
 * @see app/Http/Controllers/Warehouse/BookController.php:240
 * @route '/warehouse/daftar-buku/{book}/images/{image}'
 */
    const destroyImageForm = (args: { book: string | { id: string }, image: number | { id: number } } | [book: string | { id: string }, image: number | { id: number } ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroyImage.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Warehouse\BookController::destroyImage
 * @see app/Http/Controllers/Warehouse/BookController.php:240
 * @route '/warehouse/daftar-buku/{book}/images/{image}'
 */
        destroyImageForm.delete = (args: { book: string | { id: string }, image: number | { id: number } } | [book: string | { id: string }, image: number | { id: number } ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroyImage.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroyImage.form = destroyImageForm
const BookController = { index, store, update, storeImage, destroyImage }

export default BookController