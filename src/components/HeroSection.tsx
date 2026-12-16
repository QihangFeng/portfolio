import { useState, type ComponentType } from "react";
import {
  Box,
  Button,
  Container,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";

import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import YouTubeIcon from "@mui/icons-material/YouTube";

import AboutCard from "./AboutCard";
import SkillsCard from "./SkillsCard";
import ProjectsCard from "./ProjectsCard";
import ContactCard from "./ContactCard";
import CardFlipTransition from "./CardFlipTransition";
import ParticleFlowGroup from "./ParticleFlowGroup";
import { useContent } from "../content/useContent";
import type { CardPanelId, NavigationProps } from "../types/navigation";
import { PORTRAIT_LAYOUT } from "../theme/portrait";

const panelComponents = {
  about: AboutCard,
  skills: SkillsCard,
  projects: ProjectsCard,
  contact: ContactCard,
} satisfies Record<CardPanelId, ComponentType>;

function renderPanel(panel: CardPanelId, disableRipple: boolean) {
  const Panel = panelComponents[panel];
  return <Panel disableRipple={disableRipple} />;
}

interface HeroSectionProps extends NavigationProps {
  instant: boolean;
  layoutVersion: string;
}

function HeroSection({ activePanel, setActivePanel, instant, layoutVersion }: HeroSectionProps) {
  const { language, profile, uiText } = useContent();
  const hasActivePanel = activePanel !== "home";
  const [hasPanelInLayout, setHasPanelInLayout] = useState(hasActivePanel);

  if (instant && hasPanelInLayout !== hasActivePanel) {
    setHasPanelInLayout(hasActivePanel);
  }

  function handleMainButtonClick() {
    if (!hasActivePanel) {
      setActivePanel("about");
    } else if (activePanel === "about") {
      setActivePanel("skills");
    } else if (activePanel === "skills") {
      setActivePanel("projects");
    } else if (activePanel === "projects") {
      setActivePanel("contact");
    } else {
      setActivePanel("about");
    }
  }

  return (
    <Box
      id="home"
      component="section"
      sx={{
        width: "100%",
        py: "clamp(24px, 4vh, 48px)",
        overflowX: "clip",
        [PORTRAIT_LAYOUT]: {
          py: hasPanelInLayout ? 2.5 : { xs: 4, sm: 6 },
          "@media (max-height: 500px)": { py: 2 },
          overflowX: "clip",
          overflowY: "visible",
        },
      }}
    >
      <Container maxWidth="lg" sx={{
        px: { md: 4, lg: 3 },
        [PORTRAIT_LAYOUT]: {
          maxWidth: 760,
          px: { xs: hasPanelInLayout ? 1.75 : 2.5, sm: 3 },
        },
      }}>
        <Box
          sx={{
            position: "relative",
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: hasPanelInLayout ? "1fr 1.2fr" : "1fr",
            },
            gap: { xs: 4, md: 5, lg: 7 },
            alignItems: "center",
            [PORTRAIT_LAYOUT]: {
              gridTemplateColumns: "minmax(0, 1fr)",
              gap: 0,
              alignItems: "start",
            },
          }}
        >
          <ParticleFlowGroup
            contentVersion={`${language}:${layoutVersion}`}
            disabled={instant}
            transitionKey={hasPanelInLayout}
            direction={hasPanelInLayout ? -1 : 1}
            sx={{
              maxWidth: hasPanelInLayout ? 680 : 760,
              color: "text.primary",
              mx: hasPanelInLayout ? 0 : "auto",
              transform: hasPanelInLayout
                ? "translateX(-10px)"
                : "translateX(0)",
              [PORTRAIT_LAYOUT]: {
                display: hasPanelInLayout ? "none" : "block",
                width: "100%",
                maxWidth: "none",
                mx: 0,
                transform: "none",
              },
            }}
          >
            <Typography
              variant="overline"
              sx={{
                color: "primary.main",
                fontWeight: 700,
                letterSpacing: 1.35,
                lineHeight: 1.6,
                display: "block",
                [PORTRAIT_LAYOUT]: {
                  fontSize: "0.625rem",
                  lineHeight: 1.8,
                  letterSpacing: 1,
                  textWrap: "balance",
                },
              }}
            >
              {uiText.hero.eyebrow}
            </Typography>

            <Typography
              variant="h2"
              component="h1"
              sx={{
                mt: 1.5,
                fontWeight: 700,
                letterSpacing: "-0.035em",
                lineHeight: 1.1,
                fontSize: {
                  xs: "2.6rem",
                  md: hasPanelInLayout ? "clamp(2.4rem, 4.15vw, 3.2rem)" : "4rem",
                },
                [PORTRAIT_LAYOUT]: {
                  fontSize: "clamp(2rem, 8.5vw, 3rem)",
                  lineHeight: 1.15,
                  letterSpacing: "-0.025em",
                },
              }}
            >
              {profile.hero.greeting}
            </Typography>

            <Typography
              variant="body1"
              sx={{
                mt: 2,
                color: "#334155",
                fontSize: hasPanelInLayout ? "clamp(1.125rem, 1.85vw, 1.5rem)" : "1.5rem",
                lineHeight: 1.5,
                [PORTRAIT_LAYOUT]: {
                  mt: 2.5,
                  fontSize: { xs: "1.0625rem", sm: "1.25rem" },
                  lineHeight: 1.65,
                },
              }}
            >
              {profile.hero.headline}
            </Typography>

            <Typography
              variant="body1"
              sx={{
                mt: 2,
                color: "text.secondary",
                lineHeight: 1.8,
                [PORTRAIT_LAYOUT]: {
                  mt: 2,
                  fontSize: "0.9375rem",
                  lineHeight: 1.75,
                },
              }}
            >
              {profile.hero.summary}
            </Typography>

            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={{ xs: 2, sm: 3 }}
              sx={{ mt: 4, alignItems: "center", [PORTRAIT_LAYOUT]: { mt: 3 } }}
            >
              <Button
                variant="contained"
                size="large"
                disableRipple={instant}
                onClick={handleMainButtonClick}
                endIcon={<ArrowForwardIcon />}
                sx={{
                  minHeight: 46,
                  fontWeight: 700,
                  borderRadius: 2,
                  px: 3,
                  width: { xs: "100%", sm: "fit-content" },
                  [PORTRAIT_LAYOUT]: { minHeight: 48 },
                }}
              >
                {hasPanelInLayout ? uiText.hero.next : uiText.hero.start}
              </Button>
              <Stack
                direction="row"
                spacing={0.5}
                sx={{
                  alignItems: "center",
                  position: "relative",
                  pl: { sm: 2 },
                  "&::before": {
                    content: '""',
                    display: { xs: "none", sm: "block" },
                    position: "absolute",
                    left: 0,
                    height: 24,
                    borderLeft: "1px solid",
                    borderColor: "divider",
                  },
                  "& .MuiIconButton-root": {
                    color: "text.secondary",
                    width: 44,
                    height: 44,
                    "&:hover": { color: "primary.main" },
                  },
                  "& .MuiSvgIcon-root": { fontSize: 27 },
                }}
              >
                <IconButton
                  disableRipple={instant}
                  href={profile.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={uiText.social.linkedin}
                >
                  <LinkedInIcon />
                </IconButton>

                <IconButton
                  disableRipple={instant}
                  href={profile.socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={uiText.social.github}
                >
                  <GitHubIcon />
                </IconButton>

                <IconButton
                  disableRipple={instant}
                  href={profile.socialLinks.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={uiText.social.youtube}
                >
                  <YouTubeIcon />
                </IconButton>
              </Stack>
            </Stack>
          </ParticleFlowGroup>

          <CardFlipTransition
            activePanel={activePanel}
            onPresenceChange={setHasPanelInLayout}
            renderPanel={(panel) => renderPanel(panel, instant)}
            layoutVersion={layoutVersion}
            instant={instant}
          />
        </Box>
      </Container>
    </Box>
  );
}

export default HeroSection;
