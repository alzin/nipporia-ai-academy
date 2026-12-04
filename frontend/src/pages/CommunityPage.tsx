import React, { useEffect, useRef, useState } from "react";
import { Container, Typography } from "@mui/material";
import { useSelector } from "react-redux";
import { RootState } from "../store/store";
import { PostInput } from "../components/community/PostInput";
import { JoinPrompt } from "../components/community/JoinPrompt";
import { useCommunityAccess } from "../hooks/useCommunityAccess";
import { CommunityTabs } from "../components/community/CommunityTabs";
import { PostsTab } from "../components/community/PostsTab";
import { AnnouncementsTab } from "../components/community/AnnouncementsTab";
import { FeedbackTab } from "../components/community/FeedbackTab";
import { ErrorHandler } from "../components/community/ErrorHandler";
import { useCommunityTabs } from "../hooks/useCommunityTabs";
import { useCommunityData } from "../hooks/useCommunityData";
import { useCommunityActions } from "../hooks/useCommunityActions";
import { useSnackbar } from "../hooks/useSnackbar";

const itemLabel = (tab: number) =>
  tab === 0 ? "お知らせ" : tab === 1 ? "投稿" : "フィードバック";

export const CommunityPage: React.FC = () => {
  // Custom hooks
  const { tabValue: requestedTab, handleTabChange } = useCommunityTabs();
  const { canWrite, isGuest } = useCommunityAccess();
  // Feedback needs login to read; guests see announcements and posts only
  const tabValue = isGuest && requestedTab === 2 ? 1 : requestedTab;
  const { postsData, announcementsData, feedbackData, loadMore, resetData } =
    useCommunityData();
  const { handleToggleLike, handleEditItem, handleDeleteItem } =
    useCommunityActions();
  const { snackbar, showSnackbar, closeSnackbar, handleErrorEffect } =
    useSnackbar();

  // Get current user info
  const currentUserId = useSelector((state: RootState) => state.auth.user?.id);
  const userRole = useSelector((state: RootState) => state.auth.user?.role);

  // Highlighted item state for URL sharing
  const [highlightedItemId, setHighlightedItemId] = useState<string | null>(
    null
  );

  // Determine current state based on active tab
  const currentData =
    tabValue === 0
      ? announcementsData
      : tabValue === 1
      ? postsData
      : feedbackData;
  const { loading, loadingMore, hasMore, error, items } = currentData;

  // Handle infinite scroll
  const handleLoadMore = () => {
    loadMore(tabValue);
  };

  // Reset data when changing tabs
  useEffect(() => {
    resetData(tabValue);
  }, [tabValue, resetData]);

  // Shared link (?highlight=<id>): go to the item as soon as its card is on the page.
  // (This used to wait a fixed 1 s after every list change and then scroll smoothly, so a
  // shared link took 1–2 s longer than the load itself, and an older post was never found.)
  const pendingHighlight = useRef(
    new URLSearchParams(window.location.search).get("highlight")
  );
  const extraPagesLoaded = useRef(0);
  const clearHighlightTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    const id = pendingHighlight.current;
    if (!id || loading) return;

    const itemElement =
      document.getElementById(`post-${id}`) ||
      document.getElementById(`announcement-${id}`) ||
      document.getElementById(`feedback-${id}`);

    if (itemElement) {
      pendingHighlight.current = null;
      setHighlightedItemId(id);
      // Jump straight there, like an anchor link; the highlighted border shows where it is.
      itemElement.scrollIntoView({ behavior: "auto", block: "center" });

      clearHighlightTimer.current = setTimeout(() => {
        setHighlightedItemId(null);
        const newParams = new URLSearchParams(window.location.search);
        newParams.delete("highlight");
        const newUrl = newParams.toString()
          ? `${window.location.pathname}?${newParams.toString()}`
          : window.location.pathname;
        window.history.replaceState({}, "", newUrl);
      }, 3000);
      return;
    }

    // Not on the pages loaded so far: load a few more, then give up quietly.
    if (items.length > 0 && hasMore && !loadingMore && extraPagesLoaded.current < 5) {
      extraPagesLoaded.current += 1;
      loadMore(tabValue);
    } else if (items.length > 0 && !hasMore && !loadingMore) {
      pendingHighlight.current = null;
    }
  }, [items, loading, loadingMore, hasMore, loadMore, tabValue]);

  useEffect(() => () => clearTimeout(clearHighlightTimer.current), []);

  // Handle errors with snackbar
  useEffect(() => {
    handleErrorEffect(error);
  }, [error, handleErrorEffect]);

  // Handle edit item with snackbar feedback
  const handleEdit = async (
    itemId: string,
    newContent: string,
    mediaUrls?: string[]
  ) => {
    try {
      await handleEditItem(itemId, newContent, mediaUrls, tabValue);
      showSnackbar(`${itemLabel(tabValue)}を更新しました。`, "success");
    } catch (error: any) {
      showSnackbar(
        typeof error === "string" && error
          ? error
          : `${itemLabel(tabValue)}を更新できませんでした。もう一度お試しください。`,
        "error"
      );
    }
  };

  // Handle delete item with snackbar feedback
  const handleDelete = async (itemId: string) => {
    try {
      await handleDeleteItem(itemId, tabValue);
      showSnackbar(`${itemLabel(tabValue)}を削除しました。`, "success");
    } catch (error: any) {
      showSnackbar(
        typeof error === "string" && error
          ? error
          : `${itemLabel(tabValue)}を削除できませんでした。もう一度お試しください。`,
        "error"
      );
    }
  };

  // Handle report item
  const handleReport = async (itemId: string, reason: string) => {
    try {
      showSnackbar("報告を受け付けました。ありがとうございます。", "info");
    } catch (error) {
      console.error("Failed to report item:", error);
      showSnackbar("報告を送れませんでした。もう一度お試しください。", "error");
    }
  };

  return (
    <Container
      maxWidth="md"
      sx={{ py: { xs: 2, sm: 3, md: 4 }, px: { xs: 1.5, sm: 3 } }}
    >
      {/* The navbar already says コミュニティ, so the title is for screen readers and search only. */}
      <Typography
        component="h1"
        sx={{ position: "absolute", width: "1px", height: "1px", p: 0, m: "-1px", overflow: "hidden", clip: "rect(0 0 0 0)", whiteSpace: "nowrap", border: 0 }}
      >
        コミュニティ
      </Typography>

      {/* Error Alert */}
      <ErrorHandler snackbar={snackbar} onClose={closeSnackbar} error={error} />

      {/* Create Post Card (shows for posts and feedback tabs) */}
      {(tabValue === 1 || tabValue === 2) &&
        (canWrite ? <PostInput onShowSnackbar={showSnackbar} /> : !isGuest && <JoinPrompt />)}

      {/* Tabs */}
      <CommunityTabs
        value={tabValue}
        onChange={handleTabChange}
        showFeedback={!isGuest}
        showAnnouncements={tabValue === 0}
      />

      {/* Render appropriate tab content */}
      {tabValue === 0 && (
        <AnnouncementsTab
          announcements={items}
          loading={loading}
          loadingMore={loadingMore}
          hasMore={hasMore}
          currentUserId={currentUserId}
          userRole={userRole}
          highlightedItemId={highlightedItemId}
          onLoadMore={handleLoadMore}
          onToggleLike={(itemId) => handleToggleLike(itemId, tabValue)}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onReport={handleReport}
          onShowSnackbar={showSnackbar}
        />
      )}

      {tabValue === 1 && (
        <PostsTab
          posts={items}
          loading={loading}
          loadingMore={loadingMore}
          hasMore={hasMore}
          currentUserId={currentUserId}
          highlightedItemId={highlightedItemId}
          onLoadMore={handleLoadMore}
          onToggleLike={(itemId) => handleToggleLike(itemId, tabValue)}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onReport={handleReport}
          onShowSnackbar={showSnackbar}
        />
      )}

      {tabValue === 2 && (
        <FeedbackTab
          feedback={items}
          loading={loading}
          loadingMore={loadingMore}
          hasMore={hasMore}
          currentUserId={currentUserId}
          highlightedItemId={highlightedItemId}
          onLoadMore={handleLoadMore}
          onToggleLike={(itemId) => handleToggleLike(itemId, tabValue)}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onReport={handleReport}
          onShowSnackbar={showSnackbar}
        />
      )}

      {/* Snackbar for feedback */}
      <ErrorHandler snackbar={snackbar} onClose={closeSnackbar} />
    </Container>
  );
};
