import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
const e = import.meta.env;
export const auth = getAuth(initializeApp({ apiKey: e.VITE_API_KEY, authDomain: e.VITE_AUTH_DOMAIN, projectId: e.VITE_PROJECT_ID, appId: e.VITE_APP_ID }));
