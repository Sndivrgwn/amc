import { createInertiaApp } from '@inertiajs/react';
import { Toaster } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import AdminLayout from '@/layouts/admin-layout';
import AppLayout from '@/layouts/app-layout';
import PartnerLayout from '@/layouts/partner-layout';
import SettingsLayout from '@/layouts/settings/layout';
import WarehouseLayout from '@/layouts/warehouse-layout';

const appName = import.meta.env.VITE_APP_NAME || 'Book Distribution';

void createInertiaApp({
    title: (title) => (title ? `${title} - ${appName}` : appName),
    layout: (name) => {
        switch (true) {
            case name === 'welcome':
            case name.startsWith('auth/'):
                return null;
            case name.startsWith('admin/'):
                return AdminLayout;
            case name.startsWith('partner/'):
                return PartnerLayout;
            case name.startsWith('warehouse/'):
                return WarehouseLayout;
            case name.startsWith('settings/'):
                return [AppLayout, SettingsLayout];
            default:
                return AppLayout;
        }
    },
    strictMode: true,
    withApp(app) {
        return (
            <TooltipProvider delayDuration={0}>
                {app}
                <Toaster position="top-right" richColors />
            </TooltipProvider>
        );
    },
    progress: {
        color: '#007bff',
        showSpinner: false,
    },
});
