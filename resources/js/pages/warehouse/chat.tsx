import type { AdminChatWorkspaceProps } from '@/components/chat/admin-partner-chat-workspace';
import { AdminPartnerChatWorkspace } from '@/components/chat/admin-partner-chat-workspace';

export default function WarehouseChatPage(props: AdminChatWorkspaceProps) {
    return <AdminPartnerChatWorkspace {...props} portalBase="warehouse" />;
}
