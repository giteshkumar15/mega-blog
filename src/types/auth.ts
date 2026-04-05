import type { Models } from "appwrite";

export type AuthUser = Models.User<Models.Preferences>;

export  interface AuthState {
status: boolean,
userData: AuthUser | null;
}

export const sanitizeUser = (user: Models.User<Models.Preferences>): AuthUser => {
    return JSON.parse(JSON.stringify(user)) as AuthUser;
};