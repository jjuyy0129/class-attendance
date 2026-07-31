import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const publishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

if (!url || !publishableKey) {
  throw new Error(
    'Supabase 환경변수가 없습니다. .env.example을 .env.local로 복사한 뒤 ' +
      'VITE_SUPABASE_URL과 VITE_SUPABASE_PUBLISHABLE_KEY를 채워 주세요.',
  )
}

export const supabase = createClient(url, publishableKey)
