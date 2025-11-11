-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Users table extending auth.users
CREATE TABLE IF NOT EXISTS public.users (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  name TEXT,
  plan TEXT NOT NULL DEFAULT 'free', -- 'free', 'ltd', 'canceled'
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  -- Rentman OAuth tokens (encrypted)
  rentman_token TEXT,
  rentman_refresh_token TEXT,
  rentman_account_id TEXT,
  
  -- Email provider tokens (encrypted)
  gmail_token TEXT,
  outlook_token TEXT,
  email_provider TEXT, -- 'gmail', 'outlook', 'manual'
  
  -- Email style learning
  email_style_learned BOOLEAN DEFAULT FALSE,
  email_style_confidence INTEGER DEFAULT 0, -- 0-100
  
  -- Timezone for scheduling
  timezone TEXT DEFAULT 'UTC'
);

-- Leads table
CREATE TABLE IF NOT EXISTS public.leads (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  
  -- Lead information
  company_name TEXT NOT NULL,
  contact_name TEXT,
  email TEXT NOT NULL,
  phone TEXT,
  
  -- Lead metadata
  industry TEXT,
  location TEXT,
  company_size TEXT,
  
  -- Scoring
  score INTEGER DEFAULT 0, -- 0-100
  
  -- Status tracking
  status TEXT DEFAULT 'new', -- 'new', 'contacted', 'replied', 'qualified', 'lost'
  source TEXT DEFAULT 'discovery', -- 'rentman', 'discovery', 'manual'
  
  -- Engagement
  last_contacted_at TIMESTAMP WITH TIME ZONE,
  notes TEXT,
  
  -- Timestamps
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Email Sequences
CREATE TABLE IF NOT EXISTS public.email_sequences (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  
  name TEXT NOT NULL,
  template_type TEXT NOT NULL, -- 'cold', 'followup', 'nurture'
  
  -- Steps array stored as JSONB
  steps JSONB DEFAULT '[]',
  
  active BOOLEAN DEFAULT TRUE,
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Email Drafts (Core for approval queue)
CREATE TABLE IF NOT EXISTS public.email_drafts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  lead_id UUID NOT NULL REFERENCES public.leads(id) ON DELETE CASCADE,
  sequence_id UUID REFERENCES public.email_sequences(id) ON DELETE SET NULL,
  
  step_number INTEGER,
  
  subject TEXT NOT NULL,
  body TEXT NOT NULL,
  
  -- AI metadata
  ai_generated BOOLEAN DEFAULT TRUE,
  ai_confidence INTEGER DEFAULT 0, -- 0-100
  
  -- Status: pending (awaiting approval), approved, rejected, sent
  status TEXT DEFAULT 'pending',
  
  -- User interaction
  edited_by_user BOOLEAN DEFAULT FALSE,
  approved_at TIMESTAMP WITH TIME ZONE,
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Email Events (tracking opens, clicks, replies, bounces)
CREATE TABLE IF NOT EXISTS public.email_events (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  lead_id UUID NOT NULL REFERENCES public.leads(id) ON DELETE CASCADE,
  draft_id UUID REFERENCES public.email_drafts(id) ON DELETE SET NULL,
  
  type TEXT NOT NULL, -- 'sent', 'opened', 'clicked', 'replied', 'bounced'
  
  metadata JSONB DEFAULT '{}',
  
  timestamp TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Lead Discovery Criteria
CREATE TABLE IF NOT EXISTS public.lead_criteria (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL UNIQUE REFERENCES public.users(id) ON DELETE CASCADE,
  
  -- Industry list
  industries TEXT[] DEFAULT ARRAY[]::TEXT[],
  
  -- Location (for now stored as text, can upgrade to PostGIS)
  location_text TEXT,
  location_radius_km INTEGER DEFAULT 100,
  
  -- Company size range
  company_size_min INTEGER,
  company_size_max INTEGER,
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Rentman Customers (for pattern analysis)
CREATE TABLE IF NOT EXISTS public.rentman_customers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  
  rentman_id TEXT NOT NULL,
  name TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  
  -- Raw customer data from Rentman
  rentman_data JSONB DEFAULT '{}',
  
  imported_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  last_synced_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Email Style Samples (for learning user's writing style)
CREATE TABLE IF NOT EXISTS public.email_style_samples (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  
  source TEXT NOT NULL, -- 'gmail', 'outlook', 'manual_upload'
  content TEXT NOT NULL,
  
  analyzed BOOLEAN DEFAULT FALSE,
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Feedback Requests (for LTD users to suggest features)
CREATE TABLE IF NOT EXISTS public.feedback_requests (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  
  title TEXT NOT NULL,
  description TEXT,
  category TEXT, -- 'feature_request', 'bug', 'improvement'
  
  status TEXT DEFAULT 'submitted', -- 'submitted', 'reviewed', 'planned', 'in_progress', 'shipped'
  
  votes_count INTEGER DEFAULT 0,
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Feedback Votes (LTD users can vote on requests)
CREATE TABLE IF NOT EXISTS public.feedback_votes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  feedback_id UUID NOT NULL REFERENCES public.feedback_requests(id) ON DELETE CASCADE,
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  UNIQUE(user_id, feedback_id)
);

-- Enable Row Level Security
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.email_sequences ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.email_drafts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.email_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lead_criteria ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.rentman_customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.email_style_samples ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.feedback_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.feedback_votes ENABLE ROW LEVEL SECURITY;

-- RLS Policies for users table
CREATE POLICY "Users can read their own record" ON public.users
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update their own record" ON public.users
  FOR UPDATE USING (auth.uid() = id);

-- RLS Policies for leads
CREATE POLICY "Users can select their own leads" ON public.leads
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own leads" ON public.leads
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own leads" ON public.leads
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own leads" ON public.leads
  FOR DELETE USING (auth.uid() = user_id);

-- RLS Policies for email_sequences
CREATE POLICY "Users can select their own sequences" ON public.email_sequences
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own sequences" ON public.email_sequences
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own sequences" ON public.email_sequences
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own sequences" ON public.email_sequences
  FOR DELETE USING (auth.uid() = user_id);

-- RLS Policies for email_drafts
CREATE POLICY "Users can select their own drafts" ON public.email_drafts
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own drafts" ON public.email_drafts
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own drafts" ON public.email_drafts
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own drafts" ON public.email_drafts
  FOR DELETE USING (auth.uid() = user_id);

-- RLS Policies for email_events
CREATE POLICY "Users can select their lead events" ON public.email_events
  FOR SELECT USING (
    lead_id IN (
      SELECT id FROM public.leads WHERE auth.uid() = user_id
    )
  );

-- RLS Policies for lead_criteria
CREATE POLICY "Users can select their own criteria" ON public.lead_criteria
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own criteria" ON public.lead_criteria
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own criteria" ON public.lead_criteria
  FOR UPDATE USING (auth.uid() = user_id);

-- RLS Policies for rentman_customers
CREATE POLICY "Users can select their own customers" ON public.rentman_customers
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own customers" ON public.rentman_customers
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own customers" ON public.rentman_customers
  FOR UPDATE USING (auth.uid() = user_id);

-- RLS Policies for email_style_samples
CREATE POLICY "Users can select their own samples" ON public.email_style_samples
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own samples" ON public.email_style_samples
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete their own samples" ON public.email_style_samples
  FOR DELETE USING (auth.uid() = user_id);

-- RLS Policies for feedback_requests (public read for roadmap)
CREATE POLICY "Public read feedback" ON public.feedback_requests
  FOR SELECT USING (TRUE);

CREATE POLICY "Users can insert feedback" ON public.feedback_requests
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own feedback" ON public.feedback_requests
  FOR UPDATE USING (auth.uid() = user_id);

-- RLS Policies for feedback_votes
CREATE POLICY "Users can select all votes" ON public.feedback_votes
  FOR SELECT USING (TRUE);

CREATE POLICY "Users can insert their own vote" ON public.feedback_votes
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete their own vote" ON public.feedback_votes
  FOR DELETE USING (auth.uid() = user_id);

-- Create indexes for performance
CREATE INDEX idx_leads_user_id_status_created ON public.leads(user_id, status, created_at DESC);
CREATE INDEX idx_leads_user_id_score ON public.leads(user_id, score DESC);
CREATE INDEX idx_email_drafts_user_id_status ON public.email_drafts(user_id, status);
CREATE INDEX idx_email_drafts_user_id_created ON public.email_drafts(user_id, created_at DESC);
CREATE INDEX idx_email_events_lead_id_timestamp ON public.email_events(lead_id, timestamp DESC);
CREATE INDEX idx_email_events_type ON public.email_events(type);
CREATE INDEX idx_feedback_requests_status_votes ON public.feedback_requests(status, votes_count DESC);
CREATE INDEX idx_email_style_samples_user_analyzed ON public.email_style_samples(user_id, analyzed);
CREATE INDEX idx_rentman_customers_user_id ON public.rentman_customers(user_id);

-- Create storage bucket for email samples (encrypted)
INSERT INTO storage.buckets (id, name, public)
VALUES ('email-samples', 'email-samples', false)
ON CONFLICT DO NOTHING;

-- Storage policies
CREATE POLICY "Users can upload to their email samples" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'email-samples' AND
    auth.uid()::TEXT = (string_to_array(name, '/'))[1]
  );

CREATE POLICY "Users can download their email samples" ON storage.objects
  FOR SELECT USING (
    bucket_id = 'email-samples' AND
    auth.uid()::TEXT = (string_to_array(name, '/'))[1]
  );

CREATE POLICY "Users can delete their email samples" ON storage.objects
  FOR DELETE USING (
    bucket_id = 'email-samples' AND
    auth.uid()::TEXT = (string_to_array(name, '/'))[1]
  );

