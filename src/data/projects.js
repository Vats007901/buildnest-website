// Single source of truth for project info. Each entry is one project
// *location* — per client instruction, multiple locations of the same base
// project (here: Panchayat Sarkar Bhawan, built at several panchayats) are
// NOT grouped into one card. Each location gets its own card, detail page,
// and photo set, even though the project name is shared.
//
// To add a project: add an entry below, then drop its photos into
// src/assets/projects/<slug>/ (any filenames, any format — see
// getProjectPhotos in src/lib/projectPhotos.js). To add/remove a photo from
// an existing project, just add/remove the file in that folder — no code
// change needed.
//
// The homepage shows the first 3 entries; /projects shows all of them.
export const projects = [
  {
    slug: "proj1",
    name: "Panchayat Sarkar Bhawan",
    location: "Kishanganj, Bihar",
    department: "Building Construction Department",
    status: "Under Construction",
    tenure: "2025-26",
    description: "",
  },
  {
    slug: "proj2",
    name: "Panchayat Sarkar Bhawan",
    location: "Natuapur, Bihar",
    department: "Building Construction Department",
    status: "Under Construction",
    tenure: "2025-26",
    description: "",
  },
  {
    slug: "proj3",
    name: "Panchayat Sarkar Bhawan",
    location: "Alta, Bihar",
    department: "Building Construction Department",
    status: "Under Construction",
    tenure: "2025-26",
    description: "",
  },
];
