export type SocialIcon = 'instagram' | 'youtube' | 'spotify' | 'facebook'
export type BrandIcon = SocialIcon | 'gmail'

export interface SocialLink {
  id: SocialIcon
  name: string
  url: string
}
