import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { supabase } from '../lib/supabase';
import toast from 'react-hot-toast';

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      session: null,
      isLoading: false,
      isInitialized: false,

      // Initialize auth state
      initialize: async () => {
        try {
          set({ isLoading: true });
          
          // Get initial session
          const { data: { session }, error } = await supabase.auth.getSession();
          
          if (error) {
            console.error('Error getting session:', error);
            return;
          }

          set({ 
            session, 
            user: session?.user || null,
            isInitialized: true 
          });

          // Listen for auth changes
          supabase.auth.onAuthStateChange((event, session) => {
            set({ 
              session, 
              user: session?.user || null 
            });

            if (event === 'SIGNED_IN') {
              toast.success('Successfully signed in!');
            } else if (event === 'SIGNED_OUT') {
              toast.success('Successfully signed out!');
            }
          });
        } catch (error) {
          console.error('Error initializing auth:', error);
          toast.error('Error initializing authentication');
        } finally {
          set({ isLoading: false });
        }
      },

      // Sign up
      signUp: async (email, password, userData = {}) => {
        try {
          set({ isLoading: true });
          
          const { data, error } = await supabase.auth.signUp({
            email,
            password,
            options: {
              data: userData
            }
          });

          if (error) {
            toast.error(error.message);
            return { success: false, error };
          }

          if (data.user && !data.session) {
            toast.success('Please check your email to confirm your account');
          }

          return { success: true, data };
        } catch (error) {
          console.error('Sign up error:', error);
          toast.error('An error occurred during sign up');
          return { success: false, error };
        } finally {
          set({ isLoading: false });
        }
      },

      // Sign in
      signIn: async (email, password) => {
        try {
          set({ isLoading: true });
          
          const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password
          });

          if (error) {
            toast.error(error.message);
            return { success: false, error };
          }

          return { success: true, data };
        } catch (error) {
          console.error('Sign in error:', error);
          toast.error('An error occurred during sign in');
          return { success: false, error };
        } finally {
          set({ isLoading: false });
        }
      },

      // Sign out
      signOut: async () => {
        try {
          set({ isLoading: true });
          
          const { error } = await supabase.auth.signOut();
          
          if (error) {
            toast.error(error.message);
            return { success: false, error };
          }

          set({ user: null, session: null });
          return { success: true };
        } catch (error) {
          console.error('Sign out error:', error);
          toast.error('An error occurred during sign out');
          return { success: false, error };
        } finally {
          set({ isLoading: false });
        }
      },

      // Reset password
      resetPassword: async (email) => {
        try {
          set({ isLoading: true });
          
          const { error } = await supabase.auth.resetPasswordForEmail(email, {
            redirectTo: `${window.location.origin}/reset-password`
          });

          if (error) {
            toast.error(error.message);
            return { success: false, error };
          }

          toast.success('Password reset email sent!');
          return { success: true };
        } catch (error) {
          console.error('Reset password error:', error);
          toast.error('An error occurred while resetting password');
          return { success: false, error };
        } finally {
          set({ isLoading: false });
        }
      },

      // Update password
      updatePassword: async (newPassword) => {
        try {
          set({ isLoading: true });
          
          const { error } = await supabase.auth.updateUser({
            password: newPassword
          });

          if (error) {
            toast.error(error.message);
            return { success: false, error };
          }

          toast.success('Password updated successfully!');
          return { success: true };
        } catch (error) {
          console.error('Update password error:', error);
          toast.error('An error occurred while updating password');
          return { success: false, error };
        } finally {
          set({ isLoading: false });
        }
      },

      // Update profile
      updateProfile: async (updates) => {
        try {
          set({ isLoading: true });
          
          const { error } = await supabase.auth.updateUser({
            data: updates
          });

          if (error) {
            toast.error(error.message);
            return { success: false, error };
          }

          toast.success('Profile updated successfully!');
          return { success: true };
        } catch (error) {
          console.error('Update profile error:', error);
          toast.error('An error occurred while updating profile');
          return { success: false, error };
        } finally {
          set({ isLoading: false });
        }
      },

      // Check if user is authenticated
      isAuthenticated: () => {
        const { user } = get();
        return !!user;
      },

      // Check if user is admin
      isAdmin: () => {
        const { user } = get();
        return user?.user_metadata?.role === 'admin' || user?.email === 'admin@perfumepalace.com';
      }
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({ 
        user: state.user, 
        session: state.session 
      })
    }
  )
);