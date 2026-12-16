import type { ReactNode } from "react";
import { Box, Chip, Divider, Stack, Typography } from "@mui/material";

import StorageIcon from "@mui/icons-material/Storage";
import DnsIcon from "@mui/icons-material/Dns";
import PsychologyIcon from "@mui/icons-material/Psychology";
import TerminalIcon from "@mui/icons-material/Terminal";
import BuildIcon from "@mui/icons-material/Build";
import WebIcon from "@mui/icons-material/Web";
import PortfolioCard from "./PortfolioCard";
import { useContent } from "../content/useContent";
import type { SkillGroupId } from "../content/types";

const skillIcons = {
  frontend: <WebIcon />,
  backend: <DnsIcon />,
  databases: <StorageIcon />,
  machineLearning: <PsychologyIcon />,
  foundations: <TerminalIcon />,
  tools: <BuildIcon />,
} satisfies Record<SkillGroupId, ReactNode>;

export default function SkillsCard() {
  const { profile, uiText } = useContent();

  return (
    <PortfolioCard>
      <Typography variant="h4" component="h2">{uiText.skills.heading}</Typography>
      <Typography color="textSecondary" sx={{ mt: 1 }}>{uiText.skills.introduction}</Typography>
      <Divider sx={{ my: 3 }} />
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "minmax(0, 1fr)", sm: "repeat(2, minmax(0, 1fr))" },
          gap: 1.75,
        }}
      >
        {profile.skillGroups.map((group) => (
          <Box
            key={group.id}
            sx={{
              border: 1,
              borderColor: "divider",
              borderRadius: "12px",
              p: 1.75,
            }}
          >
            <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
              <Box sx={{ color: "primary.main", display: "flex", "& svg": { fontSize: 20 } }}>
                {skillIcons[group.id]}
              </Box>
              <Typography variant="h6" component="h3" sx={{ fontSize: "1.0625rem" }}>
                {group.title}
              </Typography>
            </Stack>
            <Stack direction="row" spacing={0.75} useFlexGap sx={{ mt: 1.25, flexWrap: "wrap" }}>
              {group.skills.map((skill) => (
                <Chip key={skill} label={skill} />
              ))}
            </Stack>
          </Box>
        ))}
      </Box>
    </PortfolioCard>
  );
}
