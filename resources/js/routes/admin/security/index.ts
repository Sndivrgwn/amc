import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Admin\SecurityController::verify
 * @see app/Http/Controllers/Admin/SecurityController.php:100
 * @route '/admin/security/{securityEvent}/verify'
 */
export const verify = (args: { securityEvent: string | number | { id: string | number } } | [securityEvent: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: verify.url(args, options),
    method: 'post',
})

verify.definition = {
    methods: ["post"],
    url: '/admin/security/{securityEvent}/verify',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\SecurityController::verify
 * @see app/Http/Controllers/Admin/SecurityController.php:100
 * @route '/admin/security/{securityEvent}/verify'
 */
verify.url = (args: { securityEvent: string | number | { id: string | number } } | [securityEvent: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { securityEvent: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { securityEvent: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    securityEvent: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        securityEvent: typeof args.securityEvent === 'object'
                ? args.securityEvent.id
                : args.securityEvent,
                }

    return verify.definition.url
            .replace('{securityEvent}', parsedArgs.securityEvent.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SecurityController::verify
 * @see app/Http/Controllers/Admin/SecurityController.php:100
 * @route '/admin/security/{securityEvent}/verify'
 */
verify.post = (args: { securityEvent: string | number | { id: string | number } } | [securityEvent: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: verify.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Admin\SecurityController::verify
 * @see app/Http/Controllers/Admin/SecurityController.php:100
 * @route '/admin/security/{securityEvent}/verify'
 */
    const verifyForm = (args: { securityEvent: string | number | { id: string | number } } | [securityEvent: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: verify.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\SecurityController::verify
 * @see app/Http/Controllers/Admin/SecurityController.php:100
 * @route '/admin/security/{securityEvent}/verify'
 */
        verifyForm.post = (args: { securityEvent: string | number | { id: string | number } } | [securityEvent: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: verify.url(args, options),
            method: 'post',
        })
    
    verify.form = verifyForm
const security = {
    verify: Object.assign(verify, verify),
}

export default security