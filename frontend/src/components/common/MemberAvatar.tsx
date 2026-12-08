import React from "react";
import { Avatar, SxProps, Theme } from "@mui/material";

interface MemberAvatarProps {
  name?: string | null;
  src?: string | null;
  size?: number | { xs: number; sm: number };
  sx?: SxProps<Theme>;
}

export const MemberAvatar: React.FC<MemberAvatarProps> = ({ name, src, size = 40, sx }) => (
  <Avatar
    src={src || undefined}
    alt=""
    imgProps={{ loading: "lazy", referrerPolicy: "no-referrer" }}
    sx={[{ width: size, height: size, flexShrink: 0 }, ...(Array.isArray(sx) ? sx : [sx])]}
  >
    {name?.[0] || "?"}
  </Avatar>
);
