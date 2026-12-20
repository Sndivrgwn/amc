import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
import images from './images'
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
const daftarBuku = {
    store: Object.assign(store, store),
update: Object.assign(update, update),
images: Object.assign(images, images),
}

export default daftarBuku