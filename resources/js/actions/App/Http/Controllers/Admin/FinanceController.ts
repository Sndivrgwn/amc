import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Admin\FinanceController::invoices
 * @see app/Http/Controllers/Admin/FinanceController.php:25
 * @route '/admin/invoices'
 */
export const invoices = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: invoices.url(options),
    method: 'get',
})

invoices.definition = {
    methods: ["get","head"],
    url: '/admin/invoices',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\FinanceController::invoices
 * @see app/Http/Controllers/Admin/FinanceController.php:25
 * @route '/admin/invoices'
 */
invoices.url = (options?: RouteQueryOptions) => {
    return invoices.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\FinanceController::invoices
 * @see app/Http/Controllers/Admin/FinanceController.php:25
 * @route '/admin/invoices'
 */
invoices.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: invoices.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Admin\FinanceController::invoices
 * @see app/Http/Controllers/Admin/FinanceController.php:25
 * @route '/admin/invoices'
 */
invoices.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: invoices.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Admin\FinanceController::invoices
 * @see app/Http/Controllers/Admin/FinanceController.php:25
 * @route '/admin/invoices'
 */
    const invoicesForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: invoices.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Admin\FinanceController::invoices
 * @see app/Http/Controllers/Admin/FinanceController.php:25
 * @route '/admin/invoices'
 */
        invoicesForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: invoices.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Admin\FinanceController::invoices
 * @see app/Http/Controllers/Admin/FinanceController.php:25
 * @route '/admin/invoices'
 */
        invoicesForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: invoices.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    invoices.form = invoicesForm
/**
* @see \App\Http\Controllers\Admin\FinanceController::payments
 * @see app/Http/Controllers/Admin/FinanceController.php:85
 * @route '/admin/payments'
 */
export const payments = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: payments.url(options),
    method: 'get',
})

payments.definition = {
    methods: ["get","head"],
    url: '/admin/payments',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\FinanceController::payments
 * @see app/Http/Controllers/Admin/FinanceController.php:85
 * @route '/admin/payments'
 */
payments.url = (options?: RouteQueryOptions) => {
    return payments.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\FinanceController::payments
 * @see app/Http/Controllers/Admin/FinanceController.php:85
 * @route '/admin/payments'
 */
payments.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: payments.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Admin\FinanceController::payments
 * @see app/Http/Controllers/Admin/FinanceController.php:85
 * @route '/admin/payments'
 */
payments.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: payments.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Admin\FinanceController::payments
 * @see app/Http/Controllers/Admin/FinanceController.php:85
 * @route '/admin/payments'
 */
    const paymentsForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: payments.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Admin\FinanceController::payments
 * @see app/Http/Controllers/Admin/FinanceController.php:85
 * @route '/admin/payments'
 */
        paymentsForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: payments.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Admin\FinanceController::payments
 * @see app/Http/Controllers/Admin/FinanceController.php:85
 * @route '/admin/payments'
 */
        paymentsForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: payments.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    payments.form = paymentsForm
/**
* @see \App\Http\Controllers\Admin\FinanceController::verifyPayment
 * @see app/Http/Controllers/Admin/FinanceController.php:146
 * @route '/admin/payments/{payment}/verify'
 */
export const verifyPayment = (args: { payment: string | { id: string } } | [payment: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: verifyPayment.url(args, options),
    method: 'post',
})

verifyPayment.definition = {
    methods: ["post"],
    url: '/admin/payments/{payment}/verify',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\FinanceController::verifyPayment
 * @see app/Http/Controllers/Admin/FinanceController.php:146
 * @route '/admin/payments/{payment}/verify'
 */
verifyPayment.url = (args: { payment: string | { id: string } } | [payment: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { payment: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { payment: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    payment: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        payment: typeof args.payment === 'object'
                ? args.payment.id
                : args.payment,
                }

    return verifyPayment.definition.url
            .replace('{payment}', parsedArgs.payment.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\FinanceController::verifyPayment
 * @see app/Http/Controllers/Admin/FinanceController.php:146
 * @route '/admin/payments/{payment}/verify'
 */
verifyPayment.post = (args: { payment: string | { id: string } } | [payment: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: verifyPayment.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Admin\FinanceController::verifyPayment
 * @see app/Http/Controllers/Admin/FinanceController.php:146
 * @route '/admin/payments/{payment}/verify'
 */
    const verifyPaymentForm = (args: { payment: string | { id: string } } | [payment: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: verifyPayment.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\FinanceController::verifyPayment
 * @see app/Http/Controllers/Admin/FinanceController.php:146
 * @route '/admin/payments/{payment}/verify'
 */
        verifyPaymentForm.post = (args: { payment: string | { id: string } } | [payment: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: verifyPayment.url(args, options),
            method: 'post',
        })
    
    verifyPayment.form = verifyPaymentForm
/**
* @see \App\Http\Controllers\Admin\FinanceController::rejectPayment
 * @see app/Http/Controllers/Admin/FinanceController.php:204
 * @route '/admin/payments/{payment}/reject'
 */
export const rejectPayment = (args: { payment: string | { id: string } } | [payment: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: rejectPayment.url(args, options),
    method: 'post',
})

rejectPayment.definition = {
    methods: ["post"],
    url: '/admin/payments/{payment}/reject',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\FinanceController::rejectPayment
 * @see app/Http/Controllers/Admin/FinanceController.php:204
 * @route '/admin/payments/{payment}/reject'
 */
rejectPayment.url = (args: { payment: string | { id: string } } | [payment: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { payment: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { payment: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    payment: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        payment: typeof args.payment === 'object'
                ? args.payment.id
                : args.payment,
                }

    return rejectPayment.definition.url
            .replace('{payment}', parsedArgs.payment.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\FinanceController::rejectPayment
 * @see app/Http/Controllers/Admin/FinanceController.php:204
 * @route '/admin/payments/{payment}/reject'
 */
rejectPayment.post = (args: { payment: string | { id: string } } | [payment: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: rejectPayment.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Admin\FinanceController::rejectPayment
 * @see app/Http/Controllers/Admin/FinanceController.php:204
 * @route '/admin/payments/{payment}/reject'
 */
    const rejectPaymentForm = (args: { payment: string | { id: string } } | [payment: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: rejectPayment.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\FinanceController::rejectPayment
 * @see app/Http/Controllers/Admin/FinanceController.php:204
 * @route '/admin/payments/{payment}/reject'
 */
        rejectPaymentForm.post = (args: { payment: string | { id: string } } | [payment: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: rejectPayment.url(args, options),
            method: 'post',
        })
    
    rejectPayment.form = rejectPaymentForm
/**
* @see \App\Http\Controllers\Admin\FinanceController::receivables
 * @see app/Http/Controllers/Admin/FinanceController.php:222
 * @route '/admin/receivables'
 */
export const receivables = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: receivables.url(options),
    method: 'get',
})

receivables.definition = {
    methods: ["get","head"],
    url: '/admin/receivables',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\FinanceController::receivables
 * @see app/Http/Controllers/Admin/FinanceController.php:222
 * @route '/admin/receivables'
 */
receivables.url = (options?: RouteQueryOptions) => {
    return receivables.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\FinanceController::receivables
 * @see app/Http/Controllers/Admin/FinanceController.php:222
 * @route '/admin/receivables'
 */
receivables.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: receivables.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Admin\FinanceController::receivables
 * @see app/Http/Controllers/Admin/FinanceController.php:222
 * @route '/admin/receivables'
 */
receivables.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: receivables.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Admin\FinanceController::receivables
 * @see app/Http/Controllers/Admin/FinanceController.php:222
 * @route '/admin/receivables'
 */
    const receivablesForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: receivables.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Admin\FinanceController::receivables
 * @see app/Http/Controllers/Admin/FinanceController.php:222
 * @route '/admin/receivables'
 */
        receivablesForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: receivables.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Admin\FinanceController::receivables
 * @see app/Http/Controllers/Admin/FinanceController.php:222
 * @route '/admin/receivables'
 */
        receivablesForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: receivables.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    receivables.form = receivablesForm
/**
* @see \App\Http\Controllers\Admin\FinanceController::billingReminders
 * @see app/Http/Controllers/Admin/FinanceController.php:302
 * @route '/admin/billing-reminders'
 */
export const billingReminders = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: billingReminders.url(options),
    method: 'get',
})

billingReminders.definition = {
    methods: ["get","head"],
    url: '/admin/billing-reminders',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\FinanceController::billingReminders
 * @see app/Http/Controllers/Admin/FinanceController.php:302
 * @route '/admin/billing-reminders'
 */
billingReminders.url = (options?: RouteQueryOptions) => {
    return billingReminders.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\FinanceController::billingReminders
 * @see app/Http/Controllers/Admin/FinanceController.php:302
 * @route '/admin/billing-reminders'
 */
billingReminders.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: billingReminders.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Admin\FinanceController::billingReminders
 * @see app/Http/Controllers/Admin/FinanceController.php:302
 * @route '/admin/billing-reminders'
 */
billingReminders.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: billingReminders.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Admin\FinanceController::billingReminders
 * @see app/Http/Controllers/Admin/FinanceController.php:302
 * @route '/admin/billing-reminders'
 */
    const billingRemindersForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: billingReminders.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Admin\FinanceController::billingReminders
 * @see app/Http/Controllers/Admin/FinanceController.php:302
 * @route '/admin/billing-reminders'
 */
        billingRemindersForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: billingReminders.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Admin\FinanceController::billingReminders
 * @see app/Http/Controllers/Admin/FinanceController.php:302
 * @route '/admin/billing-reminders'
 */
        billingRemindersForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: billingReminders.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    billingReminders.form = billingRemindersForm
/**
* @see \App\Http\Controllers\Admin\FinanceController::storeReminder
 * @see app/Http/Controllers/Admin/FinanceController.php:357
 * @route '/admin/billing-reminders'
 */
export const storeReminder = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeReminder.url(options),
    method: 'post',
})

storeReminder.definition = {
    methods: ["post"],
    url: '/admin/billing-reminders',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\FinanceController::storeReminder
 * @see app/Http/Controllers/Admin/FinanceController.php:357
 * @route '/admin/billing-reminders'
 */
storeReminder.url = (options?: RouteQueryOptions) => {
    return storeReminder.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\FinanceController::storeReminder
 * @see app/Http/Controllers/Admin/FinanceController.php:357
 * @route '/admin/billing-reminders'
 */
storeReminder.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeReminder.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Admin\FinanceController::storeReminder
 * @see app/Http/Controllers/Admin/FinanceController.php:357
 * @route '/admin/billing-reminders'
 */
    const storeReminderForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: storeReminder.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\FinanceController::storeReminder
 * @see app/Http/Controllers/Admin/FinanceController.php:357
 * @route '/admin/billing-reminders'
 */
        storeReminderForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: storeReminder.url(options),
            method: 'post',
        })
    
    storeReminder.form = storeReminderForm
/**
* @see \App\Http\Controllers\Admin\FinanceController::updateCollectionCase
 * @see app/Http/Controllers/Admin/FinanceController.php:382
 * @route '/admin/collection-cases/{collectionCase}'
 */
export const updateCollectionCase = (args: { collectionCase: string | { id: string } } | [collectionCase: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: updateCollectionCase.url(args, options),
    method: 'patch',
})

updateCollectionCase.definition = {
    methods: ["patch"],
    url: '/admin/collection-cases/{collectionCase}',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Admin\FinanceController::updateCollectionCase
 * @see app/Http/Controllers/Admin/FinanceController.php:382
 * @route '/admin/collection-cases/{collectionCase}'
 */
updateCollectionCase.url = (args: { collectionCase: string | { id: string } } | [collectionCase: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { collectionCase: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { collectionCase: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    collectionCase: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        collectionCase: typeof args.collectionCase === 'object'
                ? args.collectionCase.id
                : args.collectionCase,
                }

    return updateCollectionCase.definition.url
            .replace('{collectionCase}', parsedArgs.collectionCase.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\FinanceController::updateCollectionCase
 * @see app/Http/Controllers/Admin/FinanceController.php:382
 * @route '/admin/collection-cases/{collectionCase}'
 */
updateCollectionCase.patch = (args: { collectionCase: string | { id: string } } | [collectionCase: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: updateCollectionCase.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Admin\FinanceController::updateCollectionCase
 * @see app/Http/Controllers/Admin/FinanceController.php:382
 * @route '/admin/collection-cases/{collectionCase}'
 */
    const updateCollectionCaseForm = (args: { collectionCase: string | { id: string } } | [collectionCase: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: updateCollectionCase.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PATCH',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\FinanceController::updateCollectionCase
 * @see app/Http/Controllers/Admin/FinanceController.php:382
 * @route '/admin/collection-cases/{collectionCase}'
 */
        updateCollectionCaseForm.patch = (args: { collectionCase: string | { id: string } } | [collectionCase: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: updateCollectionCase.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PATCH',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    updateCollectionCase.form = updateCollectionCaseForm
/**
* @see \App\Http\Controllers\Admin\FinanceController::reconciliation
 * @see app/Http/Controllers/Admin/FinanceController.php:400
 * @route '/admin/reconciliation'
 */
export const reconciliation = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: reconciliation.url(options),
    method: 'get',
})

reconciliation.definition = {
    methods: ["get","head"],
    url: '/admin/reconciliation',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\FinanceController::reconciliation
 * @see app/Http/Controllers/Admin/FinanceController.php:400
 * @route '/admin/reconciliation'
 */
reconciliation.url = (options?: RouteQueryOptions) => {
    return reconciliation.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\FinanceController::reconciliation
 * @see app/Http/Controllers/Admin/FinanceController.php:400
 * @route '/admin/reconciliation'
 */
reconciliation.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: reconciliation.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Admin\FinanceController::reconciliation
 * @see app/Http/Controllers/Admin/FinanceController.php:400
 * @route '/admin/reconciliation'
 */
reconciliation.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: reconciliation.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Admin\FinanceController::reconciliation
 * @see app/Http/Controllers/Admin/FinanceController.php:400
 * @route '/admin/reconciliation'
 */
    const reconciliationForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: reconciliation.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Admin\FinanceController::reconciliation
 * @see app/Http/Controllers/Admin/FinanceController.php:400
 * @route '/admin/reconciliation'
 */
        reconciliationForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: reconciliation.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Admin\FinanceController::reconciliation
 * @see app/Http/Controllers/Admin/FinanceController.php:400
 * @route '/admin/reconciliation'
 */
        reconciliationForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: reconciliation.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    reconciliation.form = reconciliationForm
/**
* @see \App\Http\Controllers\Admin\FinanceController::syncReconciliation
 * @see app/Http/Controllers/Admin/FinanceController.php:480
 * @route '/admin/reconciliation/sync'
 */
export const syncReconciliation = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: syncReconciliation.url(options),
    method: 'post',
})

syncReconciliation.definition = {
    methods: ["post"],
    url: '/admin/reconciliation/sync',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\FinanceController::syncReconciliation
 * @see app/Http/Controllers/Admin/FinanceController.php:480
 * @route '/admin/reconciliation/sync'
 */
syncReconciliation.url = (options?: RouteQueryOptions) => {
    return syncReconciliation.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\FinanceController::syncReconciliation
 * @see app/Http/Controllers/Admin/FinanceController.php:480
 * @route '/admin/reconciliation/sync'
 */
syncReconciliation.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: syncReconciliation.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Admin\FinanceController::syncReconciliation
 * @see app/Http/Controllers/Admin/FinanceController.php:480
 * @route '/admin/reconciliation/sync'
 */
    const syncReconciliationForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: syncReconciliation.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\FinanceController::syncReconciliation
 * @see app/Http/Controllers/Admin/FinanceController.php:480
 * @route '/admin/reconciliation/sync'
 */
        syncReconciliationForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: syncReconciliation.url(options),
            method: 'post',
        })
    
    syncReconciliation.form = syncReconciliationForm
const FinanceController = { invoices, payments, verifyPayment, rejectPayment, receivables, billingReminders, storeReminder, updateCollectionCase, reconciliation, syncReconciliation }

export default FinanceController