import React from "react";
import { Card, CardContent, Skeleton, Stack, Box } from "@mui/material";

/**
 * Grey stand-ins shaped like post cards, shown while the first page loads. They sit where the
 * posts will appear, so nothing jumps when the posts arrive (a lone spinner near the top did).
 */
export const PostSkeletons: React.FC<{ count?: number }> = ({ count = 2 }) => (
  <Box role="status" aria-label="読み込み中…">
    {Array.from({ length: count }).map((_, i) => (
      <Card key={i} sx={{ mb: 3 }} aria-hidden>
        <CardContent>
          <Stack direction="row" spacing={{ xs: 1.5, sm: 2 }} alignItems="center" mb={2}>
            <Skeleton variant="circular" sx={{ width: { xs: 40, sm: 44 }, height: { xs: 40, sm: 44 }, flexShrink: 0 }} />
            <Box sx={{ flexGrow: 1 }}>
              <Skeleton width="35%" height={22} />
              <Skeleton width="50%" height={18} />
            </Box>
          </Stack>
          <Skeleton width="70%" />
          <Skeleton width="95%" />
          <Skeleton width="85%" sx={{ mb: 2 }} />
          {i === 0 && <Skeleton variant="rounded" sx={{ width: "100%", height: { xs: 180, sm: 280 }, borderRadius: 2.5 }} />}
        </CardContent>
        <Stack direction="row" spacing={2} sx={{ px: { xs: 2, sm: 3 }, pb: 2 }}>
          <Skeleton width={72} height={28} />
          <Skeleton width={88} height={28} />
          <Skeleton width={56} height={28} />
        </Stack>
      </Card>
    ))}
  </Box>
);

export default PostSkeletons;
