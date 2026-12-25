import { Album } from "@/src/types";
import { artists } from "./artists";

export const albums: Album[] = [
    {
        id: "al1",
        title: "African Giant",
        artistId: artists[0].id,
        artistName: "Burna Boy",
        year: 2019,
        trackIds: "",
    },
    {
        id: "al2",
        title: "Love, Damini",
        artistId: artists[1].id,
        artistName: "Tems",
        year: 2020,
        trackIds: "",
    },
    {
        id: "al3",
        title: "Madness",
        artistId: artists[2].id,
        artistName: "Wiskid",
        year: 2021,
        trackIds: ""
    },
    {
        id: "al4",
        title: "Obsession",
        artistId: artists[3].id,
        artistName: "Ayra Star",
        year: 2020,
        trackIds: ""
    },
    {
        id: "al5",
        title: "Life after death",
        artistId: artists[4].id,
        artistName: "Rema",
        year: 2023,
        trackIds: ""
    }
]