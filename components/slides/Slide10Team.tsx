"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import { team, initialsFor, teamGridStyle } from "./teamShared";

export default function Slide10Team() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <div
      className="slide slide-team noise flex flex-col items-center relative px-6 sm:px-10 py-6"
      style={{ background: "var(--void)" }}
    >
      <div className="absolute top-6 left-8 section-num z-10">OSC // 09</div>

      <div className="w-full mx-auto flex flex-col items-center" style={{ maxWidth: "1080px" }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-6"
        >
          <div className="bento-tag mb-2">THE CORE TEAM</div>
          <h2
            style={{
              fontSize: "clamp(26px, 3.5vw, 48px)",
              fontWeight: 700,
              letterSpacing: "-0.02em",
            }}
          >
            The Team Behind OSC.
          </h2>
          <p
            style={{
              fontSize: "14px",
              color: "var(--slate)",
              marginTop: "8px",
              fontFamily: "JetBrains Mono",
            }}
          >
            Leadership, mentorship, operations, and open-source execution.
          </p>
        </motion.div>

        <div style={teamGridStyle}>
          {team.map((member, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="profile-card h-full flex flex-col"
              style={{
                padding: "18px 16px",
                cursor: "none",
                borderColor: hovered === i ? `${member.color}33` : "var(--glass-border)",
              }}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
            >
              <div
                style={{
                  width: "48px",
                  height: "48px",
                  borderRadius: "12px",
                  background: `${member.color}15`,
                  border: `1px solid ${member.color}30`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "12px",
                  position: "relative",
                  overflow: "hidden",
                  flexShrink: 0,
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: `linear-gradient(135deg, ${member.color}10, transparent, ${member.color}05)`,
                  }}
                />
                <span
                  style={{
                    fontFamily: "JetBrains Mono",
                    fontSize: "14px",
                    fontWeight: 700,
                    color: member.color,
                    zIndex: 1,
                  }}
                >
                  {initialsFor(member)}
                </span>
              </div>

              <div
                style={{
                  fontFamily: "JetBrains Mono",
                  fontSize: "10px",
                  color: member.color,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  marginBottom: "4px",
                }}
              >
                {member.role}
              </div>
              <div
                style={{
                  fontSize: "clamp(18px, 1.5vw, 22px)",
                  fontWeight: 700,
                  color: "#fff",
                  marginBottom: "10px",
                  lineHeight: 1.2,
                  letterSpacing: "-0.01em",
                }}
              >
                {member.name}
              </div>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "5px",
                  marginBottom: "8px",
                  flex: 1,
                }}
              >
                {member.tags.map((tag, j) => (
                  <div
                    key={j}
                    style={{
                      fontFamily: "JetBrains Mono",
                      fontSize: "10px",
                      color: "rgba(255,255,255,0.62)",
                      background: "rgba(255,255,255,0.03)",
                      border: "1px solid rgba(255,255,255,0.06)",
                      padding: "4px 8px",
                      borderRadius: "3px",
                      letterSpacing: "0.04em",
                    }}
                  >
                    {tag}
                  </div>
                ))}
              </div>

              <div className={`team-bio-reveal ${hovered === i ? "is-open" : ""}`}>
                <p
                  style={{
                    fontSize: "12px",
                    color: "rgba(255,255,255,0.56)",
                    lineHeight: 1.55,
                    paddingTop: "4px",
                  }}
                >
                  {member.bio}
                </p>
              </div>

              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: "2px",
                  background: `linear-gradient(90deg, transparent, ${member.color}, transparent)`,
                  opacity: hovered === i ? 0.65 : 0,
                  transition: "opacity 0.3s",
                  pointerEvents: "none",
                }}
              />
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.35 }}
          style={{
            marginTop: "20px",
            fontSize: "11px",
            color: "var(--slate)",
            fontFamily: "JetBrains Mono",
            textAlign: "center",
          }}
        >
          <span style={{ color: "var(--green)" }}>Hover</span> a card for the full brief ·{" "}
          <span style={{ color: "rgba(255,255,255,0.35)" }}>next → shadow bench</span>
        </motion.p>
      </div>
    </div>
  );
}
