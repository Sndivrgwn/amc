import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Admin\SettingsController::editPassword
 * @see app/Http/Controllers/Admin/SettingsController.php:29
 * @route '/admin/password'
 */
export const editPassword = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: editPassword.url(options),
    method: 'get',
})

editPassword.definition = {
    methods: ["get","head"],
    url: '/admin/password',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\SettingsController::editPassword
 * @see app/Http/Controllers/Admin/SettingsController.php:29
 * @route '/admin/password'
 */
editPassword.url = (options?: RouteQueryOptions) => {
    return editPassword.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SettingsController::editPassword
 * @see app/Http/Controllers/Admin/SettingsController.php:29
 * @route '/admin/password'
 */
editPassword.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: editPassword.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Admin\SettingsController::editPassword
 * @see app/Http/Controllers/Admin/SettingsController.php:29
 * @route '/admin/password'
 */
editPassword.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: editPassword.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Admin\SettingsController::editPassword
 * @see app/Http/Controllers/Admin/SettingsController.php:29
 * @route '/admin/password'
 */
    const editPasswordForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: editPassword.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Admin\SettingsController::editPassword
 * @see app/Http/Controllers/Admin/SettingsController.php:29
 * @route '/admin/password'
 */
        editPasswordForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: editPassword.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Admin\SettingsController::editPassword
 * @see app/Http/Controllers/Admin/SettingsController.php:29
 * @route '/admin/password'
 */
        editPasswordForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: editPassword.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    editPassword.form = editPasswordForm
/**
* @see \App\Http\Controllers\Admin\SettingsController::updatePassword
 * @see app/Http/Controllers/Admin/SettingsController.php:34
 * @route '/admin/password'
 */
export const updatePassword = (options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: updatePassword.url(options),
    method: 'put',
})

updatePassword.definition = {
    methods: ["put"],
    url: '/admin/password',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\Admin\SettingsController::updatePassword
 * @see app/Http/Controllers/Admin/SettingsController.php:34
 * @route '/admin/password'
 */
updatePassword.url = (options?: RouteQueryOptions) => {
    return updatePassword.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SettingsController::updatePassword
 * @see app/Http/Controllers/Admin/SettingsController.php:34
 * @route '/admin/password'
 */
updatePassword.put = (options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: updatePassword.url(options),
    method: 'put',
})

    /**
* @see \App\Http\Controllers\Admin\SettingsController::updatePassword
 * @see app/Http/Controllers/Admin/SettingsController.php:34
 * @route '/admin/password'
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
* @see \App\Http\Controllers\Admin\SettingsController::updatePassword
 * @see app/Http/Controllers/Admin/SettingsController.php:34
 * @route '/admin/password'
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
/**
* @see \App\Http\Controllers\Admin\SettingsController::users
 * @see app/Http/Controllers/Admin/SettingsController.php:52
 * @route '/admin/users'
 */
export const users = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: users.url(options),
    method: 'get',
})

users.definition = {
    methods: ["get","head"],
    url: '/admin/users',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\SettingsController::users
 * @see app/Http/Controllers/Admin/SettingsController.php:52
 * @route '/admin/users'
 */
users.url = (options?: RouteQueryOptions) => {
    return users.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SettingsController::users
 * @see app/Http/Controllers/Admin/SettingsController.php:52
 * @route '/admin/users'
 */
users.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: users.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Admin\SettingsController::users
 * @see app/Http/Controllers/Admin/SettingsController.php:52
 * @route '/admin/users'
 */
users.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: users.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Admin\SettingsController::users
 * @see app/Http/Controllers/Admin/SettingsController.php:52
 * @route '/admin/users'
 */
    const usersForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: users.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Admin\SettingsController::users
 * @see app/Http/Controllers/Admin/SettingsController.php:52
 * @route '/admin/users'
 */
        usersForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: users.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Admin\SettingsController::users
 * @see app/Http/Controllers/Admin/SettingsController.php:52
 * @route '/admin/users'
 */
        usersForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: users.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    users.form = usersForm
/**
* @see \App\Http\Controllers\Admin\SettingsController::storeUser
 * @see app/Http/Controllers/Admin/SettingsController.php:110
 * @route '/admin/users'
 */
export const storeUser = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeUser.url(options),
    method: 'post',
})

storeUser.definition = {
    methods: ["post"],
    url: '/admin/users',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\SettingsController::storeUser
 * @see app/Http/Controllers/Admin/SettingsController.php:110
 * @route '/admin/users'
 */
storeUser.url = (options?: RouteQueryOptions) => {
    return storeUser.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SettingsController::storeUser
 * @see app/Http/Controllers/Admin/SettingsController.php:110
 * @route '/admin/users'
 */
storeUser.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeUser.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Admin\SettingsController::storeUser
 * @see app/Http/Controllers/Admin/SettingsController.php:110
 * @route '/admin/users'
 */
    const storeUserForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: storeUser.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\SettingsController::storeUser
 * @see app/Http/Controllers/Admin/SettingsController.php:110
 * @route '/admin/users'
 */
        storeUserForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: storeUser.url(options),
            method: 'post',
        })
    
    storeUser.form = storeUserForm
/**
* @see \App\Http\Controllers\Admin\SettingsController::updateUser
 * @see app/Http/Controllers/Admin/SettingsController.php:140
 * @route '/admin/users/{user}'
 */
export const updateUser = (args: { user: string | { id: string } } | [user: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: updateUser.url(args, options),
    method: 'put',
})

updateUser.definition = {
    methods: ["put"],
    url: '/admin/users/{user}',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\Admin\SettingsController::updateUser
 * @see app/Http/Controllers/Admin/SettingsController.php:140
 * @route '/admin/users/{user}'
 */
updateUser.url = (args: { user: string | { id: string } } | [user: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { user: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { user: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    user: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        user: typeof args.user === 'object'
                ? args.user.id
                : args.user,
                }

    return updateUser.definition.url
            .replace('{user}', parsedArgs.user.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SettingsController::updateUser
 * @see app/Http/Controllers/Admin/SettingsController.php:140
 * @route '/admin/users/{user}'
 */
updateUser.put = (args: { user: string | { id: string } } | [user: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: updateUser.url(args, options),
    method: 'put',
})

    /**
* @see \App\Http\Controllers\Admin\SettingsController::updateUser
 * @see app/Http/Controllers/Admin/SettingsController.php:140
 * @route '/admin/users/{user}'
 */
    const updateUserForm = (args: { user: string | { id: string } } | [user: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: updateUser.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\SettingsController::updateUser
 * @see app/Http/Controllers/Admin/SettingsController.php:140
 * @route '/admin/users/{user}'
 */
        updateUserForm.put = (args: { user: string | { id: string } } | [user: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: updateUser.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    updateUser.form = updateUserForm
/**
* @see \App\Http\Controllers\Admin\SettingsController::promoteUser
 * @see app/Http/Controllers/Admin/SettingsController.php:172
 * @route '/admin/users/{user}/promote'
 */
export const promoteUser = (args: { user: string | { id: string } } | [user: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: promoteUser.url(args, options),
    method: 'post',
})

promoteUser.definition = {
    methods: ["post"],
    url: '/admin/users/{user}/promote',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\SettingsController::promoteUser
 * @see app/Http/Controllers/Admin/SettingsController.php:172
 * @route '/admin/users/{user}/promote'
 */
promoteUser.url = (args: { user: string | { id: string } } | [user: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { user: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { user: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    user: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        user: typeof args.user === 'object'
                ? args.user.id
                : args.user,
                }

    return promoteUser.definition.url
            .replace('{user}', parsedArgs.user.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SettingsController::promoteUser
 * @see app/Http/Controllers/Admin/SettingsController.php:172
 * @route '/admin/users/{user}/promote'
 */
promoteUser.post = (args: { user: string | { id: string } } | [user: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: promoteUser.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Admin\SettingsController::promoteUser
 * @see app/Http/Controllers/Admin/SettingsController.php:172
 * @route '/admin/users/{user}/promote'
 */
    const promoteUserForm = (args: { user: string | { id: string } } | [user: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: promoteUser.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\SettingsController::promoteUser
 * @see app/Http/Controllers/Admin/SettingsController.php:172
 * @route '/admin/users/{user}/promote'
 */
        promoteUserForm.post = (args: { user: string | { id: string } } | [user: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: promoteUser.url(args, options),
            method: 'post',
        })
    
    promoteUser.form = promoteUserForm
/**
* @see \App\Http\Controllers\Admin\SettingsController::destroyUser
 * @see app/Http/Controllers/Admin/SettingsController.php:191
 * @route '/admin/users/{user}'
 */
export const destroyUser = (args: { user: string | { id: string } } | [user: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroyUser.url(args, options),
    method: 'delete',
})

destroyUser.definition = {
    methods: ["delete"],
    url: '/admin/users/{user}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Admin\SettingsController::destroyUser
 * @see app/Http/Controllers/Admin/SettingsController.php:191
 * @route '/admin/users/{user}'
 */
destroyUser.url = (args: { user: string | { id: string } } | [user: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { user: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { user: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    user: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        user: typeof args.user === 'object'
                ? args.user.id
                : args.user,
                }

    return destroyUser.definition.url
            .replace('{user}', parsedArgs.user.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SettingsController::destroyUser
 * @see app/Http/Controllers/Admin/SettingsController.php:191
 * @route '/admin/users/{user}'
 */
destroyUser.delete = (args: { user: string | { id: string } } | [user: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroyUser.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Admin\SettingsController::destroyUser
 * @see app/Http/Controllers/Admin/SettingsController.php:191
 * @route '/admin/users/{user}'
 */
    const destroyUserForm = (args: { user: string | { id: string } } | [user: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroyUser.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\SettingsController::destroyUser
 * @see app/Http/Controllers/Admin/SettingsController.php:191
 * @route '/admin/users/{user}'
 */
        destroyUserForm.delete = (args: { user: string | { id: string } } | [user: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroyUser.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroyUser.form = destroyUserForm
/**
* @see \App\Http\Controllers\Admin\SettingsController::roles
 * @see app/Http/Controllers/Admin/SettingsController.php:207
 * @route '/admin/roles'
 */
export const roles = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: roles.url(options),
    method: 'get',
})

roles.definition = {
    methods: ["get","head"],
    url: '/admin/roles',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\SettingsController::roles
 * @see app/Http/Controllers/Admin/SettingsController.php:207
 * @route '/admin/roles'
 */
roles.url = (options?: RouteQueryOptions) => {
    return roles.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SettingsController::roles
 * @see app/Http/Controllers/Admin/SettingsController.php:207
 * @route '/admin/roles'
 */
roles.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: roles.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Admin\SettingsController::roles
 * @see app/Http/Controllers/Admin/SettingsController.php:207
 * @route '/admin/roles'
 */
roles.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: roles.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Admin\SettingsController::roles
 * @see app/Http/Controllers/Admin/SettingsController.php:207
 * @route '/admin/roles'
 */
    const rolesForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: roles.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Admin\SettingsController::roles
 * @see app/Http/Controllers/Admin/SettingsController.php:207
 * @route '/admin/roles'
 */
        rolesForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: roles.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Admin\SettingsController::roles
 * @see app/Http/Controllers/Admin/SettingsController.php:207
 * @route '/admin/roles'
 */
        rolesForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: roles.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    roles.form = rolesForm
/**
* @see \App\Http\Controllers\Admin\SettingsController::syncRolePermissions
 * @see app/Http/Controllers/Admin/SettingsController.php:225
 * @route '/admin/roles/{role}/permissions'
 */
export const syncRolePermissions = (args: { role: number | { id: number } } | [role: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: syncRolePermissions.url(args, options),
    method: 'put',
})

syncRolePermissions.definition = {
    methods: ["put"],
    url: '/admin/roles/{role}/permissions',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\Admin\SettingsController::syncRolePermissions
 * @see app/Http/Controllers/Admin/SettingsController.php:225
 * @route '/admin/roles/{role}/permissions'
 */
syncRolePermissions.url = (args: { role: number | { id: number } } | [role: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { role: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { role: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    role: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        role: typeof args.role === 'object'
                ? args.role.id
                : args.role,
                }

    return syncRolePermissions.definition.url
            .replace('{role}', parsedArgs.role.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SettingsController::syncRolePermissions
 * @see app/Http/Controllers/Admin/SettingsController.php:225
 * @route '/admin/roles/{role}/permissions'
 */
syncRolePermissions.put = (args: { role: number | { id: number } } | [role: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: syncRolePermissions.url(args, options),
    method: 'put',
})

    /**
* @see \App\Http\Controllers\Admin\SettingsController::syncRolePermissions
 * @see app/Http/Controllers/Admin/SettingsController.php:225
 * @route '/admin/roles/{role}/permissions'
 */
    const syncRolePermissionsForm = (args: { role: number | { id: number } } | [role: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: syncRolePermissions.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\SettingsController::syncRolePermissions
 * @see app/Http/Controllers/Admin/SettingsController.php:225
 * @route '/admin/roles/{role}/permissions'
 */
        syncRolePermissionsForm.put = (args: { role: number | { id: number } } | [role: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: syncRolePermissions.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    syncRolePermissions.form = syncRolePermissionsForm
const SettingsController = { editPassword, updatePassword, users, storeUser, updateUser, promoteUser, destroyUser, roles, syncRolePermissions }

export default SettingsController