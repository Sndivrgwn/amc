import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../wayfinder'
import cetakResiAa3175 from './cetak-resi'
import chatB2e4da from './chat'
import daftarBuku88e976 from './daftar-buku'
import stokBuku35ffc1 from './stok-buku'
import unduhLaporanF00c0f from './unduh-laporan'
import gantiPassword494f9a from './ganti-password'
/**
* @see \App\Http\Controllers\Warehouse\DashboardController::beranda
 * @see app/Http/Controllers/Warehouse/DashboardController.php:14
 * @route '/warehouse'
 */
export const beranda = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: beranda.url(options),
    method: 'get',
})

beranda.definition = {
    methods: ["get","head"],
    url: '/warehouse',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Warehouse\DashboardController::beranda
 * @see app/Http/Controllers/Warehouse/DashboardController.php:14
 * @route '/warehouse'
 */
beranda.url = (options?: RouteQueryOptions) => {
    return beranda.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Warehouse\DashboardController::beranda
 * @see app/Http/Controllers/Warehouse/DashboardController.php:14
 * @route '/warehouse'
 */
beranda.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: beranda.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Warehouse\DashboardController::beranda
 * @see app/Http/Controllers/Warehouse/DashboardController.php:14
 * @route '/warehouse'
 */
beranda.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: beranda.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Warehouse\DashboardController::beranda
 * @see app/Http/Controllers/Warehouse/DashboardController.php:14
 * @route '/warehouse'
 */
    const berandaForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: beranda.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Warehouse\DashboardController::beranda
 * @see app/Http/Controllers/Warehouse/DashboardController.php:14
 * @route '/warehouse'
 */
        berandaForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: beranda.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Warehouse\DashboardController::beranda
 * @see app/Http/Controllers/Warehouse/DashboardController.php:14
 * @route '/warehouse'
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
* @see \App\Http\Controllers\Warehouse\ShipmentController::cetakResi
 * @see app/Http/Controllers/Warehouse/ShipmentController.php:15
 * @route '/warehouse/cetak-resi'
 */
export const cetakResi = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: cetakResi.url(options),
    method: 'get',
})

cetakResi.definition = {
    methods: ["get","head"],
    url: '/warehouse/cetak-resi',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Warehouse\ShipmentController::cetakResi
 * @see app/Http/Controllers/Warehouse/ShipmentController.php:15
 * @route '/warehouse/cetak-resi'
 */
cetakResi.url = (options?: RouteQueryOptions) => {
    return cetakResi.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Warehouse\ShipmentController::cetakResi
 * @see app/Http/Controllers/Warehouse/ShipmentController.php:15
 * @route '/warehouse/cetak-resi'
 */
cetakResi.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: cetakResi.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Warehouse\ShipmentController::cetakResi
 * @see app/Http/Controllers/Warehouse/ShipmentController.php:15
 * @route '/warehouse/cetak-resi'
 */
cetakResi.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: cetakResi.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Warehouse\ShipmentController::cetakResi
 * @see app/Http/Controllers/Warehouse/ShipmentController.php:15
 * @route '/warehouse/cetak-resi'
 */
    const cetakResiForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: cetakResi.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Warehouse\ShipmentController::cetakResi
 * @see app/Http/Controllers/Warehouse/ShipmentController.php:15
 * @route '/warehouse/cetak-resi'
 */
        cetakResiForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: cetakResi.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Warehouse\ShipmentController::cetakResi
 * @see app/Http/Controllers/Warehouse/ShipmentController.php:15
 * @route '/warehouse/cetak-resi'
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
* @see \App\Http\Controllers\Warehouse\ChatController::chat
 * @see app/Http/Controllers/Warehouse/ChatController.php:24
 * @route '/warehouse/chat'
 */
export const chat = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: chat.url(options),
    method: 'get',
})

chat.definition = {
    methods: ["get","head"],
    url: '/warehouse/chat',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Warehouse\ChatController::chat
 * @see app/Http/Controllers/Warehouse/ChatController.php:24
 * @route '/warehouse/chat'
 */
chat.url = (options?: RouteQueryOptions) => {
    return chat.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Warehouse\ChatController::chat
 * @see app/Http/Controllers/Warehouse/ChatController.php:24
 * @route '/warehouse/chat'
 */
chat.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: chat.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Warehouse\ChatController::chat
 * @see app/Http/Controllers/Warehouse/ChatController.php:24
 * @route '/warehouse/chat'
 */
chat.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: chat.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Warehouse\ChatController::chat
 * @see app/Http/Controllers/Warehouse/ChatController.php:24
 * @route '/warehouse/chat'
 */
    const chatForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: chat.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Warehouse\ChatController::chat
 * @see app/Http/Controllers/Warehouse/ChatController.php:24
 * @route '/warehouse/chat'
 */
        chatForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: chat.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Warehouse\ChatController::chat
 * @see app/Http/Controllers/Warehouse/ChatController.php:24
 * @route '/warehouse/chat'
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
* @see \App\Http\Controllers\Warehouse\BookController::daftarBuku
 * @see app/Http/Controllers/Warehouse/BookController.php:21
 * @route '/warehouse/daftar-buku'
 */
export const daftarBuku = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: daftarBuku.url(options),
    method: 'get',
})

daftarBuku.definition = {
    methods: ["get","head"],
    url: '/warehouse/daftar-buku',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Warehouse\BookController::daftarBuku
 * @see app/Http/Controllers/Warehouse/BookController.php:21
 * @route '/warehouse/daftar-buku'
 */
daftarBuku.url = (options?: RouteQueryOptions) => {
    return daftarBuku.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Warehouse\BookController::daftarBuku
 * @see app/Http/Controllers/Warehouse/BookController.php:21
 * @route '/warehouse/daftar-buku'
 */
daftarBuku.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: daftarBuku.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Warehouse\BookController::daftarBuku
 * @see app/Http/Controllers/Warehouse/BookController.php:21
 * @route '/warehouse/daftar-buku'
 */
daftarBuku.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: daftarBuku.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Warehouse\BookController::daftarBuku
 * @see app/Http/Controllers/Warehouse/BookController.php:21
 * @route '/warehouse/daftar-buku'
 */
    const daftarBukuForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: daftarBuku.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Warehouse\BookController::daftarBuku
 * @see app/Http/Controllers/Warehouse/BookController.php:21
 * @route '/warehouse/daftar-buku'
 */
        daftarBukuForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: daftarBuku.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Warehouse\BookController::daftarBuku
 * @see app/Http/Controllers/Warehouse/BookController.php:21
 * @route '/warehouse/daftar-buku'
 */
        daftarBukuForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: daftarBuku.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    daftarBuku.form = daftarBukuForm
/**
* @see \App\Http\Controllers\Warehouse\StockController::stokBuku
 * @see app/Http/Controllers/Warehouse/StockController.php:18
 * @route '/warehouse/stok-buku'
 */
export const stokBuku = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: stokBuku.url(options),
    method: 'get',
})

stokBuku.definition = {
    methods: ["get","head"],
    url: '/warehouse/stok-buku',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Warehouse\StockController::stokBuku
 * @see app/Http/Controllers/Warehouse/StockController.php:18
 * @route '/warehouse/stok-buku'
 */
stokBuku.url = (options?: RouteQueryOptions) => {
    return stokBuku.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Warehouse\StockController::stokBuku
 * @see app/Http/Controllers/Warehouse/StockController.php:18
 * @route '/warehouse/stok-buku'
 */
stokBuku.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: stokBuku.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Warehouse\StockController::stokBuku
 * @see app/Http/Controllers/Warehouse/StockController.php:18
 * @route '/warehouse/stok-buku'
 */
stokBuku.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: stokBuku.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Warehouse\StockController::stokBuku
 * @see app/Http/Controllers/Warehouse/StockController.php:18
 * @route '/warehouse/stok-buku'
 */
    const stokBukuForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: stokBuku.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Warehouse\StockController::stokBuku
 * @see app/Http/Controllers/Warehouse/StockController.php:18
 * @route '/warehouse/stok-buku'
 */
        stokBukuForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: stokBuku.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Warehouse\StockController::stokBuku
 * @see app/Http/Controllers/Warehouse/StockController.php:18
 * @route '/warehouse/stok-buku'
 */
        stokBukuForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: stokBuku.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    stokBuku.form = stokBukuForm
/**
* @see \App\Http\Controllers\Warehouse\ReportController::laporanGudang
 * @see app/Http/Controllers/Warehouse/ReportController.php:18
 * @route '/warehouse/laporan-gudang'
 */
export const laporanGudang = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: laporanGudang.url(options),
    method: 'get',
})

laporanGudang.definition = {
    methods: ["get","head"],
    url: '/warehouse/laporan-gudang',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Warehouse\ReportController::laporanGudang
 * @see app/Http/Controllers/Warehouse/ReportController.php:18
 * @route '/warehouse/laporan-gudang'
 */
laporanGudang.url = (options?: RouteQueryOptions) => {
    return laporanGudang.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Warehouse\ReportController::laporanGudang
 * @see app/Http/Controllers/Warehouse/ReportController.php:18
 * @route '/warehouse/laporan-gudang'
 */
laporanGudang.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: laporanGudang.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Warehouse\ReportController::laporanGudang
 * @see app/Http/Controllers/Warehouse/ReportController.php:18
 * @route '/warehouse/laporan-gudang'
 */
laporanGudang.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: laporanGudang.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Warehouse\ReportController::laporanGudang
 * @see app/Http/Controllers/Warehouse/ReportController.php:18
 * @route '/warehouse/laporan-gudang'
 */
    const laporanGudangForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: laporanGudang.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Warehouse\ReportController::laporanGudang
 * @see app/Http/Controllers/Warehouse/ReportController.php:18
 * @route '/warehouse/laporan-gudang'
 */
        laporanGudangForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: laporanGudang.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Warehouse\ReportController::laporanGudang
 * @see app/Http/Controllers/Warehouse/ReportController.php:18
 * @route '/warehouse/laporan-gudang'
 */
        laporanGudangForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: laporanGudang.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    laporanGudang.form = laporanGudangForm
/**
* @see \App\Http\Controllers\Warehouse\ReportController::laporan
 * @see app/Http/Controllers/Warehouse/ReportController.php:42
 * @route '/warehouse/laporan'
 */
export const laporan = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: laporan.url(options),
    method: 'get',
})

laporan.definition = {
    methods: ["get","head"],
    url: '/warehouse/laporan',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Warehouse\ReportController::laporan
 * @see app/Http/Controllers/Warehouse/ReportController.php:42
 * @route '/warehouse/laporan'
 */
laporan.url = (options?: RouteQueryOptions) => {
    return laporan.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Warehouse\ReportController::laporan
 * @see app/Http/Controllers/Warehouse/ReportController.php:42
 * @route '/warehouse/laporan'
 */
laporan.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: laporan.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Warehouse\ReportController::laporan
 * @see app/Http/Controllers/Warehouse/ReportController.php:42
 * @route '/warehouse/laporan'
 */
laporan.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: laporan.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Warehouse\ReportController::laporan
 * @see app/Http/Controllers/Warehouse/ReportController.php:42
 * @route '/warehouse/laporan'
 */
    const laporanForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: laporan.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Warehouse\ReportController::laporan
 * @see app/Http/Controllers/Warehouse/ReportController.php:42
 * @route '/warehouse/laporan'
 */
        laporanForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: laporan.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Warehouse\ReportController::laporan
 * @see app/Http/Controllers/Warehouse/ReportController.php:42
 * @route '/warehouse/laporan'
 */
        laporanForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: laporan.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    laporan.form = laporanForm
/**
* @see \App\Http\Controllers\Warehouse\ReportController::unduhLaporan
 * @see app/Http/Controllers/Warehouse/ReportController.php:80
 * @route '/warehouse/unduh-laporan'
 */
export const unduhLaporan = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: unduhLaporan.url(options),
    method: 'get',
})

unduhLaporan.definition = {
    methods: ["get","head"],
    url: '/warehouse/unduh-laporan',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Warehouse\ReportController::unduhLaporan
 * @see app/Http/Controllers/Warehouse/ReportController.php:80
 * @route '/warehouse/unduh-laporan'
 */
unduhLaporan.url = (options?: RouteQueryOptions) => {
    return unduhLaporan.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Warehouse\ReportController::unduhLaporan
 * @see app/Http/Controllers/Warehouse/ReportController.php:80
 * @route '/warehouse/unduh-laporan'
 */
unduhLaporan.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: unduhLaporan.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Warehouse\ReportController::unduhLaporan
 * @see app/Http/Controllers/Warehouse/ReportController.php:80
 * @route '/warehouse/unduh-laporan'
 */
unduhLaporan.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: unduhLaporan.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Warehouse\ReportController::unduhLaporan
 * @see app/Http/Controllers/Warehouse/ReportController.php:80
 * @route '/warehouse/unduh-laporan'
 */
    const unduhLaporanForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: unduhLaporan.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Warehouse\ReportController::unduhLaporan
 * @see app/Http/Controllers/Warehouse/ReportController.php:80
 * @route '/warehouse/unduh-laporan'
 */
        unduhLaporanForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: unduhLaporan.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Warehouse\ReportController::unduhLaporan
 * @see app/Http/Controllers/Warehouse/ReportController.php:80
 * @route '/warehouse/unduh-laporan'
 */
        unduhLaporanForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: unduhLaporan.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    unduhLaporan.form = unduhLaporanForm
/**
* @see \App\Http\Controllers\Warehouse\PasswordController::gantiPassword
 * @see app/Http/Controllers/Warehouse/PasswordController.php:15
 * @route '/warehouse/ganti-password'
 */
export const gantiPassword = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: gantiPassword.url(options),
    method: 'get',
})

gantiPassword.definition = {
    methods: ["get","head"],
    url: '/warehouse/ganti-password',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Warehouse\PasswordController::gantiPassword
 * @see app/Http/Controllers/Warehouse/PasswordController.php:15
 * @route '/warehouse/ganti-password'
 */
gantiPassword.url = (options?: RouteQueryOptions) => {
    return gantiPassword.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Warehouse\PasswordController::gantiPassword
 * @see app/Http/Controllers/Warehouse/PasswordController.php:15
 * @route '/warehouse/ganti-password'
 */
gantiPassword.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: gantiPassword.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Warehouse\PasswordController::gantiPassword
 * @see app/Http/Controllers/Warehouse/PasswordController.php:15
 * @route '/warehouse/ganti-password'
 */
gantiPassword.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: gantiPassword.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Warehouse\PasswordController::gantiPassword
 * @see app/Http/Controllers/Warehouse/PasswordController.php:15
 * @route '/warehouse/ganti-password'
 */
    const gantiPasswordForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: gantiPassword.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Warehouse\PasswordController::gantiPassword
 * @see app/Http/Controllers/Warehouse/PasswordController.php:15
 * @route '/warehouse/ganti-password'
 */
        gantiPasswordForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: gantiPassword.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Warehouse\PasswordController::gantiPassword
 * @see app/Http/Controllers/Warehouse/PasswordController.php:15
 * @route '/warehouse/ganti-password'
 */
        gantiPasswordForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: gantiPassword.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    gantiPassword.form = gantiPasswordForm
const warehouse = {
    beranda: Object.assign(beranda, beranda),
cetakResi: Object.assign(cetakResi, cetakResiAa3175),
chat: Object.assign(chat, chatB2e4da),
daftarBuku: Object.assign(daftarBuku, daftarBuku88e976),
stokBuku: Object.assign(stokBuku, stokBuku35ffc1),
laporanGudang: Object.assign(laporanGudang, laporanGudang),
laporan: Object.assign(laporan, laporan),
unduhLaporan: Object.assign(unduhLaporan, unduhLaporanF00c0f),
gantiPassword: Object.assign(gantiPassword, gantiPassword494f9a),
}

export default warehouse