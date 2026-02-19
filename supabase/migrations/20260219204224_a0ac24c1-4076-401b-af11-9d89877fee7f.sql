
-- Enum pour les rôles
CREATE TYPE public.app_role AS ENUM ('admin', 'moderator', 'user');

-- Enum pour les plans
CREATE TYPE public.subscription_plan AS ENUM ('free', 'premium');

-- Enum pour les catégories
CREATE TYPE public.article_category AS ENUM ('politique', 'economie', 'sport', 'societe', 'culture', 'international', 'sous-region', 'sante', 'technologie');

-- Enum pour les régions
CREATE TYPE public.article_region AS ENUM ('benin', 'togo', 'nigeria', 'ghana', 'cote-divoire', 'senegal', 'burkina-faso', 'mali', 'niger', 'autres');

-- Table profiles
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name TEXT,
  avatar_url TEXT,
  plan subscription_plan NOT NULL DEFAULT 'free',
  followed_categories article_category[] DEFAULT '{}',
  followed_keywords TEXT[] DEFAULT '{}',
  newsletter_daily BOOLEAN DEFAULT false,
  newsletter_weekly BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Table user_roles
CREATE TABLE public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role app_role NOT NULL,
  UNIQUE(user_id, role)
);
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

-- Table sources
CREATE TABLE public.news_sources (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  url TEXT NOT NULL,
  rss_url TEXT,
  logo_url TEXT,
  region article_region NOT NULL DEFAULT 'benin',
  is_active BOOLEAN NOT NULL DEFAULT true,
  scrape_interval_minutes INTEGER DEFAULT 60,
  last_scraped_at TIMESTAMP WITH TIME ZONE,
  article_count INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);
ALTER TABLE public.news_sources ENABLE ROW LEVEL SECURITY;

-- Table articles
CREATE TABLE public.articles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  summary TEXT,
  content TEXT,
  image_url TEXT,
  source_url TEXT NOT NULL,
  source_id UUID REFERENCES public.news_sources(id),
  source_name TEXT NOT NULL,
  category article_category NOT NULL DEFAULT 'societe',
  region article_region NOT NULL DEFAULT 'benin',
  tags TEXT[] DEFAULT '{}',
  published_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  is_featured BOOLEAN DEFAULT false,
  is_moderated BOOLEAN DEFAULT false,
  view_count INTEGER DEFAULT 0,
  share_count INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);
ALTER TABLE public.articles ENABLE ROW LEVEL SECURITY;

-- Table favoris
CREATE TABLE public.user_favorites (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  article_id UUID NOT NULL REFERENCES public.articles(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(user_id, article_id)
);
ALTER TABLE public.user_favorites ENABLE ROW LEVEL SECURITY;

-- Table commentaires
CREATE TABLE public.comments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  article_id UUID NOT NULL REFERENCES public.articles(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  is_approved BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);
ALTER TABLE public.comments ENABLE ROW LEVEL SECURITY;

-- Table tendances
CREATE TABLE public.trending_keywords (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  keyword TEXT NOT NULL,
  count INTEGER DEFAULT 1,
  category article_category,
  date DATE NOT NULL DEFAULT CURRENT_DATE,
  UNIQUE(keyword, date)
);
ALTER TABLE public.trending_keywords ENABLE ROW LEVEL SECURITY;

-- Fonction has_role
CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role app_role)
RETURNS BOOLEAN LANGUAGE SQL STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role)
$$;

-- Trigger updated_at
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$ BEGIN NEW.updated_at = now(); RETURN NEW; END; $$ LANGUAGE plpgsql SET search_path = public;

CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON public.profiles FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Trigger auto-création profile
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (user_id, display_name) VALUES (NEW.id, COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.email));
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

CREATE TRIGGER on_auth_user_created AFTER INSERT ON auth.users FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- RLS Policies
CREATE POLICY "Profiles publics lisibles" ON public.profiles FOR SELECT USING (true);
CREATE POLICY "Utilisateur modifie son profil" ON public.profiles FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Utilisateur crée son profil" ON public.profiles FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Admins gèrent les rôles" ON public.user_roles FOR ALL USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Utilisateur voit ses rôles" ON public.user_roles FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Articles lisibles par tous" ON public.articles FOR SELECT USING (true);
CREATE POLICY "Admins gèrent les articles" ON public.articles FOR ALL USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Modérateurs gèrent les articles" ON public.articles FOR ALL USING (public.has_role(auth.uid(), 'moderator'));

CREATE POLICY "Sources lisibles par tous" ON public.news_sources FOR SELECT USING (true);
CREATE POLICY "Admins gèrent les sources" ON public.news_sources FOR ALL USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Utilisateur voit ses favoris" ON public.user_favorites FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Utilisateur ajoute ses favoris" ON public.user_favorites FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Utilisateur supprime ses favoris" ON public.user_favorites FOR DELETE USING (auth.uid() = user_id);

CREATE POLICY "Commentaires lisibles" ON public.comments FOR SELECT USING (is_approved = true OR auth.uid() = user_id);
CREATE POLICY "Utilisateur commente" ON public.comments FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Modérateurs gèrent commentaires" ON public.comments FOR ALL USING (public.has_role(auth.uid(), 'moderator'));

CREATE POLICY "Tendances lisibles par tous" ON public.trending_keywords FOR SELECT USING (true);
CREATE POLICY "Admins gèrent tendances" ON public.trending_keywords FOR ALL USING (public.has_role(auth.uid(), 'admin'));
