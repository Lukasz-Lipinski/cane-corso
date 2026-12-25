export const dateFormatter = new Intl.DateTimeFormat('en-GB', {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
  timeZone: 'UTC',
})

export const albumsQuery = `*[_type == "album"] {
  _id,
  titlePl,
  titleEn,
  songsPl,
  songsEn,
  links[] {
    type,
    url
  },
  publishedAt,
  body[_type == "image"][]{
    asset->{
      url
    }
  }
}`

export const gigsQuery = `*[_type == "gig" && date >= now()] | order(date asc) {
  _id,
  date,
  "city": select($lang == "en" => cityEn, cityPl),
  "location": select($lang == "en" => locationEn, locationPl),
  "country": select($lang == "en" => countryEn, countryPl),
  "description": select($lang == "en" => descriptionEn, descriptionPl),
  "ticketUrl": select($lang == "en" => ticketUrlEn, ticketUrlPl)
}`

export const musiciansQuery = `*[_type == "musician"]{
  _id,
  name,
  rolePl,
  roleEn,
  bioPl,
  bioEn,
  "endorsements": coalesce(endorsements[]{name, "iconUrl": icon.asset->url}, [])
}`

export const newsQuery = `*[_type == "news"] | order(publishedAt desc) [0...10] {
  _id,
  publishedAt,
  link,
  "title": select($lang == "en" => titleEn, titlePl),
  "description": select($lang == "en" => descriptionEn, descriptionPl),
  "body": select($lang == "en" => bodyEn, bodyPl)
}`
