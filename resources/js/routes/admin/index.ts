import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../wayfinder'
import partners from './partners'
import cetakResiAa3175 from './cetak-resi'
import chatB2e4da from './chat'
import partnerOrders from './partner-orders'
import qris503955 from './qris'
import payments4e2b3d from './payments'
import billingRemindersEa3595 from './billing-reminders'
import collectionCases from './collection-cases'
import reconciliationAcee99 from './reconciliation'
import books from './books'
import categories from './categories'
import authors from './authors'
import publishers from './publishers'
import inventory from './inventory'
import reportExports249863 from './report-exports'
import security176da1 from './security'
import password from './password'
import users from './users'
import roles from './roles'
/**
* @see \App\Http\Controllers\Admin\DashboardController::beranda
 * @see app/Http/Controllers/Admin/DashboardController.php:17
 * @route '/admin'
 */
export const beranda = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: beranda.url(options),
    method: 'get',
})

beranda.definition = {
    methods: ["get","head"],
    url: '/admin',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\DashboardController::beranda
 * @see app/Http/Controllers/Admin/DashboardController.php:17
 * @route '/admin'
 */
beranda.url = (options?: RouteQueryOptions) => {
    return beranda.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\DashboardController::beranda
 * @see app/Http/Controllers/Admin/DashboardController.php:17
 * @route '/admin'
 */
beranda.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: beranda.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Admin\DashboardController::beranda
 * @see app/Http/Controllers/Admin/DashboardController.php:17
 * @route '/admin'
 */
beranda.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: beranda.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Admin\DashboardController::beranda
 * @see app/Http/Controllers/Admin/DashboardController.php:17
 * @route '/admin'
 */
    const berandaForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: beranda.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Admin\DashboardController::beranda
 * @see app/Http/Controllers/Admin/DashboardController.php:17
 * @route '/admin'
 */
        berandaForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: beranda.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Admin\DashboardController::beranda
 * @see app/Http/Controllers/Admin/DashboardController.php:17
 * @route '/admin'
 */
        berandaForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: beranda.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    beranda.form = berandaForm
/**
* @see \App\Http\Controllers\Admin\ShipmentController::cetakResi
 * @see app/Http/Controllers/Admin/ShipmentController.php:16
 * @route '/admin/cetak-resi'
 */
export const cetakResi = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: cetakResi.url(options),
    method: 'get',
})

cetakResi.definition = {
    methods: ["get","head"],
    url: '/admin/cetak-resi',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\ShipmentController::cetakResi
 * @see app/Http/Controllers/Admin/ShipmentController.php:16
 * @route '/admin/cetak-resi'
 */
cetakResi.url = (options?: RouteQueryOptions) => {
    return cetakResi.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\ShipmentController::cetakResi
 * @see app/Http/Controllers/Admin/ShipmentController.php:16
 * @route '/admin/cetak-resi'
 */
cetakResi.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: cetakResi.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Admin\ShipmentController::cetakResi
 * @see app/Http/Controllers/Admin/ShipmentController.php:16
 * @route '/admin/cetak-resi'
 */
cetakResi.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: cetakResi.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Admin\ShipmentController::cetakResi
 * @see app/Http/Controllers/Admin/ShipmentController.php:16
 * @route '/admin/cetak-resi'
 */
    const cetakResiForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: cetakResi.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Admin\ShipmentController::cetakResi
 * @see app/Http/Controllers/Admin/ShipmentController.php:16
 * @route '/admin/cetak-resi'
 */
        cetakResiForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: cetakResi.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Admin\ShipmentController::cetakResi
 * @see app/Http/Controllers/Admin/ShipmentController.php:16
 * @route '/admin/cetak-resi'
 */
        cetakResiForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: cetakResi.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    cetakResi.form = cetakResiForm
/**
* @see \App\Http\Controllers\Admin\ChatController::chat
 * @see app/Http/Controllers/Admin/ChatController.php:24
 * @route '/admin/chat'
 */
export const chat = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: chat.url(options),
    method: 'get',
})

chat.definition = {
    methods: ["get","head"],
    url: '/admin/chat',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\ChatController::chat
 * @see app/Http/Controllers/Admin/ChatController.php:24
 * @route '/admin/chat'
 */
chat.url = (options?: RouteQueryOptions) => {
    return chat.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\ChatController::chat
 * @see app/Http/Controllers/Admin/ChatController.php:24
 * @route '/admin/chat'
 */
chat.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: chat.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Admin\ChatController::chat
 * @see app/Http/Controllers/Admin/ChatController.php:24
 * @route '/admin/chat'
 */
chat.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: chat.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Admin\ChatController::chat
 * @see app/Http/Controllers/Admin/ChatController.php:24
 * @route '/admin/chat'
 */
    const chatForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: chat.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Admin\ChatController::chat
 * @see app/Http/Controllers/Admin/ChatController.php:24
 * @route '/admin/chat'
 */
        chatForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: chat.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Admin\ChatController::chat
 * @see app/Http/Controllers/Admin/ChatController.php:24
 * @route '/admin/chat'
 */
        chatForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: chat.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    chat.form = chatForm
/**
* @see \App\Http\Controllers\Admin\QrisController::qris
 * @see app/Http/Controllers/Admin/QrisController.php:15
 * @route '/admin/qris'
 */
export const qris = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: qris.url(options),
    method: 'get',
})

qris.definition = {
    methods: ["get","head"],
    url: '/admin/qris',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\QrisController::qris
 * @see app/Http/Controllers/Admin/QrisController.php:15
 * @route '/admin/qris'
 */
qris.url = (options?: RouteQueryOptions) => {
    return qris.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\QrisController::qris
 * @see app/Http/Controllers/Admin/QrisController.php:15
 * @route '/admin/qris'
 */
qris.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: qris.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Admin\QrisController::qris
 * @see app/Http/Controllers/Admin/QrisController.php:15
 * @route '/admin/qris'
 */
qris.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: qris.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Admin\QrisController::qris
 * @see app/Http/Controllers/Admin/QrisController.php:15
 * @route '/admin/qris'
 */
    const qrisForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: qris.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Admin\QrisController::qris
 * @see app/Http/Controllers/Admin/QrisController.php:15
 * @route '/admin/qris'
 */
        qrisForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: qris.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Admin\QrisController::qris
 * @see app/Http/Controllers/Admin/QrisController.php:15
 * @route '/admin/qris'
 */
        qrisForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: qris.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    qris.form = qrisForm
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
* @see \App\Http\Controllers\Admin\ReportController::warehouseReports
 * @see app/Http/Controllers/Admin/ReportController.php:26
 * @route '/admin/warehouse-reports'
 */
export const warehouseReports = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: warehouseReports.url(options),
    method: 'get',
})

warehouseReports.definition = {
    methods: ["get","head"],
    url: '/admin/warehouse-reports',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\ReportController::warehouseReports
 * @see app/Http/Controllers/Admin/ReportController.php:26
 * @route '/admin/warehouse-reports'
 */
warehouseReports.url = (options?: RouteQueryOptions) => {
    return warehouseReports.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\ReportController::warehouseReports
 * @see app/Http/Controllers/Admin/ReportController.php:26
 * @route '/admin/warehouse-reports'
 */
warehouseReports.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: warehouseReports.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Admin\ReportController::warehouseReports
 * @see app/Http/Controllers/Admin/ReportController.php:26
 * @route '/admin/warehouse-reports'
 */
warehouseReports.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: warehouseReports.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Admin\ReportController::warehouseReports
 * @see app/Http/Controllers/Admin/ReportController.php:26
 * @route '/admin/warehouse-reports'
 */
    const warehouseReportsForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: warehouseReports.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Admin\ReportController::warehouseReports
 * @see app/Http/Controllers/Admin/ReportController.php:26
 * @route '/admin/warehouse-reports'
 */
        warehouseReportsForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: warehouseReports.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Admin\ReportController::warehouseReports
 * @see app/Http/Controllers/Admin/ReportController.php:26
 * @route '/admin/warehouse-reports'
 */
        warehouseReportsForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: warehouseReports.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    warehouseReports.form = warehouseReportsForm
/**
* @see \App\Http\Controllers\Admin\ReportController::reports
 * @see app/Http/Controllers/Admin/ReportController.php:79
 * @route '/admin/reports'
 */
export const reports = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: reports.url(options),
    method: 'get',
})

reports.definition = {
    methods: ["get","head"],
    url: '/admin/reports',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\ReportController::reports
 * @see app/Http/Controllers/Admin/ReportController.php:79
 * @route '/admin/reports'
 */
reports.url = (options?: RouteQueryOptions) => {
    return reports.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\ReportController::reports
 * @see app/Http/Controllers/Admin/ReportController.php:79
 * @route '/admin/reports'
 */
reports.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: reports.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Admin\ReportController::reports
 * @see app/Http/Controllers/Admin/ReportController.php:79
 * @route '/admin/reports'
 */
reports.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: reports.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Admin\ReportController::reports
 * @see app/Http/Controllers/Admin/ReportController.php:79
 * @route '/admin/reports'
 */
    const reportsForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: reports.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Admin\ReportController::reports
 * @see app/Http/Controllers/Admin/ReportController.php:79
 * @route '/admin/reports'
 */
        reportsForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: reports.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Admin\ReportController::reports
 * @see app/Http/Controllers/Admin/ReportController.php:79
 * @route '/admin/reports'
 */
        reportsForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: reports.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    reports.form = reportsForm
/**
* @see \App\Http\Controllers\Admin\ReportController::reportExports
 * @see app/Http/Controllers/Admin/ReportController.php:189
 * @route '/admin/report-exports'
 */
export const reportExports = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: reportExports.url(options),
    method: 'get',
})

reportExports.definition = {
    methods: ["get","head"],
    url: '/admin/report-exports',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\ReportController::reportExports
 * @see app/Http/Controllers/Admin/ReportController.php:189
 * @route '/admin/report-exports'
 */
reportExports.url = (options?: RouteQueryOptions) => {
    return reportExports.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\ReportController::reportExports
 * @see app/Http/Controllers/Admin/ReportController.php:189
 * @route '/admin/report-exports'
 */
reportExports.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: reportExports.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Admin\ReportController::reportExports
 * @see app/Http/Controllers/Admin/ReportController.php:189
 * @route '/admin/report-exports'
 */
reportExports.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: reportExports.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Admin\ReportController::reportExports
 * @see app/Http/Controllers/Admin/ReportController.php:189
 * @route '/admin/report-exports'
 */
    const reportExportsForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: reportExports.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Admin\ReportController::reportExports
 * @see app/Http/Controllers/Admin/ReportController.php:189
 * @route '/admin/report-exports'
 */
        reportExportsForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: reportExports.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Admin\ReportController::reportExports
 * @see app/Http/Controllers/Admin/ReportController.php:189
 * @route '/admin/report-exports'
 */
        reportExportsForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: reportExports.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    reportExports.form = reportExportsForm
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
const admin = {
    beranda: Object.assign(beranda, beranda),
partners: Object.assign(partners, partners),
cetakResi: Object.assign(cetakResi, cetakResiAa3175),
chat: Object.assign(chat, chatB2e4da),
partnerOrders: Object.assign(partnerOrders, partnerOrders),
qris: Object.assign(qris, qris503955),
invoices: Object.assign(invoices, invoices),
payments: Object.assign(payments, payments4e2b3d),
receivables: Object.assign(receivables, receivables),
billingReminders: Object.assign(billingReminders, billingRemindersEa3595),
collectionCases: Object.assign(collectionCases, collectionCases),
reconciliation: Object.assign(reconciliation, reconciliationAcee99),
warehouseReports: Object.assign(warehouseReports, warehouseReports),
books: Object.assign(books, books),
categories: Object.assign(categories, categories),
authors: Object.assign(authors, authors),
publishers: Object.assign(publishers, publishers),
inventory: Object.assign(inventory, inventory),
reports: Object.assign(reports, reports),
reportExports: Object.assign(reportExports, reportExports249863),
auditLogs: Object.assign(auditLogs, auditLogs),
security: Object.assign(security, security176da1),
password: Object.assign(password, password),
users: Object.assign(users, users),
roles: Object.assign(roles, roles),
}

export default admin