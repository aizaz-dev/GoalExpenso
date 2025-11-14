import React, { createContext, useContext, useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import { Analytics, identifyUser, resetAnalytics } from "../utils/analytics";
import Logger from "../utils/logger";
import * as PushNotifications from "../utils/pushNotifications";
import { setUserContext } from "../utils/sentry";

const AuthContext = createContext({});

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [userProfile, setUserProfile] = useState(null);

  useEffect(() => {
    let mounted = true;
    
    // Set a timeout to prevent infinite loading
    const loadingTimeout = setTimeout(() => {
      if (mounted) {
        Logger.warn('Auth loading timeout reached, forcing loading to false');
        setLoading(false);
      }
    }, 5000); // 5 seconds max

    // Get initial session from storage (persisted)
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!mounted) return;
      
      setSession(session);
      setUser(session?.user ?? null);
      if (session?.user) {
        Logger.info('Session restored from storage', { userId: session.user.id });
        fetchUserProfile(session.user.id);
      } else {
        Logger.info('No existing session found');
        setLoading(false);
        clearTimeout(loadingTimeout);
      }
    }).catch((error) => {
      Logger.error('Error getting session', {}, error);
      setLoading(false);
      clearTimeout(loadingTimeout);
    });

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (!mounted) return;
      
      Logger.info('Auth state changed', { event, hasSession: !!session });
      setSession(session);
      setUser(session?.user ?? null);
      if (session?.user) {
        fetchUserProfile(session.user.id);
      } else {
        setUserProfile(null);
        setLoading(false);
      }
    });

    return () => {
      mounted = false;
      clearTimeout(loadingTimeout);
      subscription.unsubscribe();
    };
  }, []);

  const fetchUserProfile = async (authId) => {
    try {
      const { data, error } = await supabase
        .from("users")
        .select("*")
        .eq("auth_id", authId)
        .single();

      if (error) {
        // If profile doesn't exist, create it
        if (error.code === 'PGRST116') {
          Logger.warn('User profile not found, creating new profile', { authId });
          await createUserProfile(authId);
          return;
        }
        throw error;
      }
      
      setUserProfile(data);
      Logger.info('User profile loaded', { userId: data.id });
      
      // Set user context in Sentry for error tracking
      setUserContext({
        id: data.id,
        email: data.email,
        full_name: data.full_name,
      });
      
      // Identify user in analytics
      await identifyUser(data.id, {
        email: data.email,
        name: data.full_name,
        currency: data.currency_code,
      });
      
      // Register for push notifications and save token
      try {
        const pushToken = await PushNotifications.registerForPushNotificationsAsync();
        if (pushToken && data?.id) {
          await PushNotifications.savePushToken(data.id, pushToken);
          Logger.info('Push notifications registered', { pushToken });
        }
      } catch (pushError) {
        Logger.error('Error registering push notifications', {}, pushError);
        // Don't fail login if push notification registration fails
      }
    } catch (error) {
      Logger.error('Error fetching user profile', { authId }, error);
    } finally {
      setLoading(false);
    }
  };

  const createUserProfile = async (authId) => {
    try {
      // Get user data from auth
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        Logger.error('Cannot create profile: No authenticated user');
        setLoading(false);
        return;
      }

      const profileData = {
        auth_id: user.id,
        email: user.email,
        full_name: user.user_metadata?.full_name || '',
        currency_code: 'PKR',
      };

      const { data, error } = await supabase
        .from("users")
        .insert([profileData])
        .select()
        .single();

      if (error) {
        Logger.error('Error creating user profile', { authId }, error);
        setLoading(false);
        return;
      }

      setUserProfile(data);
      Logger.info('User profile created successfully', { userId: data.id });
      setLoading(false);
    } catch (error) {
      Logger.error('Error in createUserProfile', { authId }, error);
      setLoading(false);
    }
  };

  const signUp = async (email, password, fullName) => {
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: fullName,
          },
        },
      });

      if (error) throw error;

      // Track signup event
      Analytics.signUp('email');

      // If user is immediately confirmed (no email verification), create profile
      if (data?.user && !data?.user?.identities?.length === 0) {
        Logger.info('User confirmed, creating profile', { userId: data.user.id });
        await createUserProfile(data.user.id);
      }

      return { data, error: null };
    } catch (error) {
      Logger.error('Signup error', { email }, error);
      return { data: null, error: error.message };
    }
  };

  const signIn = async (email, password) => {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;
      
      // Track signin event
      Analytics.signIn('email');
      
      return { data, error: null };
    } catch (error) {
      return { data: null, error: error.message };
    }
  };

  const signOut = async () => {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      setUserProfile(null);
      
      // Track signout event
      Analytics.signOut();
      
      // Clear user context in Sentry
      setUserContext(null);
      
      // Reset analytics
      await resetAnalytics();
      
      return { error: null };
    } catch (error) {
      return { error: error.message };
    }
  };

  const updateUserProfile = async (updates) => {
    try {
      if (!user) throw new Error("No user logged in");

      const { data, error } = await supabase
        .from("users")
        .update(updates)
        .eq("auth_id", user.id)
        .select()
        .single();

      if (error) throw error;
      setUserProfile(data);
      return { data, error: null };
    } catch (error) {
      return { data: null, error: error.message };
    }
  };

  const resetPassword = async (email) => {
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email);
      if (error) throw error;
      return { error: null };
    } catch (error) {
      return { error: error.message };
    }
  };

  const value = {
    user,
    session,
    loading,
    userProfile,
    signUp,
    signIn,
    signOut,
    updateUserProfile,
    resetPassword,
    refreshProfile: () => user && fetchUserProfile(user.id),
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

