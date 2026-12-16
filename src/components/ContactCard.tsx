import { useRef, useState } from "react";

import {
  Box,
  Button,
  Divider,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import EmailIcon from "@mui/icons-material/Email";
import PortfolioCard from "./PortfolioCard";
import { useContent } from "../content/useContent";
import { PORTRAIT_LAYOUT } from "../theme/portrait";

function ContactCard({ disableRipple }: { disableRipple?: boolean }) {
  const { profile, uiText } = useContent();
  const formRef = useRef<HTMLFormElement | null>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleSubmit() {
    setStatus("sending");
    setIsSubmitting(true);
  }

  function handleIframeLoad() {
    if (!isSubmitting) return;

    setStatus("sent");
    setIsSubmitting(false);
    formRef.current?.reset();
  }

  return (
    <PortfolioCard
      sx={{
        [PORTRAIT_LAYOUT]: {
          "& .MuiInputBase-input": { fontSize: "1rem" },
          "& .MuiOutlinedInput-root:not(.MuiInputBase-multiline)": { minHeight: 48 },
        },
      }}
    >
      <Stack spacing={3}>
        <Box>
          <Typography variant="h4" component="h2">
            {uiText.contact.heading}
          </Typography>

          <Typography color="textSecondary" sx={{ mt: 1 }}>
            {profile.contact.introduction}
          </Typography>
          <Button
            disableRipple={disableRipple}
            href={`mailto:${profile.contact.email}`}
            aria-label={`${uiText.contact.emailLabel}: ${profile.contact.email}`}
            startIcon={<EmailIcon />}
            sx={{ mt: 1, minHeight: 44, px: 0.5, fontSize: "1rem", overflowWrap: "anywhere" }}
          >
            {profile.contact.email}
          </Button>
        </Box>

        <Divider />

        <iframe
          name="web3forms-hidden-frame"
          title={uiText.contact.hiddenFrameTitle}
          style={{ display: "none" }}
          onLoad={handleIframeLoad}
        />

        <Box
          component="form"
          ref={formRef}
          action="https://api.web3forms.com/submit"
          method="POST"
          target="web3forms-hidden-frame"
          onSubmit={handleSubmit}
        >
          <Typography variant="h5" component="h3" sx={{ mb: 2.5 }}>
            {uiText.contact.quickMessageHeading}
          </Typography>

          <input
            type="hidden"
            name="access_key"
            value="b70606c5-556b-4982-be7b-b4b3ad942e1c"
          />

          <input
            type="hidden"
            name="subject"
            value={profile.contact.formSubject}
          />

          <input type="checkbox" name="botcheck" style={{ display: "none" }} />

          <Stack spacing={2}>
            <TextField
              name="name"
              label={uiText.contact.nameLabel}
              fullWidth
              size="small"
            />

            <TextField
              name="email"
              label={uiText.contact.emailFieldLabel}
              type="email"
              fullWidth
              size="small"
              required
            />

            <TextField
              name="message"
              label={uiText.contact.messageLabel}
              fullWidth
              multiline
              minRows={4}
              required
            />

            <Stack
              direction="row"
              spacing={2}
              sx={{
                alignItems: "center",
                [PORTRAIT_LAYOUT]: {
                  flexDirection: "column",
                  alignItems: "stretch",
                  gap: 1.5,
                  "& > :not(style) ~ :not(style)": { ml: 0, mt: 0 },
                },
              }}
            >
              <Button
                type="submit"
                disableRipple={disableRipple}
                variant="contained"
                disabled={isSubmitting}
                sx={{
                  textTransform: "none",
                  fontWeight: 700,
                  borderRadius: 2,
                  px: 3,
                  [PORTRAIT_LAYOUT]: { width: "100%", minHeight: 48 },
                }}
              >
                {isSubmitting
                  ? uiText.contact.sending
                  : uiText.contact.sendMessage}
              </Button>

              {status !== "idle" && (
                <Typography
                  variant="body2"
                  sx={{
                    color: status === "sent"
                      ? "success.main"
                      : "text.secondary",
                    fontWeight: 600,
                  }}
                >
                  {status === "sent"
                    ? uiText.contact.sentSuccessfully
                    : uiText.contact.sending}
                </Typography>
              )}
            </Stack>
            <Typography variant="body2" color="textSecondary">
              {uiText.contact.helperText}
            </Typography>
          </Stack>
        </Box>
      </Stack>
    </PortfolioCard>
  );
}

export default ContactCard;
