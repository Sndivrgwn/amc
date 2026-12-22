import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Http\Controllers\Auth\PortalAuthController::login
 * @see app/Http/Controllers/Auth/PortalAuthController.php:34
 * @route '/login'
 */
export const login = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: login.url(options),
    method: 'post',
})

login.definition = {
    methods: ["post"],
    url: '/login',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Auth\PortalAuthController::login
 * @see app/Http/Controllers/Auth/PortalAuthController.php:34
 * @route '/login'
 */
login.url = (options?: RouteQueryOptions) => {
    return login.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Auth\PortalAuthController::login
 * @see app/Http/Controllers/Auth/PortalAuthController.php:34
 * @route '/login'
 */
login.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: login.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Auth\PortalAuthController::login
 * @see app/Http/Controllers/Auth/PortalAuthController.php:34
 * @route '/login'
 */
    const loginForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: login.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Auth\PortalAuthController::login
 * @see app/Http/Controllers/Auth/PortalAuthController.php:34
 * @route '/login'
 */
        loginForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: login.url(options),
            method: 'post',
        })
    
    login.form = loginForm
/**
* @see \App\Http\Controllers\Auth\PortalAuthController::register
 * @see app/Http/Controllers/Auth/PortalAuthController.php:89
 * @route '/register'
 */
export const register = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: register.url(options),
    method: 'post',
})

register.definition = {
    methods: ["post"],
    url: '/register',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Auth\PortalAuthController::register
 * @see app/Http/Controllers/Auth/PortalAuthController.php:89
 * @route '/register'
 */
register.url = (options?: RouteQueryOptions) => {
    return register.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Auth\PortalAuthController::register
 * @see app/Http/Controllers/Auth/PortalAuthController.php:89
 * @route '/register'
 */
register.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: register.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Auth\PortalAuthController::register
 * @see app/Http/Controllers/Auth/PortalAuthController.php:89
 * @route '/register'
 */
    const registerForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: register.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Auth\PortalAuthController::register
 * @see app/Http/Controllers/Auth/PortalAuthController.php:89
 * @route '/register'
 */
        registerForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: register.url(options),
            method: 'post',
        })
    
    register.form = registerForm
/**
* @see \App\Http\Controllers\Auth\PortalAuthController::demoLogin
 * @see app/Http/Controllers/Auth/PortalAuthController.php:133
 * @route '/demo-login/{portal}'
 */
export const demoLogin = (args: { portal: string | number } | [portal: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: demoLogin.url(args, options),
    method: 'post',
})

demoLogin.definition = {
    methods: ["post"],
    url: '/demo-login/{portal}',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Auth\PortalAuthController::demoLogin
 * @see app/Http/Controllers/Auth/PortalAuthController.php:133
 * @route '/demo-login/{portal}'
 */
demoLogin.url = (args: { portal: string | number } | [portal: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { portal: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    portal: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        portal: args.portal,
                }

    return demoLogin.definition.url
            .replace('{portal}', parsedArgs.portal.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Auth\PortalAuthController::demoLogin
 * @see app/Http/Controllers/Auth/PortalAuthController.php:133
 * @route '/demo-login/{portal}'
 */
demoLogin.post = (args: { portal: string | number } | [portal: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: demoLogin.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Auth\PortalAuthController::demoLogin
 * @see app/Http/Controllers/Auth/PortalAuthController.php:133
 * @route '/demo-login/{portal}'
 */
    const demoLoginForm = (args: { portal: string | number } | [portal: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: demoLogin.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Auth\PortalAuthController::demoLogin
 * @see app/Http/Controllers/Auth/PortalAuthController.php:133
 * @route '/demo-login/{portal}'
 */
        demoLoginForm.post = (args: { portal: string | number } | [portal: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: demoLogin.url(args, options),
            method: 'post',
        })
    
    demoLogin.form = demoLoginForm
const portal = {
    login: Object.assign(login, login),
register: Object.assign(register, register),
demoLogin: Object.assign(demoLogin, demoLogin),
}

export default portal