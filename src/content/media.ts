import type { StaticImageData } from "next/image";
import heroHillTower from "../../public/images/hero-hill-tower.jpg";
import ruralCommunityCare from "../../public/images/rural-community-care.png";
import trackLastMile from "../../public/images/track-last-mile.jpg";
import trackSmart from "../../public/images/track-smart.jpg";
import ideathonTeam from "../../public/images/ideathon-team.jpg";
import programmeAuditorium from "../../public/images/programme-auditorium.jpg";
import cardTeams from "../../public/images/card-teams.jpg";
import cardAttendees from "../../public/images/swasthya4all-inaugural-workshop.webp";
import healthcareCommunity from "../../public/images/swasthya4all-connected-community.webp";

/**
 * Illustrations commissioned for RuralConnect 2026. They are evocative, not
 * documentary: none depicts specific participants, speakers or venues, and
 * captions must never imply otherwise.
 */
export interface Photo {
  src: StaticImageData;
  alt: string;
  source: string;
}

export const photos = {
  hero: {
    src: heroHillTower,
    alt: "A cell tower standing on a green hilltop under a bright blue sky — illustrating connectivity for rural India",
    source: "",
  },
  village: {
    src: ruralCommunityCare,
    alt: "Illustration of a community health worker using a connected monitor with a patient beside a rural clinic",
    source: "",
  },
  ideathon: {
    src: ideathonTeam,
    alt: "An illustration of an ideathon hall with teams gathered around tables and whiteboards",
    source: "",
  },
  programme: {
    src: programmeAuditorium,
    alt: "A speaker at a university lectern presenting a networking architecture slide to a seated audience",
    source: "",
  },
  cardTeams: {
    src: cardTeams,
    alt: "Overhead view of two long tables where students collaborate on laptops, notebooks and phones",
    source: "",
  },
  cardAttendees: {
    src: cardAttendees,
    alt: "Illustration of the Swasthya4All inaugural workshop with a speaker, panelists, and a projection on IoT and AI for rural healthcare",
    source: "",
  },
  faq: {
    src: healthcareCommunity,
    alt: "Swasthya4All artwork for IoT and AI in rural and tribal healthcare, showing community members, health workers, and a connected clinic",
    source: "",
  },
} satisfies Record<string, Photo>;

/** One photograph per challenge track, keyed by track id. */
export const trackPhotos: Record<string, Photo> = {
  "rural-comm": {
    src: trackLastMile,
    alt: "A sunlit village lane with tiled-roof homes, dense greenery and overhead power lines running down the road",
    source: "",
  },
  "ai-ml": {
    src: trackSmart,
    alt: "An agricultural drone spraying rows of green crops — AI/ML for rural India",
    source: "",
  },
};

export const allPhotos: Photo[] = [...Object.values(photos), ...Object.values(trackPhotos)];
