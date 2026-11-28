import { useLang } from "@/i18n/LangProvider";
import { useState } from "react";
import { FiCheck, FiSend } from "react-icons/fi";
import { Reveal } from "@/components/ui/Reveal";


import { contactItems } from "../../content/contact";
import { ContactItem } from "../../components/ui/ContactItem";

// Clave pública de Web3Forms (segura en el cliente). Se puede sobrescribir con VITE_WEB3FORMS_KEY.
const WEB3FORMS_KEY =
  (import.meta.env.VITE_WEB3FORMS_KEY as string | undefined) || "1b242c39-7059-4859-9b84-37a7efe2cdd3";

type Status = "idle" | "sending" | "sent" | "error";

export function Contact() {
  const { t } = useLang();
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const subject = String(data.get("subject") ?? "");
    const message = String(data.get("message") ?? "");

    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `[Portafolio] ${subject}`,
          from_name: name,
          name,
          email, // Web3Forms lo usa como Reply-To
          message,
          botcheck: data.get("botcheck") ? "1" : "",
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) throw new Error(json.message ?? "send failed");
      form.reset();
      setStatus("sent");
      setTimeout(() => setStatus("idle"), 4500);
    } catch {
      setStatus("error");
    }
  };

  return (
    <section
      id="contact"
      style={{
        padding: "70px 0 90px",
        position: "relative",
      }}
    >
      <div
        style={{
          maxWidth: "1140px",
          margin: "0 auto",
          padding: "0 28px",
        }}
      >
        {/* =========================================================
            ENCABEZADO
        ========================================================= */}

        <Reveal variant="blur"><div
          style={{
            textAlign: "center",
            marginBottom: "34px",
          }}
        >
          {/* LABEL */}

          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",

              fontFamily:
                "'JetBrains Mono', monospace",

              fontSize: "10px",

              letterSpacing: "0.2em",

              textTransform: "uppercase",

              color: "#00d4ff",

              background:
                "rgba(0,212,255,0.06)",

              border:
                "1px solid rgba(0,212,255,0.16)",

              padding: "5px 14px",

              borderRadius: "4px",

              marginBottom: "18px",
            }}
          >
            <span
              style={{
                width: "4px",
                height: "4px",

                borderRadius: "50%",

                background: "#00d4ff",

                display: "inline-block",

                boxShadow:
                  "0 0 6px #00d4ff",
              }}
            />

            {t.contact.label}
          </span>

          {/* TÍTULO */}

          <h2
            style={{
              fontFamily:
                "'Outfit', sans-serif",

              fontSize:
                "clamp(28px, 4vw, 40px)",

              fontWeight: 700,

              color: "#e8e8f0",

              margin: "0 0 12px",

              lineHeight: 1.15,

              letterSpacing: "-0.02em",
            }}
          >
            {t.contact.title}
          </h2>

          {/* DESCRIPCIÓN */}

          <p
            style={{
              color: "#7070a0",

              fontSize: "15px",

              maxWidth: "600px",

              margin: "0 auto",

              lineHeight: 1.8,
            }}
          >
            {t.contact.subtitle}
          </p>
        </div></Reveal>

        {/* =========================================================
            CONTENIDO
        ========================================================= */}

        <div
          style={{
            display: "grid",

            gridTemplateColumns:
              "1fr 1.28fr",

            gap: "58px",

            alignItems: "start",
          }}
        >
          {/* =======================================================
              INFORMACIÓN DE CONTACTO
          ======================================================= */}

          <Reveal variant="left" delay={0.1}><div>
            <h3
              style={{
                fontFamily:
                  "'Outfit', sans-serif",

                fontSize: "22px",

                fontWeight: 700,

                color: "#e8e8f0",

                margin: "0 0 14px",
              }}
            >
              {t.contact.heading}
            </h3>

            <p
              style={{
                color: "#7070a0",

                fontSize: "15px",

                lineHeight: 1.8,

                maxWidth: "460px",

                margin: "0 0 28px",
              }}
            >
              {t.contact.body}
            </p>

            {/* CONTACTOS */}

            {contactItems.map((item) => (
              <ContactItem
                key={item.id}
                item={item}
              />
            ))}
          </div></Reveal>

          {/* =======================================================
              FORMULARIO
          ======================================================= */}

          <Reveal variant="right" delay={0.18}><form
            onSubmit={handleSubmit}
            style={{
              background:
                "rgba(255,255,255,0.025)",

              border:
                "1px solid rgba(255,255,255,0.08)",

              borderRadius: "12px",

              padding: "24px",
            }}
          >
            <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" style={{ display: "none" }} />
            {/* NOMBRE + EMAIL */}

            <div
              style={{
                display: "grid",

                gridTemplateColumns:
                  "1fr 1fr",

                gap: "16px",

                marginBottom: "16px",
              }}
            >
              {/* NOMBRE */}

              <div>
                <label
                  htmlFor="contact-name"
                  style={{
                    display: "block",

                    fontSize: "11px",

                    color: "#7070a0",

                    marginBottom: "7px",
                  }}
                >
                  {t.contact.name}
                </label>

                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  placeholder={t.contact.phName}
                  style={{
                    width: "100%",

                    boxSizing: "border-box",

                    height: "47px",

                    padding: "0 14px",

                    background:
                      "rgba(255,255,255,0.025)",

                    border:
                      "1px solid rgba(255,255,255,0.09)",

                    borderRadius: "7px",

                    outline: "none",

                    color: "#e8e8f0",

                    fontFamily:
                      "'Inter', sans-serif",

                    fontSize: "13px",
                  }}
                />
              </div>

              {/* EMAIL */}

              <div>
                <label
                  htmlFor="contact-email"
                  style={{
                    display: "block",

                    fontSize: "11px",

                    color: "#7070a0",

                    marginBottom: "7px",
                  }}
                >
                  {t.contact.email}
                </label>

                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  placeholder={t.contact.phEmail}
                  style={{
                    width: "100%",

                    boxSizing: "border-box",

                    height: "47px",

                    padding: "0 14px",

                    background:
                      "rgba(255,255,255,0.025)",

                    border:
                      "1px solid rgba(255,255,255,0.09)",

                    borderRadius: "7px",

                    outline: "none",

                    color: "#e8e8f0",

                    fontFamily:
                      "'Inter', sans-serif",

                    fontSize: "13px",
                  }}
                />
              </div>
            </div>

            {/* ASUNTO */}

            <div
              style={{
                marginBottom: "16px",
              }}
            >
              <label
                htmlFor="contact-subject"
                style={{
                  display: "block",

                  fontSize: "11px",

                  color: "#7070a0",

                  marginBottom: "7px",
                }}
              >
                {t.contact.subject}
              </label>

              <input
                id="contact-subject"
                name="subject"
                type="text"
                required
                placeholder={t.contact.phSubject}
                style={{
                  width: "100%",

                  boxSizing: "border-box",

                  height: "47px",

                  padding: "0 14px",

                  background:
                    "rgba(255,255,255,0.025)",

                  border:
                    "1px solid rgba(255,255,255,0.09)",

                  borderRadius: "7px",

                  outline: "none",

                  color: "#e8e8f0",

                  fontFamily:
                    "'Inter', sans-serif",

                  fontSize: "13px",
                }}
              />
            </div>

            {/* MENSAJE */}

            <div
              style={{
                marginBottom: "20px",
              }}
            >
              <label
                htmlFor="contact-message"
                style={{
                  display: "block",

                  fontSize: "11px",

                  color: "#7070a0",

                  marginBottom: "7px",
                }}
              >
                {t.contact.message}
              </label>

              <textarea
                id="contact-message"
                name="message"
                required
                placeholder={t.contact.phMessage}
                rows={4}
                style={{
                  width: "100%",

                  boxSizing: "border-box",

                  padding: "14px",

                  resize: "vertical",

                  minHeight: "88px",

                  background:
                    "rgba(255,255,255,0.025)",

                  border:
                    "1px solid rgba(255,255,255,0.09)",

                  borderRadius: "7px",

                  outline: "none",

                  color: "#e8e8f0",

                  fontFamily:
                    "'Inter', sans-serif",

                  fontSize: "13px",

                  lineHeight: 1.6,
                }}
              />
            </div>

            {/* BOTÓN */}

            <button
              type="submit"
              disabled={status === "sending"}
              style={{
                width: "100%",

                height: "49px",

                border: "none",

                borderRadius: "7px",

                background:
                  status === "sent"
                    ? "linear-gradient(135deg,#00ffaa,#00c87a)"
                    : "linear-gradient(135deg,#68c9ee,#4e9cc1)",
                opacity: status === "sending" ? 0.7 : 1,

                color: "#061018",

                fontFamily:
                  "'Inter', sans-serif",

                fontSize: "13px",

                fontWeight: 600,

                cursor: "pointer",

                display: "flex",

                alignItems: "center",

                justifyContent: "center",

                gap: "8px",

                transition:
                  "all 0.25s ease",
              }}
              onMouseEnter={(event) => {
                const element =
                  event.currentTarget;

                element.style.transform =
                  "";

                element.style.boxShadow =
                  "0 8px 24px rgba(0,212,255,0.28)";
              }}
              onMouseLeave={(event) => {
                const element =
                  event.currentTarget;

                element.style.transform = "";

                element.style.boxShadow = "";
              }}
            >
              {status === "sent" ? <FiCheck size={15} /> : <FiSend size={15} />}

              {status === "sending" ? t.contact.sending : status === "sent" ? t.contact.sent : t.contact.send}
            </button>
          {status === "error" && (
              <p role="alert" style={{ margin: "12px 0 0", fontSize: "12px", color: "#ff7b7b", lineHeight: 1.6 }}>
                {t.contact.error}
              </p>
            )}
          </form></Reveal>
        </div>
      </div>
    </section>
  );
}