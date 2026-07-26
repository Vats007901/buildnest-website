// Single source of truth for founder info. To update a founder, edit their
// entry below — the homepage card and their detail page both read from here.
// To add/remove a founder, add/remove an entry (photo file should match `slug`,
// see src/assets/founders/).
//
// avatarPosition tunes which part of the photo shows in the small homepage
// circle crop (photos aren't all framed the same way) — adjust if a future
// photo swap looks off-center.
//
// avatarZoom + avatarZoomOrigin (optional) magnify the circle crop around the
// face — needed when a photo is a full-body shot and the face would otherwise
// be tiny. Values are tuned to the specific photo; retune (or drop) them if
// the photo is ever swapped.
export const founders = [
  {
    slug: "founder-1",
    name: "Anubhav Mishra",
    role: "Co-Founder",
    tagline: "The Body of BuildNest",
    work: "An LLB-qualified law advisor with deep expertise in contract execution, Anubhav leads projects from the first agreement through to final handover. Calm and composed under pressure, he brings a rare combination of street-smart practicality and sharp legal awareness — the steady hand that keeps every project grounded and moving forward.",
    education: "LLB (Law)",
    avatarPosition: "center 8%",
  },
  {
    slug: "founder-2",
    name: "Abhishek Rai",
    role: "Project Manager & Law Advisor",
    tagline: "The Mind of BuildNest",
    work: "Also an LLB-qualified law advisor, Abhishek pairs strong project management expertise with an end-to-end command of how a project comes together — from contract to completion. Calm, composed, and detail-focused, he's the strategic mind that keeps BuildNest's execution sharp and legally sound.",
    education: "LLB (Law); Project Management",
    avatarPosition: "center 30%",
    avatarZoom: 3.13,
    avatarZoomOrigin: "46% 47%",
  },
  {
    slug: "founder-3",
    name: "Akshat Kumar",
    role: "Co-Founder",
    tagline: "The Heart of BuildNest",
    work: "A B.Tech Computer Science graduate and the youngest of the three founders, Akshat brings energy, technical fluency, and genuine heart to everything BuildNest builds. He puts as much passion into getting the details right as he does into the bigger picture — the driving spirit behind the team.",
    education: "B.Tech, Computer Science",
    avatarPosition: "center 8%",
  },
];
