import type { ReactNode } from "react";
import {
  Box,
  Button,
  Chip,
  Divider,
  Stack,
  Typography,
} from "@mui/material";

import GitHubIcon from "@mui/icons-material/GitHub";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import PsychologyIcon from "@mui/icons-material/Psychology";
import ImageSearchIcon from "@mui/icons-material/ImageSearch";
import AccountTreeIcon from "@mui/icons-material/AccountTree";
import WebIcon from "@mui/icons-material/Web";
import SmartToyIcon from "@mui/icons-material/SmartToy";
import LiquidGlassCard from "./LiquidGlassCard";
import { useContent } from "../content/useContent";
import type { ProjectId } from "../content/types";
import { PORTRAIT_LAYOUT } from "../theme/portrait";

const projectIcons = {
  roboticPushing: <SmartToyIcon />,
  portfolio: <WebIcon />,
  lime: <PsychologyIcon />,
  objectPlacement: <ImageSearchIcon />,
  balancedTrees: <AccountTreeIcon />,
} satisfies Record<ProjectId, ReactNode>;

function ProjectsCard({ disableRipple }: { disableRipple?: boolean }) {
  const { profile, uiText } = useContent();
  return (
    <LiquidGlassCard>
      <Stack spacing={3}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 600 }}>
            {uiText.projects.heading}
          </Typography>

          <Typography color="text.secondary" sx={{ mt: 1, lineHeight: 1.5 }}>
            {uiText.projects.introduction}
          </Typography>
        </Box>

        <Stack divider={<Divider />} spacing={3} sx={{ [PORTRAIT_LAYOUT]: { mt: 2 } }}>
          {profile.projects.map((project) => (
            <Stack component="article" key={project.id} spacing={1.5}>
              <Stack direction="row" spacing={1.25}>
                <Box
                  sx={{
                    color: "primary.main",
                    display: "flex",
                    flexShrink: 0,
                    pt: 0.5,
                    [PORTRAIT_LAYOUT]: {
                      alignItems: "flex-start",
                      pt: 0.375,
                    },
                  }}
                >
                  {projectIcons[project.id]}
                </Box>

                <Box sx={{ [PORTRAIT_LAYOUT]: { minWidth: 0 } }}>
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 700,
                      lineHeight: 1.35,
                      [PORTRAIT_LAYOUT]: {
                        fontSize: "1.0625rem",
                        lineHeight: 1.4,
                        overflowWrap: "anywhere",
                      },
                    }}
                  >
                    {project.title}
                  </Typography>

                  <Typography
                    variant="body2"
                    sx={{ mt: 0.5, color: "#356595", lineHeight: 1.5 }}
                  >
                    {project.type}
                  </Typography>
                </Box>
              </Stack>

              <Typography
                sx={{
                  lineHeight: 1.6,
                  color: "#40536a",
                  [PORTRAIT_LAYOUT]: { fontSize: "0.9375rem", lineHeight: 1.65 },
                }}
              >
                {project.description}
              </Typography>

              <Stack
                direction="row"
                spacing={1}
                useFlexGap
                sx={{ flexWrap: "wrap", [PORTRAIT_LAYOUT]: { gap: 0.75 } }}
              >
                {project.tech.map((item) => (
                  <Chip
                    key={item}
                    label={item}
                    size="small"
                    sx={{
                      fontWeight: 600,
                      borderRadius: 1.5,
                      bgcolor: "rgba(34,108,178,.08)",
                      color: "#294e76",
                      [PORTRAIT_LAYOUT]: {
                        maxWidth: "100%",
                        fontSize: "0.75rem",
                        "& .MuiChip-label": { whiteSpace: "normal" },
                      },
                    }}
                  />
                ))}
              </Stack>

              <Button
                disableRipple={disableRipple}
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                startIcon={<GitHubIcon />}
                endIcon={<OpenInNewIcon />}
                sx={{
                  alignSelf: "flex-start",
                  textTransform: "none",
                  fontWeight: 600,
                  px: 0.5,
                  [PORTRAIT_LAYOUT]: { minHeight: 44 },
                }}
              >
                {uiText.projects.viewOnGitHub}
              </Button>
            </Stack>
          ))}
        </Stack>
      </Stack>
    </LiquidGlassCard>
  );
}

export default ProjectsCard;
