import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Partner\ProfileController::show
 * @see app/Http/Controllers/Partner/ProfileController.php:17
 * @route '/partner/profil'
 */
export const show = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/partner/profil',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Partner\ProfileController::show
 * @see app/Http/Controllers/Partner/ProfileController.php:17
 * @route '/partner/profil'
 */
show.url = (options?: RouteQueryOptions) => {
    return show.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Partner\ProfileController::show
 * @see app/Http/Controllers/Partner/ProfileController.php:17
 * @route '/partner/profil'
 */
show.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Partner\ProfileController::show
 * @see app/Http/Controllers/Partner/ProfileController.php:17
 * @route '/partner/profil'
 */
show.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Partner\ProfileController::show
 * @see app/Http/Controllers/Partner/ProfileController.php:17
 * @route '/partner/profil'
 */
    const showForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: show.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Partner\ProfileController::show
 * @see app/Http/Controllers/Partner/ProfileController.php:17
 * @route '/partner/profil'
 */
        showForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Partner\ProfileController::show
 * @see app/Http/Controllers/Partner/ProfileController.php:17
 * @route '/partner/profil'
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
* @see \App\Http\Controllers\Partner\ProfileController::updateAccount
 * @see app/Http/Controllers/Partner/ProfileController.php:45
 * @route '/partner/profil/akun'
 */
export const updateAccount = (options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: updateAccount.url(options),
    method: 'patch',
})

updateAccount.definition = {
    methods: ["patch"],
    url: '/partner/profil/akun',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Partner\ProfileController::updateAccount
 * @see app/Http/Controllers/Partner/ProfileController.php:45
 * @route '/partner/profil/akun'
 */
updateAccount.url = (options?: RouteQueryOptions) => {
    return updateAccount.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Partner\ProfileController::updateAccount
 * @see app/Http/Controllers/Partner/ProfileController.php:45
 * @route '/partner/profil/akun'
 */
updateAccount.patch = (options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: updateAccount.url(options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Partner\ProfileController::updateAccount
 * @see app/Http/Controllers/Partner/ProfileController.php:45
 * @route '/partner/profil/akun'
 */
    const updateAccountForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: updateAccount.url({
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PATCH',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Partner\ProfileController::updateAccount
 * @see app/Http/Controllers/Partner/ProfileController.php:45
 * @route '/partner/profil/akun'
 */
        updateAccountForm.patch = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: updateAccount.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PATCH',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    updateAccount.form = updateAccountForm
/**
* @see \App\Http\Controllers\Partner\ProfileController::updateBusiness
 * @see app/Http/Controllers/Partner/ProfileController.php:65
 * @route '/partner/profil/usaha'
 */
export const updateBusiness = (options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: updateBusiness.url(options),
    method: 'patch',
})

updateBusiness.definition = {
    methods: ["patch"],
    url: '/partner/profil/usaha',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Partner\ProfileController::updateBusiness
 * @see app/Http/Controllers/Partner/ProfileController.php:65
 * @route '/partner/profil/usaha'
 */
updateBusiness.url = (options?: RouteQueryOptions) => {
    return updateBusiness.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Partner\ProfileController::updateBusiness
 * @see app/Http/Controllers/Partner/ProfileController.php:65
 * @route '/partner/profil/usaha'
 */
updateBusiness.patch = (options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: updateBusiness.url(options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Partner\ProfileController::updateBusiness
 * @see app/Http/Controllers/Partner/ProfileController.php:65
 * @route '/partner/profil/usaha'
 */
    const updateBusinessForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: updateBusiness.url({
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PATCH',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Partner\ProfileController::updateBusiness
 * @see app/Http/Controllers/Partner/ProfileController.php:65
 * @route '/partner/profil/usaha'
 */
        updateBusinessForm.patch = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: updateBusiness.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PATCH',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    updateBusiness.form = updateBusinessForm
/**
* @see \App\Http\Controllers\Partner\ProfileController::updatePassword
 * @see app/Http/Controllers/Partner/ProfileController.php:90
 * @route '/partner/profil/password'
 */
export const updatePassword = (options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: updatePassword.url(options),
    method: 'put',
})

updatePassword.definition = {
    methods: ["put"],
    url: '/partner/profil/password',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\Partner\ProfileController::updatePassword
 * @see app/Http/Controllers/Partner/ProfileController.php:90
 * @route '/partner/profil/password'
 */
updatePassword.url = (options?: RouteQueryOptions) => {
    return updatePassword.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Partner\ProfileController::updatePassword
 * @see app/Http/Controllers/Partner/ProfileController.php:90
 * @route '/partner/profil/password'
 */
updatePassword.put = (options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: updatePassword.url(options),
    method: 'put',
})

    /**
* @see \App\Http\Controllers\Partner\ProfileController::updatePassword
 * @see app/Http/Controllers/Partner/ProfileController.php:90
 * @route '/partner/profil/password'
 */
    const updatePasswordForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: updatePassword.url({
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Partner\ProfileController::updatePassword
 * @see app/Http/Controllers/Partner/ProfileController.php:90
 * @route '/partner/profil/password'
 */
        updatePasswordForm.put = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: updatePassword.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    updatePassword.form = updatePasswordForm
const ProfileController = { show, updateAccount, updateBusiness, updatePassword }

export default ProfileController