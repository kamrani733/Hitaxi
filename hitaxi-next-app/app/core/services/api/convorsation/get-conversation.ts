import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';

async function GetConversation(conversationId: string) {
  // Remove any leading or trailing quotes if present
  const cleanConversationId = conversationId.replace(/^"|"$/g, '');
  console.log(cleanConversationId);
  try {
    const response = await http.get(`${ApiRoutes.GetConversation}/${encodeURIComponent(cleanConversationId)}`);
    return response; // Assuming the API returns the conversation data
  } catch (error) {
    throw new Error(`Failed to fetch conversation: ${error}`);
  }
}

export { GetConversation };
