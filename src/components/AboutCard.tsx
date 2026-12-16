import { Avatar, Box, Divider, Stack, Typography } from "@mui/material";

import SchoolIcon from "@mui/icons-material/School";
import WorkIcon from "@mui/icons-material/Work";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import PortfolioCard from "./PortfolioCard";
import { useContent } from "../content/useContent";

export default function AboutCard() {
  const { profile, uiText } = useContent();
  const { about } = profile;

  return (
    <PortfolioCard>
      <Stack spacing={3} divider={<Divider />}>
        <Box>
          <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
            <Avatar
              sx={{
                width: { xs: 52, sm: 72 },
                height: { xs: 52, sm: 72 },
                fontSize: { xs: 20, sm: 28 },
                fontWeight: 700,
                bgcolor: "primary.main",
              }}
            >
              {profile.initials}
            </Avatar>
            <Box>
              <Typography variant="h4" component="h2">{profile.name}</Typography>
              <Typography color="textSecondary" sx={{ mt: 0.5 }}>{about.role}</Typography>
            </Box>
          </Stack>
          <Stack direction="row" useFlexGap sx={{ flexWrap: "wrap", columnGap: 2, rowGap: 0.5, mt: 2 }}>
            <Typography variant="body2" color="textSecondary" sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
              <LocationOnIcon sx={{ fontSize: 16 }} />
              {about.location}
            </Typography>
            <Typography variant="body2" color="textSecondary">{about.gpa}</Typography>
            <Typography variant="body2" color="textSecondary">{about.graduation}</Typography>
          </Stack>
        </Box>

        <Stack spacing={2}>
          <Stack direction="row" spacing={1.25} sx={{ alignItems: "center" }}>
            <WorkIcon color="primary" fontSize="small" />
            <Typography variant="h5" component="h3">{uiText.about.experienceHeading}</Typography>
          </Stack>
          {about.experience.map((experience) => (
            <Box key={`${experience.title}-${experience.period}`}>
              <Typography variant="h6" component="h4">{experience.title}</Typography>
              <Typography variant="body2" color="textSecondary" sx={{ mt: 0.5 }}>
                {experience.location} · {experience.period}
              </Typography>
              <Box
                component="ul"
                sx={{
                  mt: 1.5,
                  mb: 0,
                  pl: 2.5,
                  color: "text.secondary",
                  "& li + li": { mt: 0.75 },
                  "& li::marker": { color: "primary.main" },
                }}
              >
                {experience.highlights.map((highlight) => (
                  <Typography component="li" key={highlight}>{highlight}</Typography>
                ))}
              </Box>
            </Box>
          ))}
        </Stack>

        <Stack spacing={2}>
          <Stack direction="row" spacing={1.25} sx={{ alignItems: "center" }}>
            <SchoolIcon color="primary" fontSize="small" />
            <Typography variant="h5" component="h3">{uiText.about.educationHeading}</Typography>
          </Stack>
          {about.education.map((education) => (
            <Box key={`${education.degree}-${education.period}`}>
              <Typography variant="h6" component="h4">{education.degree}</Typography>
              <Typography variant="body2" color="textSecondary" sx={{ mt: 0.5 }}>
                {education.institution} · {education.period}
              </Typography>
              {education.detail && (
                <Typography color="textSecondary" sx={{ mt: 0.75 }}>{education.detail}</Typography>
              )}
            </Box>
          ))}
        </Stack>
      </Stack>
    </PortfolioCard>
  );
}
