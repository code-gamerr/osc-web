"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import { shadowTeam, initialsFor, teamGridStyle } from "./teamShared";

export default function Slide11ShadowTeam() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <div
      className="slide noise flex flex-col items-center justify-center relative px-6 sm:px-10 py-8"
      style={{ background: "var(--void)" }}
    >
      <div className="absolute top-6 left-8 section-num z-10">OSC // 10</div>

      <div className="w-full mx-auto flex flex-col items-center" style={{ maxWidth: "1080px" }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <div className="bento-tag mb-2">SHADOW MEMBERS</div>
          <h2
            style={{
              fontSize: "clamp(26px, 3.5vw, 44px)",
              fontWeight: 700,
              letterSpacing: "-0.02em",
            }}
          >
            The Shadow Bench.
          </h2>
          <p
            style={{
              fontSize: "14px",
              color: "var(--slate)",
              marginTop: "8px",
              fontFamily: "JetBrains Mono",
              maxWidth: "560px",
              marginLeft: "auto",
              marginRight: "auto",
              lineHeight: 1.55,
            }}
          >
            Backups who extend capacity across VP, training, and repository stewardship—paired with the core leads.
          </p>
        </motion.div>

        <div style={teamGridStyle}>
          {shadowTeam.map((member, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="profile-card profile-card--shadow h-full flex flex-col"
              style={{
                padding: "20px 18px",
                cursor: "none",
                borderColor: hovered === i ? `${member.color}33` : "rgba(255,255,255,0.06)",
                background: "rgba(255,255,255,0.025)",
              }}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
            >
              <div
                style={{
                  width: "52px",
                  height: "52px",
                  borderRadius: "12px",
                  background: `${member.color}12`,
                  border: `1px solid ${member.color}28`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "14px",
                  position: "relative",
                  overflow: "hidden",
                  flexShrink: 0,
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: `linear-gradient(135deg, ${member.color}08, transparent, ${member.color}04)`,
                  }}
                />
                <span
                  style={{
                    fontFamily: "JetBrains Mono",
                    fontSize: "15px",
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
                <span style={{ opacity: 0.5, marginLeft: "6px", fontWeight: 500 }}>· shadow</span>
              </div>
              <div
                style={{
                  fontSize: "clamp(18px, 1.5vw, 24px)",
                  fontWeight: 700,
                  color: "#fff",
                  marginBottom: "12px",
                  lineHeight: 1.2,
                  letterSpacing: "-0.01em",
                }}
              >
                {member.name}
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "5px", marginBottom: "12px", flex: 1 }}>
                {member.tags.map((tag, j) => (
                  <div
                    key={j}
                    style={{
                      fontFamily: "JetBrains Mono",
                      fontSize: "10px",
                      color: "rgba(255,255,255,0.58)",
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

              <p
                style={{
                  fontSize: "12px",
                  color: "rgba(255,255,255,0.52)",
                  lineHeight: 1.55,
                  flexShrink: 0,
                }}
              >
                {member.bio}
              </p>

              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: "2px",
                  background: `linear-gradient(90deg, transparent, ${member.color}, transparent)`,
                  opacity: hovered === i ? 0.5 : 0,
                  transition: "opacity 0.3s",
                  pointerEvents: "none",
                }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
