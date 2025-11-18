-- Create rentman_customers table
CREATE TABLE IF NOT EXISTS public.rentman_customers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  
  -- Rentman data
  rentman_id TEXT NOT NULL,
  name TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  address TEXT,
  city TEXT,
  country TEXT,
  website TEXT,
  
  -- Metadata
  source TEXT DEFAULT 'rentman',
  quality_score INTEGER DEFAULT 0,
  
  -- Timestamps
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Add RLS policies
ALTER TABLE public.rentman_customers ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own Rentman customers"
  ON public.rentman_customers
  FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own Rentman customers"
  ON public.rentman_customers
  FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own Rentman customers"
  ON public.rentman_customers
  FOR UPDATE
  USING (auth.uid() = user_id);

-- Add indexes for faster queries
CREATE INDEX idx_rentman_customers_user_id ON public.rentman_customers(user_id);
CREATE INDEX idx_rentman_customers_email ON public.rentman_customers(email);
CREATE INDEX idx_rentman_customers_quality_score ON public.rentman_customers(quality_score DESC);
CREATE INDEX idx_rentman_customers_created_at ON public.rentman_customers(created_at DESC);

