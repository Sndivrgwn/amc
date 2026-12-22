import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Partner\RegionController::provinces
 * @see app/Http/Controllers/Partner/RegionController.php:14
 * @route '/partner/wilayah/provinces'
 */
export const provinces = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: provinces.url(options),
    method: 'get',
})

provinces.definition = {
    methods: ["get","head"],
    url: '/partner/wilayah/provinces',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Partner\RegionController::provinces
 * @see app/Http/Controllers/Partner/RegionController.php:14
 * @route '/partner/wilayah/provinces'
 */
provinces.url = (options?: RouteQueryOptions) => {
    return provinces.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Partner\RegionController::provinces
 * @see app/Http/Controllers/Partner/RegionController.php:14
 * @route '/partner/wilayah/provinces'
 */
provinces.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: provinces.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Partner\RegionController::provinces
 * @see app/Http/Controllers/Partner/RegionController.php:14
 * @route '/partner/wilayah/provinces'
 */
provinces.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: provinces.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Partner\RegionController::provinces
 * @see app/Http/Controllers/Partner/RegionController.php:14
 * @route '/partner/wilayah/provinces'
 */
    const provincesForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: provinces.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Partner\RegionController::provinces
 * @see app/Http/Controllers/Partner/RegionController.php:14
 * @route '/partner/wilayah/provinces'
 */
        provincesForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: provinces.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Partner\RegionController::provinces
 * @see app/Http/Controllers/Partner/RegionController.php:14
 * @route '/partner/wilayah/provinces'
 */
        provincesForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: provinces.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    provinces.form = provincesForm
/**
* @see \App\Http\Controllers\Partner\RegionController::regencies
 * @see app/Http/Controllers/Partner/RegionController.php:21
 * @route '/partner/wilayah/regencies/{provinceCode}'
 */
export const regencies = (args: { provinceCode: string | number } | [provinceCode: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: regencies.url(args, options),
    method: 'get',
})

regencies.definition = {
    methods: ["get","head"],
    url: '/partner/wilayah/regencies/{provinceCode}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Partner\RegionController::regencies
 * @see app/Http/Controllers/Partner/RegionController.php:21
 * @route '/partner/wilayah/regencies/{provinceCode}'
 */
regencies.url = (args: { provinceCode: string | number } | [provinceCode: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { provinceCode: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    provinceCode: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        provinceCode: args.provinceCode,
                }

    return regencies.definition.url
            .replace('{provinceCode}', parsedArgs.provinceCode.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Partner\RegionController::regencies
 * @see app/Http/Controllers/Partner/RegionController.php:21
 * @route '/partner/wilayah/regencies/{provinceCode}'
 */
regencies.get = (args: { provinceCode: string | number } | [provinceCode: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: regencies.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Partner\RegionController::regencies
 * @see app/Http/Controllers/Partner/RegionController.php:21
 * @route '/partner/wilayah/regencies/{provinceCode}'
 */
regencies.head = (args: { provinceCode: string | number } | [provinceCode: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: regencies.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Partner\RegionController::regencies
 * @see app/Http/Controllers/Partner/RegionController.php:21
 * @route '/partner/wilayah/regencies/{provinceCode}'
 */
    const regenciesForm = (args: { provinceCode: string | number } | [provinceCode: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: regencies.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Partner\RegionController::regencies
 * @see app/Http/Controllers/Partner/RegionController.php:21
 * @route '/partner/wilayah/regencies/{provinceCode}'
 */
        regenciesForm.get = (args: { provinceCode: string | number } | [provinceCode: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: regencies.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Partner\RegionController::regencies
 * @see app/Http/Controllers/Partner/RegionController.php:21
 * @route '/partner/wilayah/regencies/{provinceCode}'
 */
        regenciesForm.head = (args: { provinceCode: string | number } | [provinceCode: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: regencies.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    regencies.form = regenciesForm
/**
* @see \App\Http\Controllers\Partner\RegionController::districts
 * @see app/Http/Controllers/Partner/RegionController.php:30
 * @route '/partner/wilayah/districts/{regencyCode}'
 */
export const districts = (args: { regencyCode: string | number } | [regencyCode: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: districts.url(args, options),
    method: 'get',
})

districts.definition = {
    methods: ["get","head"],
    url: '/partner/wilayah/districts/{regencyCode}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Partner\RegionController::districts
 * @see app/Http/Controllers/Partner/RegionController.php:30
 * @route '/partner/wilayah/districts/{regencyCode}'
 */
districts.url = (args: { regencyCode: string | number } | [regencyCode: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { regencyCode: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    regencyCode: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        regencyCode: args.regencyCode,
                }

    return districts.definition.url
            .replace('{regencyCode}', parsedArgs.regencyCode.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Partner\RegionController::districts
 * @see app/Http/Controllers/Partner/RegionController.php:30
 * @route '/partner/wilayah/districts/{regencyCode}'
 */
districts.get = (args: { regencyCode: string | number } | [regencyCode: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: districts.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Partner\RegionController::districts
 * @see app/Http/Controllers/Partner/RegionController.php:30
 * @route '/partner/wilayah/districts/{regencyCode}'
 */
districts.head = (args: { regencyCode: string | number } | [regencyCode: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: districts.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Partner\RegionController::districts
 * @see app/Http/Controllers/Partner/RegionController.php:30
 * @route '/partner/wilayah/districts/{regencyCode}'
 */
    const districtsForm = (args: { regencyCode: string | number } | [regencyCode: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: districts.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Partner\RegionController::districts
 * @see app/Http/Controllers/Partner/RegionController.php:30
 * @route '/partner/wilayah/districts/{regencyCode}'
 */
        districtsForm.get = (args: { regencyCode: string | number } | [regencyCode: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: districts.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Partner\RegionController::districts
 * @see app/Http/Controllers/Partner/RegionController.php:30
 * @route '/partner/wilayah/districts/{regencyCode}'
 */
        districtsForm.head = (args: { regencyCode: string | number } | [regencyCode: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: districts.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    districts.form = districtsForm
/**
* @see \App\Http\Controllers\Partner\RegionController::villages
 * @see app/Http/Controllers/Partner/RegionController.php:39
 * @route '/partner/wilayah/villages/{districtCode}'
 */
export const villages = (args: { districtCode: string | number } | [districtCode: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: villages.url(args, options),
    method: 'get',
})

villages.definition = {
    methods: ["get","head"],
    url: '/partner/wilayah/villages/{districtCode}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Partner\RegionController::villages
 * @see app/Http/Controllers/Partner/RegionController.php:39
 * @route '/partner/wilayah/villages/{districtCode}'
 */
villages.url = (args: { districtCode: string | number } | [districtCode: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { districtCode: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    districtCode: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        districtCode: args.districtCode,
                }

    return villages.definition.url
            .replace('{districtCode}', parsedArgs.districtCode.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Partner\RegionController::villages
 * @see app/Http/Controllers/Partner/RegionController.php:39
 * @route '/partner/wilayah/villages/{districtCode}'
 */
villages.get = (args: { districtCode: string | number } | [districtCode: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: villages.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Partner\RegionController::villages
 * @see app/Http/Controllers/Partner/RegionController.php:39
 * @route '/partner/wilayah/villages/{districtCode}'
 */
villages.head = (args: { districtCode: string | number } | [districtCode: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: villages.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Partner\RegionController::villages
 * @see app/Http/Controllers/Partner/RegionController.php:39
 * @route '/partner/wilayah/villages/{districtCode}'
 */
    const villagesForm = (args: { districtCode: string | number } | [districtCode: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: villages.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Partner\RegionController::villages
 * @see app/Http/Controllers/Partner/RegionController.php:39
 * @route '/partner/wilayah/villages/{districtCode}'
 */
        villagesForm.get = (args: { districtCode: string | number } | [districtCode: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: villages.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Partner\RegionController::villages
 * @see app/Http/Controllers/Partner/RegionController.php:39
 * @route '/partner/wilayah/villages/{districtCode}'
 */
        villagesForm.head = (args: { districtCode: string | number } | [districtCode: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: villages.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    villages.form = villagesForm
const wilayah = {
    provinces: Object.assign(provinces, provinces),
regencies: Object.assign(regencies, regencies),
districts: Object.assign(districts, districts),
villages: Object.assign(villages, villages),
}

export default wilayah