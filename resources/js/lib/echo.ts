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

    const meta = document
        .querySelector<HTMLMetaElement>('meta[name="csrf-token"]')
        ?.getAttribute('content');
    if (meta) return meta;

    const match = document.cookie.match(/(?:^|;\s*)XSRF-TOKEN=([^;]+)/);
    return match ? decodeURIComponent(match[1]) : '';
}

export function getEcho(): Echo<'pusher'> | null {
    if (typeof window === 'undefined') return null;

    const key = import.meta.env.VITE_PUSHER_APP_KEY;
    const cluster = import.meta.env.VITE_PUSHER_APP_CLUSTER || 'ap1';

    if (!key) {
        return null;
    }

    if (!echoInstance) {
        window.Pusher = Pusher;

        echoInstance = new Echo({
            broadcaster: 'pusher',
            key,
            cluster,
            forceTLS: true,
            authEndpoint: '/broadcasting/auth',
            auth: {
                headers: {
                    'X-CSRF-TOKEN': getCsrfToken(),
                    'X-Requested-With': 'XMLHttpRequest',
                    Accept: 'application/json',
                },
            },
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
