import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../wayfinder'
import profilE0c6b8 from './profil'
import buku from './buku'
import keranjangC18fce from './keranjang'
import buatPesananE12f98 from './buat-pesanan'
import wilayah from './wilayah'
import pesanan from './pesanan'
import invoice from './invoice'
import chatB2e4da from './chat'
/**
* @see \App\Http\Controllers\Partner\DashboardController::beranda
 * @see app/Http/Controllers/Partner/DashboardController.php:14
 * @route '/partner'
 */
export const beranda = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: beranda.url(options),
    method: 'get',
})

beranda.definition = {
    methods: ["get","head"],
    url: '/partner',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Partner\DashboardController::beranda
 * @see app/Http/Controllers/Partner/DashboardController.php:14
 * @route '/partner'
 */
beranda.url = (options?: RouteQueryOptions) => {
    return beranda.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Partner\DashboardController::beranda
 * @see app/Http/Controllers/Partner/DashboardController.php:14
 * @route '/partner'
 */
beranda.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: beranda.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Partner\DashboardController::beranda
 * @see app/Http/Controllers/Partner/DashboardController.php:14
 * @route '/partner'
 */
beranda.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: beranda.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Partner\DashboardController::beranda
 * @see app/Http/Controllers/Partner/DashboardController.php:14
 * @route '/partner'
 */
    const berandaForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: beranda.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Partner\DashboardController::beranda
 * @see app/Http/Controllers/Partner/DashboardController.php:14
 * @route '/partner'
 */
        berandaForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: beranda.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Partner\DashboardController::beranda
 * @see app/Http/Controllers/Partner/DashboardController.php:14
 * @route '/partner'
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
* @see \App\Http\Controllers\Partner\DashboardController::kredit
 * @see app/Http/Controllers/Partner/DashboardController.php:63
 * @route '/partner/kredit'
 */
export const kredit = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: kredit.url(options),
    method: 'get',
})

kredit.definition = {
    methods: ["get","head"],
    url: '/partner/kredit',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Partner\DashboardController::kredit
 * @see app/Http/Controllers/Partner/DashboardController.php:63
 * @route '/partner/kredit'
 */
kredit.url = (options?: RouteQueryOptions) => {
    return kredit.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Partner\DashboardController::kredit
 * @see app/Http/Controllers/Partner/DashboardController.php:63
 * @route '/partner/kredit'
 */
kredit.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: kredit.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Partner\DashboardController::kredit
 * @see app/Http/Controllers/Partner/DashboardController.php:63
 * @route '/partner/kredit'
 */
kredit.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: kredit.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Partner\DashboardController::kredit
 * @see app/Http/Controllers/Partner/DashboardController.php:63
 * @route '/partner/kredit'
 */
    const kreditForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: kredit.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Partner\DashboardController::kredit
 * @see app/Http/Controllers/Partner/DashboardController.php:63
 * @route '/partner/kredit'
 */
        kreditForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: kredit.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Partner\DashboardController::kredit
 * @see app/Http/Controllers/Partner/DashboardController.php:63
 * @route '/partner/kredit'
 */
        kreditForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: kredit.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    kredit.form = kreditForm
/**
* @see \App\Http\Controllers\Partner\ProfileController::profil
 * @see app/Http/Controllers/Partner/ProfileController.php:17
 * @route '/partner/profil'
 */
export const profil = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: profil.url(options),
    method: 'get',
})

profil.definition = {
    methods: ["get","head"],
    url: '/partner/profil',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Partner\ProfileController::profil
 * @see app/Http/Controllers/Partner/ProfileController.php:17
 * @route '/partner/profil'
 */
profil.url = (options?: RouteQueryOptions) => {
    return profil.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Partner\ProfileController::profil
 * @see app/Http/Controllers/Partner/ProfileController.php:17
 * @route '/partner/profil'
 */
profil.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: profil.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Partner\ProfileController::profil
 * @see app/Http/Controllers/Partner/ProfileController.php:17
 * @route '/partner/profil'
 */
profil.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: profil.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Partner\ProfileController::profil
 * @see app/Http/Controllers/Partner/ProfileController.php:17
 * @route '/partner/profil'
 */
    const profilForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: profil.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Partner\ProfileController::profil
 * @see app/Http/Controllers/Partner/ProfileController.php:17
 * @route '/partner/profil'
 */
        profilForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: profil.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Partner\ProfileController::profil
 * @see app/Http/Controllers/Partner/ProfileController.php:17
 * @route '/partner/profil'
 */
        profilForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: profil.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    profil.form = profilForm
/**
* @see \App\Http\Controllers\Partner\CartController::keranjang
 * @see app/Http/Controllers/Partner/CartController.php:21
 * @route '/partner/keranjang'
 */
export const keranjang = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: keranjang.url(options),
    method: 'get',
})

keranjang.definition = {
    methods: ["get","head"],
    url: '/partner/keranjang',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Partner\CartController::keranjang
 * @see app/Http/Controllers/Partner/CartController.php:21
 * @route '/partner/keranjang'
 */
keranjang.url = (options?: RouteQueryOptions) => {
    return keranjang.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Partner\CartController::keranjang
 * @see app/Http/Controllers/Partner/CartController.php:21
 * @route '/partner/keranjang'
 */
keranjang.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: keranjang.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Partner\CartController::keranjang
 * @see app/Http/Controllers/Partner/CartController.php:21
 * @route '/partner/keranjang'
 */
keranjang.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: keranjang.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Partner\CartController::keranjang
 * @see app/Http/Controllers/Partner/CartController.php:21
 * @route '/partner/keranjang'
 */
    const keranjangForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: keranjang.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Partner\CartController::keranjang
 * @see app/Http/Controllers/Partner/CartController.php:21
 * @route '/partner/keranjang'
 */
        keranjangForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: keranjang.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Partner\CartController::keranjang
 * @see app/Http/Controllers/Partner/CartController.php:21
 * @route '/partner/keranjang'
 */
        keranjangForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: keranjang.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    keranjang.form = keranjangForm
/**
* @see \App\Http\Controllers\Partner\OrderController::buatPesanan
 * @see app/Http/Controllers/Partner/OrderController.php:27
 * @route '/partner/buat-pesanan'
 */
export const buatPesanan = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: buatPesanan.url(options),
    method: 'get',
})

buatPesanan.definition = {
    methods: ["get","head"],
    url: '/partner/buat-pesanan',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Partner\OrderController::buatPesanan
 * @see app/Http/Controllers/Partner/OrderController.php:27
 * @route '/partner/buat-pesanan'
 */
buatPesanan.url = (options?: RouteQueryOptions) => {
    return buatPesanan.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Partner\OrderController::buatPesanan
 * @see app/Http/Controllers/Partner/OrderController.php:27
 * @route '/partner/buat-pesanan'
 */
buatPesanan.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: buatPesanan.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Partner\OrderController::buatPesanan
 * @see app/Http/Controllers/Partner/OrderController.php:27
 * @route '/partner/buat-pesanan'
 */
buatPesanan.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: buatPesanan.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Partner\OrderController::buatPesanan
 * @see app/Http/Controllers/Partner/OrderController.php:27
 * @route '/partner/buat-pesanan'
 */
    const buatPesananForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: buatPesanan.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Partner\OrderController::buatPesanan
 * @see app/Http/Controllers/Partner/OrderController.php:27
 * @route '/partner/buat-pesanan'
 */
        buatPesananForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: buatPesanan.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Partner\OrderController::buatPesanan
 * @see app/Http/Controllers/Partner/OrderController.php:27
 * @route '/partner/buat-pesanan'
 */
        buatPesananForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: buatPesanan.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    buatPesanan.form = buatPesananForm
/**
* @see \App\Http\Controllers\Partner\BillingController::tagihan
 * @see app/Http/Controllers/Partner/BillingController.php:20
 * @route '/partner/tagihan'
 */
export const tagihan = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: tagihan.url(options),
    method: 'get',
})

tagihan.definition = {
    methods: ["get","head"],
    url: '/partner/tagihan',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Partner\BillingController::tagihan
 * @see app/Http/Controllers/Partner/BillingController.php:20
 * @route '/partner/tagihan'
 */
tagihan.url = (options?: RouteQueryOptions) => {
    return tagihan.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Partner\BillingController::tagihan
 * @see app/Http/Controllers/Partner/BillingController.php:20
 * @route '/partner/tagihan'
 */
tagihan.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: tagihan.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Partner\BillingController::tagihan
 * @see app/Http/Controllers/Partner/BillingController.php:20
 * @route '/partner/tagihan'
 */
tagihan.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: tagihan.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Partner\BillingController::tagihan
 * @see app/Http/Controllers/Partner/BillingController.php:20
 * @route '/partner/tagihan'
 */
    const tagihanForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: tagihan.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Partner\BillingController::tagihan
 * @see app/Http/Controllers/Partner/BillingController.php:20
 * @route '/partner/tagihan'
 */
        tagihanForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: tagihan.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Partner\BillingController::tagihan
 * @see app/Http/Controllers/Partner/BillingController.php:20
 * @route '/partner/tagihan'
 */
        tagihanForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: tagihan.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    tagihan.form = tagihanForm
/**
* @see \App\Http\Controllers\Partner\BillingController::pengingat
 * @see app/Http/Controllers/Partner/BillingController.php:96
 * @route '/partner/pengingat'
 */
export const pengingat = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: pengingat.url(options),
    method: 'get',
})

pengingat.definition = {
    methods: ["get","head"],
    url: '/partner/pengingat',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Partner\BillingController::pengingat
 * @see app/Http/Controllers/Partner/BillingController.php:96
 * @route '/partner/pengingat'
 */
pengingat.url = (options?: RouteQueryOptions) => {
    return pengingat.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Partner\BillingController::pengingat
 * @see app/Http/Controllers/Partner/BillingController.php:96
 * @route '/partner/pengingat'
 */
pengingat.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: pengingat.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Partner\BillingController::pengingat
 * @see app/Http/Controllers/Partner/BillingController.php:96
 * @route '/partner/pengingat'
 */
pengingat.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: pengingat.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Partner\BillingController::pengingat
 * @see app/Http/Controllers/Partner/BillingController.php:96
 * @route '/partner/pengingat'
 */
    const pengingatForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: pengingat.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Partner\BillingController::pengingat
 * @see app/Http/Controllers/Partner/BillingController.php:96
 * @route '/partner/pengingat'
 */
        pengingatForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: pengingat.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Partner\BillingController::pengingat
 * @see app/Http/Controllers/Partner/BillingController.php:96
 * @route '/partner/pengingat'
 */
        pengingatForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: pengingat.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    pengingat.form = pengingatForm
/**
* @see \App\Http\Controllers\Partner\BillingController::laporan
 * @see app/Http/Controllers/Partner/BillingController.php:132
 * @route '/partner/laporan'
 */
export const laporan = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: laporan.url(options),
    method: 'get',
})

laporan.definition = {
    methods: ["get","head"],
    url: '/partner/laporan',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Partner\BillingController::laporan
 * @see app/Http/Controllers/Partner/BillingController.php:132
 * @route '/partner/laporan'
 */
laporan.url = (options?: RouteQueryOptions) => {
    return laporan.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Partner\BillingController::laporan
 * @see app/Http/Controllers/Partner/BillingController.php:132
 * @route '/partner/laporan'
 */
laporan.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: laporan.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Partner\BillingController::laporan
 * @see app/Http/Controllers/Partner/BillingController.php:132
 * @route '/partner/laporan'
 */
laporan.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: laporan.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Partner\BillingController::laporan
 * @see app/Http/Controllers/Partner/BillingController.php:132
 * @route '/partner/laporan'
 */
    const laporanForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: laporan.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Partner\BillingController::laporan
 * @see app/Http/Controllers/Partner/BillingController.php:132
 * @route '/partner/laporan'
 */
        laporanForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: laporan.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Partner\BillingController::laporan
 * @see app/Http/Controllers/Partner/BillingController.php:132
 * @route '/partner/laporan'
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
* @see \App\Http\Controllers\Partner\ChatController::chat
 * @see app/Http/Controllers/Partner/ChatController.php:22
 * @route '/partner/chat'
 */
export const chat = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: chat.url(options),
    method: 'get',
})

chat.definition = {
    methods: ["get","head"],
    url: '/partner/chat',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Partner\ChatController::chat
 * @see app/Http/Controllers/Partner/ChatController.php:22
 * @route '/partner/chat'
 */
chat.url = (options?: RouteQueryOptions) => {
    return chat.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Partner\ChatController::chat
 * @see app/Http/Controllers/Partner/ChatController.php:22
 * @route '/partner/chat'
 */
chat.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: chat.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Partner\ChatController::chat
 * @see app/Http/Controllers/Partner/ChatController.php:22
 * @route '/partner/chat'
 */
chat.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: chat.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Partner\ChatController::chat
 * @see app/Http/Controllers/Partner/ChatController.php:22
 * @route '/partner/chat'
 */
    const chatForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: chat.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Partner\ChatController::chat
 * @see app/Http/Controllers/Partner/ChatController.php:22
 * @route '/partner/chat'
 */
        chatForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: chat.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Partner\ChatController::chat
 * @see app/Http/Controllers/Partner/ChatController.php:22
 * @route '/partner/chat'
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
const partner = {
    beranda: Object.assign(beranda, beranda),
kredit: Object.assign(kredit, kredit),
profil: Object.assign(profil, profilE0c6b8),
buku: Object.assign(buku, buku),
keranjang: Object.assign(keranjang, keranjangC18fce),
buatPesanan: Object.assign(buatPesanan, buatPesananE12f98),
wilayah: Object.assign(wilayah, wilayah),
pesanan: Object.assign(pesanan, pesanan),
invoice: Object.assign(invoice, invoice),
tagihan: Object.assign(tagihan, tagihan),
pengingat: Object.assign(pengingat, pengingat),
laporan: Object.assign(laporan, laporan),
chat: Object.assign(chat, chatB2e4da),
}

export default partner