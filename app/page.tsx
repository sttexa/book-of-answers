"use client";

import { Box, Container, Stack, Typography } from "@mui/material";
import { AnswerCard } from "@/components/answer-card";

export default function HomePage() {
  return (
    <Box
      component="main"
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        py: { xs: 6, md: 10 },
      }}
    >
      <Container maxWidth="sm">
        <Stack spacing={3.5}>
          <Stack spacing={1.5}>
            <Typography
              variant="overline"
              sx={{ color: "primary.light", letterSpacing: "0.28em", opacity: 0.85 }}
            >
              BOOK OF ANSWERS
            </Typography>
            <Typography variant="h1">答案之书</Typography>
            <Typography variant="body1" color="text.secondary" sx={{ maxWidth: "28rem" }}>
              默念你的问题，然后翻开这一页。
            </Typography>
          </Stack>

          <Box>
            <AnswerCard />
          </Box>
        </Stack>
      </Container>
    </Box>
  );
}
