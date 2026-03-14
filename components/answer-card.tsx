"use client";

import { useEffect, useState } from "react";
import AutoAwesomeRounded from "@mui/icons-material/AutoAwesomeRounded";
import AutorenewRounded from "@mui/icons-material/AutorenewRounded";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Stack,
  Typography,
} from "@mui/material";
import { alpha, keyframes } from "@mui/material/styles";

type AnswerResponse = {
  answer: string;
};

const flipIn = keyframes`
  0% {
    opacity: 0.84;
    transform: perspective(1200px) rotateY(0deg) scale(1);
  }
  32% {
    opacity: 0.68;
    transform: perspective(1200px) rotateY(-16deg) scale(0.988);
  }
  58% {
    opacity: 0.92;
    transform: perspective(1200px) rotateY(10deg) scale(0.994);
  }
  100% {
    opacity: 1;
    transform: perspective(1200px) rotateY(0deg) scale(1);
  }
`;

const buttonGlow = keyframes`
  0% {
    opacity: 0.28;
    transform: scale(0.98);
  }
  50% {
    opacity: 0.5;
    transform: scale(1.02);
  }
  100% {
    opacity: 0.28;
    transform: scale(0.98);
  }
`;

const buttonShimmer = keyframes`
  0% {
    transform: translateX(-170%) skewX(-18deg);
  }
  100% {
    transform: translateX(220%) skewX(-18deg);
  }
`;

const iconSpin = keyframes`
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
`;

export function AnswerCard() {
  const [data, setData] = useState<AnswerResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isFlipping, setIsFlipping] = useState(false);

  async function fetchAnswer() {
    setIsLoading(true);
    setError(null);
    setIsFlipping(true);

    try {
      const response = await fetch("/api/answer", {
        cache: "no-store",
      });

      if (!response.ok) {
        throw new Error("请求失败");
      }

      const payload = (await response.json()) as AnswerResponse;
      setData(payload);
    } catch (fetchError) {
      setError(
        fetchError instanceof Error ? fetchError.message : "暂时无法取得答案，请稍后再试。",
      );
    } finally {
      setIsLoading(false);
      window.setTimeout(() => {
        setIsFlipping(false);
      }, 700);
    }
  }

  useEffect(() => {
    void fetchAnswer();
  }, []);

  return (
    <Card
      elevation={0}
      sx={(theme) => ({
        position: "relative",
        overflow: "visible",
        borderRadius: 6,
        border: `1px solid ${alpha(theme.palette.common.white, 0.1)}`,
        background: `linear-gradient(180deg, ${alpha(theme.palette.background.paper, 0.92)}, ${alpha(theme.palette.background.paper, 0.78)})`,
        boxShadow: `0 28px 60px ${alpha(theme.palette.common.black, 0.28)}`,
        backdropFilter: "blur(18px)",
        "&::before": {
          content: '""',
          position: "absolute",
          inset: -1,
          borderRadius: "inherit",
          padding: "1px",
          background: `linear-gradient(135deg, ${alpha(theme.palette.primary.light, 0.4)}, ${alpha(theme.palette.common.white, 0.08)})`,
          WebkitMask:
            "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "xor",
          pointerEvents: "none",
        },
      })}
    >
      <CardContent sx={{ p: { xs: 3, md: 4 } }}>
        <Stack spacing={3}>
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={2}
            alignItems={{ xs: "stretch", sm: "center" }}
            justifyContent="center"
            sx={{
              width: "100%",
              maxWidth: 440,
              mx: "auto",
            }}
          >
            <Chip
              icon={<AutoAwesomeRounded />}
              label="静心之后，再翻一页"
              variant="outlined"
              sx={(theme) => ({
                height: 44,
                borderRadius: 3.5,
                px: 0.75,
                bgcolor: "rgba(255,255,255,0.03)",
                borderColor: alpha(theme.palette.common.white, 0.12),
                justifyContent: "center",
                "& .MuiChip-icon": { color: "primary.light" },
                "& .MuiChip-label": {
                  px: 1.25,
                },
              })}
            />
            <Box
              sx={{
                display: "flex",
                justifyContent: { xs: "center", sm: "center" },
                width: { xs: "100%", sm: "auto" },
              }}
            >
              <Button
                variant="contained"
                size="large"
                onClick={fetchAnswer}
                disabled={isLoading}
                startIcon={<AutorenewRounded />}
                sx={(theme) => ({
                  minWidth: 156,
                  height: 44,
                  px: 3,
                  borderRadius: 3.5,
                  position: "relative",
                  overflow: "hidden",
                  justifyContent: "center",
                  background: `linear-gradient(180deg, ${alpha("#26354a", 0.96)}, ${alpha("#131c2c", 0.98)})`,
                  color: "#fffdf8",
                  boxShadow: `0 12px 28px ${alpha("#060b14", 0.42)}`,
                  border: `1px solid ${alpha(theme.palette.primary.light, 0.16)}`,
                  transition:
                    "transform 220ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 220ms ease, background 220ms ease",
                  "&::before": {
                    content: '""',
                    position: "absolute",
                    inset: -1,
                    borderRadius: "inherit",
                    background: `radial-gradient(circle at 30% 20%, ${alpha(theme.palette.primary.light, 0.34)}, transparent 42%)`,
                    animation: `${buttonGlow} 3.2s ease-in-out infinite`,
                    pointerEvents: "none",
                  },
                  "&::after": {
                    content: '""',
                    position: "absolute",
                    top: -8,
                    bottom: -8,
                    width: "34%",
                    background: `linear-gradient(90deg, transparent, ${alpha("#ffffff", 0.28)}, transparent)`,
                    animation: `${buttonShimmer} 2.8s ease-in-out infinite`,
                    pointerEvents: "none",
                  },
                  "& .MuiButton-startIcon": {
                    position: "relative",
                    zIndex: 1,
                  },
                  "& .MuiButton-startIcon svg": isLoading
                    ? {
                        animation: `${iconSpin} 850ms linear infinite`,
                      }
                    : undefined,
                  "& .MuiButton-startIcon + *": {
                    position: "relative",
                    zIndex: 1,
                  },
                  "&:hover": {
                    boxShadow: `0 16px 34px ${alpha("#060b14", 0.5)}`,
                    transform: "translateY(-1px)",
                    background: `linear-gradient(180deg, ${alpha("#30435d", 0.98)}, ${alpha("#182338", 1)})`,
                  },
                  "&:active": {
                    transform: "translateY(1px) scale(0.985)",
                    boxShadow: `0 8px 18px ${alpha("#060b14", 0.38)}`,
                  },
                  "&.Mui-disabled": {
                    color: alpha("#fffdf8", 0.82),
                    background: `linear-gradient(180deg, ${alpha("#233044", 0.8)}, ${alpha("#141d2d", 0.88)})`,
                  },
                })}
              >
                {isLoading ? "翻页中..." : "抽取答案"}
              </Button>
            </Box>
          </Stack>

          <Box
            aria-live="polite"
            sx={(theme) => ({
              position: "relative",
              minHeight: 260,
              borderRadius: 5,
              overflow: "hidden",
              border: `1px solid ${alpha(theme.palette.primary.light, 0.14)}`,
              background:
                "linear-gradient(180deg, rgba(30,34,44,0.98), rgba(18,22,31,0.98))",
              color: "#f1e8d8",
              boxShadow: `inset 0 1px 0 ${alpha(theme.palette.common.white, 0.08)}, inset 0 -18px 30px ${alpha("#05070d", 0.38)}, 0 18px 36px ${alpha(theme.palette.common.black, 0.2)}`,
              animation: isFlipping ? `${flipIn} 720ms cubic-bezier(0.22, 1, 0.36, 1)` : "none",
              "&::before": {
                content: '""',
                position: "absolute",
                inset: 0,
                background:
                  "radial-gradient(circle at 20% 18%, rgba(216,173,107,0.12), transparent 26%), radial-gradient(circle at 82% 16%, rgba(112,145,191,0.1), transparent 24%), linear-gradient(90deg, rgba(216,173,107,0.16), transparent 10%), repeating-linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.02) 1px, transparent 1px, transparent 34px)",
                pointerEvents: "none",
              },
              "&::after": {
                content: '""',
                position: "absolute",
                top: 0,
                bottom: 0,
                right: 0,
                width: 16,
                background:
                  "linear-gradient(90deg, rgba(216,173,107,0.06), rgba(0,0,0,0.24))",
                boxShadow: "inset 2px 0 6px rgba(0,0,0,0.18)",
                pointerEvents: "none",
              },
            })}
          >
            <Box
              sx={{
                position: "absolute",
                inset: 12,
                borderRadius: 4,
                border: `1px solid ${alpha("#f2d7ab", 0.08)}`,
                boxShadow: `inset 0 0 0 1px ${alpha("#ffffff", 0.02)}`,
                pointerEvents: "none",
              }}
            />
            <Box
              sx={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(105deg, transparent 0%, rgba(255,255,255,0.12) 48%, transparent 62%)",
                transform: isFlipping ? "translateX(140%) skewX(-18deg)" : "translateX(-140%) skewX(-18deg)",
                transition: "transform 720ms ease-out",
                pointerEvents: "none",
              }}
            />
            <Stack
              justifyContent="center"
              sx={{
                position: "relative",
                zIndex: 1,
                minHeight: "100%",
                px: { xs: 3, md: 4 },
                py: { xs: 4, md: 5 },
              }}
            >
              {data ? (
                <Typography
                  sx={{
                    fontSize: { xs: "1.7rem", md: "2.15rem" },
                    lineHeight: 1.45,
                    letterSpacing: "0.01em",
                    color: "#f5ecde",
                    textShadow: "0 1px 0 rgba(255,255,255,0.04), 0 10px 26px rgba(0,0,0,0.22)",
                    textWrap: "balance",
                  }}
                >
                  {data.answer}
                </Typography>
              ) : (
                <Typography sx={{ color: alpha("#f5ecde", 0.7) }}>
                  准备好之后，答案会在这里出现。
                </Typography>
              )}
            </Stack>
          </Box>

          {error ? <Alert severity="error">{error}</Alert> : null}
        </Stack>
      </CardContent>
    </Card>
  );
}
