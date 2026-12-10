import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';
import { AppState, Platform } from 'react-native';
import * as WebBrowser from 'expo-web-browser';
import * as Linking from 'expo-linking';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    // Only the web build gets the session back in its own URL after the
    // Google redirect. Phones get it from the in-app browser instead.
    detectSessionInUrl: Platform.OS === 'web',
  },
});

AppState.addEventListener('change', (state) => {
  if (state === 'active') {
    supabase.auth.startAutoRefresh();
  } else {
    supabase.auth.stopAutoRefresh();
  }
});

// Google sign-in. Returns true when the user is signed in and the app can
// move on, false when they closed the Google window.
// New Google users get a profile from the handle_new_user trigger in
// Supabase, which defaults the role to "parent" like the sign-up form.
export async function signInWithGoogle(): Promise<boolean> {
  // Web build: send the whole page to Google, it comes back to the home page
  // and Supabase reads the session from the URL.
  if (Platform.OS === 'web') {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: window.location.origin },
    });
    if (error) throw error;
    return false;
  }

  // Phone: open Google in an in-app browser that closes itself when Google
  // sends the user back to the app's own link (emotisketch:// in a build,
  // exp:// in Expo Go). Both must be in Supabase's Redirect URLs list.
  const redirectTo = Linking.createURL('/');
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: { redirectTo, skipBrowserRedirect: true },
  });
  if (error) throw error;

  const result = await WebBrowser.openAuthSessionAsync(data.url, redirectTo);
  if (result.type !== 'success') return false;

  // Supabase puts the tokens after the # in the link it sends back.
  const params = new URLSearchParams(result.url.split('#')[1] ?? '');
  const access_token = params.get('access_token');
  const refresh_token = params.get('refresh_token');
  if (!access_token || !refresh_token) {
    throw new Error(params.get('error_description') ?? 'Google did not return a session.');
  }
  const { error: sessionError } = await supabase.auth.setSession({ access_token, refresh_token });
  if (sessionError) throw sessionError;
  return true;
}
