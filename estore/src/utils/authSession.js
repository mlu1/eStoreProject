const AUTH_SESSION_KEY = 'authSession';

export const getAuthSession = () => {
    try {
        const raw = window.localStorage.getItem(AUTH_SESSION_KEY);
        return raw ? JSON.parse(raw) : null;
    } catch (error) {
        return null;
    }
};

export const getLoggedInUser = () => {
    const session = getAuthSession();
    if (!session) {
        return null;
    }
    if (session.user) {
        return session.user;
    }
    return session.id ? session : null;
};

export const getAuthToken = () => {
    const session = getAuthSession();
    return session?.token || null;
};

export const setLoggedInUser = (authData) => {
    const session = authData?.user
        ? authData
        : { user: authData, token: null };
    window.localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(session));
};

export const clearLoggedInUser = () => {
    window.localStorage.removeItem(AUTH_SESSION_KEY);
};
