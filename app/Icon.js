const paths={
 sun:"M12 8a4 4 0 1 0 0 8 4 4 0 1 0 0-8zM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5",
 moon:"M20.5 14a8.6 8.6 0 0 1-10.6-10.5A9 9 0 1 0 20.5 14z",
 previous:"m15 5-7 7 7 7",next:"m9 5 7 7-7 7",play:"m7 4 13 8-13 8z",pause:"M8 5v14m8-14v14",
 flag:"M5 21V3m0 1h13l-3 4 3 4H5",spark:"m12 3 1.6 6 5.4 2-5.4 2-1.6 7-2-7-5.5-2 5.5-2zM19 2v4m-2-2h4",
 repeat:"M4 11V8a3 3 0 0 1 3-3h12m-3-3 3 3-3 3m4 5v3a3 3 0 0 1-3 3H5m3 3-3-3 3-3",scale:"M12 3v17m-7 0h14M3 7h18M6 7l-4 8h8zm12 0-4 8h8z",bolt:"m13 2-9 12h7l-1 8 10-14h-8z",
 sound:"M3 9h4l5-4v14l-5-4H3zM16 8q4 4 0 8m3-11q7 7 0 14",mute:"M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6",
 reset:"M4 4v6h6M4 10a8 8 0 1 1 0 5",full:"M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6",
 palette:"M12 3a9 9 0 1 0 0 18h2a2 2 0 0 0 1-4 2 2 0 0 1 1-4h2c6 0 2-10-6-10zM7 10h.1m3-3h.1m4 0h.1m3 3h.1",
 search:"M16 16l5 5M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0",grid:"M4 3h7v8H4zm9 10h7v8h-7zm-5-2v5h5",
 book:"M2 4q6-2 10 2 4-4 10-2v15q-6-2-10 2-4-4-10-2zM12 6v15",award:"M8 14l-1 7 5-2 5 2-1-7M18 9a6 6 0 1 1-12 0 6 6 0 1 1 12 0",globe:"M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2q-9 10 0 20 9-10 0-20",chat:"M3 4h18v13H9l-6 5zM7 8h10m-10 4h7",
 home:"m2 11 10-9 10 9m-17-1v12h5v-8h4v8h5V10",lesson:"M2 4h20v16H2zM5 14l4-5 4 4 5-6"
};
export default function Icon({name,size=16}){return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]}/></svg>}
