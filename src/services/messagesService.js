import { supabase } from '../supabase/client'

export const messagesService = {
  async send(message) {
    const { error } = await supabase.from('messages').insert(message)
    if (error) throw error
  },

  async getAll() {
    const { data, error } = await supabase
      .from('messages')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) throw error
    return data || []
  },

  async markAsRead(id) {
    const { error } = await supabase
      .from('messages')
      .update({ read: true })
      .eq('id', id)

    if (error) throw error
  },

  async delete(id) {
    const { error } = await supabase.from('messages').delete().eq('id', id)
    if (error) throw error
  },

  async getUnreadCount() {
    const { count, error } = await supabase
      .from('messages')
      .select('*', { count: 'exact', head: true })
      .eq('read', false)

    if (error) throw error
    return count || 0
  },
}
