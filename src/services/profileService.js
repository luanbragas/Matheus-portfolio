import { supabase } from '../supabase/client'

export const profileService = {
  async get() {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('is_admin', true)
      .single()

    if (error && error.code !== 'PGRST116') throw error
    return data
  },

  async update(id, profile) {
    const { data, error } = await supabase
      .from('profiles')
      .update({ ...profile, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single()

    if (error) throw error
    return data
  },

  async getSkills() {
    const { data, error } = await supabase
      .from('skills')
      .select('*')
      .order('order_index', { ascending: true })

    if (error) throw error
    return data || []
  },

  async upsertSkills(skills) {
    const { error } = await supabase.from('skills').upsert(skills)
    if (error) throw error
  },

  async deleteSkill(id) {
    const { error } = await supabase.from('skills').delete().eq('id', id)
    if (error) throw error
  },
}
