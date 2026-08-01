import { useState, useEffect } from 'react'
import { profileService } from '../services/profileService'
import { siteConfig } from '../config/site'

// Mescla dados do Supabase com o siteConfig como fallback
function mergeWithConfig(profile) {
  return {
    name: profile?.name || siteConfig.name,
    role: profile?.role || siteConfig.role,
    bio: profile?.bio || siteConfig.bio,
    city: profile?.city || siteConfig.city,
    avatar_url: profile?.avatar_url || siteConfig.avatar,
    banner_url: profile?.banner_url || '',
    resume_url: profile?.resume_url || '',
    description: profile?.description || '',
    specialties: profile?.specialties || [],
    instagram: profile?.instagram || siteConfig.instagram,
    linkedin: profile?.linkedin || siteConfig.linkedin,
    behance: profile?.behance || siteConfig.behance,
    dribbble: profile?.dribbble || siteConfig.dribbble,
    github: profile?.github || siteConfig.github,
    whatsapp: profile?.whatsapp || siteConfig.whatsapp,
    email: profile?.email || siteConfig.email,
    ...profile,
  }
}

export function useProfile() {
  const [profile, setProfile] = useState(() => mergeWithConfig(null))
  const [skills, setSkills] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      profileService.get().catch(() => null),
      profileService.getSkills().catch(() => []),
    ])
      .then(([p, s]) => {
        setProfile(mergeWithConfig(p))
        setSkills(s || [])
      })
      .finally(() => setLoading(false))
  }, [])

  return { profile, skills, loading }
}
