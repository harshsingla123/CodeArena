import { useLocation, useNavigate, useSearchParams } from "react-router";
import { useUser } from "@clerk/clerk-react";
import { useEffect, useState } from "react";
import { useActiveSessions, useCreateSession, useMyRecentSessions } from "../hooks/useSessions";

import AppShell from "../components/AppShell";
import WelcomeSection from "../components/WelcomeSection";
import StatsCards from "../components/StatsCards";
import ActiveSessions from "../components/ActiveSession";
import RecentSessions from "../components/RecentSessions";
import CreateSessionModal from "../components/CreateSessionModal";

function DashboardPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const { user } = useUser();
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [roomConfig, setRoomConfig] = useState({ problem: "", difficulty: "", password: "" });

  const createSessionMutation = useCreateSession();

  const { data: activeSessionsData, isLoading: loadingActiveSessions } = useActiveSessions();
  const { data: recentSessionsData, isLoading: loadingRecentSessions } = useMyRecentSessions();

  // The sidebar's "New session" button links here with ?new=1.
  useEffect(() => {
    if (searchParams.get("new")) {
      setShowCreateModal(true);
      setSearchParams({}, { replace: true });
    }
  }, [searchParams, setSearchParams]);

  // Sidebar links to #live and #history scroll to that section.
  useEffect(() => {
    const target = location.hash ? document.getElementById(location.hash.slice(1)) : null;
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.hash]);

  const closeCreateModal = () => {
    setShowCreateModal(false);
    setRoomConfig((config) => ({ ...config, password: "" }));
  };

  const handleCreateRoom = () => {
    if (!roomConfig.problem || !roomConfig.difficulty || roomConfig.password.length < 6) return;

    createSessionMutation.mutate(
      {
        problem: roomConfig.problem,
        difficulty: roomConfig.difficulty.toLowerCase(),
        password: roomConfig.password,
      },
      {
        onSuccess: (data) => {
          closeCreateModal();
          navigate(`/session/${data.session._id}`);
        },
      },
    );
  };

  const activeSessions = activeSessionsData?.sessions || [];
  const recentSessions = recentSessionsData?.sessions || [];

  const isUserInSession = (session) => {
    if (!user?.id) return false;

    return session.host?.clerkId === user.id || session.participant?.clerkId === user.id;
  };

  return (
    <AppShell>
      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-8 space-y-8">
        <WelcomeSection onCreateSession={() => setShowCreateModal(true)} />

        <StatsCards
          activeSessionsCount={activeSessions.length}
          recentSessionsCount={recentSessions.length}
          isLoading={loadingActiveSessions || loadingRecentSessions}
        />

        <ActiveSessions
          sessions={activeSessions}
          isLoading={loadingActiveSessions}
          isUserInSession={isUserInSession}
          onCreateSession={() => setShowCreateModal(true)}
        />

        <RecentSessions sessions={recentSessions} isLoading={loadingRecentSessions} />
      </div>

      <CreateSessionModal
        isOpen={showCreateModal}
        onClose={closeCreateModal}
        roomConfig={roomConfig}
        setRoomConfig={setRoomConfig}
        onCreateRoom={handleCreateRoom}
        isCreating={createSessionMutation.isPending}
      />
    </AppShell>
  );
}

export default DashboardPage;
