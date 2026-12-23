import { colors, fontFamily, brandFontFamily } from "../theme/theme";
import { Certificate } from "../services/certificateService";

export const CERTIFICATE_WIDTH = 2000;
export const CERTIFICATE_HEIGHT = 1414;

export const formatIssuedDate = (value: string) =>
  new Intl.DateTimeFormat("ja-JP", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "Asia/Tokyo",
  }).format(new Date(value));

const drawMark = (ctx: CanvasRenderingContext2D, x: number, y: number, size: number) => {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size / 64, size / 64);
  ctx.fillStyle = colors.navy;
  ctx.beginPath();
  ctx.roundRect(0, 0, 64, 64, 14);
  ctx.fill();
  ctx.strokeStyle = "#fff";
  ctx.lineWidth = 8;
  ctx.lineCap = "round";
  ctx.stroke(new Path2D("M16.5 49V15.5M16.5 30.5a15.5 15.5 0 0 1 31 0V49"));
  ctx.fillStyle = colors.yellow;
  ctx.fill(
    new Path2D(
      "M27.2 32.1v13.8a1.6 1.6 0 0 0 2.4 1.4l10.9-6.9a1.6 1.6 0 0 0 0-2.8l-10.9-6.9a1.6 1.6 0 0 0-2.4 1.4z",
    ),
  );
  ctx.restore();
};

const fitText = (
  ctx: CanvasRenderingContext2D,
  text: string,
  weight: number,
  size: number,
  maxWidth: number,
  family = fontFamily,
) => {
  let current = size;
  do {
    ctx.font = `${weight} ${current}px ${family}`;
    current -= 2;
  } while (ctx.measureText(text).width > maxWidth && current > 24);
};

export const drawCertificate = async (canvas: HTMLCanvasElement, certificate: Certificate) => {
  const text = `修了証全回のレッスンを修了したことを証します発行日番号様${certificate.recipientName}${certificate.courseTitle}`;
  await Promise.all([
    document.fonts.load(`700 60px "Noto Sans JP"`, text),
    document.fonts.load(`900 60px "Noto Sans JP"`, text),
    document.fonts.load(`500 60px "Noto Sans JP"`, text),
    document.fonts.load(`800 60px "Montserrat"`),
  ]).catch(() => undefined);

  canvas.width = CERTIFICATE_WIDTH;
  canvas.height = CERTIFICATE_HEIGHT;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const center = CERTIFICATE_WIDTH / 2;

  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, 0, CERTIFICATE_WIDTH, CERTIFICATE_HEIGHT);
  ctx.strokeStyle = colors.navy;
  ctx.lineWidth = 14;
  ctx.strokeRect(50, 50, CERTIFICATE_WIDTH - 100, CERTIFICATE_HEIGHT - 100);
  ctx.strokeStyle = colors.yellow;
  ctx.lineWidth = 5;
  ctx.strokeRect(78, 78, CERTIFICATE_WIDTH - 156, CERTIFICATE_HEIGHT - 156);

  ctx.textBaseline = "alphabetic";
  ctx.font = `800 46px ${brandFontFamily}`;
  const brand = "Nipporia AI Academy";
  const brandWidth = ctx.measureText(brand).width;
  const brandLeft = center - (brandWidth + 96) / 2;
  drawMark(ctx, brandLeft, 150, 74);
  ctx.fillStyle = colors.navy;
  ctx.textAlign = "left";
  ctx.fillText(brand, brandLeft + 96, 204);

  ctx.textAlign = "center";
  ctx.font = `900 124px ${fontFamily}`;
  ctx.fillText("修 了 証", center, 418);
  ctx.fillStyle = colors.yellow;
  ctx.fillRect(center - 70, 460, 140, 10);

  ctx.fillStyle = colors.ink;
  fitText(ctx, `${certificate.recipientName} 様`, 700, 92, 1500);
  ctx.fillText(`${certificate.recipientName} 様`, center, 640);
  ctx.strokeStyle = colors.lineStrong;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(center - 620, 684);
  ctx.lineTo(center + 620, 684);
  ctx.stroke();

  ctx.fillStyle = colors.navy;
  fitText(ctx, `「${certificate.courseTitle}」`, 900, 66, 1640);
  ctx.fillText(`「${certificate.courseTitle}」`, center, 830);
  ctx.fillStyle = colors.body;
  ctx.font = `500 44px ${fontFamily}`;
  ctx.fillText(`全${certificate.lessonCount}回のレッスンを修了したことを証します。`, center, 930);

  ctx.fillStyle = colors.ink;
  ctx.font = `700 42px ${fontFamily}`;
  ctx.fillText(formatIssuedDate(certificate.issuedAt), center, 1070);
  ctx.font = `700 42px ${fontFamily}`;
  ctx.fillText("Nipporia（ニッポリア）", center, 1136);

  ctx.fillStyle = colors.muted;
  ctx.font = `500 30px ${fontFamily}`;
  ctx.fillText(`修了証番号 ${certificate.id}`, center, 1250);
  ctx.fillText(`academy.nipporia.com/certificate/${certificate.id}`, center, 1294);
};
