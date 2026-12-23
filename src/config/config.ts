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
