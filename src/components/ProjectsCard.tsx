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
import PortfolioCard from "./PortfolioCard";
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
    <PortfolioCard>
      <Stack spacing={3}>
        <Box>
          <Typography variant="h4" component="h2">
            {uiText.projects.heading}
          </Typography>

          <Typography color="textSecondary" sx={{ mt: 1 }}>
            {uiText.projects.introduction}
          </Typography>
        </Box>

        <Divider />
        <Stack divider={<Divider />} spacing={2.5}>
          {profile.projects.map((project) => (
            <Stack component="article" key={project.id} spacing={1.5}>
              <Stack direction="row" spacing={1.25}>
                <Box sx={{ display: "flex", color: "primary.main", pt: 0.25, "& svg": { fontSize: 21 } }}>
                  {projectIcons[project.id]}
                </Box>
                <Box sx={{ minWidth: 0 }}>
                  <Typography variant="h6" component="h3" sx={{ overflowWrap: "anywhere" }}>
                    {project.title}
                  </Typography>
                  <Typography variant="body2" color="textSecondary" sx={{ mt: 0.375 }}>
                    {project.type}
                  </Typography>
                </Box>
              </Stack>

              <Typography color="textSecondary">
                {project.description}
              </Typography>

              <Stack direction="row" spacing={0.75} useFlexGap sx={{ flexWrap: "wrap" }}>
                {project.tech.map((item) => (
                  <Chip key={item} label={item} />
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
                  fontWeight: 700,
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
    </PortfolioCard>
  );
}

export default ProjectsCard;
