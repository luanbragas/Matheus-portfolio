import { supabase } from '../supabase/client'

export const settingsService = {
  async getAll() {
    const { data, error } = await supabase.from('settings').select('*')
    if (error) throw error
    return Object.fromEntries((data || []).map(s => [s.key, s.value]))
  },

  async set(key, value) {
    const { error } = await supabase
      .from('settings')
      .upsert({ key, value, updated_at: new Date().toISOString() }, { onConflict: 'key' })

    if (error) throw error
  },

  async setMany(settings) {
    const records = Object.entries(settings).map(([key, value]) => ({
      key,
      value: String(value),
      updated_at: new Date().toISOString(),
    }))

    const { error } = await supabase
      .from('settings')
      .upsert(records, { onConflict: 'key' })

    if (error) throw error
  },
}
