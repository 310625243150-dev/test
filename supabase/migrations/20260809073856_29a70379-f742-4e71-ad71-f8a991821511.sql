CREATE TABLE public.appointments (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  patient_name TEXT NOT NULL CHECK (char_length(patient_name) BETWEEN 2 AND 100),
  phone TEXT NOT NULL CHECK (char_length(phone) BETWEEN 7 AND 20),
  email TEXT CHECK (email IS NULL OR char_length(email) <= 255),
  doctor TEXT CHECK (doctor IS NULL OR char_length(doctor) <= 120),
  service TEXT NOT NULL CHECK (char_length(service) BETWEEN 2 AND 120),
  preferred_date DATE NOT NULL,
  preferred_time TEXT NOT NULL CHECK (char_length(preferred_time) BETWEEN 3 AND 20),
  message TEXT CHECK (message IS NULL OR char_length(message) <= 1000),
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','confirmed','cancelled','completed'))
);

GRANT INSERT ON public.appointments TO anon;
GRANT INSERT ON public.appointments TO authenticated;
GRANT ALL ON public.appointments TO service_role;

ALTER TABLE public.appointments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit an appointment request"
ON public.appointments
FOR INSERT
TO anon, authenticated
WITH CHECK (status = 'pending');

CREATE INDEX appointments_created_at_idx ON public.appointments (created_at DESC);