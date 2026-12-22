import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Admin\CatalogController::books
 * @see app/Http/Controllers/Admin/CatalogController.php:23
 * @route '/admin/books'
 */
export const books = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: books.url(options),
    method: 'get',
})

books.definition = {
    methods: ["get","head"],
    url: '/admin/books',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\CatalogController::books
 * @see app/Http/Controllers/Admin/CatalogController.php:23
 * @route '/admin/books'
 */
books.url = (options?: RouteQueryOptions) => {
    return books.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\CatalogController::books
 * @see app/Http/Controllers/Admin/CatalogController.php:23
 * @route '/admin/books'
 */
books.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: books.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Admin\CatalogController::books
 * @see app/Http/Controllers/Admin/CatalogController.php:23
 * @route '/admin/books'
 */
books.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: books.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Admin\CatalogController::books
 * @see app/Http/Controllers/Admin/CatalogController.php:23
 * @route '/admin/books'
 */
    const booksForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: books.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Admin\CatalogController::books
 * @see app/Http/Controllers/Admin/CatalogController.php:23
 * @route '/admin/books'
 */
        booksForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: books.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Admin\CatalogController::books
 * @see app/Http/Controllers/Admin/CatalogController.php:23
 * @route '/admin/books'
 */
        booksForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: books.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    books.form = booksForm
/**
* @see \App\Http\Controllers\Admin\CatalogController::storeBook
 * @see app/Http/Controllers/Admin/CatalogController.php:89
 * @route '/admin/books'
 */
export const storeBook = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeBook.url(options),
    method: 'post',
})

storeBook.definition = {
    methods: ["post"],
    url: '/admin/books',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\CatalogController::storeBook
 * @see app/Http/Controllers/Admin/CatalogController.php:89
 * @route '/admin/books'
 */
storeBook.url = (options?: RouteQueryOptions) => {
    return storeBook.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\CatalogController::storeBook
 * @see app/Http/Controllers/Admin/CatalogController.php:89
 * @route '/admin/books'
 */
storeBook.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeBook.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Admin\CatalogController::storeBook
 * @see app/Http/Controllers/Admin/CatalogController.php:89
 * @route '/admin/books'
 */
    const storeBookForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: storeBook.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\CatalogController::storeBook
 * @see app/Http/Controllers/Admin/CatalogController.php:89
 * @route '/admin/books'
 */
        storeBookForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: storeBook.url(options),
            method: 'post',
        })
    
    storeBook.form = storeBookForm
/**
* @see \App\Http\Controllers\Admin\CatalogController::updateBook
 * @see app/Http/Controllers/Admin/CatalogController.php:152
 * @route '/admin/books/{book}'
 */
export const updateBook = (args: { book: string | { id: string } } | [book: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: updateBook.url(args, options),
    method: 'put',
})

updateBook.definition = {
    methods: ["put"],
    url: '/admin/books/{book}',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\Admin\CatalogController::updateBook
 * @see app/Http/Controllers/Admin/CatalogController.php:152
 * @route '/admin/books/{book}'
 */
updateBook.url = (args: { book: string | { id: string } } | [book: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions) => {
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

    return updateBook.definition.url
            .replace('{book}', parsedArgs.book.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\CatalogController::updateBook
 * @see app/Http/Controllers/Admin/CatalogController.php:152
 * @route '/admin/books/{book}'
 */
updateBook.put = (args: { book: string | { id: string } } | [book: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: updateBook.url(args, options),
    method: 'put',
})

    /**
* @see \App\Http\Controllers\Admin\CatalogController::updateBook
 * @see app/Http/Controllers/Admin/CatalogController.php:152
 * @route '/admin/books/{book}'
 */
    const updateBookForm = (args: { book: string | { id: string } } | [book: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: updateBook.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\CatalogController::updateBook
 * @see app/Http/Controllers/Admin/CatalogController.php:152
 * @route '/admin/books/{book}'
 */
        updateBookForm.put = (args: { book: string | { id: string } } | [book: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: updateBook.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    updateBook.form = updateBookForm
/**
* @see \App\Http\Controllers\Admin\CatalogController::destroyBook
 * @see app/Http/Controllers/Admin/CatalogController.php:202
 * @route '/admin/books/{book}'
 */
export const destroyBook = (args: { book: string | { id: string } } | [book: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroyBook.url(args, options),
    method: 'delete',
})

destroyBook.definition = {
    methods: ["delete"],
    url: '/admin/books/{book}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Admin\CatalogController::destroyBook
 * @see app/Http/Controllers/Admin/CatalogController.php:202
 * @route '/admin/books/{book}'
 */
destroyBook.url = (args: { book: string | { id: string } } | [book: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions) => {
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

    return destroyBook.definition.url
            .replace('{book}', parsedArgs.book.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\CatalogController::destroyBook
 * @see app/Http/Controllers/Admin/CatalogController.php:202
 * @route '/admin/books/{book}'
 */
destroyBook.delete = (args: { book: string | { id: string } } | [book: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroyBook.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Admin\CatalogController::destroyBook
 * @see app/Http/Controllers/Admin/CatalogController.php:202
 * @route '/admin/books/{book}'
 */
    const destroyBookForm = (args: { book: string | { id: string } } | [book: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroyBook.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\CatalogController::destroyBook
 * @see app/Http/Controllers/Admin/CatalogController.php:202
 * @route '/admin/books/{book}'
 */
        destroyBookForm.delete = (args: { book: string | { id: string } } | [book: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroyBook.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroyBook.form = destroyBookForm
/**
* @see \App\Http\Controllers\Admin\CatalogController::storeBookImage
 * @see app/Http/Controllers/Admin/CatalogController.php:214
 * @route '/admin/books/{book}/images'
 */
export const storeBookImage = (args: { book: string | { id: string } } | [book: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeBookImage.url(args, options),
    method: 'post',
})

storeBookImage.definition = {
    methods: ["post"],
    url: '/admin/books/{book}/images',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\CatalogController::storeBookImage
 * @see app/Http/Controllers/Admin/CatalogController.php:214
 * @route '/admin/books/{book}/images'
 */
storeBookImage.url = (args: { book: string | { id: string } } | [book: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions) => {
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

    return storeBookImage.definition.url
            .replace('{book}', parsedArgs.book.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\CatalogController::storeBookImage
 * @see app/Http/Controllers/Admin/CatalogController.php:214
 * @route '/admin/books/{book}/images'
 */
storeBookImage.post = (args: { book: string | { id: string } } | [book: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeBookImage.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Admin\CatalogController::storeBookImage
 * @see app/Http/Controllers/Admin/CatalogController.php:214
 * @route '/admin/books/{book}/images'
 */
    const storeBookImageForm = (args: { book: string | { id: string } } | [book: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: storeBookImage.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\CatalogController::storeBookImage
 * @see app/Http/Controllers/Admin/CatalogController.php:214
 * @route '/admin/books/{book}/images'
 */
        storeBookImageForm.post = (args: { book: string | { id: string } } | [book: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: storeBookImage.url(args, options),
            method: 'post',
        })
    
    storeBookImage.form = storeBookImageForm
/**
* @see \App\Http\Controllers\Admin\CatalogController::destroyBookImage
 * @see app/Http/Controllers/Admin/CatalogController.php:241
 * @route '/admin/books/{book}/images/{image}'
 */
export const destroyBookImage = (args: { book: string | { id: string }, image: number | { id: number } } | [book: string | { id: string }, image: number | { id: number } ], options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroyBookImage.url(args, options),
    method: 'delete',
})

destroyBookImage.definition = {
    methods: ["delete"],
    url: '/admin/books/{book}/images/{image}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Admin\CatalogController::destroyBookImage
 * @see app/Http/Controllers/Admin/CatalogController.php:241
 * @route '/admin/books/{book}/images/{image}'
 */
destroyBookImage.url = (args: { book: string | { id: string }, image: number | { id: number } } | [book: string | { id: string }, image: number | { id: number } ], options?: RouteQueryOptions) => {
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

    return destroyBookImage.definition.url
            .replace('{book}', parsedArgs.book.toString())
            .replace('{image}', parsedArgs.image.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\CatalogController::destroyBookImage
 * @see app/Http/Controllers/Admin/CatalogController.php:241
 * @route '/admin/books/{book}/images/{image}'
 */
destroyBookImage.delete = (args: { book: string | { id: string }, image: number | { id: number } } | [book: string | { id: string }, image: number | { id: number } ], options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroyBookImage.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Admin\CatalogController::destroyBookImage
 * @see app/Http/Controllers/Admin/CatalogController.php:241
 * @route '/admin/books/{book}/images/{image}'
 */
    const destroyBookImageForm = (args: { book: string | { id: string }, image: number | { id: number } } | [book: string | { id: string }, image: number | { id: number } ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroyBookImage.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\CatalogController::destroyBookImage
 * @see app/Http/Controllers/Admin/CatalogController.php:241
 * @route '/admin/books/{book}/images/{image}'
 */
        destroyBookImageForm.delete = (args: { book: string | { id: string }, image: number | { id: number } } | [book: string | { id: string }, image: number | { id: number } ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroyBookImage.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroyBookImage.form = destroyBookImageForm
/**
* @see \App\Http\Controllers\Admin\CatalogController::categories
 * @see app/Http/Controllers/Admin/CatalogController.php:250
 * @route '/admin/categories'
 */
export const categories = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: categories.url(options),
    method: 'get',
})

categories.definition = {
    methods: ["get","head"],
    url: '/admin/categories',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\CatalogController::categories
 * @see app/Http/Controllers/Admin/CatalogController.php:250
 * @route '/admin/categories'
 */
categories.url = (options?: RouteQueryOptions) => {
    return categories.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\CatalogController::categories
 * @see app/Http/Controllers/Admin/CatalogController.php:250
 * @route '/admin/categories'
 */
categories.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: categories.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Admin\CatalogController::categories
 * @see app/Http/Controllers/Admin/CatalogController.php:250
 * @route '/admin/categories'
 */
categories.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: categories.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Admin\CatalogController::categories
 * @see app/Http/Controllers/Admin/CatalogController.php:250
 * @route '/admin/categories'
 */
    const categoriesForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: categories.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Admin\CatalogController::categories
 * @see app/Http/Controllers/Admin/CatalogController.php:250
 * @route '/admin/categories'
 */
        categoriesForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: categories.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Admin\CatalogController::categories
 * @see app/Http/Controllers/Admin/CatalogController.php:250
 * @route '/admin/categories'
 */
        categoriesForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: categories.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    categories.form = categoriesForm
/**
* @see \App\Http\Controllers\Admin\CatalogController::storeCategory
 * @see app/Http/Controllers/Admin/CatalogController.php:280
 * @route '/admin/categories'
 */
export const storeCategory = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeCategory.url(options),
    method: 'post',
})

storeCategory.definition = {
    methods: ["post"],
    url: '/admin/categories',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\CatalogController::storeCategory
 * @see app/Http/Controllers/Admin/CatalogController.php:280
 * @route '/admin/categories'
 */
storeCategory.url = (options?: RouteQueryOptions) => {
    return storeCategory.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\CatalogController::storeCategory
 * @see app/Http/Controllers/Admin/CatalogController.php:280
 * @route '/admin/categories'
 */
storeCategory.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeCategory.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Admin\CatalogController::storeCategory
 * @see app/Http/Controllers/Admin/CatalogController.php:280
 * @route '/admin/categories'
 */
    const storeCategoryForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: storeCategory.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\CatalogController::storeCategory
 * @see app/Http/Controllers/Admin/CatalogController.php:280
 * @route '/admin/categories'
 */
        storeCategoryForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: storeCategory.url(options),
            method: 'post',
        })
    
    storeCategory.form = storeCategoryForm
/**
* @see \App\Http\Controllers\Admin\CatalogController::updateCategory
 * @see app/Http/Controllers/Admin/CatalogController.php:304
 * @route '/admin/categories/{category}'
 */
export const updateCategory = (args: { category: number | { id: number } } | [category: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: updateCategory.url(args, options),
    method: 'put',
})

updateCategory.definition = {
    methods: ["put"],
    url: '/admin/categories/{category}',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\Admin\CatalogController::updateCategory
 * @see app/Http/Controllers/Admin/CatalogController.php:304
 * @route '/admin/categories/{category}'
 */
updateCategory.url = (args: { category: number | { id: number } } | [category: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { category: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { category: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    category: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        category: typeof args.category === 'object'
                ? args.category.id
                : args.category,
                }

    return updateCategory.definition.url
            .replace('{category}', parsedArgs.category.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\CatalogController::updateCategory
 * @see app/Http/Controllers/Admin/CatalogController.php:304
 * @route '/admin/categories/{category}'
 */
updateCategory.put = (args: { category: number | { id: number } } | [category: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: updateCategory.url(args, options),
    method: 'put',
})

    /**
* @see \App\Http\Controllers\Admin\CatalogController::updateCategory
 * @see app/Http/Controllers/Admin/CatalogController.php:304
 * @route '/admin/categories/{category}'
 */
    const updateCategoryForm = (args: { category: number | { id: number } } | [category: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: updateCategory.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\CatalogController::updateCategory
 * @see app/Http/Controllers/Admin/CatalogController.php:304
 * @route '/admin/categories/{category}'
 */
        updateCategoryForm.put = (args: { category: number | { id: number } } | [category: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: updateCategory.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    updateCategory.form = updateCategoryForm
/**
* @see \App\Http\Controllers\Admin\CatalogController::destroyCategory
 * @see app/Http/Controllers/Admin/CatalogController.php:328
 * @route '/admin/categories/{category}'
 */
export const destroyCategory = (args: { category: number | { id: number } } | [category: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroyCategory.url(args, options),
    method: 'delete',
})

destroyCategory.definition = {
    methods: ["delete"],
    url: '/admin/categories/{category}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Admin\CatalogController::destroyCategory
 * @see app/Http/Controllers/Admin/CatalogController.php:328
 * @route '/admin/categories/{category}'
 */
destroyCategory.url = (args: { category: number | { id: number } } | [category: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { category: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { category: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    category: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        category: typeof args.category === 'object'
                ? args.category.id
                : args.category,
                }

    return destroyCategory.definition.url
            .replace('{category}', parsedArgs.category.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\CatalogController::destroyCategory
 * @see app/Http/Controllers/Admin/CatalogController.php:328
 * @route '/admin/categories/{category}'
 */
destroyCategory.delete = (args: { category: number | { id: number } } | [category: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroyCategory.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Admin\CatalogController::destroyCategory
 * @see app/Http/Controllers/Admin/CatalogController.php:328
 * @route '/admin/categories/{category}'
 */
    const destroyCategoryForm = (args: { category: number | { id: number } } | [category: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroyCategory.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\CatalogController::destroyCategory
 * @see app/Http/Controllers/Admin/CatalogController.php:328
 * @route '/admin/categories/{category}'
 */
        destroyCategoryForm.delete = (args: { category: number | { id: number } } | [category: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroyCategory.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroyCategory.form = destroyCategoryForm
/**
* @see \App\Http\Controllers\Admin\CatalogController::authors
 * @see app/Http/Controllers/Admin/CatalogController.php:340
 * @route '/admin/authors'
 */
export const authors = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: authors.url(options),
    method: 'get',
})

authors.definition = {
    methods: ["get","head"],
    url: '/admin/authors',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\CatalogController::authors
 * @see app/Http/Controllers/Admin/CatalogController.php:340
 * @route '/admin/authors'
 */
authors.url = (options?: RouteQueryOptions) => {
    return authors.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\CatalogController::authors
 * @see app/Http/Controllers/Admin/CatalogController.php:340
 * @route '/admin/authors'
 */
authors.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: authors.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Admin\CatalogController::authors
 * @see app/Http/Controllers/Admin/CatalogController.php:340
 * @route '/admin/authors'
 */
authors.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: authors.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Admin\CatalogController::authors
 * @see app/Http/Controllers/Admin/CatalogController.php:340
 * @route '/admin/authors'
 */
    const authorsForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: authors.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Admin\CatalogController::authors
 * @see app/Http/Controllers/Admin/CatalogController.php:340
 * @route '/admin/authors'
 */
        authorsForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: authors.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Admin\CatalogController::authors
 * @see app/Http/Controllers/Admin/CatalogController.php:340
 * @route '/admin/authors'
 */
        authorsForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: authors.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    authors.form = authorsForm
/**
* @see \App\Http\Controllers\Admin\CatalogController::storeAuthor
 * @see app/Http/Controllers/Admin/CatalogController.php:360
 * @route '/admin/authors'
 */
export const storeAuthor = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeAuthor.url(options),
    method: 'post',
})

storeAuthor.definition = {
    methods: ["post"],
    url: '/admin/authors',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\CatalogController::storeAuthor
 * @see app/Http/Controllers/Admin/CatalogController.php:360
 * @route '/admin/authors'
 */
storeAuthor.url = (options?: RouteQueryOptions) => {
    return storeAuthor.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\CatalogController::storeAuthor
 * @see app/Http/Controllers/Admin/CatalogController.php:360
 * @route '/admin/authors'
 */
storeAuthor.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeAuthor.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Admin\CatalogController::storeAuthor
 * @see app/Http/Controllers/Admin/CatalogController.php:360
 * @route '/admin/authors'
 */
    const storeAuthorForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: storeAuthor.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\CatalogController::storeAuthor
 * @see app/Http/Controllers/Admin/CatalogController.php:360
 * @route '/admin/authors'
 */
        storeAuthorForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: storeAuthor.url(options),
            method: 'post',
        })
    
    storeAuthor.form = storeAuthorForm
/**
* @see \App\Http\Controllers\Admin\CatalogController::updateAuthor
 * @see app/Http/Controllers/Admin/CatalogController.php:369
 * @route '/admin/authors/{author}'
 */
export const updateAuthor = (args: { author: number | { id: number } } | [author: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: updateAuthor.url(args, options),
    method: 'put',
})

updateAuthor.definition = {
    methods: ["put"],
    url: '/admin/authors/{author}',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\Admin\CatalogController::updateAuthor
 * @see app/Http/Controllers/Admin/CatalogController.php:369
 * @route '/admin/authors/{author}'
 */
updateAuthor.url = (args: { author: number | { id: number } } | [author: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { author: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { author: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    author: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        author: typeof args.author === 'object'
                ? args.author.id
                : args.author,
                }

    return updateAuthor.definition.url
            .replace('{author}', parsedArgs.author.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\CatalogController::updateAuthor
 * @see app/Http/Controllers/Admin/CatalogController.php:369
 * @route '/admin/authors/{author}'
 */
updateAuthor.put = (args: { author: number | { id: number } } | [author: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: updateAuthor.url(args, options),
    method: 'put',
})

    /**
* @see \App\Http\Controllers\Admin\CatalogController::updateAuthor
 * @see app/Http/Controllers/Admin/CatalogController.php:369
 * @route '/admin/authors/{author}'
 */
    const updateAuthorForm = (args: { author: number | { id: number } } | [author: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: updateAuthor.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\CatalogController::updateAuthor
 * @see app/Http/Controllers/Admin/CatalogController.php:369
 * @route '/admin/authors/{author}'
 */
        updateAuthorForm.put = (args: { author: number | { id: number } } | [author: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: updateAuthor.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    updateAuthor.form = updateAuthorForm
/**
* @see \App\Http\Controllers\Admin\CatalogController::destroyAuthor
 * @see app/Http/Controllers/Admin/CatalogController.php:378
 * @route '/admin/authors/{author}'
 */
export const destroyAuthor = (args: { author: number | { id: number } } | [author: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroyAuthor.url(args, options),
    method: 'delete',
})

destroyAuthor.definition = {
    methods: ["delete"],
    url: '/admin/authors/{author}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Admin\CatalogController::destroyAuthor
 * @see app/Http/Controllers/Admin/CatalogController.php:378
 * @route '/admin/authors/{author}'
 */
destroyAuthor.url = (args: { author: number | { id: number } } | [author: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { author: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { author: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    author: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        author: typeof args.author === 'object'
                ? args.author.id
                : args.author,
                }

    return destroyAuthor.definition.url
            .replace('{author}', parsedArgs.author.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\CatalogController::destroyAuthor
 * @see app/Http/Controllers/Admin/CatalogController.php:378
 * @route '/admin/authors/{author}'
 */
destroyAuthor.delete = (args: { author: number | { id: number } } | [author: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroyAuthor.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Admin\CatalogController::destroyAuthor
 * @see app/Http/Controllers/Admin/CatalogController.php:378
 * @route '/admin/authors/{author}'
 */
    const destroyAuthorForm = (args: { author: number | { id: number } } | [author: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroyAuthor.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\CatalogController::destroyAuthor
 * @see app/Http/Controllers/Admin/CatalogController.php:378
 * @route '/admin/authors/{author}'
 */
        destroyAuthorForm.delete = (args: { author: number | { id: number } } | [author: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroyAuthor.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroyAuthor.form = destroyAuthorForm
/**
* @see \App\Http\Controllers\Admin\CatalogController::publishers
 * @see app/Http/Controllers/Admin/CatalogController.php:388
 * @route '/admin/publishers'
 */
export const publishers = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: publishers.url(options),
    method: 'get',
})

publishers.definition = {
    methods: ["get","head"],
    url: '/admin/publishers',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\CatalogController::publishers
 * @see app/Http/Controllers/Admin/CatalogController.php:388
 * @route '/admin/publishers'
 */
publishers.url = (options?: RouteQueryOptions) => {
    return publishers.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\CatalogController::publishers
 * @see app/Http/Controllers/Admin/CatalogController.php:388
 * @route '/admin/publishers'
 */
publishers.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: publishers.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Admin\CatalogController::publishers
 * @see app/Http/Controllers/Admin/CatalogController.php:388
 * @route '/admin/publishers'
 */
publishers.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: publishers.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Admin\CatalogController::publishers
 * @see app/Http/Controllers/Admin/CatalogController.php:388
 * @route '/admin/publishers'
 */
    const publishersForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: publishers.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Admin\CatalogController::publishers
 * @see app/Http/Controllers/Admin/CatalogController.php:388
 * @route '/admin/publishers'
 */
        publishersForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: publishers.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Admin\CatalogController::publishers
 * @see app/Http/Controllers/Admin/CatalogController.php:388
 * @route '/admin/publishers'
 */
        publishersForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: publishers.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    publishers.form = publishersForm
/**
* @see \App\Http\Controllers\Admin\CatalogController::storePublisher
 * @see app/Http/Controllers/Admin/CatalogController.php:408
 * @route '/admin/publishers'
 */
export const storePublisher = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storePublisher.url(options),
    method: 'post',
})

storePublisher.definition = {
    methods: ["post"],
    url: '/admin/publishers',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\CatalogController::storePublisher
 * @see app/Http/Controllers/Admin/CatalogController.php:408
 * @route '/admin/publishers'
 */
storePublisher.url = (options?: RouteQueryOptions) => {
    return storePublisher.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\CatalogController::storePublisher
 * @see app/Http/Controllers/Admin/CatalogController.php:408
 * @route '/admin/publishers'
 */
storePublisher.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storePublisher.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Admin\CatalogController::storePublisher
 * @see app/Http/Controllers/Admin/CatalogController.php:408
 * @route '/admin/publishers'
 */
    const storePublisherForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: storePublisher.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\CatalogController::storePublisher
 * @see app/Http/Controllers/Admin/CatalogController.php:408
 * @route '/admin/publishers'
 */
        storePublisherForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: storePublisher.url(options),
            method: 'post',
        })
    
    storePublisher.form = storePublisherForm
/**
* @see \App\Http\Controllers\Admin\CatalogController::updatePublisher
 * @see app/Http/Controllers/Admin/CatalogController.php:417
 * @route '/admin/publishers/{publisher}'
 */
export const updatePublisher = (args: { publisher: number | { id: number } } | [publisher: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: updatePublisher.url(args, options),
    method: 'put',
})

updatePublisher.definition = {
    methods: ["put"],
    url: '/admin/publishers/{publisher}',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\Admin\CatalogController::updatePublisher
 * @see app/Http/Controllers/Admin/CatalogController.php:417
 * @route '/admin/publishers/{publisher}'
 */
updatePublisher.url = (args: { publisher: number | { id: number } } | [publisher: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { publisher: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { publisher: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    publisher: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        publisher: typeof args.publisher === 'object'
                ? args.publisher.id
                : args.publisher,
                }

    return updatePublisher.definition.url
            .replace('{publisher}', parsedArgs.publisher.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\CatalogController::updatePublisher
 * @see app/Http/Controllers/Admin/CatalogController.php:417
 * @route '/admin/publishers/{publisher}'
 */
updatePublisher.put = (args: { publisher: number | { id: number } } | [publisher: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: updatePublisher.url(args, options),
    method: 'put',
})

    /**
* @see \App\Http\Controllers\Admin\CatalogController::updatePublisher
 * @see app/Http/Controllers/Admin/CatalogController.php:417
 * @route '/admin/publishers/{publisher}'
 */
    const updatePublisherForm = (args: { publisher: number | { id: number } } | [publisher: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: updatePublisher.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\CatalogController::updatePublisher
 * @see app/Http/Controllers/Admin/CatalogController.php:417
 * @route '/admin/publishers/{publisher}'
 */
        updatePublisherForm.put = (args: { publisher: number | { id: number } } | [publisher: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: updatePublisher.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    updatePublisher.form = updatePublisherForm
/**
* @see \App\Http\Controllers\Admin\CatalogController::destroyPublisher
 * @see app/Http/Controllers/Admin/CatalogController.php:426
 * @route '/admin/publishers/{publisher}'
 */
export const destroyPublisher = (args: { publisher: number | { id: number } } | [publisher: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroyPublisher.url(args, options),
    method: 'delete',
})

destroyPublisher.definition = {
    methods: ["delete"],
    url: '/admin/publishers/{publisher}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Admin\CatalogController::destroyPublisher
 * @see app/Http/Controllers/Admin/CatalogController.php:426
 * @route '/admin/publishers/{publisher}'
 */
destroyPublisher.url = (args: { publisher: number | { id: number } } | [publisher: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { publisher: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { publisher: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    publisher: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        publisher: typeof args.publisher === 'object'
                ? args.publisher.id
                : args.publisher,
                }

    return destroyPublisher.definition.url
            .replace('{publisher}', parsedArgs.publisher.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\CatalogController::destroyPublisher
 * @see app/Http/Controllers/Admin/CatalogController.php:426
 * @route '/admin/publishers/{publisher}'
 */
destroyPublisher.delete = (args: { publisher: number | { id: number } } | [publisher: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroyPublisher.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Admin\CatalogController::destroyPublisher
 * @see app/Http/Controllers/Admin/CatalogController.php:426
 * @route '/admin/publishers/{publisher}'
 */
    const destroyPublisherForm = (args: { publisher: number | { id: number } } | [publisher: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroyPublisher.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\CatalogController::destroyPublisher
 * @see app/Http/Controllers/Admin/CatalogController.php:426
 * @route '/admin/publishers/{publisher}'
 */
        destroyPublisherForm.delete = (args: { publisher: number | { id: number } } | [publisher: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroyPublisher.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroyPublisher.form = destroyPublisherForm
const CatalogController = { books, storeBook, updateBook, destroyBook, storeBookImage, destroyBookImage, categories, storeCategory, updateCategory, destroyCategory, authors, storeAuthor, updateAuthor, destroyAuthor, publishers, storePublisher, updatePublisher, destroyPublisher }

export default CatalogController