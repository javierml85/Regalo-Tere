
export interface ConcertDetails {
  artist: string;
  date: string;
  venue: string;
  address: string;
  city: string;
  recipient: string;
}

export interface HotelDetails {
  name: string;
  url: string;
  description: string;
}

export interface GeminiResponse {
  message: string;
  lyricQuote: string;
}
