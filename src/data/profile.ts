export const SOCIAL_LINKS = [
	{ label: "Email", href: "mailto:chamals004@gmail.com" },
	{ label: "GitHub", href: "https://github.com/chamals3n4" },
	{ label: "LinkedIn", href: "https://linkedin.com/in/chamalsena" },
	{ label: "X", href: "https://x.com/chamalsena" },
	{ label: "Instagram", href: "https://instagram.com/chamalsena" },
];

export const EXPERIENCE: {
	period: string;
	name: string;
	role: string;
	description?: string;
}[] = [
	{
		period: "Nov 2026 to present",
		name: "Choreo Labs (formerly WSO2)",
		role: "Software Engineering Intern",
	},
	{
		period: "Jun 2023 to present",
		name: "Elephant Journey",
		role: "Co-Founder",
		description:
			"A community-driven app that helps reduce human-elephant conflict in Sri Lanka, with 15,000+ downloads on iOS and Android. I designed the UI/UX, maintain the website, and built the internal tools for regional alerts and analytics.",
	},
];

export const EDUCATION = [
	{
		period: "Oct 2024 to present",
		name: "SLIIT",
		role: "B.Sc (Hons) in Software Engineering",
		description:
			"Data structures and algorithms, computer networks, distributed systems, operating systems, databases, object-oriented design, architecture-based development, etc.",
	},
	{
		period: "2019 to 2021",
		name: "Wayamba Royal College",
		role: "G.C.E Advanced Level",
		description:
			"Accounting, Business Studies and ICT.",
	},
];

export const OSS_PROJECTS = [
	{
		name: "OpenATS",
		role: "Creator & Maintainer",
		description:
			"An open-source hiring platform where jobs, candidates, assessments, interviews and offers live in one place on your own servers, with no per-seat pricing and candidate data that never leaves your hands.",
		stack: ["TypeScript", "Next.js", "Express.js", "PostgreSQL", "Better Auth", "BullMQ"],
		repo: "https://github.com/chamals3n4/OpenATS",
		site: "https://openats.dev",
	},
	{
		name: "OpenSchool",
		role: "Co-Creator & Maintainer",
		description:
			"Open digital platform for Sri Lankan schools: student and staff records, classes, attendance, curriculum, timetables, marks and reports in one self-hostable system.",
		stack: ["Go", "TypeScript", "React", "IBM Carbon Design System", "PostgreSQL", "ThunderID"],
		repo: "https://github.com/openschool-org/openschool",
		site: "https://openschool-org.github.io",
	},
];
