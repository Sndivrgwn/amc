import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Admin\SecurityController::auditLogs
 * @see app/Http/Controllers/Admin/SecurityController.php:16
 * @route '/admin/audit-logs'
 */
export const auditLogs = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: auditLogs.url(options),
    method: 'get',
})

auditLogs.definition = {
    methods: ["get","head"],
    url: '/admin/audit-logs',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\SecurityController::auditLogs
 * @see app/Http/Controllers/Admin/SecurityController.php:16
 * @route '/admin/audit-logs'
 */
auditLogs.url = (options?: RouteQueryOptions) => {
    return auditLogs.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SecurityController::auditLogs
 * @see app/Http/Controllers/Admin/SecurityController.php:16
 * @route '/admin/audit-logs'
 */
auditLogs.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: auditLogs.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Admin\SecurityController::auditLogs
 * @see app/Http/Controllers/Admin/SecurityController.php:16
 * @route '/admin/audit-logs'
 */
auditLogs.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: auditLogs.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Admin\SecurityController::auditLogs
 * @see app/Http/Controllers/Admin/SecurityController.php:16
 * @route '/admin/audit-logs'
 */
    const auditLogsForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: auditLogs.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Admin\SecurityController::auditLogs
 * @see app/Http/Controllers/Admin/SecurityController.php:16
 * @route '/admin/audit-logs'
 */
        auditLogsForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: auditLogs.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Admin\SecurityController::auditLogs
 * @see app/Http/Controllers/Admin/SecurityController.php:16
 * @route '/admin/audit-logs'
 */
        auditLogsForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: auditLogs.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    auditLogs.form = auditLogsForm
/**
* @see \App\Http\Controllers\Admin\SecurityController::security
 * @see app/Http/Controllers/Admin/SecurityController.php:61
 * @route '/admin/security'
 */
export const security = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: security.url(options),
    method: 'get',
})

security.definition = {
    methods: ["get","head"],
    url: '/admin/security',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\SecurityController::security
 * @see app/Http/Controllers/Admin/SecurityController.php:61
 * @route '/admin/security'
 */
security.url = (options?: RouteQueryOptions) => {
    return security.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SecurityController::security
 * @see app/Http/Controllers/Admin/SecurityController.php:61
 * @route '/admin/security'
 */
security.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: security.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Admin\SecurityController::security
 * @see app/Http/Controllers/Admin/SecurityController.php:61
 * @route '/admin/security'
 */
security.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: security.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Admin\SecurityController::security
 * @see app/Http/Controllers/Admin/SecurityController.php:61
 * @route '/admin/security'
 */
    const securityForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: security.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Admin\SecurityController::security
 * @see app/Http/Controllers/Admin/SecurityController.php:61
 * @route '/admin/security'
 */
        securityForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: security.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Admin\SecurityController::security
 * @see app/Http/Controllers/Admin/SecurityController.php:61
 * @route '/admin/security'
 */
        securityForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: security.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    security.form = securityForm
/**
* @see \App\Http\Controllers\Admin\SecurityController::verifyEvent
 * @see app/Http/Controllers/Admin/SecurityController.php:100
 * @route '/admin/security/{securityEvent}/verify'
 */
export const verifyEvent = (args: { securityEvent: string | number | { id: string | number } } | [securityEvent: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: verifyEvent.url(args, options),
    method: 'post',
})

verifyEvent.definition = {
    methods: ["post"],
    url: '/admin/security/{securityEvent}/verify',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\SecurityController::verifyEvent
 * @see app/Http/Controllers/Admin/SecurityController.php:100
 * @route '/admin/security/{securityEvent}/verify'
 */
verifyEvent.url = (args: { securityEvent: string | number | { id: string | number } } | [securityEvent: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions) => {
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

    return verifyEvent.definition.url
            .replace('{securityEvent}', parsedArgs.securityEvent.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SecurityController::verifyEvent
 * @see app/Http/Controllers/Admin/SecurityController.php:100
 * @route '/admin/security/{securityEvent}/verify'
 */
verifyEvent.post = (args: { securityEvent: string | number | { id: string | number } } | [securityEvent: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: verifyEvent.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Admin\SecurityController::verifyEvent
 * @see app/Http/Controllers/Admin/SecurityController.php:100
 * @route '/admin/security/{securityEvent}/verify'
 */
    const verifyEventForm = (args: { securityEvent: string | number | { id: string | number } } | [securityEvent: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: verifyEvent.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\SecurityController::verifyEvent
 * @see app/Http/Controllers/Admin/SecurityController.php:100
 * @route '/admin/security/{securityEvent}/verify'
 */
        verifyEventForm.post = (args: { securityEvent: string | number | { id: string | number } } | [securityEvent: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: verifyEvent.url(args, options),
            method: 'post',
        })
    
    verifyEvent.form = verifyEventForm
const SecurityController = { auditLogs, security, verifyEvent }

export default SecurityController