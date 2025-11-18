-- Create email_samples table
CREATE TABLE IF NOT EXISTS public.email_samples (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  
  content TEXT NOT NULL,
  source TEXT NOT NULL, -- 'gmail', 'outlook', 'manual'
  filename TEXT,
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Add RLS policies
ALTER TABLE public.email_samples ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own email samples"
  ON public.email_samples
  FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own email samples"
  ON public.email_samples
  FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete their own email samples"
  ON public.email_samples
  FOR DELETE
  USING (auth.uid() = user_id);

-- Add index for faster queries
CREATE INDEX idx_email_samples_user_id ON public.email_samples(user_id);
CREATE INDEX idx_email_samples_created_at ON public.email_samples(created_at);

-- Create storage bucket for email samples
INSERT INTO storage.buckets (id, name, public)
VALUES ('email-samples', 'email-samples', false)
ON CONFLICT (id) DO NOTHING;

-- Add storage policies
CREATE POLICY "Users can upload their own email samples" ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'email-samples' AND auth.uid()::text = (string_to_array(name, '/'))[1]);

CREATE POLICY "Users can delete their own email samples" ON storage.objects
  FOR DELETE TO authenticated
  USING (bucket_id = 'email-samples' AND auth.uid()::text = (string_to_array(name, '/'))[1]);

