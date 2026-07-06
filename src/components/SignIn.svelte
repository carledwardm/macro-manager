<script>
	import { getAuth, signInWithPopup, signOut } from "firebase/auth";
  import { auth, entries, googleProvider, user, isAuthenticated } from "../firebase";

    async function logIn() {
        try {
            const result = await signInWithPopup(auth, googleProvider);
            user.set(result.user);
        } catch (error) {
            console.error("Login Error", error)
        }
    }

    async function logOut() {
      try {
        const auth = getAuth();
        await signOut(auth);
        user.set(null);
        entries.set([]);
        isAuthenticated.set(false);
      } catch (error) {
        console.error("Sign Out Error", error);}
    }
</script>

<div class='sign-in-container'>
  {#if $user === null && $isAuthenticated === false}
  <button class="google-btn" onclick={logIn}>
    <svg class="google-icon" xmlns="http://w3.org" viewBox="0 0 48 48">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
      <path fill="#4285F4" d="M46.5 24c0-1.61-.15-3.16-.42-4.69H24v8.87h12.66c-.55 2.94-2.2 5.43-4.7 7.11l7.3 5.66C43.53 36.42 46.5 30.83 46.5 24z"/>
      <path fill="#FBBC05" d="M10.54 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.98-6.19z"/>
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.3-5.66c-2.11 1.42-4.81 2.32-8.59 2.32-6.26 0-11.57-4.22-13.46-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
    </svg>
    <span>Sign in with Google</span>
  </button>
  {:else if $user && $isAuthenticated === true}
    <p>Welcome, {$user.displayName?.split(" ")[0] || 'User'}!</p>
    <button class="sign-out-btn"onclick={logOut}>Sign Out</button>
  {:else}
    <p>Loading...</p>
  {/if}
</div>

<style lang="scss">
.sign-in-container {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 25px;
}

.google-btn {
    display: inline-flex;
    align-items: center;
    background-color: #ffffff;
    color: #1f1f1f;
    border: 1px solid #747775;
    border-radius: 4px;
    padding: 0 12px;
    height: 30px;
    font-family: 'Roboto', sans-serif;
    font-weight: 500;
    font-size: 0.75rem;
    cursor: pointer;
    transition: all 0.2s ease;
  }
  .google-btn:hover {
    background-color: #f8fafd;
    border-color: #0b57d0;
    opacity: 0.8;
  }
  .google-icon {
    width: 18px;
    height: 18px;
    margin-right: 8px;
  }

  p {
    color: var(--primary-text-color);
    font-family: var(--primary-font);
    font-size: 0.875rem;
  }

  .sign-out-btn {
    background-color: var(--accent-text-color);
    color: var(--secondary-bg);
    border: none;
    border-radius: 2px;
    padding: 5px 10px;
    font-family: 'Roboto', sans-serif;
    font-weight: 500;
    font-size: 0.75rem;
    cursor: pointer;
    transition: all 0.2s ease;

    &:hover {
      background-color: transparent;
      color: var(--primary-text-color);
    }

    &:active {
      background-color: var(--primary-text-color);
      color: var(--secondary-bg);
    }
  }
</style>
