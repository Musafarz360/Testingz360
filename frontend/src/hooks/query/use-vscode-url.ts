import { useQuery } from "@tanstack/react-query";
import OpenHands from "#/api/open-hands";
import { useConversation } from "#/context/conversation-context";
import { transformVSCodeUrl } from "#/utils/vscode-url-helper";

export const useVSCodeUrl = (config: { enabled: boolean } = { enabled: true }) => {
  const { conversationId } = useConversation();

  const data = useQuery({
    queryKey: ["vscode_url", conversationId],
    queryFn: async () => {
      if (!conversationId) throw new Error("No conversation ID");
      const response = await OpenHands.getVSCodeUrl(conversationId);
      
      // Transform the URL for self-hosted deployments
      if (response?.url) {
        response.url = transformVSCodeUrl(response.url);
      }
      
      return response;
    },
    enabled: !!conversationId && config.enabled,
    refetchOnMount: true,
    retry: 3,
    retryDelay: 1000,
  });

  return data;
};
