export type TrackSource = "local" | "online";

export type Track = {
    id : string,
    title: string,
    artistId: string,
    albumId: string,
    duration: number,
    source: string,
    trackNumber: number,
    artistName: string,
    albumTitle: string,
    uri: string,
    addedAt: number,
}

export type Album ={
    id: string,
    title: string,
    artistId: string,
    artistName: string,
    artwork?: string,
    year?: number,
    trackIds: string[] 
}

export type Artist = {
    id: string,
    name: string,
    image?: string,
    followed: boolean
}

export type PlayRecord = {
    trackId: string,
    playedAt: number,
    source: TrackSource
}

export type HomeSectionType = 
    | "recentOnline"
    | "recentOffline"
    | "topArtists"
    | "newReleases"
    | "recommended";

export type HomeSection = {
    id: string,
    type: HomeSectionType
    title: string
    visible: boolean
}

export type Setting = {
    themed: string
    visualizerStyle: string
    homeLayout: number[]
    equilizer: boolean
}
