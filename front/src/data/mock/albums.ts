// albums.ts
import { Album } from "@/src/types";
import { artists } from "./artists";

export const albums: Album[] = [
  {
    id: "al1",
    title: "African Giant",
    artistId: "a1",
    artistName: "Burna Boy",
    year: 2019,
    trackIds: ["t1", "t2", "t3"],
  },
  {
    id: "al2",
    title: "Love, Damini",
    artistId: "a1",
    artistName: "Burna Boy",
    year: 2022,
    trackIds: ["t4", "t5"],
  },
  {
    id: "al3",
    title: "For Broken Ears",
    artistId: "a2",
    artistName: "Tems",
    year: 2020,
    trackIds: ["t6", "t7", "t8"],
  },
  {
    id: "al4",
    title: "Made in Lagos",
    artistId: "a3",
    artistName: "Wizkid",
    year: 2020,
    trackIds: ["t9", "t10"],
  },
  {
    id: "al5",
    title: "More Love, Less Ego",
    artistId: "a3",
    artistName: "Wizkid",
    year: 2022,
    trackIds: ["t11", "t12", "t13"],
  },
  {
    id: "al6",
    title: "19 & Dangerous",
    artistId: "a4",
    artistName: "Ayra Starr",
    year: 2021,
    trackIds: ["t14", "t15"],
  },
  {
    id: "al7",
    title: "Rave & Roses",
    artistId: "a5",
    artistName: "Rema",
    year: 2022,
    trackIds: ["t16", "t17", "t18"],
  },
  {
    id: "al8",
    title: "HEIS",
    artistId: "a5",
    artistName: "Rema",
    year: 2024,
    trackIds: ["t19", "t20"],
  },
];