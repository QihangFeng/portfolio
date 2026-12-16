import type { ReactNode } from "react";
import { Box, Chip, Divider, Stack, Typography } from "@mui/material";

import StorageIcon from "@mui/icons-material/Storage";
import DnsIcon from "@mui/icons-material/Dns";
import PsychologyIcon from "@mui/icons-material/Psychology";
import TerminalIcon from "@mui/icons-material/Terminal";
import BuildIcon from "@mui/icons-material/Build";
import WebIcon from "@mui/icons-material/Web";
import LiquidGlassCard from "./LiquidGlassCard";
import { useContent } from "../content/useContent";
import type { SkillGroupId } from "../content/types";
import { PORTRAIT_LAYOUT } from "../theme/portrait";

const skillIcons = {
  frontend: <WebIcon />,
  backend: <DnsIcon />,
  databases: <StorageIcon />,
  machineLearning: <PsychologyIcon />,
  foundations: <TerminalIcon />,
  tools: <BuildIcon />,
} satisfies Record<SkillGroupId, ReactNode>;

function SkillsCard() {
  const { profile, uiText } = useContent();
  return (
    <LiquidGlassCard
      sx={{
        [PORTRAIT_LAYOUT]: {
          "& .MuiTypography-h6": { fontSize: "1.05rem", lineHeight: 1.4 },
        },
      }}
    >
      <Stack spacing={3}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 600 }}>
            {uiText.skills.heading}
          </Typography>

          <Typography color="text.secondary" sx={{ mt: 1, lineHeight: 1.5 }}>
            {uiText.skills.introduction}
          </Typography>
        </Box>

        <Divider />

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "repeat(2, minmax(0, 1fr))" },
            gap: 1.5,
            alignItems: "stretch",
            [PORTRAIT_LAYOUT]: {
              gridTemplateColumns: {
                xs: "minmax(0, 1fr)",
                sm: "repeat(2, minmax(0, 1fr))",
              },
              gap: 1.5,
            },
          }}
        >
          {profile.skillGroups.map((group) => (
            <Box
              key={group.title}
              sx={{
                p: 2,
                minWidth: 0,
                borderRadius: 3,
                backgroundColor: "rgba(255,255,255,.64)",
                border: "1px solid rgba(78,118,161,.13)",
                [PORTRAIT_LAYOUT]: { p: 1.5 },
              }}
            >
              <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                <Box
                  sx={{
                    color: "primary.main",
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  {skillIcons[group.id]}
                </Box>

                <Typography variant="h6" sx={{ fontSize: "1.0625rem", fontWeight: 700, lineHeight: 1.4 }}>
                  {group.title}
                </Typography>
              </Stack>

              <Stack
                direction="row"
                spacing={1}
                useFlexGap
                sx={{
                  mt: 1.5,
                  flexWrap: "wrap",
                  [PORTRAIT_LAYOUT]: { mt: 1.5, gap: 0.75 },
                }}
              >
                {group.skills.map((skill) => (
                  <Chip
                    key={skill}
                    label={skill}
                    sx={{
                      fontSize: "0.8125rem",
                      fontWeight: 600,
                      color: "#294e76",
                      bgcolor: "rgba(34,108,178,.08)",
                      borderRadius: 1.5,
                      height: 28,
                      "& .MuiChip-label": { px: 1 },
                      [PORTRAIT_LAYOUT]: { fontSize: "0.75rem", height: 28 },
                    }}
                  />
                ))}
              </Stack>
            </Box>
          ))}
        </Box>
      </Stack>
    </LiquidGlassCard>
  );
}

export default SkillsCard;
