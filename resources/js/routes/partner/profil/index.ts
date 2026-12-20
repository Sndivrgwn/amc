import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Partner\ProfileController::akun
 * @see app/Http/Controllers/Partner/ProfileController.php:45
 * @route '/partner/profil/akun'
 */
export const akun = (options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: akun.url(options),
    method: 'patch',
})

akun.definition = {
    methods: ["patch"],
    url: '/partner/profil/akun',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Partner\ProfileController::akun
 * @see app/Http/Controllers/Partner/ProfileController.php:45
 * @route '/partner/profil/akun'
 */
akun.url = (options?: RouteQueryOptions) => {
    return akun.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Partner\ProfileController::akun
 * @see app/Http/Controllers/Partner/ProfileController.php:45
 * @route '/partner/profil/akun'
 */
akun.patch = (options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: akun.url(options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Partner\ProfileController::akun
 * @see app/Http/Controllers/Partner/ProfileController.php:45
 * @route '/partner/profil/akun'
 */
    const akunForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: akun.url({
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PATCH',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Partner\ProfileController::akun
 * @see app/Http/Controllers/Partner/ProfileController.php:45
 * @route '/partner/profil/akun'
 */
        akunForm.patch = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: akun.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PATCH',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    akun.form = akunForm
/**
* @see \App\Http\Controllers\Partner\ProfileController::usaha
 * @see app/Http/Controllers/Partner/ProfileController.php:65
 * @route '/partner/profil/usaha'
 */
export const usaha = (options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: usaha.url(options),
    method: 'patch',
})

usaha.definition = {
    methods: ["patch"],
    url: '/partner/profil/usaha',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Partner\ProfileController::usaha
 * @see app/Http/Controllers/Partner/ProfileController.php:65
 * @route '/partner/profil/usaha'
 */
usaha.url = (options?: RouteQueryOptions) => {
    return usaha.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Partner\ProfileController::usaha
 * @see app/Http/Controllers/Partner/ProfileController.php:65
 * @route '/partner/profil/usaha'
 */
usaha.patch = (options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: usaha.url(options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Partner\ProfileController::usaha
 * @see app/Http/Controllers/Partner/ProfileController.php:65
 * @route '/partner/profil/usaha'
 */
    const usahaForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: usaha.url({
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PATCH',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Partner\ProfileController::usaha
 * @see app/Http/Controllers/Partner/ProfileController.php:65
 * @route '/partner/profil/usaha'
 */
        usahaForm.patch = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: usaha.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PATCH',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    usaha.form = usahaForm
/**
* @see \App\Http\Controllers\Partner\ProfileController::password
 * @see app/Http/Controllers/Partner/ProfileController.php:90
 * @route '/partner/profil/password'
 */
export const password = (options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: password.url(options),
    method: 'put',
})

password.definition = {
    methods: ["put"],
    url: '/partner/profil/password',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\Partner\ProfileController::password
 * @see app/Http/Controllers/Partner/ProfileController.php:90
 * @route '/partner/profil/password'
 */
password.url = (options?: RouteQueryOptions) => {
    return password.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Partner\ProfileController::password
 * @see app/Http/Controllers/Partner/ProfileController.php:90
 * @route '/partner/profil/password'
 */
password.put = (options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: password.url(options),
    method: 'put',
})

    /**
* @see \App\Http\Controllers\Partner\ProfileController::password
 * @see app/Http/Controllers/Partner/ProfileController.php:90
 * @route '/partner/profil/password'
 */
    const passwordForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: password.url({
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Partner\ProfileController::password
 * @see app/Http/Controllers/Partner/ProfileController.php:90
 * @route '/partner/profil/password'
 */
        passwordForm.put = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: password.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    password.form = passwordForm
const profil = {
    akun: Object.assign(akun, akun),
usaha: Object.assign(usaha, usaha),
password: Object.assign(password, password),
}

export default profil