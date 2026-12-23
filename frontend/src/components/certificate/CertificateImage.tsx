import React, { useEffect, useRef } from "react";
import { Box } from "@mui/material";
import { colors } from "../../theme/theme";
import { Certificate } from "../../services/certificateService";
import {
  CERTIFICATE_HEIGHT,
  CERTIFICATE_WIDTH,
  drawCertificate,
  formatIssuedDate,
} from "../../utils/certificateImage";

interface CertificateImageProps {
  certificate: Certificate;
  canvasRef?: React.RefObject<HTMLCanvasElement | null>;
}

export const CertificateImage: React.FC<CertificateImageProps> = ({ certificate, canvasRef }) => {
  const ownRef = useRef<HTMLCanvasElement>(null);
  const ref = canvasRef ?? ownRef;

  useEffect(() => {
    if (ref.current) drawCertificate(ref.current, certificate);
  }, [certificate, ref]);

  return (
    <Box
      component="canvas"
      ref={ref}
      width={CERTIFICATE_WIDTH}
      height={CERTIFICATE_HEIGHT}
      role="img"
      aria-label={`修了証。${certificate.recipientName} 様。「${certificate.courseTitle}」全${
        certificate.lessonCount
      }回を修了。${formatIssuedDate(certificate.issuedAt)}`}
      sx={{ display: "block", width: "100%", height: "auto", border: `1px solid ${colors.lineStrong}` }}
    />
  );
};
