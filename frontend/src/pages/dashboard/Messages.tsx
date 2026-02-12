import { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import DashboardShell from "../../components/layout/DashboardShell";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import { adminSidebar, agentSidebar, buyerSidebar } from "../../data/dashboardNav";
import { adminNav, agentNav, buyerNav } from "../../data/topNav";
import { createConversation, createMessage, listConversations, listMessages } from "../../api/messages";
import { useApi } from "../../hooks/useApi";
import { loadSession } from "../../api/session";

const AGENT_ROLES = new Set(["agent", "owner", "seller"]);

const Messages = () => {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const listingId = params.get("listingId");
  const recipientUsername = params.get("recipient") ?? params.get("agent");
  const session = loadSession();

  const role = session?.user?.role ?? "buyer";

  const shellConfig = useMemo(() => {
    if (role === "admin") {
      return {
        sidebarItems: adminSidebar,
        navItems: adminNav,
        actionLabel: "Approvals",
        actionHref: "/admin/listing-approvals"
      };
    }
    if (AGENT_ROLES.has(role)) {
      return {
        sidebarItems: agentSidebar,
        navItems: agentNav,
        actionLabel: "actions.newListing",
        actionHref: "/new-listing-media"
      };
    }
    return {
      sidebarItems: buyerSidebar,
      navItems: buyerNav,
      actionLabel: "nav.catalogue",
      actionHref: "/catalogue"
    };
  }, [role]);

  const { data: conversations, isLoading, error, reload } = useApi(() => listConversations(), []);
  const [activeConversationId, setActiveConversationId] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [actionError, setActionError] = useState<string | null>(null);

  useEffect(() => {
    if (listingId && recipientUsername && session?.user?.username) {
      createConversation({
        listing_id: listingId,
        participants: [session.user.username, recipientUsername]
      })
        .then((conversation) => {
          setActiveConversationId(conversation.id);
          reload();
        })
        .catch(() => {
          // Leave current conversations loaded from API.
        });
    }
  }, [listingId, recipientUsername, reload, session?.user?.username]);

  useEffect(() => {
    if (!activeConversationId && conversations && conversations.length > 0) {
      setActiveConversationId(conversations[0].id);
    }
  }, [activeConversationId, conversations]);

  const {
    data: messages,
    isLoading: isMessagesLoading,
    error: messagesError,
    reload: reloadMessages
  } = useApi(
    () => (activeConversationId ? listMessages({ conversation_id: activeConversationId }) : Promise.resolve([])),
    [activeConversationId]
  );

  const getConversationLabel = (participants: string[] | undefined) => {
    const usernames = participants ?? [];
    const others = usernames.filter((username) => username !== session?.user?.username);
    if (others.length > 0) {
      return others.join(", ");
    }
    if (usernames.length > 0) {
      return usernames.join(", ");
    }
    return "Conversation";
  };

  const activeConversation = useMemo(
    () => conversations?.find((conv) => conv.id === activeConversationId) ?? null,
    [activeConversationId, conversations]
  );

  const handleSend = async () => {
    if (!message.trim() || !activeConversationId) {
      return;
    }
    setActionError(null);
    try {
      await createMessage({ conversation_id: activeConversationId, message: message.trim() });
      setMessage("");
      reloadMessages();
    } catch (err) {
      setActionError(err instanceof Error ? err.message : "Unable to send message.");
    }
  };

  return (
    <DashboardShell
      sidebarItems={shellConfig.sidebarItems}
      navItems={shellConfig.navItems}
      actionLabel={shellConfig.actionLabel}
      actionHref={shellConfig.actionHref}
    >
      <div className="grid gap-6 lg:grid-cols-[1fr_2fr]">
        <Card className="p-4">
          <h3 className="text-sm font-semibold">Conversations</h3>
          {error && <p className="mt-3 text-xs text-rose-500">{error}</p>}
          {isLoading && <p className="mt-3 text-xs text-muted">Loading conversations...</p>}
          <div className="mt-4 space-y-3 text-sm text-muted">
            {(conversations ?? []).map((conversation) => (
              <button
                key={conversation.id}
                className={`w-full rounded-md px-3 py-2 text-left ${
                  conversation.id === activeConversationId ? "bg-primary text-white" : "bg-surface"
                }`}
                onClick={() => setActiveConversationId(conversation.id)}
              >
                {getConversationLabel(conversation.participants)}
                <p className="text-xs opacity-80">Listing: {conversation.listing_id ?? "General"}</p>
              </button>
            ))}
          </div>
        </Card>
        <Card className="p-6">
          <h3 className="text-sm font-semibold">
            {activeConversation ? getConversationLabel(activeConversation.participants) : "Select a conversation"}
          </h3>
          <p className="text-xs text-muted">Listing: {activeConversation?.listing_id ?? "General"}</p>
          {messagesError && <p className="mt-3 text-xs text-rose-500">{messagesError}</p>}
          {isMessagesLoading && <p className="mt-3 text-xs text-muted">Loading messages...</p>}
          <div className="mt-4 space-y-3 text-sm">
            {(messages ?? []).map((msg) => (
              <div
                key={msg.id}
                className={`max-w-md rounded-lg px-4 py-3 ${
                  msg.sender_username === session?.user?.username
                    ? "ml-auto bg-primary text-white"
                    : "bg-surface text-muted"
                }`}
              >
                {msg.message}
              </div>
            ))}
          </div>
          <div className="mt-6 space-y-3">
            <textarea
              className="h-24 w-full rounded-md border border-border bg-surface px-3 py-2 text-sm"
              placeholder="Type your message..."
              value={message}
              onChange={(event) => setMessage(event.target.value)}
            />
            {actionError && <p className="text-xs text-rose-500">{actionError}</p>}
            <div className="flex gap-3">
              <Button variant="secondary" onClick={reloadMessages}>Refresh</Button>
              <Button onClick={handleSend}>Send Message</Button>
            </div>
          </div>
        </Card>
      </div>
    </DashboardShell>
  );
};

export default Messages;
