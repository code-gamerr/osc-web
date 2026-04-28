export type TeamMember = {
  role: string;
  name: string;
  color: string;
  tags: string[];
  bio: string;
  initials?: string;
};

export const team: TeamMember[] = [
  {
    role: "President",
    name: "Abhinav Jha",
    color: "var(--green)",
    tags: ["Vision & Direction", "Decisions & Meetings", "Sponsors & Stakeholders"],
    bio: "Abhinav sets the vision and overall direction of the club and represents it to faculty, management, and external competitions. He leads major decisions, meetings, events, and partnerships, including coordination with sponsors and stakeholders.",
  },
  {
    role: "Vice President",
    name: "Rushabh Mistry",
    color: "var(--blue)",
    tags: ["Daily Operations", "Budget & Expenses", "Approvals & Transparency"],
    bio: "Rushabh manages day-to-day operations to keep activities smooth and on schedule. He manages the club budget and expenses for NPS and outcomes, handles approvals and fund tracking, and coordinates with sponsors or the college when required.",
  },
  {
    role: "Training Head",
    name: "Mehul Agarwal",
    color: "#a78bfa",
    tags: ["Skill Roadmaps", "Weekly Sessions", "Progress Tracking"],
    bio: "Mehul defines skill development plans with clear roadmaps for beginner, intermediate, and advanced members. He plans and runs weekly sessions and peer-learning while tracking member progress and improvement.",
  },
  {
    role: "Mentorship Program & Events Head",
    name: "Prateek Singh",
    color: "#9945FF",
    tags: ["Mentorship Outcomes", "Event Execution", "Logistics & Timelines"],
    bio: "Prateek plans and monitors the mentorship program end-to-end for measurable outcomes. He plans and executes hackathons, contests, and guest sessions from start to finish while managing logistics and participant experience.",
  },
  {
    role: "Repo Maintainer",
    name: "Anant Singh",
    color: "#f59e0b",
    initials: "AnS",
    tags: ["Repo Structure", "Contribution Reviews", "Issues / PRs / Releases"],
    bio: "Anant manages and maintains the club's open-source repositories with clean structure, documentation, and code quality. He reviews contributions, guides contributors, and ensures issues, pull requests, and releases are handled smoothly.",
  },
  {
    role: "Tech and Operations Lead",
    name: "Kunal Kumar",
    color: "#ef4444",
    tags: ["Content & Operations", "External Collaborations", "Club Coordination"],
    bio: "Kunal handles tech content and operations, and drives collaborations with outside clubs and organizations to support the club's execution and growth.",
  },
];

export const shadowTeam: TeamMember[] = [
  {
    role: "Vice President",
    name: "Yash Virulkar",
    color: "var(--blue)",
    tags: ["Operations backup", "Planning support", "Stakeholder alignment"],
    bio: "Yash backs the Vice President track with operational support, planning, and alignment so leadership coverage stays strong across meetings and decisions.",
  },
  {
    role: "Training Head",
    name: "Arnav Singh",
    color: "#a78bfa",
    initials: "ArS",
    tags: ["Session support", "Skill tracks", "Peer learning"],
    bio: "Arnav supports the Training Head by helping run sessions, reinforcing skill tracks, and keeping peer-learning momentum for members at every level.",
  },
  {
    role: "Repo Maintainer",
    name: "Bhumi N Deshpande",
    color: "#f59e0b",
    tags: ["Repo hygiene", "Contribution flow", "Docs & reviews"],
    bio: "Bhumi assists repository maintenance—structure, documentation, and contribution flow—so issues and PRs stay clear and merges stay smooth.",
  },
];

export function initialsFor(member: TeamMember): string {
  if (member.initials) return member.initials;
  const parts = member.name.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
  }
  return parts[0]?.slice(0, 2).toUpperCase() ?? "?";
}

export const teamGridStyle = {
  display: "grid" as const,
  gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
  gap: "14px",
  width: "100%",
};
