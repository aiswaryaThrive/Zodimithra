export interface BabyName {
  name: string;
  meaning: string;
  nakshatra: string;
  rashi: string;
  gender: string;
  nameLocalized?: string;
  meaningLocalized?: string;
  nakshatraLocalized?: string;
  rashiLocalized?: string;
  localized?: {
    name?: string;
    meaning?: string;
    nakshatra?: string;
    rashi?: string;
  };
}

export interface BabyNamesRequest {
  fatherName: string;
  motherName: string;
  date: string;
  time: string;
  locationCoords: string;
  gender: string;
  nakshatra: string;
  rashi: string;
  locale?: string;
}

export interface BabyNamesResponse {
  names: BabyName[];
}
