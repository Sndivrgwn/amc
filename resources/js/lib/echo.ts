import Echo from 'laravel-echo';
import Pusher from 'pusher-js';

declare global {
    interface Window {
        Pusher?: typeof Pusher;
    }
}

let echoInstance: Echo<'pusher'> | null = null;

export function getCsrfToken(): string {
    if (typeof document === 'undefined') return '';

    const match = document.cookie.match(/(?:^|;\s*)XSRF-TOKEN=([^;]+)/);
    if (match) return decodeURIComponent(match[1]);

    const meta = document
        .querySelector<HTMLMetaElement>('meta[name="csrf-token"]')
        ?.getAttribute('content');
    return meta || '';
}

function resolvePusherConfig(): { key: string; cluster: string } | null {
    const rawKey = String(import.meta.env.VITE_PUSHER_APP_KEY || '').trim();
    const rawCluster = String(
        import.meta.env.VITE_PUSHER_APP_CLUSTER || 'ap1',
    ).trim();

    if (!rawKey || rawKey.includes('${')) {
        return null;
    }

    const cluster = rawCluster.includes('${') ? 'ap1' : rawCluster || 'ap1';
    return { key: rawKey, cluster };
}

export function getEcho(): Echo<'pusher'> | null {
    if (typeof window === 'undefined') return null;

    const config = resolvePusherConfig();
    if (!config) {
        return null;
    }

    if (!echoInstance) {
        window.Pusher = Pusher;

        echoInstance = new Echo({
            broadcaster: 'pusher',
            key: config.key,
            cluster: config.cluster,
            forceTLS: true,
            authorizer: (channel) => ({
                authorize: (socketId, callback) => {
                    const token = getCsrfToken();
                    fetch('/broadcasting/auth', {
                        method: 'POST',
                        credentials: 'same-origin',
                        headers: {
                            'Content-Type': 'application/json',
                            Accept: 'application/json',
                            'X-Requested-With': 'XMLHttpRequest',
                            'X-CSRF-TOKEN': token,
                            'X-XSRF-TOKEN': token,
                        },
                        body: JSON.stringify({
                            socket_id: socketId,
                            channel_name: channel.name,
                        }),
                    })
                        .then(async (res) => {
                            if (!res.ok) {
                                throw new Error(
                                    `Broadcast auth failed (${res.status})`,
                                );
                            }
                            const data = await res.json();
                            callback(null, data);
                        })
                        .catch((err) => {
                            callback(
                                err instanceof Error
                                    ? err
                                    : new Error('Broadcast auth error'),
                                null,
                            );
                        });
                },
            }),
        });
    }

    return echoInstance;
}

export async function chatRequest<T>(
    url: string,
    options: {
        method?: 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE';
        body?: FormData | Record<string, unknown>;
    } = {},
): Promise<T> {
    const method = options.method ?? 'POST';
    const isFormData = options.body instanceof FormData;
    const token = getCsrfToken();

    const headers: Record<string, string> = {
        Accept: 'application/json',
        'X-Requested-With': 'XMLHttpRequest',
        'X-CSRF-TOKEN': token,
        'X-XSRF-TOKEN': token,
    };

    if (!isFormData) {
        headers['Content-Type'] = 'application/json';
    }

    const res = await fetch(url, {
        method,
        credentials: 'same-origin',
        headers,
        body: options.body
            ? isFormData
                ? (options.body as FormData)
                : JSON.stringify(options.body)
            : undefined,
    });

    if (!res.ok) {
        const errorData = await res.json().catch(() => null);
        throw new Error(errorData?.message || `Request gagal (${res.status})`);
    }

    return (await res.json()) as T;
}
