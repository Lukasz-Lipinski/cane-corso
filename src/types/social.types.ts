export type SocialIcon = 'instagram' | 'youtube' | 'spotify'
export type BrandIcon = SocialIcon | 'gmail'

export interface SocialLink {
  id: SocialIcon
  name: string
  url: string
}
